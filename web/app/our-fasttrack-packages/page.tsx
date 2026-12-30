import { Journey } from "@/components/journey";
import { Cta, Heading, JsonLd, PackageCards, PageHero } from "@/components/ui";
import { crumbsLd, meta } from "@/lib/seo";

export const metadata = meta(
  "Fast Track Packages and Prices in Morocco | Morocco Privilege",
  "Three airport packages: Fast Track Arrival €120, Meet & Assist Premium €170, VIP with Lounge €260, per person plus VAT.",
  "/our-fasttrack-packages/",
);

export default function Page() {
  return (
    <>
      <PageHero title="Fast track packages and prices" image="/media/agent-welcoming-travellers.webp" alt="An agent welcoming travellers with a name sign"
        crumbs={[["Packages", "/our-fasttrack-packages/"]]} lead="Three levels of help, priced per person. VAT at 20% is added to each price." />
      <section className="section wrap"><PackageCards /></section>
      <section className="section wrap pt-0!"><Heading title="What each one covers" /><Journey /></section>
      <JsonLd data={crumbsLd([["Packages", "/our-fasttrack-packages/"]])} />
      <Cta />
    </>
  );
}
