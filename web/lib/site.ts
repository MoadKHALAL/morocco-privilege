// Single source of truth for prices, airports and excursions.
// Every figure here was read from moroccoprivilege.ma on 27 December 2026.
// Check the items marked CONFIRM with the business before launch.

export const site = {
  name: "Morocco Privilege",
  url: "https://moroccoprivilege.ma",
  email: "contact@moroccoprivilege.ma",
  updated: "2026-12-27",
  description:
    "Fast track, meet and assist and private transfers at Moroccan airports. Book priority immigration help in Marrakech, Casablanca, Agadir, Tangier, Fès, Rabat and Tetouan.",
};

export const VAT = 0.2;

export const packages = [
  {
    id: "arrival",
    name: "Fast Track Arrival",
    price: 120,
    meet: "Arrival hall desk",
    summary: "Priority lanes through immigration and security from the arrival hall.",
    features: ["Meet at our desk in the arrival hall", "Fast track security and immigration"],
    covers: ["hall", "immigration"],
  },
  {
    id: "premium",
    name: "Meet & Assist Premium",
    price: 170,
    popular: true,
    meet: "Aircraft door",
    summary: "An agent waits at the aircraft door and stays with you to the airport exit.",
    features: [
      "Meet at the aero-bridge on arrival",
      "Fast track security and immigration",
      "Help with check-in formalities",
      "Escort to the airport exit",
      "Baggage help (selected in advance)",
    ],
    covers: ["door", "hall", "immigration", "baggage", "exit"],
  },
  {
    id: "lounge",
    name: "VIP Treatment with Lounge",
    price: 260,
    meet: "Aircraft door",
    summary: "Door to door escort with airport lounge access.",
    features: [
      "Meet and greet at the aircraft door",
      "Fast track immigration",
      "Lounge access",
      "Baggage help",
      "Private escort to exit or gate",
    ],
    covers: ["door", "hall", "immigration", "lounge", "baggage", "exit"],
  },
];

export const journey = [
  { id: "door", label: "Aircraft door", note: "Your agent holds a sign with your name." },
  { id: "hall", label: "Arrival hall", note: "Meeting point for Fast Track Arrival." },
  { id: "immigration", label: "Immigration", note: "Priority lane instead of the public queue." },
  { id: "lounge", label: "Lounge", note: "Wait in comfort between steps." },
  { id: "baggage", label: "Baggage and customs", note: "Help from the belt through customs." },
  { id: "exit", label: "Exit and car", note: "Walk out to your driver." },
];

// CONFIRM: product pages show different amounts for these services (e.g. EUR 95.84 for arrival).
export const vehicles = [
  { id: "economy", slug: "vip-transfer-economy", name: "Economy", price: 29 },
  { id: "business", slug: "vip-transfer-business", name: "Business", price: 49 },
  { id: "premium", slug: "vip-transfer-premium", name: "Premium", price: 69 },
  { id: "minivan", slug: "vip-transfer-minivan", name: "Minivan", price: 79 },
];

export type Airport = {
  slug: string; code: string; city: string; airport: string; image: string; photo: string;
  distance: string; routes: string; intro: string; local: string; transfers: string; hotels: string;
  faq: { q: string; a: string }[];
};

