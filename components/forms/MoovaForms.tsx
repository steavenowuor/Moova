"use client";

import { useState } from "react";

type ApiState = {
  loading: boolean;
  message: string;
  error: string;
  data?: Record<string, unknown>;
};

const initialState: ApiState = { loading: false, message: "", error: "" };

async function submitJson(endpoint: string, form: HTMLFormElement) {
  const values = Object.fromEntries(new FormData(form).entries());
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values)
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Something went wrong.");
  }
  return result;
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  placeholder
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[#111111]">
      {label}
      <input
        name={name}
        required={required}
        type={type}
        placeholder={placeholder}
        className="min-h-12 rounded-2xl border border-black/10 px-4 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-green-500/15"
      />
    </label>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-[#111111]">
      {label}
      <select name={name} className="min-h-12 rounded-2xl border border-black/10 px-4 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-green-500/15">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Status({ state }: { state: ApiState }) {
  if (!state.message && !state.error) return null;
  return (
    <div className={`rounded-2xl px-4 py-3 text-sm ${state.error ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`} role="status">
      {state.error || state.message}
    </div>
  );
}

export function ContactForm() {
  const [state, setState] = useState<ApiState>(initialState);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ loading: true, message: "", error: "" });
    try {
      const result = await submitJson("/api/contact", event.currentTarget);
      event.currentTarget.reset();
      setState({ loading: false, message: `Message saved to the local prototype inbox. Reference: ${result.contact.id}`, error: "" });
    } catch (error) {
      setState({ loading: false, message: "", error: error instanceof Error ? error.message : "Unable to send message." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)]">
      <Field label="Name" name="name" />
      <Field label="Email" name="email" type="email" />
      <Field label="Company" name="company" required={false} />
      <Field label="Subject" name="subject" />
      <label className="grid gap-2 text-sm font-medium text-[#111111]">
        Message
        <textarea name="message" required rows={5} className="rounded-2xl border border-black/10 px-4 py-3 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-green-500/15" />
      </label>
      <Status state={state} />
      <button disabled={state.loading} type="submit" className="min-h-12 rounded-full bg-[#22C55E] px-5 font-semibold text-[#111111] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
        {state.loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

export function RideBookingForm() {
  const [state, setState] = useState<ApiState>(initialState);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ loading: true, message: "", error: "" });
    try {
      const result = await submitJson("/api/rides", event.currentTarget);
      const booking = result.booking;
      setState({
        loading: false,
        message: `Ride request saved: ${booking.rideType}, indicative estimate KES ${booking.estimateKes}, sample arrival estimate ${booking.etaMinutes} min. Reference: ${booking.id}`,
        error: "",
        data: booking
      });
    } catch (error) {
      setState({ loading: false, message: "", error: error instanceof Error ? error.message : "Unable to request ride." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)]">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Your name" name="riderName" placeholder="Amina Otieno" />
        <Field label="Phone" name="phone" placeholder="+254..." />
        <Field label="Pickup" name="pickup" placeholder="Westlands" />
        <Field label="Destination" name="destination" placeholder="JKIA Terminal 1A" />
        <SelectField label="Ride type" name="rideType" options={["Economy", "Comfort", "XL", "Moto"]} />
        <Field label="Passengers" name="passengers" type="number" placeholder="1" />
        <Field label="Estimated distance (km)" name="distanceKm" type="number" placeholder="8" />
      </div>
      <Status state={state} />
      <button disabled={state.loading} type="submit" className="min-h-12 rounded-full bg-[#22C55E] px-5 font-semibold text-[#111111] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
        {state.loading ? "Requesting..." : "Request Ride"}
      </button>
    </form>
  );
}

export function DriverApplicationForm({ user }: { user: { name: string; email: string; phone: string } }) {
  const [state, setState] = useState<ApiState>(initialState);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ loading: true, message: "", error: "" });
    try {
      const result = await submitJson("/api/drivers", event.currentTarget);
      event.currentTarget.reset();
      setState({ loading: false, message: `Application received. Reference: ${result.application.id}`, error: "" });
    } catch (error) {
      setState({ loading: false, message: "", error: error instanceof Error ? error.message : "Unable to submit application." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)]">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-[#111111]">Full name<input value={user.name} readOnly className="min-h-12 rounded-2xl border border-black/10 bg-[#F3F4F6] px-4" /></label>
        <label className="grid gap-2 text-sm font-medium text-[#111111]">Account email<input value={user.email} readOnly className="min-h-12 rounded-2xl border border-black/10 bg-[#F3F4F6] px-4" /></label>
        <label className="grid gap-2 text-sm font-medium text-[#111111]">Account phone<input value={user.phone} readOnly className="min-h-12 rounded-2xl border border-black/10 bg-[#F3F4F6] px-4" /></label>
        <Field label="City" name="city" placeholder="Nairobi" />
        <SelectField label="Vehicle type" name="vehicleType" options={["Car", "Motorbike", "Van / XL", "TukTuk", "No vehicle yet"]} />
      </div>
      <label className="grid gap-2 text-sm font-medium text-[#111111]">
        Driving experience
        <textarea name="experience" required rows={4} placeholder="Tell us about your vehicle, driving history and availability." className="rounded-2xl border border-black/10 px-4 py-3 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-green-500/15" />
      </label>
      <Status state={state} />
      <button disabled={state.loading} type="submit" className="min-h-12 rounded-full bg-[#22C55E] px-5 font-semibold text-[#111111] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
        {state.loading ? "Submitting..." : "Apply to Drive"}
      </button>
    </form>
  );
}

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<ApiState>(initialState);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ loading: true, message: "", error: "" });
    try {
      const result = await submitJson("/api/newsletter", event.currentTarget);
      event.currentTarget.reset();
      setState({ loading: false, message: `Saved to the local prototype waitlist: ${result.signup.email}`, error: "" });
    } catch (error) {
      setState({ loading: false, message: "", error: error instanceof Error ? error.message : "Unable to join waitlist." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-[1fr_auto]">
      <input name="email" required type="email" placeholder="Email address" className={`min-h-12 rounded-full border px-5 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-green-500/15 ${dark ? "border-white/15 bg-white/10 text-white placeholder:text-white/50" : "border-black/10 bg-white text-[#111111]"}`} />
      <input name="interest" type="hidden" value="Moova launch updates" />
      <button disabled={state.loading} type="submit" className="min-h-12 rounded-full bg-[#22C55E] px-6 font-semibold text-[#111111] transition hover:-translate-y-0.5 disabled:opacity-60">
        {state.loading ? "Joining..." : "Join Waitlist"}
      </button>
      <div className="sm:col-span-2"><Status state={state} /></div>
    </form>
  );
}
