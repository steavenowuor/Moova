import Image from "next/image";

export function BlogCard({ post }: { post: { title: string; category: string; date: string; read: string; image: string } }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_18px_60px_rgba(17,17,17,0.06)]">
      <div className="relative h-52">
        <Image src={post.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="p-6">
        <p className="text-sm font-semibold text-[#22C55E]">{post.category}</p>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-[#111111]">{post.title}</h3>
        <p className="mt-4 text-sm text-[#6B7280]">{post.date} - {post.read}</p>
      </div>
    </article>
  );
}
