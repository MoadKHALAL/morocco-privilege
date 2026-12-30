import { Journey } from "@/components/journey";
import { AirportBoard, Cta, Heading, JsonLd, PackageCards, PageHero } from "@/components/ui";
import { crumbsLd, meta } from "@/lib/seo";

export const metadata = meta(
  "Fast Track Morocco: VIP Service at 7 Airports | Morocco Privilege",
  "Airport fast track across Morocco: Marrakech, Casablanca, Agadir, Tangier, Fès, Rabat and Tetouan. Compare packages and prices.",
  "/fast-track-morocco/",
);

export default function Page() {
  return (
    <>
      <PageHero title="Fast track at Moroccan airports" image="/media/airport-chauffeur-meeting-guests.webp" alt="A chauffeur meeting guests outside an airport terminal"
        crumbs={[["Airports", "/fast-track-morocco/"]]}
        lead="Fast track is a paid service that takes you through priority lanes at immigration and security with an agent, instead of waiting in the public queue." />
      <section className="section wrap">
        <Heading title="Choose your airport" />
        <AirportBoard />
      </section>
      <section className="section wrap pt-0!">
        <Heading title="How far the agent goes with you" />
        <Journey />
      </section>
      <section className="section wrap pt-0!">
        <Heading title="Compare packages" />
        <div className="mb-10 overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[36rem] text-left">
            <caption className="sr-only">What each fast track package includes</caption>
            <thead><tr className="border-b border-line">{["", "Arrival", "Premium", "VIP with Lounge"].map((h) => <th key={h} scope="col" className="p-4">{h}</th>)}</tr></thead>
            <tbody className="num">
              {[["Price per person, before VAT", "€120", "€170", "€260"], ["Meeting point", "Arrival hall", "Aircraft door", "Aircraft door"], ["Priority immigration", "Yes", "Yes", "Yes"], ["Baggage help", "No", "If selected", "Yes"], ["Escort to exit", "No", "Yes", "Yes"], ["Lounge access", "No", "No", "Yes"]].map(([k, ...v]) => (
                <tr key={k} className="border-b border-line last:border-0"><th scope="row" className="p-4 font-semibold">{k}</th>{v.map((x, i) => <td key={i} className="p-4">{x}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <PackageCards />
      </section>
      <JsonLd data={crumbsLd([["Airports", "/fast-track-morocco/"]])} />
      <Cta />
    </>
  );
}
