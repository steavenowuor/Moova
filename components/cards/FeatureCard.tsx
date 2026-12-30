import type { Icon } from "@phosphor-icons/react";

export function FeatureCard({ title, description, icon: Icon }: { title: string; description: string; icon: Icon }) {
  return (
    <article className="rounded-[24px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(17,17,17,0.05)] transition hover:-translate-y-1">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#111111] text-[#22C55E]">
        <Icon size={22} weight="bold" />
      </div>
      <h3 className="text-lg font-semibold text-[#111111]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#6B7280]">{description}</p>
    </article>
  );
}
