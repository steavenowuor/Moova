import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { rideTypes } from "@/data/site";

type Ride = (typeof rideTypes)[number];

export function RideCard({ ride }: { ride: Ride }) {
  const Icon = ride.icon;
  return (
    <article className="group overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_18px_60px_rgba(17,17,17,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_80px_rgba(17,17,17,0.12)]">
      <div className="relative h-44 overflow-hidden bg-[#F3F4F6]">
        <Image src={ride.image} alt={`${ride.title} vehicle example; illustrative photography`} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 25vw" />
        <a href={ride.photoUrl} target="_blank" rel="noreferrer" className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-[10px] text-white">Photo: {ride.photoCredit}</a>
      </div>
      <div className="p-6">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#22C55E]/12 text-[#16A34A]">
          <Icon size={22} weight="bold" />
        </div>
        <h3 className="text-xl font-semibold text-[#111111]">{ride.title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-[#6B7280]">{ride.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3 text-xs text-[#6B7280]">
          <span>{ride.meta}</span>
          <span>Indicative estimate</span>
        </div>
        <Button href="/ride#book" variant="secondary" className="mt-6 w-full">Choose {ride.title}</Button>
      </div>
    </article>
  );
}
