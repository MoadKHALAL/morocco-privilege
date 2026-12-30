# Morocco Privilege: SEO, GEO and AEO audit

Read on 27 December 2026. Sources: a crawl of the 37 sitemap URLs on moroccoprivilege.ma, the four competitor sites, Google volumes and three live result pages (OpenSEO). Not measured: Core Web Vitals, backlinks, Search Console data, and what ChatGPT or Perplexity answer today.

## Summary

The current site has a usable base (HTTPS, sitemap, Yoast, Service and FAQ schema). It loses on duplicate and copy-pasted city text, missing descriptions and conflicting facts. In the three result pages checked (UK and French "fast track marrakech airport" terms, and UK "fast track morocco airport") it was not in the top 10.

## Findings on the current site

| Priority | Finding | Fix | In new front end |
|---|---|---|---|
| High | Prices disagree: packages show €120 / €170 / €260 before VAT, product pages show €95.84 and €158.34, the Marrakech page says "from €95" | Decide one price list | Uses package prices; **owner to confirm** |
| High | City pages are near copies: Tangier and others mention Marrakech; several airports are said to handle "over 7 million passengers" next to a smaller figure | Unique, correct text per airport | Rewritten; passenger figures removed |
| High | Airport count is 6 (About), 7 (pages) and 10 (FAQ header); FAQ says both "per booking" and "per person", and both "no lounge package" and a lounge package | Correct the source facts | Seven airport pages; two FAQ answers held back |
| High | Most pages have no meta description | Write one per page | Done |
| Medium | Titles carry a long suffix and often exceed 60 characters | Shorter titles | Done |
| Medium | City pages have two H1s; Contact has none | One H1 | Done |
| Medium | Login, register, account, thank-you and "Uncategorized" archive are indexable and in the sitemap | noindex or remove | Removed from sitemap |
| Medium | 26 of 29 homepage images have no alt text | Add alt text | Done |
| Medium | Two URLs end in "-copy" (buggy dinner, luxury quad) | Rename with 301 | Done |
| Medium | Testimonials are signed "Ms. LISA", "Mr. JACK" and cannot be verified | Publish real, attributable reviews | Left out |
| Medium | The service film contains a "lorem ipsum" frame and shows a Ryanair aircraft | Re-edit; check footage rights | Shipped as is, click to play |
| Low | No llms.txt | Add it | Added, with pricing.md |

## Competitors

| Site | Seen in results | Strength | Weakness |
|---|---|---|---|
| fast-track-marrakech.com | #1 UK and #2 FR for Marrakech terms | English and French, blog guides, FAQ | One city |
| fasttrack.ma | not in top 10 of the three checks | Rich schema, llms.txt, fr/en hreflang, 91 URLs | Dozens of near-duplicate Marrakech pages |
| fasttrackmaroc.com | #4 and #9 for "morocco airport", #5 FR | French and English, prices on page (about €55 to €110), rich schema | Claims to verify before imitating |
| 1001evasions.com | #4 FR "fast track aeroport marrakech" | Established domain with a fast track page | Events agency; homepage has no description or schema |

Price position: fasttrackmaroc.com shows amounts below the €120 entry price here. If that price stays, the page must say what it buys (the package comparison does).

fasttrack-marrakech.com and fasttrackmarrakech.com, which were not on your list, also rank above most of these and are worth watching.

## Demand (Google, monthly searches)

| Keyword | UK | France | Difficulty | Page |
|---|---|---|---|---|
| hot air balloon marrakech / montgolfière | 4,400 | 480 | 0 to 3 | balloon excursion |
| marrakech airport transfer / transfert | 590 | 390 | 0 to 2 | vehicle pages, Marrakech |
| quad agafay | 10 | 320 | 0 | Agafay pages |
| marrakech airport fast track | 210 | - | 0 | /fast-track-marrakech/ |
| fast track marrakech | 90 | 170 | 0 | /fast-track-marrakech/ |
| other city terms | about 10 each | about 10 each | - | city pages |

Balloon, transfer and quad searches are larger than fast track searches.

## What the new front end does

- **SEO:** server-rendered pages, canonical, Open Graph, sitemap, robots, breadcrumbs, existing URLs kept, 301s for renamed ones.
- **AEO:** a direct definition in the first paragraph, price questions answered per airport, FAQ on page with matching FAQPage schema, comparison table.
- **GEO:** TravelAgency, Service, Offer and Product schema; llms.txt; pricing.md; AI crawlers allowed; contact and prices in plain HTML.
- **Programmatic:** one template and one data file give seven airport pages with different facts. No city by service grid: there is little demand for it and it would repeat the fasttrack.ma pattern.

No review or rating markup is included. Add it only for real, collected reviews.

## Next steps, in order

1. Confirm prices, airport list, licence claim (ONDA), payment methods and lounge offer.
2. Add French pages (/fr/) with hreflang. This is the largest gap against competitors.
3. Claim and fill Google Business Profile; Marrakech searches show a local map pack.
4. Build proper Marrakech airport transfer and balloon content.
5. Collect real reviews (Google, Tripadvisor) and answer the Tripadvisor threads that already rank.
6. Guides: "Is fast track worth it at Marrakech airport?", "Marrakech airport arrival: what to expect" (both appear as Google "People also ask" themes).
7. After launch: submit the sitemap in Search Console and track the keywords above monthly.
