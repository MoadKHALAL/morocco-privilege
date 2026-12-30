import Image from "next/image";
import { Cta, Heading, JsonLd, PageHero } from "@/components/ui";
import { crumbsLd, meta } from "@/lib/seo";

export const metadata = meta(
  "About Morocco Privilege: Airport Assistance Team in Morocco",
  "Who we are: a Moroccan airport assistance company providing fast track, meet and assist and private transfers.",
  "/about-morocco-privilege/",
);

const services = [
  ["/media/meet-and-greet-agent.webp", "Meet and greet", "A named agent at the agreed point, holding your sign."],
  ["/media/check-in-assistance.webp", "Check-in help", "Priority check-in and baggage drop on departure."],
  ["/media/baggage-assistance.webp", "Baggage", "Help from the belt through customs to the exit."],
  ["/media/private-transfer-pickup.webp", "Private transfer", "A driver to your hotel, riad or meeting."],
];

export default function Page() {
  return (
    <>
      <PageHero title="We know the terminals because we work in them" image="/media/morocco-heritage-sites.webp" alt="Moroccan heritage sites"
        crumbs={[["About", "/about-morocco-privilege/"]]}
        lead="Morocco Privilege is a Moroccan company for airport fast track, meet and assist and private transfers, working within the airport authority's (ONDA) rules." />
      <section className="section wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2>Why we started</h2>
          <p className="mt-5 text-lg">For many visitors, the first and last memory of Morocco is a queue. We believe the airport is part of the trip, whatever your airline or ticket.</p>
          <p className="mt-4 text-muted">We receive families, business travellers, delegations, honeymooners and older passengers who want someone beside them.</p>
        </div>
        <Image src="/media/morocco-privilege-agent-welcome-sign.webp" alt="A Morocco Privilege agent holding a welcome sign" width={800} height={800} sizes="(min-width:1024px) 50vw, 100vw" className="mx-auto w-full max-w-md rounded-3xl bg-ink" />
      </section>
      <section className="section wrap pt-0!">
        <Heading title="What your agent does" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([src, title, body]) => (
            <article key={title} className="overflow-hidden rounded-3xl bg-card">
              <Image src={src} alt={title} width={640} height={640} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-square w-full object-cover" />
              <div className="p-5"><h3>{title}</h3><p className="mt-2 text-muted">{body}</p></div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <p className="text-muted">Lounge partner shown on our current site:</p>
          <Image src="/media/aspire-lounge-logo.webp" alt="Aspire airport lounges" width={194} height={50} />
        </div>
      </section>
      <JsonLd data={crumbsLd([["About", "/about-morocco-privilege/"]])} />
      <Cta />
    </>
  );
}
