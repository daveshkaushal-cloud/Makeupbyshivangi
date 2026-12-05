"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Droplet } from "lucide-react";
import { VANITY_BRANDS } from "@/lib/data";
import { SectionHeading } from "@/components/BeforeAfterSlider";
import { cn } from "@/lib/utils";

/* ============================================================
   VanityShowcase — dark espresso section
   International brand grid + hygiene promise strip.
   ============================================================ */

const HYGIENE = [
  {
    icon: ShieldCheck,
    title: "Single-Use Applicators",
    desc: "Disposable wands, sponges and spatulas for every bride — zero cross-contamination.",
  },
  {
    icon: Sparkles,
    title: "Sanitised Brushes",
    desc: "Brushes deep-cleaned and sanitised between every client with hospital-grade solution.",
  },
  {
    icon: Droplet,
    title: "Skin-Type Customisation",
    desc: "Foundation, prep and primers chosen for your unique skin type and concern.",
  },
];

export function VanityShowcase() {
  return (
    <section
      id="vanity"
      className="relative scroll-mt-20 overflow-hidden bg-espresso py-20 text-ivory sm:py-24 lg:py-28"
    >
      {/* Decorative gold glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-champagne/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          script="The Luxury Vanity"
          title="International Brands, Impeccable Hygiene"
          subtitle="An edit of the world's most trusted luxury makeup houses — paired with uncompromising hygiene so every bride feels safe, seen and celebrated."
          light
        />

        {/* Brand grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {VANITY_BRANDS.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "group relative flex items-center justify-center overflow-hidden rounded-xl border border-gold-border bg-espresso/60 px-4 py-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:bg-espresso/40"
              )}
            >
              {/* corner ticks */}
              <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-gold/50" />
              <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-gold/50" />
              <span className="font-serif text-lg tracking-wide text-ivory/90 transition-colors group-hover:text-champagne sm:text-xl">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Hygiene Promise */}
        <div className="mt-16">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/60" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
              The Hygiene Promise
            </p>
            <span className="h-px w-8 bg-gold/60" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {HYGIENE.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-gold-border bg-ivory/5 p-6 backdrop-blur-sm"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold-border bg-gold/15 text-gold">
                  <h.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl text-ivory">
                  {h.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ivory/70">
                  {h.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
