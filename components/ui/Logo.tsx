import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 font-bold tracking-normal", className)} aria-label="Moova home">
      <span className="text-xl">mo<span className="text-[#22C55E]">o</span>va</span>
      <span className="relative h-5 w-8" aria-hidden>
        <span className="absolute inset-0 rounded-[50%] border-[3px] border-[#22C55E] rotate-[-28deg]" />
      </span>
    </Link>
  );
}
