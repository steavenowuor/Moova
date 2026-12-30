import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { readDatabase, requireEmail, safeUser, updateDatabase, verifyPassword } from "@/lib/database";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = requireEmail(body.email);
    const password = typeof body.password === "string" ? body.password : "";
    const requestedRole = body.role === undefined ? "rider" : body.role;
    if (requestedRole !== "rider" && requestedRole !== "driver" && requestedRole !== "user") throw new Error("Choose a valid account type.");
    const database = await readDatabase();
    const user = database.users.find((item) => item.email.toLowerCase() === email);
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json({ ok: false, error: "Email or password is incorrect." }, { status: 401 });
    }
    const assignedRole = user.role ?? "rider";
    if (assignedRole !== requestedRole) return NextResponse.json({ ok: false, error: "This account is registered as " + assignedRole + ". Choose that access type to continue." }, { status: 403 });
    const token = randomBytes(32).toString("hex");
    await updateDatabase((db) => db.sessions.push({ token, userId: user.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString() }));
    const response = NextResponse.json({ ok: true, user: safeUser(user), redirectTo: assignedRole === "driver" ? "/driver" : "/app" });
    response.cookies.set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 14 });
    return response;
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to sign in." }, { status: 400 });
  }
}
