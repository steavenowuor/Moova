import { Star } from "@phosphor-icons/react/dist/ssr";

export function TestimonialCard({ testimonial }: { testimonial: { quote: string; name: string; city: string; rating: number } }) {
  return (
    <article className="rounded-[24px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(17,17,17,0.05)]">
      <div className="flex gap-1 text-[#22C55E]">
        {Array.from({ length: testimonial.rating }).map((_, index) => <Star key={index} size={16} weight="fill" />)}
      </div>
      <p className="mt-5 text-base leading-7 text-[#111111]">"{testimonial.quote}"</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#22C55E] to-[#2563EB]" />
        <div>
          <p className="text-sm font-semibold text-[#111111]">{testimonial.name}</p>
          <p className="text-xs text-[#6B7280]">{testimonial.city}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-[#6B7280]">Prototype testimonial content.</p>
    </article>
  );
}
