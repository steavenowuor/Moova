import { NextResponse } from "next/server";
import { newId, requireEmail, requireString, updateDatabase } from "@/lib/database";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const contact = {
      id: newId("contact"),
      name: requireString(body.name, "Name", 2),
      email: requireEmail(body.email),
      company: typeof body.company === "string" ? body.company.trim() : "",
      subject: requireString(body.subject, "Subject", 2),
      message: requireString(body.message, "Message", 8),
      createdAt: new Date().toISOString(),
      status: "new" as const
    };

    await updateDatabase((database) => {
      database.contacts.unshift(contact);
    });

    return NextResponse.json({ ok: true, contact });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to send message." }, { status: 400 });
  }
}
