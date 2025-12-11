"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { premiumBadges } from "@/data/content";

export function HeroSection() {
  return (
    <section className="page-section">
      <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-skyfoam-600 shadow"
          >
            Same-day pickup available ⚡️
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h1 className="text-4xl font-semibold text-midnight sm:text-5xl lg:text-6xl">
              Laundry done. Week saved.
            </h1>
            <p className="text-lg text-slatewash">
              Fresh clothes delivered to your door. Premium wash & fold, dry cleaning, and ironing with concierge pickup in under 60 seconds.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" asChild>
              <Link href="/booking/new">Book Pickup</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/pricing">Check Rates</Link>
            </Button>
          </motion.div>
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid gap-3 sm:grid-cols-3"
          >
            {premiumBadges.map((badge) => (
              <motion.li
                key={badge.title}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 text-sm font-medium text-midnight shadow-floating"
              >
                <badge.icon className="h-5 w-5 text-skyfoam-500" />
                {badge.title}
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="absolute inset-0 -z-10 rounded-[40px] bg-gradient-to-br from-skyfoam-100 via-white to-white blur-3xl" />
          <Image
            src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80"
            alt="Premium laundry facility"
            width={700}
            height={840}
            className="h-full w-full rounded-[40px] object-cover shadow-floating"
            priority
          />
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white/80 p-4 backdrop-blur">
            <p className="text-xs uppercase tracking-wide text-slatewash">Service SLA</p>
            <p className="text-2xl font-semibold text-midnight">24h Wash & Fold</p>
            <p className="text-sm text-slatewash">Rush: 6h express available</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
