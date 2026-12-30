import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { DriverApplicationForm } from "@/components/forms/MoovaForms";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { driverBenefits } from "@/data/site";
import { currentUser } from "@/lib/auth";
import { readDatabase } from "@/lib/database";
import { LogoutButton } from "@/components/ui/LogoutButton";

export const metadata: Metadata = { title: "For Drivers" };
export const dynamic = "force-dynamic";

export default async function DriversPage() {
  const user = await currentUser();
  const database = user?.role === "driver" ? await readDatabase() : null;
  const application = database?.drivers.find((item) => item.userId === user?.id || item.email.toLowerCase() === user?.email.toLowerCase());
  return (
    <main className="pt-28">
      <section className="bg-[#111111] py-20 text-white">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold text-[#22C55E]">For Drivers</p>
            <h1 className="text-5xl font-semibold leading-tight md:text-7xl">Drive with Moova.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">Create a driver account, submit your vehicle and experience details, and wait for operations approval before accessing ride requests.</p>
            <Button href="#apply" className="mt-8">Become a Driver</Button>
          </div>
          <figure className="relative min-h-[320px] overflow-hidden rounded-3xl md:min-h-[430px]"><Image src="/images/ride-transfer.webp" alt="Driver and passenger travelling in a car; illustrative stock photography, not a Moova partner" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover"/><figcaption className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs text-white">Illustrative photo · <a href="https://unsplash.com/photos/man-and-woman-in-car-during-daytime-rfNyIluHPlo" target="_blank" rel="noreferrer" className="underline">Holiday Extras / Unsplash</a></figcaption></figure>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <SectionHeader align="center" title="Driver tools in the prototype." description="The current workflow covers applications, admin review, availability and ride-status updates. Earnings and payout services are not connected." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {driverBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.title} className="rounded-[24px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(17,17,17,0.05)]">
                  <Icon size={28} className="text-[#22C55E]" weight="bold" />
                  <h3 className="mt-5 text-lg font-semibold">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6B7280]">{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="apply" className="bg-[#F3F4F6] py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader eyebrow="Driver onboarding" title="Apply to drive with Moova." description="Applications must come from a signed-in driver account. The account name, email and phone are attached by the server." />
            <div className="mt-8 grid gap-3">
              {["Driver account required", "Vehicle and city details", "Driving experience", "Operations review queue"].map((item) => (
                <p key={item} className="flex items-center gap-3 text-[#6B7280]">
                  <Check size={18} className="text-[#22C55E]" weight="bold" />
                  {item}
                </p>
              ))}
            </div>
          </div>
          {!user ? <div className="grid gap-4 rounded-2xl border border-black/10 bg-white p-6"><p className="text-sm leading-6 text-[#6B7280]">Create a driver account or sign in with your existing driver account before submitting an application.</p><div className="flex flex-wrap gap-3"><Button href="/register">Create account</Button><Button href="/login" variant="secondary">Sign in</Button></div></div>
            : user.role !== "driver" ? <div className="grid gap-4 rounded-2xl border border-black/10 bg-white p-6"><p className="text-sm leading-6 text-[#6B7280]">You are signed in as a {user.role} account. Sign out and create or use a driver account to apply.</p><LogoutButton/><Link href="/register" className="text-sm font-semibold text-[#16863d]">Create a driver account</Link></div>
            : user.driverApproved ? <div className="rounded-2xl border border-black/10 bg-white p-6"><p className="font-semibold">This driver account is approved.</p><Link href="/driver" className="mt-3 inline-block text-sm font-semibold text-[#16863d]">Open driver dashboard</Link></div>
            : application && application.status !== "rejected" ? <div className="rounded-2xl border border-black/10 bg-white p-6"><p className="font-semibold">Application status: {application.status}</p><p className="mt-2 text-sm text-[#6B7280]">This application is already linked to your driver account. Operations review controls are available to the configured admin.</p></div>
            : <DriverApplicationForm user={user}/>}
        </div>
      </section>
    </main>
  );
}
