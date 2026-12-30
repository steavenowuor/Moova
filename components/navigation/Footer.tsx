import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const columns = [
  { title: "Company", links: [["About", "/about"], ["Careers", "/careers"], ["Platform Guide", "/news"], ["For Businesses", "/business"]] },
  { title: "Product", links: [["Moova Ride", "/ride"], ["Driver Onboarding", "/for-drivers"], ["Sample Route Planner", "/app"]] },
  { title: "Support", links: [["Help Center", "/support"], ["Safety", "/safety"], ["Contact", "/contact"], ["Terms", "/terms"], ["Privacy", "/privacy"]] }
];

export function Footer() {
  return (
    <footer className="bg-[#080808] py-14 text-white">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr_auto]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">Moova ride-hailing prototype. Sample Nairobi public transport discovery is a separate, optional feature.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold">{column.title}</h3>
                <div className="mt-4 grid gap-3">
                  {column.links.map(([label, href]) => (
                    <Link key={label} href={href} className="text-sm text-white/60 transition hover:text-[#22C55E]">{label}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div><h3 className="text-sm font-semibold">Get started</h3><Link href="/register" className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[#22C55E] px-4 text-sm font-semibold text-[#111111]">Create account</Link><p className="mt-3 max-w-48 text-xs leading-5 text-white/55">No mobile app-store listing is available yet.</p></div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">(c) 2026 Moova Technologies Ltd. All rights reserved.</div>
      </div>
    </footer>
  );
}
