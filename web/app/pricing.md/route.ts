import { cars } from "@/lib/checkout";
import { excursions, packages, site, VAT } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const text = `# Pricing: ${site.name}
Updated ${site.updated}. Currency EUR.

## Airport packages (per person, plus ${VAT * 100}% VAT)
${packages.map((p) => `### ${p.name}\n- Price: EUR ${p.price}\n- Includes: ${p.features.join("; ")}`).join("\n\n")}

## Private transfers in Marrakech (per vehicle; other airports are quoted)
${cars.map((c) => `- ${c.name}: EUR ${c.price}`).join("\n")}

## Excursions
${excursions.map((e) => `- ${e.name}: EUR ${e.price}`).join("\n")}
`;
  return new Response(text, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
