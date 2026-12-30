import { Check } from "@phosphor-icons/react/dist/ssr";
import { genericPageContent } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function StandardPage({ slug }: { slug: keyof typeof genericPageContent }) {
  const page = genericPageContent[slug];
  const Icon = page.icon;

  return (
    <main className="pt-28">
      <section className="overflow-hidden py-20">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-[#22C55E]/12 px-4 py-2 text-sm font-semibold text-[#16A34A]">{page.eyebrow}</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-balance md:text-7xl">{page.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B7280]">{page.description}</p>
            <Button href={slug === "for-drivers" ? "/contact" : slug === "investors" ? "/contact" : "/ride"} className="mt-8">{page.cta}</Button>
          </div>
          <div className="relative">
            <div className="absolute inset-6 moova-loop opacity-20" />
            <div className="relative rounded-[36px] bg-[#111111] p-8 text-white shadow-[0_30px_100px_rgba(0,0,0,0.2)]">
              <Icon size={54} className="text-[#22C55E]" weight="bold" />
              <div className="mt-10 grid gap-4">
                {page.points.map((point) => (
                  <p key={point} className="flex items-center gap-3 text-white/75"><Check size={18} className="text-[#22C55E]" weight="bold" />{point}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#F3F4F6] py-20">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <div><SectionHeader eyebrow="Prototype scope" title="A clear view of what's available." description="This experience uses local records for requests and account workflows. It does not connect to a live fleet, mapping service, payment provider, operator or staffed support team."/><p className="mt-6 text-sm text-[#6B7280]">Details and availability may change as the prototype is developed.</p></div>
          <div className="rounded-2xl border border-black/10 bg-white p-8"><p className="text-sm font-semibold text-[#16A34A]">Moova prototype</p><p className="mt-3 text-2xl font-semibold">Ride-hailing first.</p><p className="mt-3 leading-7 text-[#6B7280]">Sample public transport discovery is an optional, separate feature.</p><Button href="/ride" className="mt-6">Explore ride requests</Button></div>
        </div>
      </section>
    </main>
  );
}
