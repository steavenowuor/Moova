import Image from "next/image";
import { RideCard } from "@/components/cards/RideCard";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { currentProtections, productHighlights, rideTypes } from "@/data/site";
import { MiniFeatureStrip } from "@/components/sections/Mockups";
import { NewsletterForm } from "@/components/forms/MoovaForms";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#111111] pb-16 pt-32 text-white md:pb-24 md:pt-40">
        <div className="absolute right-[-18%] top-24 h-[520px] w-[680px] opacity-45 md:opacity-70">
          <div className="moova-loop animate-loop" />
        </div>
        <div className="container-wide relative grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
          <div className="reveal">
            <p className="mb-4 inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-white/70">One App. Every Move.</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.03] text-balance md:text-7xl">Move better.<br /><span className="text-[#22C55E]">Live better.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">A ride-hailing prototype for Nairobi. Request a vehicle and see an indicative fare, or explore sample public transport routes as an optional extra. Live dispatch, payments, maps and driver verification are not connected.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/ride#book">Request a ride</Button>
              <Button href="/register" variant="ghost" className="border border-white/15 text-white hover:bg-white/10">Create an account</Button>
            </div>
          </div>
          <figure className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 md:min-h-[480px]">
            <Image src="/images/nairobi-city.webp" alt="Nairobi city buildings and urban greenery" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover object-[50%_60%]" />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-2 text-xs text-white">Nairobi · <a href="https://unsplash.com/photos/a-city-skyline-with-tall-buildings-in-the-background-MYtooZT15SA" target="_blank" rel="noreferrer" className="underline">Tedd M / Unsplash</a></figcaption>
          </figure>
        </div>
      </section>

      <section id="overview" className="py-16">
        <div className="container-wide">
          <SectionHeader eyebrow="Prototype capabilities" title="What you can do in Moova today." description="These are the working flows in this local prototype, with demo pricing and public-transport data clearly identified." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productHighlights.map((item) => <article key={item.title} className="rounded-2xl border border-black/10 bg-white p-5"><h2 className="font-semibold">{item.title}</h2><p className="mt-2 text-sm leading-6 text-[#6B7280]">{item.description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-wide grid items-center gap-8 rounded-3xl bg-[#111111] p-8 text-white md:grid-cols-[1fr_0.9fr] md:p-12">
          <div><p className="text-sm font-semibold text-[#22C55E]">Optional discovery</p><h2 className="mt-3 text-3xl font-semibold">Sample Nairobi public transport routes.</h2><p className="mt-3 max-w-2xl leading-7 text-white/65">The route planner is a complementary demo using illustrative stops and fares. It is not connected to matatu operators, current schedules or live availability.</p><Button href="/app" className="mt-6">Open the route planner</Button></div>
          <figure className="relative min-h-56 overflow-hidden rounded-2xl"><Image src="/images/kenya-minibus.webp" alt="A decorated Kenyan matatu in Nairobi" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover"/><figcaption className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs text-white">Photo <a href="https://www.pexels.com/photo/colorful-matatu-bus-with-football-art-in-nairobi-30661414/" target="_blank" rel="noreferrer" className="underline">MC G’Zay / Pexels</a></figcaption></figure>
        </div>
      </section>

      <section className="bg-[#F3F4F6] py-24">
        <div className="container-wide">
          <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <SectionHeader eyebrow="Moova Ride" title="Your ride. Your way." description="Choose from four prototype vehicle categories. Fare examples and arrival estimates are indicative, not live quotes." />
            <Button href="/services" variant="dark">View Services</Button>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {rideTypes.map((ride) => <RideCard key={ride.title} ride={ride} />)}
          </div>
          <div className="mt-8"><MiniFeatureStrip /></div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader eyebrow="Ride status" title="A request moves through a simple status flow." description="The prototype stores each request and reflects its server-validated status in rider and approved driver dashboards." />
            <div className="mt-8 grid gap-4">
              {[["01", "Request", "Choose a ride type and enter a distance for an indicative estimate."], ["02", "Accept", "An approved driver who is online can accept an open request."], ["03", "Update", "The assigned driver can mark the ride started and completed." ]].map(([number, title, copy]) => (
                <div key={number} className="flex gap-4 rounded-2xl border border-black/10 p-5">
                  <span className="text-xl font-semibold text-[#22C55E]">{number}</span>
                  <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-[#6B7280]">{copy}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#111111] p-8 text-white"><h3 className="text-2xl font-semibold">Prototype boundaries</h3><p className="mt-3 leading-7 text-white/70">Drivers do not receive live GPS routes, riders do not see real-time locations, and fares are not live quotes. Use demo records for testing only.</p><Button href="/safety" className="mt-6">Safety and data details</Button></div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wide">
          <SectionHeader align="center" eyebrow="Access and data controls" title="What the prototype protects today." description="Live identity checks, emergency response, payment processing and location tracking are not active services." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {currentProtections.map((feature) => <article key={feature.title} className="rounded-2xl border border-black/10 bg-white p-5"><h2 className="font-semibold">{feature.title}</h2><p className="mt-2 text-sm leading-6 text-[#6B7280]">{feature.description}</p></article>)}
          </div>
          <Button href="/for-drivers" variant="dark" className="mt-8">Driver onboarding</Button>
        </div>
      </section>

      <section id="waitlist" className="bg-[#111111] py-20 text-white">
        <div className="container-wide grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold text-[#22C55E]">Product updates</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Stay in the loop.</h2>
            <p className="mt-4 max-w-xl text-white/65">Join the local prototype waitlist for future launch updates. No app-store listing is available yet.</p>
            <div className="mt-6 max-w-xl">
              <NewsletterForm dark />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
