import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { newId, requireEmail, requireString, updateDatabase } from "@/lib/database";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Create a driver account or sign in before applying." }, { status: 401 });
  if (user.role !== "driver") return NextResponse.json({ ok: false, error: "Apply using a driver account." }, { status: 403 });
  try {
    const body = await request.json();
    const application = {
      id: newId("driver"),
      name: user.name,
      email: user.email,
      phone: user.phone,
      city: requireString(body.city, "City", 2),
      vehicleType: requireString(body.vehicleType, "Vehicle type", 2),
      experience: requireString(body.experience, "Experience", 5),
      userId: user.id,
      createdAt: new Date().toISOString(),
      status: "new" as const
    };

    const saved = await updateDatabase((database) => {
      const existing = database.drivers.find((item) => item.userId === user.id && item.status !== "rejected");
      if (existing) throw new Error("A driver application already exists for this account.");
      database.drivers.unshift(application);
      return true;
    });

    if (!saved) return NextResponse.json({ ok: false, error: "Unable to save application." }, { status: 500 });
    return NextResponse.json({ ok: true, application });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to submit application." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Sign in to update driver availability." }, { status: 401 });
  if (user.role !== "driver" || !user.driverApproved) return NextResponse.json({ ok: false, error: "Approved driver access is required." }, { status: 403 });
  try {
    const body = await request.json();
    if (typeof body.available !== "boolean") throw new Error("Choose an availability state.");
    const available = await updateDatabase((database) => {
      const account = database.users.find((item) => item.id === user.id && item.role === "driver" && item.driverApproved);
      if (!account) return null;
      account.driverAvailable = body.available;
      return account.driverAvailable;
    });
    if (available === null) return NextResponse.json({ ok: false, error: "Driver account is no longer approved." }, { status: 403 });
    return NextResponse.json({ ok: true, available });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to update availability." }, { status: 400 });
  }
}
