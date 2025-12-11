import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { TestimonialsSlider } from "@/components/sections/testimonials-slider";
import { CoverageMapSection } from "@/components/sections/coverage-map";
import { BookingCTASection } from "@/components/sections/booking-cta";
import { PriceCalculator } from "@/components/sections/price-calculator";

export default function Home({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  return (
    <div className="space-y-12">
      <HeroSection />
      <ServicesSection />
      <PriceCalculator searchParams={searchParams} />
      <TestimonialsSlider />
      <CoverageMapSection />
      <BookingCTASection />
    </div>
  );
}
