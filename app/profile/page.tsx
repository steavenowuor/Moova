import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { ProfileForm } from "@/components/forms/ProfileForm";
export const metadata = { title: "My Profile" };
export const dynamic = "force-dynamic";
export default async function ProfilePage(){
  const user=await currentUser(); if(!user) redirect("/login");
  return <main className="min-h-screen bg-[#fbfcfb] pt-32 pb-20"><div className="container-wide"><Link href="/app" className="text-sm font-medium text-[#16863d]">Back to journey planner</Link><h1 className="mb-2 mt-4 text-4xl font-semibold">Your profile</h1><p className="mb-8 text-[#6B7280]">Manage your account information and password.</p><ProfileForm user={user}/></div></main>;
}
