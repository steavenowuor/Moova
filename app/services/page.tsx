import type { Metadata } from "next";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ecosystem } from "@/data/site";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <main className="pt-28">
      <section className="py-20">
        <div className="container-wide">
          <SectionHeader align="center" eyebrow="Services" title="One mobility ecosystem, starting with Moova Ride." description="The broader Moova platform is presented as a roadmap. Coming Soon labels should remain until services are officially launched." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((service) => <FeatureCard key={service.title} title={`${service.title} · ${service.status}`} description={service.description} icon={service.icon} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
