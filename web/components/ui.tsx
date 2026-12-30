import { Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { airports, euro, excursions, packages, VAT } from "@/lib/site";

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export function PageHero({ title, lead, image, alt, crumbs, children }: {
  title: string; lead: string; image: string; alt: string; crumbs?: [string, string][]; children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate -mt-18 flex min-h-[32rem] items-end overflow-hidden bg-ink pt-32 pb-16 text-paper">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-ink/75" />
      <div className="wrap">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="underline underline-offset-4">Home</Link></li>
              {crumbs.map(([label, href]) => (
                <li key={href} className="flex gap-2"><span aria-hidden>/</span><Link href={href} className="underline underline-offset-4">{label}</Link></li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-4xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2>{title}</h2>
      {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
    </div>
  );
}

export function PackageCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {packages.map((p) => (
        <article key={p.id} className={`flex flex-col rounded-3xl p-7 ${p.popular ? "bg-ink text-paper" : "border border-line bg-card"}`}>
          <div className="flex items-start justify-between gap-3">
            <h3>{p.name}</h3>
            {p.popular && <span className="shrink-0 rounded-full bg-signal px-3 py-1 text-xs font-bold text-white">Most popular</span>}
          </div>
          <p className="num mt-4 font-display text-5xl font-bold tracking-tight">{euro(p.price)}</p>
          <p className={`text-sm ${p.popular ? "opacity-80" : "text-muted"}`}>per person, plus 20% VAT ({euro(p.price * (1 + VAT))} total)</p>
          <ul className="my-6 flex-1 space-y-2.5">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3"><Check size={18} className={`mt-1 shrink-0 ${p.popular ? "text-teal-soft" : "text-teal"}`} aria-hidden />{f}</li>
            ))}
          </ul>
          <Link href={`/book/?package=${p.id}`} className={`btn ${p.popular ? "btn-signal" : "btn-ink"}`}>Book {p.name.replace("Fast Track ", "").replace(" with Lounge", "")}</Link>
        </article>
      ))}
    </div>
  );
}

export function AirportBoard() {
  return (
    <ul className="overflow-hidden rounded-3xl bg-ink text-paper">
      {airports.map((a) => (
        <li key={a.code} className="border-b border-white/10 last:border-0">
          <Link href={`/${a.slug}/`} className="group flex items-center gap-4 px-5 py-4 hover:bg-white/5 active:bg-white/10 sm:gap-8 sm:px-8">
            <span className="num w-20 shrink-0 font-display text-3xl font-bold text-teal-soft sm:w-28 sm:text-4xl">{a.code}</span>
            <span className="flex-1">
              <span className="block text-lg font-semibold">Fast track {a.city}</span>
              <span className="block text-sm opacity-70">{a.airport}</span>
            </span>
            <span className="hidden text-sm opacity-70 md:block">{a.distance}</span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ExcursionGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {excursions.slice(0, limit).map((e) => (
        <Link key={e.slug} href={`/excursion/${e.slug}/`} className="group overflow-hidden rounded-3xl border border-line bg-card active:scale-[.99]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={e.image} alt={e.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="p-6">
            <h3>{e.name}</h3>
            <p className="mt-2 text-muted">{e.blurb}</p>
            <p className="num mt-4 font-semibold">
              {e.was && <s className="mr-2 font-normal text-muted">{euro(e.was)}</s>}{euro(e.price)}
              <span className="font-normal text-muted"> · {e.duration}</span>
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary className="flex items-center justify-between gap-6 py-5">
            <h3 className="text-lg!">{q}</h3>
            <Plus size={20} aria-hidden className="chev shrink-0 text-teal transition-transform" />
          </summary>
          <p className="max-w-3xl whitespace-pre-line pb-6 text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Cta({ title = "Flying to Morocco soon?", text = "Send your flight details at least 48 hours ahead and we confirm your agent." }) {
  return (
    <section className="bg-teal text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-14">
        <div><h2>{title}</h2><p className="mt-3 max-w-xl text-lg">{text}</p></div>
        <Link href="/book/" className="btn bg-white text-ink hover:bg-paper">Book fast track</Link>
      </div>
    </section>
  );
}
