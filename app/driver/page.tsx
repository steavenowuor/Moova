import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/ui/LogoutButton";
import { DriverRideDashboard } from "@/components/forms/RideDashboard";
export const dynamic = "force-dynamic";
export default async function DriverHome(){
 const user=await currentUser(); if(!user) redirect("/login"); if(user.role!=="driver") redirect("/app");
 return <main className="min-h-screen bg-[var(--background)] pt-32 pb-20"><div className="container-wide"><div className="mb-8 flex justify-between"><div><p className="text-sm font-semibold text-[#16A34A]">DRIVER ACCESS</p><h1 className="mt-2 text-4xl font-semibold">Welcome, {user.name}</h1></div><LogoutButton/></div>{user.driverApproved?<DriverRideDashboard availableForWork={Boolean(user.driverAvailable)}/>:<section className="grid gap-6 rounded-3xl bg-[#111111] p-8 text-white md:grid-cols-[1fr_auto] md:items-center"><div><h2 className="text-3xl font-semibold">Driver application review</h2><p className="mt-3 max-w-2xl leading-7 text-white/70">Apply from this signed-in driver account. Driver tools unlock after approval by a configured operations administrator.</p></div><Link href="/for-drivers#apply" className="rounded-full bg-[#22C55E] px-5 py-3 text-center font-semibold text-[#111111]">Continue application</Link></section>}</div></main>;
}
