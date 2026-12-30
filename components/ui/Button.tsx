import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

export function Button({ href, children, variant = "primary", className, type = "button" }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-4 focus:ring-green-500/25 active:scale-[0.98]",
    variant === "primary" && "bg-[#22C55E] text-[#111111] shadow-[0_14px_30px_rgba(34,197,94,0.28)] hover:-translate-y-0.5 hover:bg-[#19b653]",
    variant === "secondary" && "border border-black/10 bg-white text-[#111111] hover:-translate-y-0.5 hover:border-[#22C55E]/50",
    variant === "dark" && "bg-[#111111] text-white hover:-translate-y-0.5",
    variant === "ghost" && "text-current hover:bg-black/5",
    className
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
        <ArrowRight size={16} weight="bold" aria-hidden />
      </Link>
    );
  }

  return (
    <button className={classes} type={type}>
      {children}
    </button>
  );
}
