import type { Metadata } from "next";
import { airports, site } from "./site";

export function meta(title: string, description: string, path: string, image = "/media/vip-arrival-private-jet-car.webp"): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const abs = (path: string) => new URL(path, site.url).toString();

export const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      email: site.email,
      logo: abs("/media/logo-morocco-privilege.webp"),
      image: abs("/media/vip-arrival-private-jet-car.webp"),
      description: site.description,
      areaServed: airports.map((a) => ({ "@type": "City", name: a.city })),
      knowsLanguage: ["en", "fr", "ar"],
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#org` } },
  ],
};

export const crumbsLd = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: abs(path),
  })),
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
