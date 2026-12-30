import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { hashPassword, newId, requireEmail, requireString, safeUser, updateDatabase } from "@/lib/database";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = requireString(body.name, "Full name", 2);
    const email = requireEmail(body.email);
    const phone = requireString(body.phone, "Phone number", 7);
    const role = body.role === undefined || body.role === "rider" ? "rider" : body.role;
    if (role !== "rider" && role !== "driver" && role !== "user") throw new Error("Choose a valid account type.");
    const password = requireString(body.password, "Password", 10);
    if (typeof body.confirmPassword !== "string" || body.confirmPassword !== password) throw new Error("Passwords do not match.");
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) throw new Error("Password must include a letter and a number.");
    if (body.acceptTerms !== true && body.acceptTerms !== "true") throw new Error("Accept the terms to create an account.");
    const passwordHash = await hashPassword(password);
    const token = randomBytes(32).toString("hex");
    const user = await updateDatabase((database) => {
      if (database.users.some((item) => item.email.toLowerCase() === email)) throw new Error("An account with this email already exists.");
      const created = { id: newId("user"), name, email, phone, role, driverApproved: false, passwordHash, createdAt: new Date().toISOString() };
      database.users.push(created);
      database.sessions.push({ token, userId: created.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString() });
      return created;
    });
    const response = NextResponse.json({ ok: true, user: safeUser(user) });
    response.cookies.set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 14 });
    return response;
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to create account." }, { status: 400 });
  }
}
