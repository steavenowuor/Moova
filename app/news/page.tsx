import type { Metadata } from "next";
import { GuideCard } from "@/components/cards/GuideCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { platformGuide } from "@/data/site";

export const metadata: Metadata = { title: "Platform Guide" };

export default function NewsPage() {
  return (
    <main className="pt-28">
      <section className="py-20">
        <div className="container-wide">
          <SectionHeader align="center" eyebrow="Platform Guide" title="What the Moova prototype does." description="A factual overview of the current rider, driver and sample route workflows. Pricing and route listings remain illustrative." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {platformGuide.map((guide) => <GuideCard key={guide.title} guide={guide} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
