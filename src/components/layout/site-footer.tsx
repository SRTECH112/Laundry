export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 backdrop-blur">
      <div className="container grid gap-8 py-12 md:grid-cols-4">
        <div>
          <p className="text-xl font-semibold text-midnight">Laundry Shop Name</p>
          <p className="mt-3 text-sm text-slatewash">
            Fresh, hotel-level laundry care with concierge pickup and eco washing.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slatewash">Business Hours</p>
          <ul className="mt-3 space-y-1 text-sm text-midnight/70">
            <li>Mon – Sat: 7:00 AM – 9:00 PM</li>
            <li>Sunday: 8:00 AM – 6:00 PM</li>
            <li>Same-day cutoff: 2:00 PM</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slatewash">Branches</p>
          <ul className="mt-3 space-y-1 text-sm text-midnight/70">
            <li>Uptown – 23rd St.</li>
            <li>McKinley Hill – Venice Mall</li>
            <li>Makati CBD – Legazpi Village</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slatewash">Contact</p>
          <ul className="mt-3 space-y-1 text-sm text-midnight/70">
            <li>+63 917 000 0000</li>
            <li>Messenger: m.me/laundryshopname</li>
            <li>hello@laundryshopname.com</li>
          </ul>
          <div className="mt-4 text-xs text-slatewash">
            <a href="/terms" className="hover:text-midnight">
              Terms
            </a>{" "}
            ·
            <a href="/privacy" className="ml-1 hover:text-midnight">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
