import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true, // matches the current WordPress URLs
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    const moved = [
      ["/excursion/hot-air-balloon-marrakech-sunrise-flight-atlas-mountains-view-copy", "/excursion/luxury-quad-marrakech/"],
      ["/excursion/agafay-desert-buggy-camel-ride-with-gnawa-show-dinner-marrakech-copy", "/excursion/agafay-desert-buggy-camel-ride-with-gnawa-show-dinner-marrakech/"],
      ["/shop", "/excursions/"],
      ["/excursion-category/:slug", "/excursions/"],
      ["/sitemap_index.xml", "/sitemap.xml"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
    // Account and checkout screens still belong to the WordPress back end. Temporary until they are rebuilt.
    const pending = ["/login", "/register", "/my-account", "/thank-you", "/travelers-information"].map((source) => ({
      source, destination: "/contact/", permanent: false,
    }));
    return [...moved, ...pending];
  },
};
export default config;