export const airports: Airport[] = [
  {
    slug: "fast-track-marrakech", code: "RAK", city: "Marrakech", airport: "Marrakech Menara Airport",
    image: "/media/city-marrakech.webp", photo: "/media/airport-marrakech-menara.webp",
    distance: "6 km south-west of the city centre",
    routes: "Direct routes across Europe, the Middle East and Africa.",
    intro: "Menara is Morocco's second busiest airport and our home base. In summer and around Eid, international arrivals can queue at immigration for more than an hour.",
    local: "Domestic fast track is currently suspended at RAK under airport authority rules. International arrivals and departures are covered.",
    transfers: "your riad in the medina, Guéliz, Hivernage, the Palmeraie or Agafay",
    hotels: "La Mamounia, Four Seasons, Selman and the medina riads",
    faq: [
      { q: "Can I book fast track for a domestic flight from Marrakech?", a: "No. Domestic fast track is currently suspended at Marrakech Menara. International arrivals and departures can be booked." },
    ],
  },
  {
    slug: "fast-track-casablanca", code: "CMN", city: "Casablanca", airport: "Casablanca Mohammed V Airport",
    image: "/media/city-casablanca.webp", photo: "/media/airport-casablanca-mohammed-v.webp",
    distance: "30 km south-east of Casablanca",
    routes: "Royal Air Maroc's main hub, with long-haul flights to North America, the Gulf and West Africa.",
    intro: "Mohammed V is Morocco's largest international airport. Long-haul arrivals land together, and peak immigration queues often pass 90 minutes.",
    local: "CMN has two main terminals. Tell us your flight number and your agent meets you in the right one. Ask us about connections between Terminal 1 and Terminal 2.",
    transfers: "central Casablanca, or onward to Rabat or Marrakech",
    hotels: "Hyatt Regency, Sofitel, Kenzi Tower and business hotels",
    faq: [
      { q: "Can you help with a connection at Casablanca CMN?", a: "Transit help is available on request. Send your full itinerary before you travel and we confirm whether your connection can be covered." },
    ],
  },
  {
    slug: "fast-track-agadir", code: "AGA", city: "Agadir", airport: "Agadir Al Massira Airport",
    image: "/media/city-agadir.webp", photo: "/media/airport-agadir-al-massira.webp",
    distance: "25 km east of Agadir",
    routes: "Holiday flights from the UK, France, Germany, Scandinavia and the Netherlands.",
    intro: "Agadir is a beach and resort gateway. In winter-sun and summer season several full flights can land at once and the immigration hall fills quickly.",
    local: "Charter flights make up much of the traffic here and are covered, whichever airline you fly.",
    transfers: "Agadir, Taghazout, Aourir and the resorts along the Souss coast",
    hotels: "Sofitel Agadir, Royal Atlas, Riu Palace and Taghazout surf resorts",
    faq: [{ q: "Do you cover charter flights into Agadir?", a: "Yes. Charter arrivals and departures at Agadir Al Massira are covered." }],
  },
  {
    slug: "fast-track-tangier", code: "TNG", city: "Tangier", airport: "Tangier Ibn Battouta Airport",
    image: "/media/city-tangier.webp", photo: "/media/airport-tangier-ibn-battouta.webp",
    distance: "15 km south-west of Tangier",
    routes: "Direct routes to Spain, France, Belgium and the Netherlands.",
    intro: "Ibn Battouta is the main international gateway to northern Morocco, with dozens of daily links to Europe.",
    local: "Many visitors continue along the north coast or into the Rif. Add a private transfer and your driver waits outside arrivals.",
    transfers: "Tangier, the north coast, Asilah or Chefchaouen",
    hotels: "El Minzah, Hilton Tangier and Mövenpick",
    faq: [{ q: "Can I get a transfer from Tangier airport to Chefchaouen?", a: "Yes. Ask for a private transfer with your booking and give Chefchaouen as the drop-off. We confirm the price for the distance before you pay." }],
  },
  {
    slug: "fast-track-fes", code: "FEZ", city: "Fès", airport: "Fès-Saïss Airport",
    image: "/media/city-fes.webp", photo: "/media/airport-fes-saiss.webp",
    distance: "15 km south of Fès",
    routes: "Direct routes from France, Spain, Belgium, Italy and the Netherlands.",
    intro: "Saïss is the gateway to Morocco's imperial heartland. It gets busy around Eid, pilgrimage dates and the summer heritage season.",
    local: "Cars cannot enter most of the old medina. Give us your riad's name so the driver can take you to the closest gate.",
    transfers: "your medina riad, the Ville Nouvelle, Meknès or Ifrane",
    hotels: "Riad Fès, Palais Faraj and Dar Bensouda",
    faq: [{ q: "Can you receive a pilgrimage or tour group at Fès?", a: "Yes. Contact us ahead of time for groups of six or more arriving on international flights." }],
  },
  {
    slug: "fast-track-rabat", code: "RBA", city: "Rabat", airport: "Rabat-Salé Airport",
    image: "/media/city-rabat.webp", photo: "/media/airport-rabat-sale.webp",
    distance: "10 km north-east of Rabat",
    routes: "Direct routes from France, Spain, Belgium, the Netherlands and the Gulf.",
    intro: "Rabat-Salé serves the capital, its embassies and ministries. Many travellers here are on official or business trips where timing and discretion matter.",
    local: "For delegations and protocol-sensitive visits, contact us before booking so we can plan the meeting point and vehicles.",
    transfers: "central Rabat, the embassy quarter or Casablanca",
    hotels: "Sofitel Rabat, La Villa Mandarine and La Tour Hassan",
    faq: [{ q: "Do you handle official delegations in Rabat?", a: "Yes. Contact us in advance so the meeting, escort and vehicles can be coordinated." }],
  },
  {
    // CONFIRM: the About page says six airports and leaves Tetouan out.
    slug: "fast-track-tetouan", code: "TTU", city: "Tetouan", airport: "Tetouan Sania Ramel Airport",
    image: "/media/city-tetouan.webp", photo: "/media/airport-tetouan-sania-ramel.webp",
    distance: "5 km from central Tetouan",
    routes: "Direct routes from Spain, France, Belgium and the Netherlands.",
    intro: "Sania Ramel is a small airport close to the city, busiest in summer when families return from Europe.",
    local: "It is a short drive to the UNESCO-listed medina and to the Mediterranean beaches at Martil and M'diq.",
    transfers: "the Tetouan medina, Martil, M'diq, Chefchaouen or Tangier",
    hotels: "medina riads and coastal villas",
    faq: [{ q: "How far is Tetouan airport from Chefchaouen?", a: "About one hour by road. A private transfer can be added to your booking." }],
  },
];

