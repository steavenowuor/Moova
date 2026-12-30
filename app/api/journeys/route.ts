import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, userForToken } from "@/lib/auth";
import { matatus } from "@/data/matatus";
import { newId, requireString, updateDatabase } from "@/lib/database";

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = await userForToken(token);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in to view your journeys." }, { status: 401 });
  const { readDatabase } = await import("@/lib/database");
  const database = await readDatabase();
  return NextResponse.json({ ok: true, savedRoutes: database.savedRoutes.filter((item) => item.userId === user.id), journeys: database.journeys.filter((item) => item.userId === user.id) });
}

export async function POST(request: Request) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = await userForToken(token);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in to save a route." }, { status: 401 });
  try {
    const body = await request.json();
    const origin = requireString(body.origin, "Starting point", 2);
    const destination = requireString(body.destination, "Destination", 2);
    const routeId = requireString(body.routeId, "Route");
    const route = matatus.find((item) => item.id === routeId);
    if (!route) throw new Error("Select a route from the search results.");
    const journey = await updateDatabase((database) => {
      const saved = database.savedRoutes.find((item) => item.userId === user.id && item.routeId === routeId && item.origin.toLowerCase() === origin.toLowerCase() && item.destination.toLowerCase() === destination.toLowerCase());
      if (!saved) database.savedRoutes.unshift({ id: newId("saved"), userId: user.id, origin, destination, routeId, createdAt: new Date().toISOString() });
      const record = { id: newId("journey"), userId: user.id, origin, destination, routeId, fareKes: route.fareKes, durationMinutes: route.durationMinutes, status: "planned" as const, createdAt: new Date().toISOString() };
      database.journeys.unshift(record);
      return record;
    });
    return NextResponse.json({ ok: true, journey, message: "Route saved and added to journey history." });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to save route." }, { status: 400 });
  }
}
