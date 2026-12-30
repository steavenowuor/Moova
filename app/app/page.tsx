import Link from "next/link";
import { redirect } from "next/navigation";
import { JourneyPlanner } from "@/components/forms/JourneyPlanner";
import { RideHistory } from "@/components/forms/RideDashboard";
import { currentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/ui/LogoutButton";
export const dynamic = "force-dynamic";
export const metadata = { title: "Ride Dashboard" };
export default async function MoovaAppPage() {
  const user = await currentUser();
  if (!user) redirect("/login?next=/app");
  if (user.role === "driver") redirect("/driver");
  return <main className="min-h-screen bg-[var(--background)] pt-28 pb-20"><div className="container-wide"><div className="mb-8 flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold text-[#16863d]">MOOVA RIDE</p><h1 className="mt-2 text-4xl font-semibold">Welcome, {user.name.split(" ")[0]}</h1><p className="mt-2 text-[#6B7280]">Book a ride and keep track of your trips.</p></div><div className="flex items-center gap-3"><Link href="/ride#book" className="rounded-full bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#111111]">Book a Moova Ride</Link><Link href="/profile" className="rounded-full border border-black/15 px-4 py-2 text-sm font-medium hover:border-[#22C55E]">My profile</Link><LogoutButton/></div></div><div className="grid gap-14"><RideHistory/><section><div className="mb-5"><p className="text-sm font-semibold text-[#16863d]">OPTIONAL DISCOVERY</p><h2 className="mt-1 text-2xl font-semibold">Explore Nairobi matatu routes</h2><p className="mt-1 text-sm text-[#6B7280]">Sample public transport information is a complement to Moova Ride.</p></div><JourneyPlanner name={user.name}/><p className="mt-5 text-xs leading-5 text-[#6B7280]">Demo data only: routes, fares, departures and seat availability are illustrative. Moova is not connected to matatu operators or live vehicle tracking.</p></section></div></div></main>;
}
