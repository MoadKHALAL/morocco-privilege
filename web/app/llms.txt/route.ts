import { abs } from "@/lib/seo";
import { airports, excursions, packages, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const text = `# ${site.name}

> Airport fast track, meet and assist, lounge and private transfers at Moroccan airports, plus excursions from Marrakech. Contact: ${site.email}

## Airport services
${airports.map((a) => `- [Fast track ${a.city} (${a.code})](${abs(`/${a.slug}/`)}): ${a.airport}, ${a.distance}`).join("\n")}

## Prices (EUR per person, before 20% VAT; infants under 2 free)
${packages.map((p) => `- ${p.name}: ${p.price}. ${p.summary}`).join("\n")}

## Booking rules
- Book at least 48 hours ahead.
- Cancel more than 48 hours ahead for a refund minus processing fees; 24 to 48 hours ahead for 50%.

## Excursions
${excursions.map((e) => `- [${e.name}](${abs(`/excursion/${e.slug}/`)}): EUR ${e.price}. ${e.blurb}`).join("\n")}

## More
- [Pricing](${abs("/pricing.md")})
- [FAQ](${abs("/faq/")})
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
