import { Car, CreditCard, MapPin, NavigationArrow, ShieldCheck, Star, TrendUp } from "@phosphor-icons/react/dist/ssr";

export function PhoneMockup({ variant = "rider" }: { variant?: "rider" | "driver" }) {
  const driver = variant === "driver";
  return (
    <div className="relative mx-auto w-full max-w-[330px] rounded-[44px] border-[10px] border-[#0a0a0a] bg-[#111111] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
      <div className="absolute left-1/2 top-2 h-5 w-28 -translate-x-1/2 rounded-full bg-[#050505]" />
      <div className="overflow-hidden rounded-[32px] bg-white">
        <div className="flex items-center justify-between bg-[#111111] px-5 py-4 text-white">
          <span className="font-semibold">mo<span className="text-[#22C55E]">o</span>va</span>
          <span className="h-7 w-7 rounded-full border border-white/20" />
        </div>
        {driver ? <DriverScreen /> : <RiderScreen />}
      </div>
    </div>
  );
}

function RiderScreen() {
  return (
    <div className="p-4">
      <div className="rounded-3xl bg-[#111111] p-4 text-white">
        <div className="mb-3 rounded-2xl bg-white px-4 py-3 text-sm text-[#111111]">Where to?</div>
        <div className="relative h-56 overflow-hidden rounded-2xl grid-map loop-route">
          <div className="driver-dot absolute h-5 w-5 rounded-full border-4 border-white bg-[#22C55E]" />
          <MapPin className="absolute left-[18%] top-[58%] text-[#22C55E]" size={26} weight="fill" />
          <NavigationArrow className="absolute right-[18%] top-[20%] text-[#22C55E]" size={26} weight="fill" />
        </div>
      </div>
      <div className="mt-4 grid gap-3">
        {["Economy - 3 min", "Comfort - 5 min", "Moto - 2 min"].map((item, index) => (
          <div key={item} className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${index === 0 ? "border-[#22C55E] bg-[#22C55E]/8" : "border-black/10"}`}>
            <span className="text-sm font-medium text-[#111111]">{item}</span>
            <span className="text-sm text-[#6B7280]">KES {index === 0 ? "240" : index === 1 ? "390" : "120"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DriverScreen() {
  return (
    <div className="p-5">
      <p className="text-sm text-[#6B7280]">Today's earnings</p>
      <h3 className="mt-1 text-4xl font-semibold text-[#111111]">KES 4,850</h3>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {[["Trips", "18"], ["Rating", "4.92"], ["Online", "7h 24m"]].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-[#F3F4F6] p-3 text-center">
            <p className="text-lg font-semibold text-[#111111]">{value}</p>
            <p className="text-[11px] text-[#6B7280]">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 h-28 rounded-3xl bg-[#111111] p-4">
        <div className="flex h-full items-end gap-2">
          {[28, 52, 36, 72, 58, 90, 68].map((height, index) => (
            <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-full bg-[#22C55E]" />
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-3 text-sm">
        <div className="flex items-center justify-between rounded-2xl border border-black/10 p-3"><span>Incentives</span><TrendUp size={18} /></div>
        <div className="flex items-center justify-between rounded-2xl border border-black/10 p-3"><span>Performance</span><Star size={18} /></div>
      </div>
    </div>
  );
}

export function MapMockup({ pickup = false }: { pickup?: boolean }) {
  return (
    <div className="relative min-h-[430px] overflow-hidden rounded-[32px] bg-[#111111] p-6 text-white shadow-[0_30px_100px_rgba(0,0,0,0.2)]">
      <div className="absolute inset-0 grid-map opacity-80" />
      <div className="absolute inset-x-8 top-1/2 h-2 -translate-y-1/2 rotate-[-18deg] rounded-full bg-[#22C55E]" />
      <div className="absolute left-[18%] top-[62%] h-6 w-6 rounded-full border-4 border-white bg-[#22C55E]" />
      <div className="driver-dot absolute h-6 w-6 rounded-full border-4 border-white bg-[#2563EB]" />
      <div className="absolute right-[18%] top-[23%] h-6 w-6 rounded-full border-4 border-white bg-[#22C55E]" />
      {pickup ? (
        <div className="absolute left-6 top-6 max-w-[280px] rounded-3xl bg-white p-5 text-[#111111] shadow-xl">
          <p className="text-sm font-semibold text-[#22C55E]">Recommended Pickup Point</p>
          <h3 className="mt-2 text-xl font-semibold">Terminal 1A · Ride-Hailing Zone</h3>
          <p className="mt-2 text-sm text-[#6B7280]">2 min walk · Driver approach: ~3 min</p>
        </div>
      ) : (
        <div className="absolute bottom-6 left-6 right-6 grid gap-3 rounded-3xl bg-white p-5 text-[#111111] shadow-xl md:grid-cols-3">
          <div><p className="text-xs text-[#6B7280]">Driver</p><p className="font-semibold">Daniel O. · 4.92</p></div>
          <div><p className="text-xs text-[#6B7280]">Vehicle</p><p className="font-semibold">Toyota Axio · KDA 482M</p></div>
          <div><p className="text-xs text-[#6B7280]">ETA</p><p className="font-semibold text-[#22C55E]">3 min</p></div>
        </div>
      )}
    </div>
  );
}

export function MiniFeatureStrip() {
  const items = [
    ["Ride estimate", "Uses the distance entered in the request form", Car],
    ["Saved request", "New requests are recorded with a status", MapPin],
    ["Driver review", "Operations approval is required before driver tools unlock", ShieldCheck],
    ["Route planner", "Public transport listings are illustrative sample data", CreditCard]
  ] as const;
  return (
    <div className="grid gap-4 rounded-[28px] bg-[#111111] p-5 text-white sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text, Icon]) => (
        <div key={title} className="rounded-2xl p-4">
          <Icon size={24} className="text-[#22C55E]" weight="bold" />
          <h3 className="mt-4 font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-white/60">{text}</p>
        </div>
      ))}
    </div>
  );
}

export function LoopShowcase() {
  return (
    <section className="bg-[#111111] py-24 text-white">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold text-[#22C55E]">Moova Loop</p>
          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">One shape. Every move.</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/65">The Loop represents movement, connection, progress, continuity and possibility. It becomes a route, a progress signal, a ride button and a quiet reminder that Moova connects people to opportunity.</p>
        </div>
        <div className="relative min-h-[360px]">
          <div className="absolute inset-8 moova-loop animate-loop" />
          <div className="absolute left-10 top-8 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#111111]">Route</div>
          <div className="absolute right-8 top-24 rounded-full bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#111111]">Progress</div>
          <div className="absolute bottom-16 left-20 rounded-full border border-white/20 px-4 py-2 text-sm">Loading</div>
          <div className="absolute bottom-8 right-14 rounded-full bg-white/10 px-4 py-2 text-sm">Navigation</div>
        </div>
      </div>
    </section>
  );
}
