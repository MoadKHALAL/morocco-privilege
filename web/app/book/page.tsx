import { TriangleAlert } from "lucide-react";
import { Checkout } from "@/components/checkout";
import { NOTICE_HOURS } from "@/lib/checkout";
import { meta } from "@/lib/seo";

export const metadata = meta("Checkout: Book Airport Fast Track in Morocco | Morocco Privilege", "Choose your service, flight, passengers, transfer and excursions, and see the total before you book.", "/book/");

export default function Page() {
  return (
    <div className="wrap section pt-12!">
      <h1 className="text-4xl!">Checkout</h1>
      <p className="mt-4 mb-8 flex gap-3 rounded-2xl border-2 border-teal bg-card p-4 font-semibold">
        <TriangleAlert aria-hidden className="shrink-0 text-teal" />Booking must be done at least {NOTICE_HOURS} hours before your flight.
      </p>
      <Checkout />
    </div>
  );
}
