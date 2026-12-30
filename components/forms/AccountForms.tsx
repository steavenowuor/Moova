"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Car, SteeringWheel, UserCircle } from "@phosphor-icons/react";

export function AccountForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [role, setRole] = useState<"rider" | "driver" | "user">("rider");
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    values.role = role;
    if (mode === "register" && values.password !== values.confirmPassword) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      const response = await fetch("/api/auth/" + mode, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Please try again.");
      const destination = mode === "login" && result.redirectTo ? result.redirectTo : role === "driver" ? "/driver" : "/app";
      router.push(destination); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Please try again."); }
    finally { setLoading(false); }
  }
  const input = "min-h-12 w-full rounded-xl border border-black/15 px-4 outline-none focus:border-[#22C55E] focus:ring-4 focus:ring-green-500/15";
  return <form onSubmit={onSubmit} className="grid gap-4">
    {mode === "login" && <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-semibold">How would you like to access Moova?</legend><div className="grid grid-cols-3 gap-2">{([{id:"rider",label:"Rider",text:"Book rides",Icon:Car},{id:"driver",label:"Driver",text:"Driver tools",Icon:SteeringWheel},{id:"user",label:"User",text:"Platform",Icon:UserCircle}] as const).map(item=><button key={item.id} type="button" onClick={()=>setRole(item.id)} aria-pressed={role===item.id} className={"grid min-h-24 content-center justify-items-center gap-1 rounded-xl border p-2 text-center transition "+(role===item.id?"border-[#22C55E] bg-[#22C55E]/10 text-[#16863d]":"border-black/10 hover:border-[#22C55E]/50")}><item.Icon size={22}/><span className="text-sm font-semibold">{item.label}</span><span className="text-[10px]">{item.text}</span></button>)}</div></fieldset>}
    {mode === "register" && <fieldset className="grid gap-2"><legend className="text-sm font-medium">Account type</legend><div className="flex gap-2">{(["rider","driver","user"] as const).map(item=><label key={item} className="flex items-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-sm capitalize"><input type="radio" name="role" value={item} checked={role===item} onChange={()=>setRole(item)} className="accent-[#22C55E]"/>{item}</label>)}</div>{role==="driver"&&<p className="text-xs text-[#6B7280]">Driver tools stay locked until your driver application is reviewed.</p>}</fieldset>}
    {mode === "register" && <label className="grid gap-2 text-sm font-medium">Full name<input required name="name" autoComplete="name" className={input} /></label>}
    <label className="grid gap-2 text-sm font-medium">Email address<input required name="email" type="email" autoComplete="email" className={input} /></label>
    {mode === "register" && <label className="grid gap-2 text-sm font-medium">Phone number<input required name="phone" type="tel" autoComplete="tel" className={input} /></label>}
    <label className="grid gap-2 text-sm font-medium">Password<div className="flex gap-2"><input required name="password" minLength={mode === "register" ? 10 : 1} type={visible ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} className={input} /><button type="button" onClick={() => setVisible(!visible)} className="rounded-xl border px-3">{visible ? "Hide" : "Show"}</button></div></label>
    {mode === "register" ? <>
      <label className="grid gap-2 text-sm font-medium">Confirm password<input required name="confirmPassword" type={visible ? "text" : "password"} className={input} /></label>
      <label className="flex items-start gap-2 text-sm text-[#6B7280]"><input required name="acceptTerms" type="checkbox" value="true" className="mt-1 accent-[#22C55E]" /><span>I accept the <a href="/terms" className="underline">prototype terms</a> and <a href="/privacy" className="underline">privacy notice</a>.</span></label>
      <p className="text-xs text-[#6B7280]">Use at least 10 characters, with a letter and a number.</p>
    </> : <p className="text-xs text-[#6B7280]">Sessions last up to 14 days. Password reset is not enabled.</p>}
    {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <button disabled={loading} className="min-h-12 rounded-full bg-[#22C55E] px-5 font-semibold text-[#111111] disabled:opacity-60">{loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}</button>
  </form>;
}
