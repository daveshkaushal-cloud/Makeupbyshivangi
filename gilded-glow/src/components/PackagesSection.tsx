"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { PACKAGES, type Package } from "@/lib/data";
import { bookingStore, scrollToBooking } from "@/lib/bookingStore";
import { SectionHeading } from "@/components/BeforeAfterSlider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/* ============================================================
   PackagesSection — 4 tiered luxury bridal packages
   ============================================================ */

export function PackagesSection() {
  const handleSelect = (pkg: Package) => {
    bookingStore.set({ packageId: pkg.id, packageName: pkg.name });
    scrollToBooking();
  };

  return (
    <section
      id="packages"
      className="relative scroll-mt-20 bg-gradient-to-b from-ivory to-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          script="Investment & Artistry"
          title="Bridal Packages"
          subtitle="Transparent, considered packages — from cocktail glam to the complete wedding trousseau. Every package is bespoke to your skin, story and celebration."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <PackageCard pkg={pkg} onSelect={() => handleSelect(pkg)} />
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center font-sans text-xs text-muted">
          * All packages are indicative starting prices. Final pricing is
          confirmed after a consultation, based on venue, dates and add-ons.
        </p>
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  onSelect,
}: {
  pkg: Package;
  onSelect: () => void;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-ivory p-6 transition-all duration-300 hover:-translate-y-1",
        pkg.highlight
          ? "border-gold shadow-[0_24px_60px_-24px_rgba(200,146,54,0.45)]"
          : "border-gold-border shadow-[0_18px_44px_-26px_rgba(30,18,10,0.35)] hover:border-gold/70"
      )}
    >
      {/* Gold corner accents */}
      <Corner className="left-3 top-3 border-l border-t" />
      <Corner className="right-3 top-3 border-r border-t" />
      <Corner className="bottom-3 left-3 border-b border-l" />
      <Corner className="bottom-3 right-3 border-b border-r" />

      {pkg.highlight && (
        <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-bronze via-gold to-champagne px-2.5 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-espresso">
          <Star className="h-3 w-3 fill-espresso" />
          Most Loved
        </div>
      )}

      <div className="relative flex flex-1 flex-col">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
          Package
        </p>
        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-espresso">
          {pkg.name}
        </h3>
        <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted">
          {pkg.tagline}
        </p>

        <div className="mt-5 flex items-baseline gap-1">
          <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-muted">
            From
          </span>
          <span className="font-serif text-3xl font-semibold text-gold-gradient">
            {pkg.priceFrom}
          </span>
        </div>

        <div className="my-5 gold-hairline" />

        <ul className="flex-1 space-y-3">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Check className="h-3 w-3" />
              </span>
              <span className="font-sans text-[13px] leading-snug text-espresso/85">
                {f}
              </span>
            </li>
          ))}
        </ul>

        <Button
          onClick={onSelect}
          variant={pkg.highlight ? "gold" : "outline"}
          size="md"
          className="mt-6 w-full"
        >
          Select &amp; Check Date
        </Button>
      </div>
    </div>
  );
}

function Corner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute h-4 w-4 border-gold/70",
        className
      )}
    />
  );
}
