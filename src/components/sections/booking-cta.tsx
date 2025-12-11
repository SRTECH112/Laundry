import Link from "next/link";
import { Button } from "@/components/ui/button";

const highlights = [
  {
    title: "Digital receipts",
    description: "Track pickups, payments, and garment photos inside your inbox within minutes of booking.",
  },
  {
    title: "Supabase-secured",
    description: "Every booking is logged inside Supabase with admin-only dashboards for quick edits.",
  },
  {
    title: "Automated emails",
    description: "Resend notifies you when drivers are on the way, clothes are cleaned, and deliveries are out.",
  },
];

export function BookingCTASection() {
  return (
    <section className="page-section">
      <div className="container grid gap-10 rounded-[40px] bg-gradient-to-br from-skyfoam-500 to-midnight p-10 text-white lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-skyfoam-100">Premium package</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight lg:text-4xl">
            Concierge pickup, instant receipts, and live chat in one tap.
          </h2>
          <p className="mt-4 text-white/80">
            Book via Messenger or Telegram, receive digital receipts instantly, and manage repeat schedules without a phone call.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary" className="bg-white text-midnight">
              <Link href="/booking/new">Book Pickup</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="border-white/30 text-white hover:bg-white/10">
              <a href="https://m.me/laundryshopname" target="_blank" rel="noreferrer noopener">
                Send Message
              </a>
            </Button>
          </div>
        </div>
        <div className="space-y-6 rounded-[32px] bg-white/10 p-6 backdrop-blur">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/20 p-4">
              <p className="text-lg font-semibold">{item.title}</p>
              <p className="text-sm text-white/80">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
