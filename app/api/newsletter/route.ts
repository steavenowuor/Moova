import { NextResponse } from "next/server";
import { newId, requireEmail, updateDatabase } from "@/lib/database";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const signup = {
      id: newId("signup"),
      email: requireEmail(body.email),
      interest: typeof body.interest === "string" && body.interest.trim() ? body.interest.trim() : "Moova updates",
      createdAt: new Date().toISOString()
    };

    await updateDatabase((database) => {
      database.newsletter.unshift(signup);
    });

    return NextResponse.json({ ok: true, signup });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to join waitlist." }, { status: 400 });
  }
}
