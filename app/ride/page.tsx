import type { Metadata } from "next";
import { RideCard } from "@/components/cards/RideCard";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { rideTypes, currentProtections } from "@/data/site";
import Image from "next/image";
import { RideBookingForm } from "@/components/forms/MoovaForms";

export const metadata: Metadata = {
  title: "Moova Ride",
  description: "Explore Moova's local ride-hailing prototype with indicative estimates and a saved request workflow."
};

export default function RidePage() {
  return (
    <main className="pt-28">
      <section className="bg-[#111111] py-20 text-white">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold text-[#22C55E]">Moova Ride</p>
            <h1 className="text-5xl font-semibold leading-tight md:text-7xl">Your ride. Your way.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">Choose a vehicle category, enter a distance for an indicative estimate, then save a ride request to the local prototype database. Live tracking, dispatch and payments are not connected.</p>
            <div className="mt-8 flex flex-wrap gap-4"><Button href="#book">Request a ride</Button><Button href="/safety" variant="ghost" className="border border-white/15 text-white hover:bg-white/10">Active controls</Button></div>
          </div>
          <figure className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 md:min-h-[430px]"><Image src="/images/nairobi-sedan.webp" alt="A black sedan parked on a Nairobi street; illustrative vehicle, not a Moova fleet car" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover"/><figcaption className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs text-white">Illustrative vehicle · <a href="https://www.pexels.com/photo/black-mercedez-benz-parked-on-a-lot-10430773/" target="_blank" rel="noreferrer" className="underline">jamies.x. co / Pexels</a></figcaption></figure>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <SectionHeader align="center" title="Choose the ride that fits your move." description="Fare and arrival estimates are illustrative examples, not live quotes or dispatch information." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{rideTypes.map((ride) => <RideCard key={ride.title} ride={ride} />)}</div>
        </div>
      </section>

      <section id="book" className="bg-[#F3F4F6] py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader eyebrow="Book a prototype ride" title="Request a ride and get an instant estimate." description="This frontend form talks to the Moova backend API and saves each request in the local operations database." />
          <RideBookingForm />
        </div>
      </section>

      <section className="bg-[#F3F4F6] py-24">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <SectionHeader eyebrow="Request workflow" title="A saved request, with clear limits." description="The booking API stores the request and its status. This prototype does not assign a real driver, track a vehicle or validate a vehicle plate." />
          <div className="rounded-2xl border border-black/10 bg-white p-8"><h2 className="text-xl font-semibold">Not connected</h2><p className="mt-3 leading-7 text-[#6B7280]">GPS location, route mapping, live arrival times, payments and identity checks are outside this prototype.</p></div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide">
          <SectionHeader align="center" eyebrow="Current access controls" title="What this prototype checks." description="These are software access controls, not a substitute for real-world safety services or identity verification." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {currentProtections.slice(0, 3).map((feature) => <article key={feature.title} className="rounded-xl border border-black/10 bg-white p-5"><feature.icon size={26} className="text-[#22C55E]"/><h2 className="mt-4 font-semibold">{feature.title}</h2><p className="mt-2 text-sm leading-6 text-[#6B7280]">{feature.description}</p></article>)}
          </div>
        </div>
      </section>
    </main>
  );
}
