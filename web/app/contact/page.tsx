import Link from "next/link";
import { Heading, JsonLd, PageHero } from "@/components/ui";
import { crumbsLd, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta("Contact Morocco Privilege", "Email Morocco Privilege about airport fast track, transfers, groups and excursions.", "/contact/");

export default function Page() {
  return (
    <>
      <PageHero title="Talk to us" image="/media/airport-chauffeur-meeting-guests.webp" alt="A chauffeur meeting guests at an airport" crumbs={[["Contact", "/contact/"]]}
        lead="Send your booking reference if you already have one. For new bookings, include airport, date and flight number.">
        <a className="btn btn-signal" href={`mailto:${site.email}`}>{site.email}</a>
        <Link className="btn btn-line" href="/book/">Booking form</Link>
      </PageHero>
      <section className="section wrap">
        <Heading title="Before you write" lead="Book at least 48 hours before your flight so we can schedule your agent." />
        <Link href="/faq/" className="btn btn-ink">Read the FAQ</Link>
      </section>
      <JsonLd data={crumbsLd([["Contact", "/contact/"]])} />
    </>
  );
}
