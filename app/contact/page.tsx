import type { Metadata } from "next";
import { Buildings, Handshake, Newspaper, PresentationChart, SteeringWheel } from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/forms/MoovaForms";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const channels = [
    ["General inquiries", Buildings],
    ["Partnerships", Handshake],
    ["Investor relations", PresentationChart],
    ["Driver support", SteeringWheel],
    ["Media", Newspaper]
  ] as const;

  return (
    <main className="pt-28">
      <section className="py-20">
        <div className="container-wide grid gap-12 lg:grid-cols-[0.85fr_1fr]">
          <div>
            <SectionHeader eyebrow="Contact" title="Talk to the right Moova team." description="Use this prototype form for general inquiries, partnerships, investor relations, driver support and media requests. Real contact routing can be connected later." />
            <div className="mt-8 grid gap-3">
              {channels.map(([label, Icon]) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl border border-black/10 p-4">
                  <Icon size={22} className="text-[#22C55E]" weight="bold" />
                  <span className="font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
