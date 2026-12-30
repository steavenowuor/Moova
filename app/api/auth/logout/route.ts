import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";
import { updateDatabase } from "@/lib/database";

export async function POST(request: Request) {
  const token = request.headers.get("cookie")?.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${SESSION_COOKIE}=`))?.slice(SESSION_COOKIE.length + 1);
  if (token) await updateDatabase((database) => { database.sessions = database.sessions.filter((session) => session.token !== token); });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 0 });
  return response;
}
