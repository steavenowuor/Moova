import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { newId, readDatabase, requireString, updateDatabase } from "@/lib/database";

const rates = {
  Economy: { base: 180, perKm: 42, eta: 3 },
  Comfort: { base: 260, perKm: 58, eta: 5 },
  XL: { base: 360, perKm: 72, eta: 7 },
  Moto: { base: 90, perKm: 26, eta: 2 }
};

type RideType = keyof typeof rates;

function publicRide(ride: Awaited<ReturnType<typeof readDatabase>>["rides"][number]) {
  const { userId: _userId, driverUserId: _driverUserId, rejectedBy: _rejectedBy, ...result } = ride;
  return result;
}

function parseRideType(value: unknown): RideType {
  if (typeof value !== "string" || !(value in rates)) throw new Error("Choose an available ride type.");
  return value as RideType;
}

function positiveNumber(value: unknown, label: string, max: number) {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number) || number <= 0 || number > max) throw new Error(`${label} must be between 1 and ${max}.`);
  return number;
}

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Sign in to view rides." }, { status: 401 });
  const database = await readDatabase();
  if (user.role === "driver") {
    if (!user.driverApproved) return NextResponse.json({ ok: false, error: "Driver approval is required." }, { status: 403 });
    const trips = database.rides.filter((ride) => ride.driverUserId === user.id);
    const hasActiveRide = trips.some((ride) => ride.status === "matched" || ride.status === "in_progress");
    const available = user.driverAvailable && !hasActiveRide
      ? database.rides.filter((ride) => ride.status === "requested" && !ride.rejectedBy?.includes(user.id))
      : [];
    return NextResponse.json({ ok: true, available: available.map(publicRide), trips: trips.map(publicRide), availableForWork: Boolean(user.driverAvailable) });
  }
  return NextResponse.json({ ok: true, bookings: database.rides.filter((ride) => ride.userId === user.id).map(publicRide) });
}

export async function POST(request: Request) {
  try {
    const user = await currentUser();
    if (user?.role === "driver") return NextResponse.json({ ok: false, error: "Driver accounts cannot request rider trips." }, { status: 403 });
    const body = await request.json();
    const rideType = parseRideType(body.rideType);
    const distanceKm = positiveNumber(body.distanceKm, "Distance", 80);
    const passengers = positiveNumber(body.passengers, "Passengers", rideType === "XL" ? 6 : rideType === "Moto" ? 1 : 4);
    if (!Number.isInteger(passengers)) throw new Error("Passenger count must be a whole number.");
    const rate = rates[rideType];
    const booking = {
      id: newId("ride"),
      riderName: requireString(body.riderName, "Rider name", 2),
      phone: requireString(body.phone, "Phone", 7),
      pickup: requireString(body.pickup, "Pickup", 2),
      destination: requireString(body.destination, "Destination", 2),
      rideType,
      passengers,
      distanceKm,
      etaMinutes: rate.eta + Math.ceil(distanceKm / 5),
      estimateKes: Math.round(rate.base + distanceKm * rate.perKm),
      status: "requested" as const,
      ...(user ? { userId: user.id } : {}),
      createdAt: new Date().toISOString()
    };

    await updateDatabase((database) => {
      database.rides.unshift(booking);
    });

    return NextResponse.json({ ok: true, booking: publicRide(booking) }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to request ride." }, { status: 400 });
  }
}
