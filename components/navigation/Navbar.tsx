"use client";

import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { pages } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navPages = pages.filter((page) => ["/", "/about", "/app", "/services", "/for-drivers", "/safety", "/contact"].includes(page.href));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <nav className="container-wide flex items-center justify-between rounded-full border border-white/20 bg-white/85 px-4 py-2 shadow-[0_10px_40px_rgba(17,17,17,0.08)] backdrop-blur-xl">
        <Logo className="text-[#111111]" />
        <div className="hidden items-center gap-6 lg:flex">
          {navPages.map((page) => (
            <Link key={page.href} href={page.href} className="relative text-sm font-medium text-[#111111]/75 transition hover:text-[#111111] after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-[#22C55E] after:transition-all hover:after:w-full">
              {page.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="/login" className="min-h-10 px-4 py-2">Sign In</Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#111111] text-white lg:hidden"
          aria-label="Open menu"
        >
          <List size={22} weight="bold" />
        </button>
      </nav>

      <div className={`fixed inset-0 z-50 bg-[#111111] text-white transition duration-300 lg:hidden ${open ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}>
        <div className="container-wide flex h-full flex-col py-6">
          <div className="flex items-center justify-between">
            <Logo />
            <ThemeToggle />
            <button type="button" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10" aria-label="Close menu">
              <X size={22} weight="bold" />
            </button>
          </div>
          <div className="mt-10 grid gap-2">
            {navPages.map((page) => (
              <Link key={page.href} href={page.href} onClick={() => setOpen(false)} className="rounded-2xl px-2 py-4 text-3xl font-semibold transition hover:bg-white/8">
                {page.label}
              </Link>
            ))}
          </div>
          <div className="mt-auto">
            <div className="grid gap-3"><Button href="/login" className="w-full">Sign In</Button><Button href="/register" variant="ghost" className="w-full text-white">Create Account</Button></div>
          </div>
        </div>
      </div>
    </header>
  );
}
