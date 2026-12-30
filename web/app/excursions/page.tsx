import { Cta, ExcursionGrid, JsonLd, PageHero } from "@/components/ui";
import { abs, crumbsLd, meta } from "@/lib/seo";
import { excursions } from "@/lib/site";

export const metadata = meta(
  "Marrakech Excursions: Balloon, Agafay Quad & Buggy | Morocco Privilege",
  "Sunrise hot air balloon flights and Agafay desert quad, buggy and camel trips from Marrakech, with hotel pick-up.",
  "/excursions/", "/media/balloon-marrakech-sunrise.webp",
);

export default function Page() {
  return (
    <>
      <PageHero title="Excursions from Marrakech" image="/media/balloon-marrakech-sunrise.webp" alt="Hot air balloons firing their burners at sunrise near Marrakech"
        crumbs={[["Excursions", "/excursions/"]]} lead="Balloon flights and Agafay desert days with hotel pick-up, bookable alongside your airport service." />
      <section className="section wrap"><h2 className="sr-only">All excursions</h2><ExcursionGrid /></section>
      <JsonLd data={crumbsLd([["Excursions", "/excursions/"]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: excursions.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/excursion/${e.slug}/`), name: e.name })) }} />
      <Cta />
    </>
  );
}
