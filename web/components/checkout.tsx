"use client";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, TriangleAlert } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import countries from "@/data/phone-countries.json";
import { cars, checkoutAirports, checkoutExcursions, NOTICE_HOURS, price, sold } from "@/lib/checkout";
import { euro, packages, site } from "@/lib/site";

// Set this to a server endpoint that creates the order and returns { url } of the payment page.
const PAY = process.env.NEXT_PUBLIC_PAYMENT_ENDPOINT;
// Until then, "Checkout" opens the live WordPress checkout, which takes the payment.
const LIVE = process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "https://moroccoprivilege.ma/pre-checkout/";
const liveServices: Record<string, string> = { arrival: "fast_track_arrival", premium: "meet_assist_premium", lounge: "vip_treatement_with_loung" };

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const earliest = () => new Date(Date.now() + NOTICE_HOURS * 3600_000);

const empty = {
  packageId: "", airport: "", flightType: "international", date: "", hh: "00", mm: "00", flight: "",
  adults: 1, children: 0, infants: 0, vehicle: "", pickup: "", dropoff: "", excursions: [] as string[],
  first: "", last: "", email: "", dial: "+212", phone: "", notes: "",
};
type Form = typeof empty;

const card = (on: boolean) => `relative cursor-pointer rounded-2xl border-2 p-5 has-focus-visible:outline-3 has-focus-visible:outline-teal ${on ? "border-teal bg-teal/8" : "border-line bg-card hover:border-teal/50"}`;
const Tick = ({ on }: { on: boolean }) => (
  <span aria-hidden className={`absolute top-3 right-3 z-10 grid size-6 place-items-center rounded-full ${on ? "bg-teal text-white" : "border border-line bg-card"}`}>{on && <Check size={14} />}</span>
);

function Step({ n, title, note, children }: { n: number; title: string; note?: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-3xl border border-line bg-card p-5 sm:p-8">
      <legend className="sr-only">{title}</legend>
      <div className="mb-6 flex items-center gap-4">
        <span aria-hidden className="num grid size-11 shrink-0 place-items-center rounded-full bg-ink font-display font-bold text-paper">{pad(n)}</span>
        <h2 className="text-2xl!">{title}</h2>
        {note && <span className="ml-auto rounded-full bg-paper px-3 py-1 text-xs font-semibold text-muted">{note}</span>}
      </div>
      {children}
    </fieldset>
  );
}

