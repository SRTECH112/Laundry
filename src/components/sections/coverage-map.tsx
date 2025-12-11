export function CoverageMapSection() {
  return (
    <section className="page-section bg-mist/60">
      <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="section-heading">Where we pick up daily</p>
          <p className="section-subheading">
            Uptown to Makati and nearby premium villages. Book before 2PM for same-day pickup.
          </p>
          <ul className="mt-6 space-y-3 text-midnight/80">
            {[
              "BGC & Uptown",
              "McKinley Hill",
              "Ayala South",
              "Makati CBD",
              "Rockwell",
              "Greenhills",
            ].map((area) => (
              <li key={area} className="flex items-center gap-3 text-base">
                <span className="h-2 w-2 rounded-full bg-skyfoam-400" />
                {area}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-[32px] shadow-floating">
          <iframe
            title="Service Coverage Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.975081207166!2d121.04287307578554!3d14.6035089779463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c8ff2ad8d3b7%3A0x343d58ac6c7c0e02!2sBonifacio%20Global%20City!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
            width="100%"
            height="400"
            className="w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
