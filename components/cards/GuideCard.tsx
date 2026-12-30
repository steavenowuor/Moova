import Image from "next/image";

type Guide = {
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  photoCredit: string;
  photoUrl: string;
};

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="relative h-52">
        <Image src={guide.image} alt={guide.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold text-[#16863d]">{guide.category}</p>
        <h2 className="mt-2 text-lg font-semibold">{guide.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#6B7280]">{guide.description}</p>
        <a className="mt-4 inline-block text-xs text-[#6B7280] underline" href={guide.photoUrl} target="_blank" rel="noreferrer">Photo: {guide.photoCredit}</a>
      </div>
    </article>
  );
}