const Field = ({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) => (
  <label className={`block text-sm font-semibold ${className}`}><span className="mb-1.5 block">{label}</span>{children}</label>
);

function Calendar({ value, onPick }: { value: string; onPick: (d: string) => void }) {
  const [month, setMonth] = useState<Date | null>(null);
  // Depends on today's date, so it is filled in the browser and not at build time.
  useEffect(() => {
    const d = value ? new Date(`${value}T00:00`) : earliest();
    setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!month) return <div className="h-80" />;

  const min = iso(earliest());
  const lead = (month.getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const move = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  const arrow = "grid size-11 cursor-pointer place-items-center rounded-full border border-line disabled:opacity-30";

  return (
    <div className="max-w-sm rounded-2xl border border-line p-3">
      <div className="flex items-center justify-between">
        <button type="button" className={arrow} aria-label="Previous month" disabled={iso(month) <= min} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
        <p className="font-semibold" aria-live="polite">{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
        <button type="button" className={arrow} aria-label="Next month" onClick={() => move(1)}><ChevronRight size={18} /></button>
      </div>
      <div className="num mt-2 grid grid-cols-7 gap-1 text-center text-sm">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="py-1 text-xs text-muted">{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const day = iso(new Date(month.getFullYear(), month.getMonth(), i + 1));
          return (
            <button key={day} type="button" disabled={day < min} aria-pressed={day === value} aria-label={day} onClick={() => onPick(day)}
              className={`aspect-square min-h-10 cursor-pointer rounded-full disabled:cursor-default disabled:opacity-30 ${day === value ? "bg-teal font-bold text-white" : "enabled:hover:bg-teal/15"}`}>
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Counter({ label, hint, value, min, onChange }: { label: string; hint: string; value: number; min: number; onChange: (n: number) => void }) {
  const round = "grid size-11 cursor-pointer place-items-center rounded-full border border-line active:scale-95 disabled:opacity-30";
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <p><span className="block font-semibold">{label}</span><span className="text-sm text-muted">{hint}</span></p>
      <div className="flex items-center gap-3">
        <button type="button" className={round} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={16} /></button>
        <output className="num w-6 text-center text-lg font-bold">{value}</output>
        <button type="button" className={round} aria-label={`More ${label.toLowerCase()}`} disabled={value >= 30} onClick={() => onChange(value + 1)}><Plus size={16} /></button>
      </div>
    </div>
  );
}

export function Checkout() {
  const [f, setF] = useState<Form>(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => { setError(""); setF((s) => ({ ...s, [k]: v })); };
  const bind = (k: "flight" | "pickup" | "dropoff" | "first" | "last" | "email" | "phone" | "notes" | "hh" | "mm" | "dial") => ({
    value: f[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value),
  });

  // Links can preselect: /book/?package=premium&airport=RAK&vehicle=vehicle_h1&date=…
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const known = (v: string | null, list: string[]) => (v && list.includes(v) ? v : "");
    const airport = known(q.get("airport"), checkoutAirports.map((a) => a.code));
    const packageId = known(q.get("package"), packages.map((p) => p.id));
    setF((s) => ({
      ...s, airport, packageId: sold(packageId, airport) ? packageId : "",
      vehicle: known(q.get("vehicle"), cars.map((c) => c.id)),
      date: /^\d{4}-\d\d-\d\d$/.test(q.get("date") ?? "") && q.get("date")! >= iso(earliest()) ? q.get("date")! : "",
      flight: q.get("flight")?.slice(0, 10) ?? "",
      adults: Math.min(30, Math.max(1, Number(q.get("adults")) || 1)),
    }));
  }, []);

  const order = price(f);
  const airport = checkoutAirports.find((a) => a.code === f.airport);
  const blocked = f.flightType === "domestic" && !!airport?.domesticSuspended;

  const pickAirport = (code: string) => setF((s) => ({ ...s, airport: code, packageId: sold(s.packageId, code) ? s.packageId : "" }));

  const problem = () =>
    !f.packageId ? "Choose a service."
    : !f.airport ? "Choose your airport."
    : blocked ? "Fast track is suspended for domestic flights at this airport."
    : !f.date ? "Pick the date of your flight."
    : new Date(`${f.date}T${f.hh}:${f.mm}`) < earliest() ? `Booking must be at least ${NOTICE_HOURS} hours before your flight.`
    : order.quoted && (!f.pickup.trim() || !f.dropoff.trim()) ? "Add the pickup and drop-off addresses for your transfer quote."
    : "";

  const prepare = () => {
    const issue = problem();
    if (issue) { setError(issue); return null; }
    const phone = f.phone.replace(/\D/g, "") ? `${f.dial}${f.phone.replace(/\D/g, "")}` : "";
    const lines = [
      `Service: ${order.pack!.name} (${euro(order.service)})`,
      `Airport: ${airport!.code} ${airport!.name}, ${f.flightType}`,
      `Flight: ${f.flight} on ${f.date} at ${f.hh}:${f.mm}`,
      `Passengers: ${f.adults} adults, ${f.children} children, ${f.infants} infants`,
      `Transfer: ${order.car ? `${order.car.name} (${order.quoted ? "quote required" : euro(order.transfer)})` : "none"}`,
      ...(order.car ? [`Pickup: ${f.pickup}`, `Drop-off: ${f.dropoff}`] : []),
      `Excursions: ${checkoutExcursions.filter((x) => f.excursions.includes(x.id)).map((x) => x.name).join(", ") || "none"}`,
      `Total excl. tax: ${euro(order.total)}`,
      `Name: ${f.first} ${f.last}`, `Email: ${f.email}`, `Phone: ${phone || "-"}`, `Requests: ${f.notes || "-"}`,
    ].join("\n");

    return { phone, lines };
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ready = prepare();
    if (!ready) return;
    setDone(ready.lines);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Booking ${airport!.code} ${f.date}`)}&body=${encodeURIComponent(ready.lines)}`;
  };

  const checkout = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!PAY) {
      // The live page takes these three from the link; flight and contact details are entered there.
      if (!f.packageId || !f.airport) return setError(!f.packageId ? "Choose a service." : "Choose your airport.");
      const q = new URLSearchParams({ service: liveServices[f.packageId], airport: f.airport });
      if (f.vehicle) q.set("vehicle", f.vehicle);
      return window.location.assign(`${LIVE}?${q}`);
    }
    if (!e.currentTarget.form!.reportValidity()) return;
    const ready = prepare();
    if (!ready) return;
    const { phone } = ready;
    setBusy(true);
    try {
      const res = await fetch(PAY, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, phone }) });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error();
      window.location.assign(data.url);
    } catch {
      setError(`Payment could not be started. Try again, or email ${site.email}.`);
      setBusy(false);
    }
  };

  const row = (label: string, value: string) => (
    <div className="flex justify-between gap-4 py-2"><dt className="text-muted">{label}</dt><dd className="num text-right font-semibold">{value}</dd></div>
  );

  return (
    <form onSubmit={submit} className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="grid min-w-0 gap-6">
        <Step n={1} title="Select service">
          <div className="grid gap-4 md:grid-cols-3">
            {packages.map((p) => {
              const on = f.packageId === p.id;
              const open = sold(p.id, f.airport);
              return (
                <label key={p.id} className={`${card(on)} ${open ? "" : "cursor-not-allowed! opacity-50"}`}>
                  <input type="radio" name="service" className="sr-only" checked={on} disabled={!open} onChange={() => set("packageId", p.id)} />
                  <Tick on={on} />
                  <span className="block pr-7 font-display text-lg leading-tight font-semibold">{p.name}</span>
                  <span className="num mt-2 block font-display text-3xl font-bold">{euro(p.price)}</span>
                  <span className="text-xs text-muted">per person, excl. tax</span>
                  {!open && <span className="mt-2 block text-sm font-bold">Coming soon at {f.airport}</span>}
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {p.features.map((x) => <li key={x} className="flex gap-2"><Check size={14} aria-hidden className="mt-1 shrink-0 text-teal" />{x}</li>)}
                  </ul>
                </label>
              );
            })}
          </div>
        </Step>

        <Step n={2} title="Flight details">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Airport *">
              <select className="field" required value={f.airport} onChange={(e) => pickAirport(e.target.value)}>
                <option value="">Choose airport</option>
                {checkoutAirports.map((a) => <option key={a.code} value={a.code}>{a.code} - {a.name} ({a.city})</option>)}
              </select>
            </Field>
            <div role="radiogroup" aria-label="Flight type">
              <p className="mb-1.5 text-sm font-semibold">Flight type *</p>
              <div className="grid grid-cols-2 gap-2">
                {["international", "domestic"].map((t) => (
                  <label key={t} className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 capitalize has-focus-visible:outline-3 has-focus-visible:outline-teal ${f.flightType === t ? "border-teal bg-teal/8 font-semibold" : "border-line"}`}>
                    <input type="radio" name="flightType" className="sr-only" checked={f.flightType === t} onChange={() => set("flightType", t)} />{t}
                  </label>
                ))}
              </div>
            </div>
          </div>
          {blocked && (
            <p role="alert" className="mt-5 flex gap-3 rounded-2xl border-2 border-ink bg-paper p-4 font-semibold">
              <TriangleAlert aria-hidden className="shrink-0" />Fast track is suspended for domestic flights at {airport!.code} {airport!.name}.
            </p>
          )}
          <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,24rem)_1fr]">
            <div><p className="mb-1.5 text-sm font-semibold">Date of arrival or departure *</p><Calendar value={f.date} onPick={(d) => set("date", d)} /></div>
            <div className="grid content-start gap-5">
              <div>
                <p className="mb-1.5 text-sm font-semibold">Time (local) *</p>
                <div className="flex items-center gap-2">
                  <select className="field" aria-label="Hour" {...bind("hh")}>{Array.from({ length: 24 }, (_, i) => <option key={i}>{pad(i)}</option>)}</select>
                  <span aria-hidden>:</span>
                  <select className="field" aria-label="Minutes" {...bind("mm")}>{Array.from({ length: 12 }, (_, i) => <option key={i}>{pad(i * 5)}</option>)}</select>
                </div>
              </div>
              <Field label="Flight number *"><input className="field" required placeholder="AT 787" autoCapitalize="characters" {...bind("flight")} /></Field>
            </div>
          </div>
        </Step>

        <Step n={3} title="Passengers">
          <div className="divide-y divide-line">
            <Counter label="Adults" hint="12 and over" value={f.adults} min={1} onChange={(n) => set("adults", n)} />
            <Counter label="Children" hint="2 to 11" value={f.children} min={0} onChange={(n) => set("children", n)} />
            <Counter label="Infants" hint="Under 2. The first two are free." value={f.infants} min={0} onChange={(n) => set("infants", n)} />
          </div>
        </Step>

        <Step n={4} title="VIP transfer" note="Optional">
          {airport?.transferQuoted && (
            <p className="mb-5 rounded-2xl bg-paper p-4 text-sm">Transfer pricing at {airport.code} depends on distance. Choose a vehicle and give your addresses: we send a quote, billed separately from your fast track booking.</p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {cars.map((c) => {
              const on = f.vehicle === c.id;
              return (
                <label key={c.id} className={card(on)}>
                  <input type="radio" name="vehicle" className="sr-only" checked={on} onChange={() => set("vehicle", c.id)} />
                  <Tick on={on} />
                  <Image src={c.image} alt="" width={300} height={300} className="mx-auto h-32 w-auto rounded-xl object-contain" />
                  <span className="mt-3 block font-semibold">{c.name}</span>
                  <span className="text-sm text-muted">{c.seats} passengers, {c.bags} bags</span>
                  <span className="num mt-1 block font-display text-xl font-bold">
                    {airport?.transferQuoted ? "Quote required" : <><s className="mr-2 text-base font-normal text-muted">{euro(c.was)}</s>{euro(c.price)}</>}
                  </span>
                </label>
              );
            })}
            <label className={`${card(!f.vehicle)} sm:col-span-2`}>
              <input type="radio" name="vehicle" className="sr-only" checked={!f.vehicle} onChange={() => set("vehicle", "")} />
              <Tick on={!f.vehicle} /><span className="font-semibold">No transfer</span>
            </label>
          </div>
          {f.vehicle && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label={`Pickup address${order.quoted ? " *" : ""}`}><textarea className="field" rows={3} placeholder="Hotel name, full address or landmark" {...bind("pickup")} /></Field>
              <Field label={`Drop-off address${order.quoted ? " *" : ""}`}><textarea className="field" rows={3} placeholder="Destination address, hotel or landmark" {...bind("dropoff")} /></Field>
            </div>
          )}
        </Step>

        <Step n={5} title="Add excursions" note="Optional">
          <div className="grid gap-4 sm:grid-cols-2">
            {checkoutExcursions.map((x) => {
              const on = f.excursions.includes(x.id);
              return (
                <label key={x.id} className={card(on)}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => set("excursions", on ? f.excursions.filter((i) => i !== x.id) : [...f.excursions, x.id])} />
                  <Tick on={on} />
                  <Image src={x.image} alt="" width={400} height={270} className="aspect-[3/2] w-full rounded-xl object-cover" />
                  <span className="mt-3 block font-semibold">{x.name}</span>
                  <span className="text-sm text-muted">Marrakech, 1 hour</span>
                  <span className="num mt-1 block font-display text-xl font-bold">{x.was && <s className="mr-2 text-base font-normal text-muted">{euro(x.was)}</s>}{euro(x.price)}</span>
                </label>
              );
            })}
          </div>
        </Step>

        <Step n={6} title="Your details">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="First name *"><input className="field" required autoComplete="given-name" {...bind("first")} /></Field>
            <Field label="Last name *"><input className="field" required autoComplete="family-name" {...bind("last")} /></Field>
            <Field label="Email *" className="sm:col-span-2"><input className="field" type="email" required autoComplete="email" {...bind("email")} /></Field>
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-sm font-semibold">Phone or WhatsApp</p>
              <div className="flex gap-2">
                <select className="field w-32! shrink-0" aria-label="Country code" autoComplete="tel-country-code" {...bind("dial")}>
                  {countries.map(([code, name, dial]) => <option key={code} value={dial}>{dial} {name}</option>)}
                </select>
                <input className="field min-w-0" type="tel" aria-label="Phone number" autoComplete="tel-national" placeholder="6 12 34 56 78" {...bind("phone")} />
              </div>
            </div>
            <Field label="Special requests" className="sm:col-span-2"><textarea className="field" rows={3} {...bind("notes")} /></Field>
          </div>
        </Step>
      </div>

      <aside aria-label="Order summary" className="rounded-3xl bg-ink p-6 text-paper [--color-muted:#c9c2e6] lg:sticky lg:top-24">
        <h2 className="text-2xl!">Order summary</h2>
        <dl className="mt-4 divide-y divide-white/15">
          {row(order.pack?.name ?? "Fast track service", order.pack ? euro(order.service) : "-")}
          {row("VIP transfer", order.car ? (order.quoted ? "Quoted separately" : euro(order.transfer)) : "-")}
          {row("Excursions", order.excursions ? euro(order.excursions) : "-")}
        </dl>
        <p className="mt-3 flex items-end justify-between gap-4 border-t-2 border-white/40 pt-4" aria-live="polite">
          <span>Total (excl. tax)</span><span className="num font-display text-4xl font-bold">{order.total ? euro(order.total) : "-"}</span>
        </p>
        {error && <p role="alert" className="mt-4 rounded-xl bg-white p-3 text-sm font-semibold text-ink">{error}</p>}
        <button type="button" onClick={checkout} className="btn btn-signal mt-5 w-full disabled:opacity-50" disabled={blocked || busy}>
          {busy ? "Opening payment…" : "Checkout"}
        </button>
        <button type="submit" className="btn btn-line mt-3 w-full disabled:opacity-50" disabled={blocked || busy}>Send booking by email</button>
        <p className="mt-3 text-center text-sm text-muted">
          {PAY ? "Secure payment by PayPal or card." : "Checkout opens our secure payment site with your service, airport and vehicle selected."}
        </p>
        {done && (
          <button type="button" className="btn btn-line mt-3 w-full text-sm" onClick={() => navigator.clipboard.writeText(`${done}\n\nSend to ${site.email}`)}>
            No email app? Copy the booking
          </button>
        )}
      </aside>
    </form>
  );
}
