"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function LogoutButton(){
  const router=useRouter();
  const [busy,setBusy]=useState(false),[error,setError]=useState("");
  async function logout(){
    setBusy(true); setError("");
    try { const response=await fetch("/api/auth/logout",{method:"POST"}); if(!response.ok) throw new Error("Sign out failed. Please try again."); router.push("/"); router.refresh(); }
    catch { setError("Sign out failed. Please try again."); setBusy(false); }
  }
  return <span className="inline-flex flex-col items-start gap-1"><button type="button" onClick={()=>void logout()} disabled={busy} className="rounded-full bg-[#111111] px-4 py-2 text-sm font-medium text-white hover:bg-[#333] disabled:opacity-60">{busy?"Signing out...":"Sign out"}</button>{error&&<span role="alert" className="text-xs text-red-700">{error}</span>}</span>;
}
