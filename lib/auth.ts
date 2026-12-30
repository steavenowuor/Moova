import { cookies } from "next/headers";
import { readDatabase, safeUser, type MoovaUser } from "@/lib/database";

export const SESSION_COOKIE = "moova_session";

export function isMoovaAdmin(user: Pick<MoovaUser, "email"> | null | undefined) {
  const adminEmail = process.env.MOOVA_ADMIN_EMAIL?.trim().toLowerCase();
  return Boolean(user && adminEmail && user.email.toLowerCase() === adminEmail);
}

export async function currentUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const database = await readDatabase();
  const session = database.sessions.find((item) => item.token === token && Date.parse(item.expiresAt) > Date.now());
  if (!session) return null;
  const user = database.users.find((item) => item.id === session.userId);
  return user ? safeUser(user) : null;
}

export async function userForToken(token: string | undefined) {
  if (!token) return null;
  const database = await readDatabase();
  const session = database.sessions.find((item) => item.token === token && Date.parse(item.expiresAt) > Date.now());
  const user = database.users.find((item) => item.id === session?.userId);
  return user ?? null;
}
