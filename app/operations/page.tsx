import type { Metadata } from "next";
import { readDatabase } from "@/lib/database";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { currentUser, isMoovaAdmin } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DriverReviewActions } from "@/components/forms/DriverReviewActions";

export const metadata: Metadata = { title: "Operations Dashboard" };
export const dynamic = "force-dynamic";

function EmptyState({ label }: { label: string }) {
  return <p className="rounded-2xl bg-[#F3F4F6] p-4 text-sm text-[#6B7280]">No {label} yet.</p>;
}

export default async function OperationsPage() {
  const user = await currentUser();
  if (!isMoovaAdmin(user)) redirect("/app");
  const database = await readDatabase();
  const stats = [
    ["Ride requests", database.rides.length],
    ["Driver applications", database.drivers.length],
    ["Contact messages", database.contacts.length],
    ["Waitlist signups", database.newsletter.length]
  ] as const;

  return (
    <main className="pt-28">
      <section className="py-20">
        <div className="container-wide">
          <SectionHeader eyebrow="Operations" title="Moova backend dashboard." description="A simple local dashboard showing records saved by the frontend forms. Refresh this page after submitting a form." />
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-[24px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(17,17,17,0.05)]">
                <p className="text-3xl font-semibold text-[#111111]">{value}</p>
                <p className="mt-2 text-sm text-[#6B7280]">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <section className="rounded-[32px] border border-black/10 bg-white p-6">
              <h2 className="text-2xl font-semibold">Latest ride requests</h2>
              <div className="mt-5 grid gap-4">
                {database.rides.length === 0 ? <EmptyState label="ride requests" /> : database.rides.slice(0, 6).map((ride) => (
                  <article key={ride.id} className="rounded-2xl bg-[#F3F4F6] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-semibold">{ride.riderName} - {ride.rideType}</h3>
                      <span className="text-sm font-semibold text-[#16A34A]">KES {ride.estimateKes}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#6B7280]">{ride.pickup} to {ride.destination} - ETA {ride.etaMinutes} min</p>
                    <p className="mt-1 text-xs text-[#6B7280]">{ride.id} - {new Date(ride.createdAt).toLocaleString()}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-black/10 bg-white p-6">
              <h2 className="text-2xl font-semibold">Driver applications</h2>
              <div className="mt-5 grid gap-4">
                {database.drivers.length === 0 ? <EmptyState label="driver applications" /> : database.drivers.slice(0, 6).map((driver) => (
                  <article key={driver.id} className="rounded-2xl bg-[#F3F4F6] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-semibold">{driver.name} - {driver.city}</h3><DriverReviewActions applicationId={driver.id} status={driver.status} /></div>
                    <p className="mt-2 text-sm text-[#6B7280]">{driver.vehicleType} - {driver.email} - {driver.phone}</p>
                    <p className="mt-1 text-xs text-[#6B7280]">{driver.id} - {new Date(driver.createdAt).toLocaleString()}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-black/10 bg-white p-6">
              <h2 className="text-2xl font-semibold">Contact messages</h2>
              <div className="mt-5 grid gap-4">
                {database.contacts.length === 0 ? <EmptyState label="contact messages" /> : database.contacts.slice(0, 6).map((contact) => (
                  <article key={contact.id} className="rounded-2xl bg-[#F3F4F6] p-4">
                    <h3 className="font-semibold">{contact.subject}</h3>
                    <p className="mt-2 text-sm text-[#6B7280]">{contact.name} - {contact.email}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-[#6B7280]">{contact.message}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-black/10 bg-white p-6">
              <h2 className="text-2xl font-semibold">Waitlist signups</h2>
              <div className="mt-5 grid gap-4">
                {database.newsletter.length === 0 ? <EmptyState label="waitlist signups" /> : database.newsletter.slice(0, 8).map((signup) => (
                  <article key={signup.id} className="rounded-2xl bg-[#F3F4F6] p-4">
                    <h3 className="font-semibold">{signup.email}</h3>
                    <p className="mt-1 text-xs text-[#6B7280]">{signup.interest} - {new Date(signup.createdAt).toLocaleString()}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
