import Link from "next/link";
import { BookingPass } from "@/components/booking";
import { HeroVideo } from "@/components/hero-video";
import { Journey } from "@/components/journey";
import { AirportBoard, Cta, ExcursionGrid, Faq, Heading, JsonLd, PackageCards } from "@/components/ui";
import { pickFaq } from "@/lib/faq";
import { faqLd, meta } from "@/lib/seo";

export const metadata = meta(
  "Airport Fast Track in Morocco, VIP Meet & Assist | Morocco Privilege",
  "Skip the immigration queue at Marrakech, Casablanca, Agadir and more. Fast track from €120 per person plus VAT, meet and assist, lounge and private transfers.",
  "/",
);

const faqs = pickFaq([
  "What is a FastTrack airport service and how does it work?",
  "Is FastTrack worth it? What are the real benefits?",
  "How long does the FastTrack process typically take?",
  "How far in advance should I book?",
  "Is FastTrack available for domestic flights within Morocco?",
  "What is your cancellation policy?",
]);

export default function Home() {
  return (
    <>
      <section className="relative isolate -mt-18 overflow-hidden bg-ink pt-32 pb-16 text-paper lg:pb-24">
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-ink/75" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1>Land in Morocco. Walk past the queue.</h1>
            <p className="mt-6 max-w-xl text-lg">
              Morocco Privilege is an airport fast track service in Morocco. An agent meets you, takes you through priority immigration and hands you to your driver, at seven airports from Marrakech to Tetouan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#journey" className="btn btn-line">See what is included</Link>
              <Link href="/fast-track-morocco/" className="btn btn-line">Choose your airport</Link>
            </div>
          </div>
          <BookingPass />
        </div>
      </section>

      <section className="section wrap" id="journey">
        <Heading title="From the aircraft door to your car" lead="Each package covers a different stretch of the walk. Pick one to see where your agent is with you." />
        <Journey />
      </section>

      <section className="wrap pb-24">
        <Heading title="Packages and prices" lead="Prices are per person. Infants under 2 travel free." />
        <PackageCards />
      </section>

      <section className="section wrap pt-0!">
        <Heading title="Seven airports" lead="Each airport works differently. Open yours for distances, local rules and transfer options." />
        <AirportBoard />
      </section>

      <section className="bg-card">
        <div className="section wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2>A person at the gate, not a voucher</h2>
            <p className="mt-5 text-lg text-muted">Your agent wears our identification and holds your name. We follow your flight where tracking data is available and adjust if it is early or late.</p>
            <ul className="mt-6 space-y-3">
              <li><strong>Usually 15 to 30 minutes</strong> from landing to the exit, against 60 to 120 minutes in busy public queues. Times depend on the airport and the day.</li>
              <li><strong>Arabic, French and English</strong> as standard.</li>
              <li><strong>Full refund, less processing fees,</strong> if you cancel more than 48 hours ahead.</li>
            </ul>
            <Link href="/about-morocco-privilege/" className="btn btn-ink mt-8">About our team</Link>
          </div>
          <video controls preload="none" poster="/media/video-poster.webp" className="aspect-[5/3] w-full rounded-3xl bg-ink" aria-label="Morocco Privilege service film">
            <source src="/media/morocco-privilege-fast-track.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="section wrap">
        <Heading title="Days out from Marrakech" lead="Balloon flights at sunrise and the Agafay desert, with hotel pick-up." />
        <ExcursionGrid limit={3} />
        <Link href="/excursions/" className="btn btn-ink mt-8">All excursions</Link>
      </section>

      <section className="section wrap pt-0!">
        <Heading title="Questions travellers ask" />
        <Faq items={faqs} />
        <Link href="/faq/" className="btn btn-line mt-8">All questions</Link>
      </section>
      <JsonLd data={faqLd(faqs)} />
      <Cta />
    </>
  );
}