export type Excursion = {
  slug: string; source?: string; name: string; price: number; was?: number; image: string;
  gallery: string[]; blurb: string; duration: string; includes: string[];
};

const agafayBase = ["Hotel pick-up and drop-off by air-conditioned 4x4 or van", "English-speaking driver-guide", "30-minute guided camel ride", "Swimming pool access"];

export const excursions: Excursion[] = [
  {
    slug: "hot-air-balloon-marrakech-sunrise-flight-atlas-mountains-view",
    source: "hot-air-balloon-marrakech-sunrise-flight-atlas-mountains-view",
    name: "Hot air balloon over Marrakech at sunrise", price: 250, was: 280,
    image: "/media/balloon-marrakech-sunrise.webp",
    gallery: ["/media/balloon-marrakech-fleet.webp", "/media/balloon-breakfast-terrace.webp", "/media/balloon-mint-tea-ceremony.webp", "/media/balloon-blue-dress.webp"],
    blurb: "An early pick-up, a sunrise flight with Atlas views, then a Moroccan breakfast in a Berber tent.",
    duration: "Early morning",
    includes: ["Hotel transfers", "Sunrise balloon flight", "Moroccan breakfast in a Berber tent"],
  },
  {
    slug: "agafay-desert-quad-camel-ride-with-gnawa-show-dinner-marrakech",
    source: "agafay-desert-quad-camel-ride-with-gnawa-show-dinner-marrakech",
    name: "Agafay quad, camel ride and Gnawa dinner", price: 250.64,
    image: "/media/agafay-moroccan-dinner.webp", gallery: ["/media/agafay-pool-terrace-dining.webp", "/media/quad-desert-dunes.webp"],
    blurb: "Afternoon into evening in the Agafay desert: camel, one hour of quad biking, pool, live Gnawa music and dinner.",
    duration: "Departs 15:00",
    includes: [...agafayBase, "1 hour quad biking", "Live Gnawa show", "Moroccan dinner"],
  },
  {
    slug: "agafay-desert-buggy-camel-ride-with-gnawa-show-dinner-marrakech",
    source: "agafay-desert-buggy-camel-ride-with-gnawa-show-dinner-marrakech-copy",
    name: "Agafay buggy, camel ride and Gnawa dinner", price: 315.86,
    image: "/media/buggy-agafay-marrakech.webp", gallery: ["/media/agafay-moroccan-dinner.webp", "/media/agafay-pool-terrace-dining.webp"],
    blurb: "The evening programme with a one-hour guided buggy drive in place of the quad.",
    duration: "Departs 15:00",
    includes: [...agafayBase, "1 hour guided buggy ride", "Live Gnawa show", "Moroccan dinner"],
  },
  {
    slug: "agafay-desert-quad-camel-ride-with-pool-moroccan-lunch-marrakech",
    source: "agafay-desert-quad-camel-ride-with-pool-moroccan-lunch-marrakech",
    name: "Agafay quad, pool and Moroccan lunch", price: 241.32,
    image: "/media/agafay-pool-terrace-dining.webp", gallery: ["/media/agafay-lunch-buffet.webp", "/media/quad-desert-dunes.webp"],
    blurb: "A day trip: camel, quad, sunbeds by the pool and lunch, back before the evening.",
    duration: "Departs 10:00",
    includes: [...agafayBase, "1 hour quad biking", "Sunbeds", "Moroccan lunch"],
  },
  {
    slug: "agafay-desert-buggy-camel-ride-with-pool-moroccan-lunch-marrakesh",
    source: "agafay-desert-buggy-camel-ride-with-pool-moroccan-lunch-marrakesh",
    name: "Agafay buggy, pool and Moroccan lunch", price: 306.54,
    image: "/media/agafay-lunch-buffet.webp", gallery: ["/media/buggy-agafay-marrakech.webp", "/media/agafay-pool-terrace-dining.webp"],
    blurb: "The day trip with a one-hour guided buggy drive, pool time and lunch.",
    duration: "Departs 10:00",
    includes: [...agafayBase, "1 hour guided buggy ride", "Sunbeds", "Moroccan lunch"],
  },
  {
    slug: "luxury-quad-marrakech",
    name: "Quad biking in the Palmeraie and Agafay", price: 80,
    image: "/media/quad-palmeraie-marrakech.webp", gallery: ["/media/quad-desert-dunes.webp"],
    blurb: "Guided quad ride through palm groves, desert tracks and Berber villages.",
    duration: "On request",
    includes: ["Quad bike", "Professional guide"],
  },
];

export const euro = (n: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
