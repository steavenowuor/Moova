"use client";

import { useCallback, useEffect, useState } from "react";

type Ride = {
  id: string;
  pickup: string;
  destination: string;
  rideType: string;
  distanceKm: number;
  estimateKes: number;
  status: "requested" | "matched" | "in_progress" | "completed" | "cancelled";
  driverName?: string;
  createdAt: string;
};

type RiderResult = { ok: boolean; bookings?: Ride[]; error?: string };
type DriverResult = { ok: boolean; available?: Ride[]; trips?: Ride[]; availableForWork?: boolean; error?: string };

const statusLabels: Record<Ride["status"], string> = {
  requested: "Finding a driver",
  matched: "Driver accepted",
  in_progress: "Ride in progress",
  completed: "Completed",
  cancelled: "Cancelled"
};

async function sendAction(id: string, action: string) {
  const response = await fetch(`/api/rides/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "That ride action could not be completed.");
}

function RideRow({ ride, onCancel, busy }: { ride: Ride; onCancel?: (id: string) => void; busy: boolean }) {
  return (
    <article className="grid gap-3 rounded-2xl border border-black/10 bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold">{ride.pickup} to {ride.destination}</h3>
          <span className="rounded-full bg-[#22C55E]/15 px-3 py-1 text-xs font-semibold text-[#16863d]">{statusLabels[ride.status]}</span>
        </div>
        <p className="mt-1 text-sm text-[#6B7280]">{ride.rideType} · KES {ride.estimateKes}{ride.driverName ? ` · Driver ${ride.driverName}` : ""}</p>
        <p className="mt-1 text-xs text-[#6B7280]">{new Date(ride.createdAt).toLocaleString()}</p>
      </div>
      {onCancel && (ride.status === "requested" || ride.status === "matched") && (
        <button type="button" disabled={busy} onClick={() => onCancel(ride.id)} className="min-h-10 rounded-full border border-black/15 px-4 text-sm font-medium hover:border-red-500 hover:text-red-700 disabled:opacity-50">Cancel ride</button>
      )}
    </article>
  );
}

export function RideHistory() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setBusy(true);
    try {
      const response = await fetch("/api/rides", { cache: "no-store" });
      const data: RiderResult = await response.json();
      if (!response.ok) throw new Error(data.error || "Ride history could not be loaded.");
      setRides(data.bookings ?? []);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ride history could not be loaded.");
    } finally {
      setBusy(false);
    }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  async function cancel(id: string) {
    setBusy(true);
    try {
      await sendAction(id, "cancel");
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ride could not be cancelled.");
      setBusy(false);
    }
  }

  return (
    <section aria-busy={busy}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <div><h2 className="text-2xl font-semibold">Your rides</h2><p className="mt-1 text-sm text-[#6B7280]">Current requests and past trips.</p></div>
        <button type="button" onClick={() => void refresh()} disabled={busy} aria-label="Refresh rides" className="min-h-10 rounded-full border border-black/15 px-4 text-sm font-medium disabled:opacity-50">Refresh</button>
      </div>
      {error && <p role="alert" className="mb-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {busy && rides.length === 0 ? <p className="rounded-2xl bg-[#F3F4F6] p-5 text-sm text-[#6B7280]">Loading your rides…</p> : rides.length === 0 ? <p className="rounded-2xl bg-[#F3F4F6] p-5 text-sm text-[#6B7280]">No rides yet. Book your first Moova ride to see it here.</p> : <div className="grid gap-3">{rides.map((ride) => <RideRow key={ride.id} ride={ride} onCancel={cancel} busy={busy} />)}</div>}
    </section>
  );
}

export function DriverRideDashboard({ availableForWork: initialAvailable }: { availableForWork: boolean }) {
  const [available, setAvailable] = useState(initialAvailable);
  const [openRides, setOpenRides] = useState<Ride[]>([]);
  const [trips, setTrips] = useState<Ride[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setBusy(true);
    try {
      const response = await fetch("/api/rides", { cache: "no-store" });
      const data: DriverResult = await response.json();
      if (!response.ok) throw new Error(data.error || "Driver trips could not be loaded.");
      setAvailable(Boolean(data.availableForWork));
      setOpenRides(data.available ?? []);
      setTrips(data.trips ?? []);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Driver trips could not be loaded.");
    } finally {
      setBusy(false);
    }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  async function setAvailability(next: boolean) {
    setBusy(true);
    try {
      const response = await fetch("/api/drivers", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ available: next }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Availability could not be changed.");
      setAvailable(next);
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Availability could not be changed.");
      setBusy(false);
    }
  }

  async function act(id: string, action: string) {
    setBusy(true);
    try {
      await sendAction(id, action);
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "That ride action could not be completed.");
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-8" aria-busy={busy}>
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-5">
        <div><h2 className="text-xl font-semibold">Driver availability</h2><p className="mt-1 text-sm text-[#6B7280]">{available ? "You can receive new ride requests." : "You will not receive new requests while unavailable."}</p></div>
        <button type="button" aria-pressed={available} disabled={busy} onClick={() => void setAvailability(!available)} className="min-h-11 rounded-full bg-[#22C55E] px-5 font-semibold text-[#111111] disabled:opacity-50">{available ? "Go offline" : "Go online"}</button>
      </section>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <section>
        <div className="mb-4 flex items-center justify-between"><div><h2 className="text-2xl font-semibold">Ride requests</h2><p className="mt-1 text-sm text-[#6B7280]">Requests are demo trips from Moova riders.</p></div><button type="button" onClick={() => void refresh()} disabled={busy} className="rounded-full border border-black/15 px-4 py-2 text-sm disabled:opacity-50">Refresh</button></div>
        {openRides.length === 0 ? <p className="rounded-2xl bg-[#F3F4F6] p-5 text-sm text-[#6B7280]">{available ? "No new requests right now." : "Go online to see incoming requests."}</p> : <div className="grid gap-3">{openRides.map((ride) => <article key={ride.id} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-center"><div><h3 className="font-semibold">{ride.pickup} to {ride.destination}</h3><p className="mt-1 text-sm text-[#6B7280]">{ride.rideType} · {ride.distanceKm} km · KES {ride.estimateKes}</p></div><div className="flex gap-2"><button type="button" disabled={busy} onClick={() => void act(ride.id, "reject")} className="min-h-10 rounded-full border border-black/15 px-4 text-sm disabled:opacity-50">Decline</button><button type="button" disabled={busy} onClick={() => void act(ride.id, "accept")} className="min-h-10 rounded-full bg-[#22C55E] px-4 text-sm font-semibold text-[#111111] disabled:opacity-50">Accept</button></div></article>)}</div>}
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Your trips</h2>
        {trips.length === 0 ? <p className="rounded-2xl bg-[#F3F4F6] p-5 text-sm text-[#6B7280]">Accepted rides and completed trips will appear here.</p> : <div className="grid gap-3">{trips.map((ride) => <article key={ride.id} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-center"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{ride.pickup} to {ride.destination}</h3><span className="rounded-full bg-[#22C55E]/15 px-3 py-1 text-xs font-semibold text-[#16863d]">{statusLabels[ride.status]}</span></div><p className="mt-1 text-sm text-[#6B7280]">{ride.rideType} · KES {ride.estimateKes}</p></div>{ride.status === "matched" ? <button type="button" disabled={busy} onClick={() => void act(ride.id, "start")} className="min-h-10 rounded-full bg-[#22C55E] px-4 text-sm font-semibold text-[#111111] disabled:opacity-50">Start ride</button> : ride.status === "in_progress" ? <button type="button" disabled={busy} onClick={() => void act(ride.id, "complete")} className="min-h-10 rounded-full bg-[#22C55E] px-4 text-sm font-semibold text-[#111111] disabled:opacity-50">Complete ride</button> : null}</article>)}</div>}
      </section>
    </div>
  );
}
