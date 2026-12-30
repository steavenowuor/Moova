import { NextResponse } from "next/server";
import { searchMatatus } from "@/data/matatus";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = searchParams.get("origin") || "";
  const destination = searchParams.get("destination") || "";
  return NextResponse.json({ mode: "demo", routes: searchMatatus(origin, destination) });
}
