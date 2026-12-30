import { NextResponse } from "next/server";
import { currentUser, isMoovaAdmin } from "@/lib/auth";
import { readDatabase, requireString, updateDatabase } from "@/lib/database";

export async function GET() {
  const user = await currentUser();
  if (!isMoovaAdmin(user)) return NextResponse.json({ ok: false, error: "Operations access is restricted." }, { status: 403 });
  const database = await readDatabase();
  return NextResponse.json({
    ok: true,
    counts: {
      contacts: database.contacts.length,
      rides: database.rides.length,
      drivers: database.drivers.length,
      newsletter: database.newsletter.length
    }
  });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!isMoovaAdmin(user)) return NextResponse.json({ ok: false, error: "Operations access is restricted." }, { status: 403 });
  try {
    const body = await request.json();
    const applicationId = requireString(body.applicationId, "Driver application");
    if (body.action !== "approve" && body.action !== "reject") throw new Error("Choose approve or reject.");
    const result = await updateDatabase((database) => {
      const application = database.drivers.find((item) => item.id === applicationId);
      if (!application) return { status: 404, error: "Driver application not found." };
      if (application.status === "approved" || application.status === "rejected") return { status: 409, error: "This application has already been reviewed." };
      const account = database.users.find((item) => item.role === "driver" && (
        item.id === application.userId || item.email.toLowerCase() === application.email.toLowerCase()
      ));
      if (body.action === "approve" && !account) return { status: 409, error: "The applicant must create a driver account before approval." };
      application.status = body.action === "approve" ? "approved" : "rejected";
      if (account) {
        account.driverApproved = body.action === "approve";
        if (body.action === "reject") account.driverAvailable = false;
        application.userId = account.id;
      }
      return { status: 200, application: { id: application.id, status: application.status } };
    });
    if ("error" in result) return NextResponse.json({ ok: false, error: result.error }, { status: result.status });
    return NextResponse.json({ ok: true, application: result.application });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Unable to review application." }, { status: 400 });
  }
}
