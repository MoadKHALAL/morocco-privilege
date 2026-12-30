"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { checkoutAirports, price, sold } from "@/lib/checkout";
import { airports, euro, packages } from "@/lib/site";

/** Quick start "boarding pass": collects the basics and hands them to the checkout at /book/. */
export function BookingPass({ airport = "fast-track-marrakech" }: { airport?: string }) {
  const router = useRouter();
  const [f, setF] = useState({ airport: airports.find((a) => a.slug === airport)?.code ?? "RAK", pack: "premium", adults: 1, date: "", flight: "" });
  const at = checkoutAirports.find((a) => a.code === f.airport)!;
  const pack = sold(f.pack, f.airport) ? f.pack : "premium";
  const total = price({ packageId: pack, airport: f.airport, adults: f.adults, children: 0, infants: 0, vehicle: "", excursions: [] }).total;

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/book/?${new URLSearchParams({ airport: f.airport, package: pack, adults: String(f.adults), date: f.date, flight: f.flight })}`);
  };
  const field = (text: string, control: React.ReactNode, wide = false) => (
    <label className={`block text-sm font-semibold ${wide ? "sm:col-span-2" : ""}`}><span className="mb-1.5 block">{text}</span>{control}</label>
  );

  return (
    <form onSubmit={go} className="rounded-3xl bg-card p-6 text-ink shadow-2xl shadow-ink/20 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {field("Airport", <select className="field" value={f.airport} onChange={(e) => setF({ ...f, airport: e.target.value })}>{checkoutAirports.map((a) => <option key={a.code} value={a.code}>{a.city} ({a.code})</option>)}</select>)}
        {field("Passengers (2 and over)", <input className="field" type="number" inputMode="numeric" min={1} max={30} value={f.adults} onChange={(e) => setF({ ...f, adults: Math.max(1, Number(e.target.value) || 1) })} />)}
        {field("Package", <select className="field" value={pack} onChange={(e) => setF({ ...f, pack: e.target.value })}>{packages.filter((p) => sold(p.id, f.airport)).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>, true)}
        {field("Flight date", <input className="field" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />)}
        {field("Flight number", <input className="field" value={f.flight} onChange={(e) => setF({ ...f, flight: e.target.value })} placeholder="AT 787" autoCapitalize="characters" />)}
      </div>
      <div className="perf mt-8 pt-6" style={{ "--pass-bg": "var(--color-paper)" } as React.CSSProperties}>
        <div className="flex flex-wrap items-end justify-between gap-4" aria-live="polite">
          <p className="num font-display text-4xl font-bold">{at.code}</p>
          <p className="num text-right"><span className="block text-sm text-muted">excl. tax</span><span className="font-display text-4xl font-bold">{euro(total)}</span></p>
        </div>
        <button type="submit" className="btn btn-signal mt-5 w-full">Continue to checkout</button>
        <p className="mt-2 text-center text-sm text-muted">Book at least 48 hours before your flight.</p>
      </div>
    </form>
  );
}
