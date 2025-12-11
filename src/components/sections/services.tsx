import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/content";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ServicesSection() {
  return (
    <section className="page-section bg-white/80">
      <div className="container space-y-8">
        <div className="max-w-2xl">
          <p className="section-heading">Signature Laundry Programs</p>
          <p className="section-subheading">
            Every bundle includes stain pre-treatment, hypoallergenic wash cycles, and eco-friendly packaging.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.id} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-skyfoam-50 text-skyfoam-500">
                    <service.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <CardTitle>{service.name}</CardTitle>
                    <CardDescription>{service.tagline}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-midnight/70">{service.description}</p>
                <p className="text-2xl font-semibold text-midnight">
                  {formatPrice(service.priceStarts)}
                  <span className="text-base font-normal text-slatewash"> / start</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-midnight/70">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-skyfoam-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" className="mt-5" asChild>
                  <a href="/services">Explore Program</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
