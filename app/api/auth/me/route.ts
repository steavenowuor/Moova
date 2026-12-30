import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, userForToken } from "@/lib/auth";
import { safeUser } from "@/lib/database";

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = await userForToken(token);
  return NextResponse.json({ ok: true, user: user ? safeUser(user) : null });
}
