import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingPass } from "@/components/booking";
import { Cta, Faq, Heading, JsonLd, PackageCards, PageHero } from "@/components/ui";
import { cars } from "@/lib/checkout";
import { pickFaq } from "@/lib/faq";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";
import { airports, euro, packages, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => airports.map((a) => ({ airport: a.slug }));
type Props = { params: Promise<{ airport: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { airport } = await params;
  const a = airports.find((x) => x.slug === airport);
  if (!a) return {};
  return meta(
    `Fast Track ${a.city} Airport (${a.code}): from €120 | Morocco Privilege`,
    `${a.city} airport fast track and meet and assist at ${a.code}. Priority immigration from €120 per person plus VAT. Book 48 hours ahead.`,
    `/${a.slug}/`, a.image,
  );
}

export default async function AirportPage({ params }: Props) {
  const { airport } = await params;
  const a = airports.find((x) => x.slug === airport);
  if (!a) notFound();

  const faqs = [
    { q: `How much is fast track at ${a.city} airport?`, a: `Fast Track Arrival at ${a.code} is ${euro(packages[0].price)} per person, Meet & Assist Premium ${euro(packages[1].price)} and VIP Treatment with Lounge ${euro(packages[2].price)}, all before 20% VAT. Infants under 2 are free.` },
    ...a.faq,
    ...pickFaq(["How far in advance should I book?", "What if my flight is delayed and I arrive much later than expected?", "I cannot find my Morocco Privilege agent. What should I do?"]),
  ];
  const path = `/${a.slug}/`;

  return (
    <>
      <PageHero title={`Fast track at ${a.city} airport (${a.code})`} image={a.image} alt={`${a.city}, Morocco`}
        crumbs={[["Airports", "/fast-track-morocco/"], [a.city, path]]}
        lead={`Priority immigration and meet and assist at ${a.airport}, from ${euro(packages[0].price)} per person plus VAT. Book at least 48 hours before your flight.`}>
        <Link href="#book" className="btn btn-signal">Book {a.code} fast track</Link>
        <Link href="#packages" className="btn btn-line">Compare packages</Link>
      </PageHero>

      <section className="section wrap grid gap-10 lg:grid-cols-2">
        <div>
          <h2>What to expect at {a.code}</h2>
          <p className="mt-5 text-lg">{a.intro}</p>
          <p className="mt-4 text-muted">{a.local}</p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {[["Airport", a.airport], ["IATA code", a.code], ["Location", a.distance], ["Flights", a.routes], ["Transfers to", a.transfers], ["Popular stays", a.hotels]].map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-muted">{v.charAt(0).toUpperCase() + v.slice(1)}</dd></div>
            ))}
          </dl>
        </div>
        <Image src={a.photo} alt={`Terminal of ${a.airport}`} width={900} height={720} sizes="(min-width:1024px) 50vw, 100vw" className="h-full max-h-[34rem] w-full rounded-3xl object-cover" />
      </section>

      <section className="wrap pb-24" id="packages">
        <Heading title={`${a.city} fast track prices`} />
        <PackageCards />
        <p className="mt-6 text-muted">
          {a.code === "RAK" ? `Private transfer per vehicle: ${cars.map((c) => `${c.name} ${euro(c.price)}`).join(", ")}.` : "Private transfers here are priced by distance. We send a quote with your booking."}
        </p>
      </section>

      <section className="bg-ink" id="book">
        <div className="wrap section max-w-3xl!">
          <h2 className="mb-8 text-paper">Request your {a.city} booking</h2>
          <BookingPass airport={a.slug} />
        </div>
      </section>

      <section className="section wrap">
        <Heading title={`${a.city} airport questions`} />
        <Faq items={faqs} />
        <h3 className="mt-14 mb-4">Other airports</h3>
        <ul className="flex flex-wrap gap-2">
          {airports.filter((x) => x.slug !== a.slug).map((x) => (
            <li key={x.slug}><Link href={`/${x.slug}/`} className="btn btn-line">{x.city} {x.code}</Link></li>
          ))}
        </ul>
      </section>

      <JsonLd data={crumbsLd([["Airports", "/fast-track-morocco/"], [a.city, path]])} />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: `Airport fast track ${a.city} (${a.code})`,
        serviceType: "Airport fast track and meet and assist", url: abs(path), provider: { "@id": `${site.url}/#org` },
        areaServed: { "@type": "Airport", name: a.airport, iataCode: a.code },
        offers: packages.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "EUR", url: abs(path), priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "EUR", valueAddedTaxIncluded: false } })),
      }} />
      <Cta />
    </>
  );
}
