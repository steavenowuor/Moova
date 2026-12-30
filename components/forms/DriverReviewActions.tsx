"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function DriverReviewActions({ applicationId, status }: { applicationId: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function review(action: "approve" | "reject") {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/operations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, action })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Application could not be reviewed.");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Application could not be reviewed.");
    } finally {
      setBusy(false);
    }
  }

  if (status === "approved" || status === "rejected") {
    return <span className="text-xs font-semibold capitalize text-[#6B7280]">{status}</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {error && <p role="alert" className="w-full text-xs text-red-700">{error}</p>}
      <button type="button" disabled={busy} onClick={() => void review("reject")} className="min-h-9 rounded-full border border-black/15 px-3 text-xs font-medium disabled:opacity-50">Reject</button>
      <button type="button" disabled={busy} onClick={() => void review("approve")} className="min-h-9 rounded-full bg-[#22C55E] px-3 text-xs font-semibold text-[#111111] disabled:opacity-50">Approve</button>
    </div>
  );
}
