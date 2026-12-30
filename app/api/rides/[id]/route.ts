import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { readDatabase, updateDatabase } from "@/lib/database";

type RideAction = "cancel" | "accept" | "reject" | "start" | "complete";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: "Sign in to update a ride." }, { status: 401 });

  try {
    const { id } = await context.params;
    const body = await request.json();
    const action = body.action as RideAction;
    const allowed: RideAction[] = ["cancel", "accept", "reject", "start", "complete"];
    if (!allowed.includes(action)) throw new Error("Choose a valid ride action.");

    const result = await updateDatabase((database) => {
      const ride = database.rides.find((item) => item.id === id);
      if (!ride) return { status: 404, error: "Ride not found." };

      if (action === "cancel") {
        if (ride.userId !== user.id) return { status: 404, error: "Ride not found." };
        if (ride.status !== "requested" && ride.status !== "matched") return { status: 409, error: "This ride can no longer be cancelled." };
        ride.status = "cancelled";
      } else {
        if (user.role !== "driver" || !user.driverApproved) return { status: 403, error: "Approved driver access is required." };
        if (action === "accept" || action === "reject") {
          if (ride.status !== "requested") return { status: 409, error: "This ride is no longer available." };
          if (action === "accept") {
            if (!user.driverAvailable) return { status: 409, error: "Set yourself available before accepting rides." };
            const hasActiveRide = database.rides.some((item) => item.driverUserId === user.id && (item.status === "matched" || item.status === "in_progress"));
            if (hasActiveRide) return { status: 409, error: "Complete your active ride before accepting another." };
            ride.status = "matched";
            ride.driverUserId = user.id;
            ride.driverName = user.name;
          } else {
            ride.rejectedBy = [...new Set([...(ride.rejectedBy ?? []), user.id])];
          }
        } else {
          if (ride.driverUserId !== user.id) return { status: 404, error: "Ride not found." };
          if (action === "start") {
            if (ride.status !== "matched") return { status: 409, error: "Only an accepted ride can be started." };
            ride.status = "in_progress";
          } else {
            if (ride.status !== "in_progress") return { status: 409, error: "Only an active ride can be completed." };
            ride.status = "completed";
          }
        }
      }
      ride.updatedAt = new Date().toISOString();
      return { status: 200, ride };
    });

    if ("error" in result) return NextResponse.json({ ok: false, error: result.error }, { status: result.status });
    const { userId: _userId, driverUserId: _driverUserId, rejectedBy: _rejectedBy, ...ride } = result.ride;
    return NextResponse.json({ ok: true, ride });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to update ride." }, { status: 400 });
  }
}
