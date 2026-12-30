import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { airports, excursions, site, vehicles } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/fast-track-morocco/", ...airports.map((a) => `/${a.slug}/`), "/our-fasttrack-packages/", "/book/",
    "/excursions/", ...excursions.map((e) => `/excursion/${e.slug}/`),
    ...["fast-track-arrival-marrakech-airport", "fast-track-departure-marrakech-airport", "meet-assist-premium", ...vehicles.map((v) => v.slug)].map((s) => `/excursion/${s}/`),
    "/about-morocco-privilege/", "/faq/", "/contact/", "/privacy-policy/", "/terms-and-conditions/", "/refund-returns/",
  ];
  return paths.map((p) => ({ url: abs(p), lastModified: site.updated }));
}
