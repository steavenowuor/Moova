import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, userForToken } from "@/lib/auth";
import { hashPassword, requireEmail, requireString, updateDatabase, verifyPassword } from "@/lib/database";

export async function PATCH(request: Request) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = await userForToken(token);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in to update your profile." }, { status: 401 });
  try {
    const body = await request.json();
    const name = requireString(body.name, "Full name", 2);
    const email = requireEmail(body.email);
    const phone = requireString(body.phone, "Phone number", 7);
    let passwordHash: string | undefined;
    if (body.newPassword) {
      if (!await verifyPassword(String(body.currentPassword || ""), user.passwordHash)) throw new Error("Current password is incorrect.");
      if (String(body.newPassword).length < 10 || !/[A-Za-z]/.test(body.newPassword) || !/\d/.test(body.newPassword)) throw new Error("New password must have at least 10 characters, a letter and a number.");
      passwordHash = await hashPassword(body.newPassword);
    }
    const updated = await updateDatabase((database) => {
      if (database.users.some((item) => item.email.toLowerCase() === email && item.id !== user.id)) throw new Error("That email is already in use.");
      const target = database.users.find((item) => item.id === user.id)!;
      Object.assign(target, { name, email, phone, ...(passwordHash ? { passwordHash } : {}) });
      if (passwordHash) database.sessions = database.sessions.filter((session) => session.userId !== user.id || session.token === token);
      return { id: target.id, name, email, phone, createdAt: target.createdAt };
    });
    return NextResponse.json({ ok: true, user: updated });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to update profile." }, { status: 400 });
  }
}
