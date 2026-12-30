import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { AccountForm } from "@/components/forms/AccountForms";
import { currentUser } from "@/lib/auth";
export const metadata = { title: "Sign In" };
export default async function LoginPage() {
  if (await currentUser()) redirect("/app");
  return <main className="auth-page min-h-[80vh] px-4 pt-32 pb-20"><section className="auth-shell mx-auto grid max-w-5xl overflow-hidden rounded-3xl shadow-xl md:grid-cols-2"><div className="auth-photo flex min-h-72 flex-col justify-end p-8 text-white md:min-h-[650px] md:p-12"><Image src="/images/nairobi-city.webp" alt="Nairobi city buildings and urban greenery" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="-z-10 object-cover"/><div className="absolute inset-0 -z-10 bg-black/45"/><p className="text-sm font-semibold text-[#22C55E]">MOOVA MOBILITY</p><h1 className="mt-4 text-4xl font-semibold">Welcome back.</h1><p className="mt-3 max-w-sm leading-7 text-white/85">Sign in to review your ride requests or access your driver account.</p><a href="https://unsplash.com/photos/a-city-skyline-with-tall-buildings-in-the-background-MYtooZT15SA" target="_blank" rel="noreferrer" className="mt-5 text-xs text-white/70 underline">Photo: Tedd M / Unsplash</a></div><div className="auth-form p-7 md:p-12"><h2 className="mb-2 text-2xl font-semibold">Sign in to Moova</h2><p className="mb-6 text-sm text-[#6B7280]">Choose your account access, then enter your details.</p><AccountForm mode="login"/><p className="mt-6 text-sm text-[#6B7280]">New to Moova? <Link className="font-semibold text-[#16863d]" href="/register">Create account</Link></p><p className="mt-5 text-xs text-[#6B7280]">Password reset is not enabled in this prototype.</p></div></section></main>;
}
