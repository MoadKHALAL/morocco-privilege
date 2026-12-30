import { Cta, Faq, JsonLd, PageHero } from "@/components/ui";
import { faqGroups } from "@/lib/faq";
import { crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta(
  "Fast Track Morocco FAQ: Booking, Payment, Refunds | Morocco Privilege",
  "Answers about airport fast track in Morocco: meeting points, timing, airports, payment, cancellation and transfers.",
  "/faq/",
);

export default function Page() {
  return (
    <>
      <PageHero title="Questions and answers" image="/media/traveller-departure-sunset.webp" alt="A traveller with a suitcase watching a plane take off"
        crumbs={[["FAQ", "/faq/"]]} lead="Booking, meeting points, payment, refunds and transfers." />
      <div className="section wrap">
        <nav aria-label="FAQ topics" className="mb-12 flex flex-wrap gap-2">
          {faqGroups.map((g) => <a key={g.id} href={`#${g.id}`} className="btn btn-line">{g.title}</a>)}
        </nav>
        {faqGroups.map((g) => (
          <section key={g.id} id={g.id} className="mb-16 scroll-mt-24"><h2 className="mb-5">{g.title}</h2><Faq items={g.items} /></section>
        ))}
      </div>
      <JsonLd data={crumbsLd([["FAQ", "/faq/"]])} />
      <JsonLd data={faqLd(faqGroups.flatMap((g) => g.items))} />
      <Cta />
    </>
  );
}
