"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/data/content";

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="page-section">
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="section-heading">Loved by homes & hospitality pros</p>
          <p className="section-subheading">
            Concierge care, real-time pickup updates, and spotless folds keep us on speed dial for families and boutique hotels alike.
          </p>
          <div className="mt-6 flex gap-4">
            <Button variant="ghost" onClick={prev} aria-label="Previous testimonial">
              ←
            </Button>
            <Button variant="ghost" onClick={next} aria-label="Next testimonial">
              →
            </Button>
          </div>
        </div>
        <motion.div
          key={active.name}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-[32px] bg-white p-8 shadow-floating"
        >
          <p className="text-lg text-midnight/80">“{active.feedback}”</p>
          <div className="mt-8">
            <p className="text-base font-semibold text-midnight">{active.name}</p>
            <p className="text-sm text-slatewash">{active.role}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
