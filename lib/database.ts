import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import path from "node:path";

const scrypt = promisify(scryptCallback);

export type UserRole = "rider" | "driver" | "user";
export type MoovaUser = { id: string; name: string; email: string; phone: string; role?: UserRole; driverApproved?: boolean; driverAvailable?: boolean; passwordHash: string; createdAt: string };
export type SavedRoute = { id: string; userId: string; origin: string; destination: string; routeId: string; createdAt: string };
export type JourneyRecord = { id: string; userId: string; origin: string; destination: string; routeId: string; fareKes: number; durationMinutes: number; status: "planned" | "completed"; createdAt: string };
export type SessionRecord = { token: string; userId: string; expiresAt: string };

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  createdAt: string;
  status: "new" | "reviewed";
};

export type RideBooking = {
  id: string;
  riderName: string;
  phone: string;
  pickup: string;
  destination: string;
  rideType: "Economy" | "Comfort" | "XL" | "Moto";
  passengers: number;
  distanceKm: number;
  etaMinutes: number;
  estimateKes: number;
  status: "requested" | "matched" | "in_progress" | "completed" | "cancelled";
  userId?: string;
  driverUserId?: string;
  driverName?: string;
  rejectedBy?: string[];
  createdAt: string;
  updatedAt?: string;
};

export type DriverApplication = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  vehicleType: string;
  experience: string;
  userId?: string;
  createdAt: string;
  status: "new" | "screening" | "approved" | "rejected";
};

export type NewsletterSignup = {
  id: string;
  email: string;
  interest: string;
  createdAt: string;
};

export type MoovaDatabase = {
  contacts: ContactSubmission[];
  rides: RideBooking[];
  drivers: DriverApplication[];
  newsletter: NewsletterSignup[];
  users: MoovaUser[];
  savedRoutes: SavedRoute[];
  journeys: JourneyRecord[];
  sessions: SessionRecord[];
};

const databasePath = process.env.MOOVA_DATABASE_PATH
  ? path.resolve(process.env.MOOVA_DATABASE_PATH)
  : path.join(process.cwd(), "storage", "moova-db.json");

const initialDatabase: MoovaDatabase = {
  contacts: [],
  rides: [],
  drivers: [],
  newsletter: [],
  users: [],
  savedRoutes: [],
  journeys: [],
  sessions: []
};

async function ensureDatabase() {
  await mkdir(path.dirname(databasePath), { recursive: true });
  try {
    await readFile(databasePath, "utf8");
  } catch {
    await writeFile(databasePath, JSON.stringify(initialDatabase, null, 2));
  }
}

export async function readDatabase(): Promise<MoovaDatabase> {
  await ensureDatabase();
  const raw = await readFile(databasePath, "utf8");
  const database = { ...initialDatabase, ...JSON.parse(raw) } as MoovaDatabase;
  database.users = database.users.map((user) => ({ role: "rider", driverApproved: false, driverAvailable: false, ...user }));
  return database;
}

export async function writeDatabase(database: MoovaDatabase) {
  await ensureDatabase();
  const temporaryPath = `${databasePath}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporaryPath, JSON.stringify(database, null, 2), { flag: "wx" });
    await rename(temporaryPath, databasePath);
  } catch (error) {
    await unlink(temporaryPath).catch(() => undefined);
    throw error;
  }
}

let updateQueue: Promise<void> = Promise.resolve();

export function updateDatabase<T>(updater: (database: MoovaDatabase) => T | Promise<T>): Promise<T> {
  const operation = updateQueue.then(async () => {
    const database = await readDatabase();
    const result = await updater(database);
    await writeDatabase(database);
    return result;
  });
  updateQueue = operation.then(() => undefined, () => undefined);
  return operation;
}

export function requireString(value: unknown, label: string, minLength = 1) {
  if (typeof value !== "string" || value.trim().length < minLength) {
    throw new Error(`${label} is required.`);
  }
  return value.trim();
}

export function requireEmail(value: unknown) {
  const email = requireString(value, "Email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Enter a valid email address.");
  }
  return email.toLowerCase();
}

export function parsePositiveNumber(value: unknown, fallback: number) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

export function newId(prefix: string) {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = await scrypt(password, salt, 64) as Buffer;
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = await scrypt(password, salt, 64) as Buffer;
  const expected = Buffer.from(key, "hex");
  return expected.length === derived.length && timingSafeEqual(expected, derived);
}

export function safeUser(user: MoovaUser) {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
}
