import Image from "next/image";
import Link from "next/link";
import { airports, site } from "@/lib/site";
import { MobileMenu } from "./menu";

export const nav = [
  ["Airports", "/fast-track-morocco/"],
  ["Packages", "/our-fasttrack-packages/"],
  ["Excursions", "/excursions/"],
  ["About", "/about-morocco-privilege/"],
  ["FAQ", "/faq/"],
  ["Contact", "/contact/"],
];

const Logo = () => (
  <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
    <Image src="/media/logo-morocco-privilege.webp" alt={site.name} width={144} height={52} priority />
  </Link>
);

export function Header() {
  return (
    <header className="glass sticky top-0 z-40 text-paper">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-3.5 py-2 text-[0.95rem] hover:bg-white/10">{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/book/" className="btn btn-signal min-h-11! px-5! text-sm whitespace-nowrap"><span>Book<span className="hidden sm:inline"> fast track</span></span></Link>
          <MobileMenu items={nav} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const column = (title: string, links: string[][]) => (
    <div>
      <p className="mb-3 font-semibold text-teal-soft">{title}</p>
      <ul className="space-y-1">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="inline-block py-1 opacity-85 hover:underline hover:opacity-100">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap section grid gap-10 pb-10! md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs opacity-80">Airport fast track, meet and assist and private transfers across Morocco.</p>
          <a className="mt-4 inline-block py-1 font-semibold underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        {column("Airports", airports.map((a) => [`Fast track ${a.city}`, `/${a.slug}/`]))}
        {column("Explore", nav)}
        {column("Legal", [["Privacy policy", "/privacy-policy/"], ["Terms and conditions", "/terms-and-conditions/"], ["Refunds and returns", "/refund-returns/"]])}
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-sm">
        <p>© {new Date().getFullYear()} {site.name}. Built by M5 TECH AGENCY.</p>
        <Image src="/media/payment-cmi-visa-mastercard.webp" alt="CMI, Visa and Mastercard" width={222} height={48} className="rounded-md bg-white p-1" />
      </div>
    </footer>
  );
}
