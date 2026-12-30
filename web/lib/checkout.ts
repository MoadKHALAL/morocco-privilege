// Rules copied from the live checkout (moroccoprivilege.ma/pre-checkout/), read on 27 December 2026.
import { packages } from "./site";

export const NOTICE_HOURS = 48;

export const checkoutAirports = [
  { code: "RAK", name: "Marrakech Menara", city: "Marrakech", domesticSuspended: true, transferQuoted: false },
  { code: "CMN", name: "Casablanca Mohammed V", city: "Casablanca", domesticSuspended: false, transferQuoted: true },
  { code: "AGA", name: "Agadir Al Massira", city: "Agadir", domesticSuspended: false, transferQuoted: true },
  { code: "FEZ", name: "Fès-Saïss", city: "Fès", domesticSuspended: false, transferQuoted: true },
  { code: "RBA", name: "Rabat-Salé", city: "Rabat", domesticSuspended: false, transferQuoted: true },
  { code: "TNG", name: "Tangier Ibn Battouta", city: "Tangier", domesticSuspended: false, transferQuoted: true },
  // CONFIRM: the live checkout does not list Tetouan, although the site has a Tetouan page.
  { code: "TTU", name: "Tetouan Sania Ramel", city: "Tetouan", domesticSuspended: false, transferQuoted: true },
];

/** Packages not listed here are sold at every airport. */
export const onlyAt: Record<string, string[]> = { lounge: ["RAK", "CMN"] };
export const sold = (packageId: string, airport: string) => !airport || !onlyAt[packageId] || onlyAt[packageId].includes(airport);

/** Direct prices apply in Marrakech. Other airports are quoted and billed separately. */
export const cars = [
  { id: "vehicle_h1", name: "Hyundai H1", price: 28, was: 37, seats: 6, bags: 8, image: "/media/car-hyundai-h1.webp" },
  { id: "vehicle_viano", name: "Mercedes Viano / Vito", price: 38, was: 45, seats: 6, bags: 10, image: "/media/car-mercedes-viano.webp" },
  { id: "vehicle_merc_e", name: "Mercedes Class E", price: 69, was: 88, seats: 4, bags: 2, image: "/media/car-mercedes-class-e.webp" },
  { id: "vehicle_merc_s", name: "Mercedes Class S", price: 149, was: 188, seats: 4, bags: 2, image: "/media/car-mercedes-class-s.webp" },
];

// CONFIRM: like the live checkout, these are added once per booking, not per person.
export const checkoutExcursions = [
  { id: "quad", name: "Luxury quad experience", price: 80, image: "/media/quad-palmeraie-marrakech.webp" },
  { id: "balloon", name: "Hot air balloon at sunrise", price: 250, was: 280, image: "/media/balloon-marrakech-sunrise.webp" },
];

export type Order = { packageId: string; airport: string; adults: number; children: number; infants: number; vehicle: string; excursions: string[] };

/** Totals exclude tax. The payment server must recalculate them; never trust these. */
export function price(o: Order) {
  const pack = packages.find((p) => p.id === o.packageId);
  // Terms: infants free; beyond two, each extra infant is half the adult price.
  const service = pack ? pack.price * (o.adults + o.children) + (pack.price / 2) * Math.max(0, o.infants - 2) : 0;
  const car = cars.find((c) => c.id === o.vehicle);
  const quoted = !!car && !!checkoutAirports.find((a) => a.code === o.airport)?.transferQuoted;
  const transfer = car && !quoted ? car.price : 0;
  const excursions = checkoutExcursions.filter((e) => o.excursions.includes(e.id)).reduce((n, e) => n + e.price, 0);
  return { pack, car, quoted, service, transfer, excursions, total: service + transfer + excursions };
}
