"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => {
      const active = localStorage.getItem("moova-theme") === "dark";
      document.documentElement.dataset.theme = active ? "dark" : "light";
      setDark(active);
    };
    sync();
    window.addEventListener("moova-theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("moova-theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  function toggle() {
    const next = document.documentElement.dataset.theme !== "dark";
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("moova-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("moova-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border transition hover:border-[#22C55E]/50 focus:outline-none focus:ring-4 focus:ring-green-500/25"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
    </button>
  );
}
