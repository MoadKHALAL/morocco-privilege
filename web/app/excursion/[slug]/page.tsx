import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, Heading, JsonLd, PackageCards, PageHero } from "@/components/ui";
import text from "@/data/excursion-text.json";
import { abs, crumbsLd, meta } from "@/lib/seo";
import { airports, euro, excursions, site, vehicles } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => [...excursions.map((e) => e.slug), ...vehicles.map((v) => v.slug), "fast-track-arrival-marrakech-airport", "fast-track-departure-marrakech-airport", "meet-assist-premium"].map((slug) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

// Old WooCommerce product URLs for airport services keep working.
function service(slug: string) {
  const car = vehicles.find((v) => v.slug === slug);
  if (car) return { title: `${car.name} private transfer, Morocco airports`, lead: `Private airport transfer from ${euro(car.price)} per vehicle. Your driver is scheduled on your flight time and takes you to your hotel, riad or office.` };
  const names: Record<string, string> = { "fast-track-arrival-marrakech-airport": "Fast track arrival, Marrakech airport", "fast-track-departure-marrakech-airport": "Fast track departure, Marrakech airport", "meet-assist-premium": "Meet & Assist Premium" };
  return names[slug] ? { title: names[slug], lead: "An agent takes you through priority lanes. Compare the packages below and send us your flight details." } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = excursions.find((x) => x.slug === slug);
  if (e) return meta(`${e.name} | ${euro(e.price)}`, `${e.blurb} From ${euro(e.price)}.`.slice(0, 160), `/excursion/${slug}/`, e.image);
  const s = service(slug);
  return s ? meta(`${s.title} | ${site.name}`, s.lead.slice(0, 160), `/excursion/${slug}/`) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const path = `/excursion/${slug}/`;
  const e = excursions.find((x) => x.slug === slug);

  if (!e) {
    const s = service(slug);
    if (!s) notFound();
    return (
      <>
        <PageHero title={s.title} lead={s.lead} image="/media/airport-chauffeur-meeting-guests.webp" alt="A chauffeur meeting guests outside an airport" crumbs={[["Airports", "/fast-track-morocco/"], [s.title, path]]}>
          <Link href="/book/" className="btn btn-signal">Request this service</Link>
        </PageHero>
        <section className="section wrap"><Heading title="Airport packages" /><PackageCards /></section>
        <section className="wrap pb-20"><ul className="flex flex-wrap gap-2">{airports.map((a) => <li key={a.code}><Link className="btn btn-line" href={`/${a.slug}/`}>{a.city}</Link></li>)}</ul></section>
      </>
    );
  }

  const body = (text as Record<string, string[]>)[e.source ?? ""] ?? [];
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Excursion request: ${e.name}`)}&body=${encodeURIComponent("Date:\nNumber of people:\nHotel:\nPhone:")}`;
  return (
    <>
      <PageHero title={e.name} lead={e.blurb} image={e.image} alt={e.name} crumbs={[["Excursions", "/excursions/"], [e.name, path]]}>
        <a href={mail} className="btn btn-signal">Request a date</a>
      </PageHero>
      <section className="section wrap grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2>The day</h2>
          {(body.length ? body : [e.blurb]).map((p) => <p key={p.slice(0, 40)} className="mt-4 text-lg">{p}</p>)}
          <div className="mt-10 grid grid-cols-2 gap-3">
            {e.gallery.map((src, i) => (
              <Image key={src} src={src} alt={`${e.name}, photo ${i + 1}`} width={640} height={480} sizes="(min-width:1024px) 30vw, 50vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            ))}
          </div>
        </div>
        <aside className="self-start rounded-3xl border border-line bg-card p-7 lg:sticky lg:top-24">
          <p className="num font-display text-4xl font-bold">{e.was && <s className="mr-3 text-xl font-normal text-muted">{euro(e.was)}</s>}{euro(e.price)}</p>
          <p className="text-muted">{e.duration}</p>
          <h3 className="mt-6">Included</h3>
          <ul className="mt-3 space-y-2">{e.includes.map((x) => <li key={x} className="flex gap-3"><Check size={18} aria-hidden className="mt-1 shrink-0 text-teal" />{x}</li>)}</ul>
          <a href={mail} className="btn btn-ink mt-7 w-full">Request a date</a>
        </aside>
      </section>
      <JsonLd data={crumbsLd([["Excursions", "/excursions/"], [e.name, path]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: e.name, description: e.blurb, image: [e.image, ...e.gallery].map(abs), brand: { "@type": "Brand", name: site.name }, offers: { "@type": "Offer", price: e.price, priceCurrency: "EUR", url: abs(path), availability: "https://schema.org/InStock" } }} />
      <Cta title="Arriving in Marrakech first?" />
    </>
  );
}
