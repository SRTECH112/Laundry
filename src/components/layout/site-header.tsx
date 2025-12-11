import Link from "next/link";

import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/80 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="text-2xl font-semibold text-midnight">
          Laundry Shop Name
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slatewash/70 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-midnight">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link href="/pricing">Check Pricing</Link>
          </Button>
          <Button asChild>
            <Link href="/booking/new">Book Pickup</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
