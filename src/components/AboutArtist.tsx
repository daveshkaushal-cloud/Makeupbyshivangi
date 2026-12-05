"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { MapPin, Plane, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/BeforeAfterSlider";

/* ============================================================
   AboutArtist — editorial asymmetric layout
   ============================================================ */

const STATS = [
  { value: "500+", label: "Brides Transformed" },
  { value: "8+", label: "Years of Artistry" },
  { value: "Pan-India", label: "& Destination Weddings" },
];

export function AboutArtist() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-gradient-to-b from-cream to-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <motion.div
            className="relative lg:col-span-5"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[2rem] border border-gold bg-cream shadow-[0_40px_80px_-30px_rgba(30,18,10,0.45)] lg:mx-0 lg:ml-4 lg:max-w-none">
              {/* decorative gold frame */}
              <div className="pointer-events-none absolute inset-3 z-10 rounded-[1.5rem] border border-gold/50" />
              <div className="pointer-events-none absolute inset-6 z-10 rounded-[1.25rem] border border-gold/25" />
              {/* corner accents */}
              <Corner className="left-1.5 top-1.5 z-20 h-6 w-6 border-l-2 border-t-2 border-gold" />
              <Corner className="right-1.5 top-1.5 z-20 h-6 w-6 border-r-2 border-t-2 border-gold" />
              <Corner className="bottom-1.5 left-1.5 z-20 h-6 w-6 border-b-2 border-l-2 border-gold" />
              <Corner className="bottom-1.5 right-1.5 z-20 h-6 w-6 border-b-2 border-r-2 border-gold" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1000&q=80"
                alt="Portrait of Shivangi, bridal makeup artist and founder of Gilded Glow"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating signature tag */}
            <div className="absolute -bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-gold-border bg-ivory px-5 py-3 text-center shadow-lg lg:left-auto lg:right-6 lg:translate-x-0">
              <p className="font-script text-2xl text-bronze">Shivangi</p>
              <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted">
                Founder &amp; Lead Artist
              </p>
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              script="The Artist"
              title="Enhancing, Never Masking"
              align="left"
            />

            <p className="mt-6 font-serif text-2xl italic leading-snug text-espresso">
              &ldquo;I don&apos;t paint a face — I elevate the woman beneath it.&rdquo;
            </p>

            <div className="mt-6 space-y-4 font-sans text-sm leading-relaxed text-muted sm:text-base">
              <p>
                For over eight years, Shivangi has devoted her craft to one
                belief: Indian skin deserves to look like itself — only more
                luminous. Her signature is the absence of cakey layers; a base
                that breathes, eyes that tell a story, and a finish engineered
                for the unforgiving honesty of wedding photography.
              </p>
              <p>
                Trained across HD and airbrush techniques, and built on an
                international luxury vanity, every look is bespoke — read
                against your skin tone, your draping, the lighting of your
                venue and the story of your day. Artistry over trend, always.
              </p>
            </div>

            {/* Studio + travel */}
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-gold" />
                <span className="font-sans text-xs text-espresso">
                  Studio · Greater Kailash II, Delhi NCR
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Plane className="h-4 w-4 text-gold" />
                <span className="font-sans text-xs text-espresso">
                  Travels Pan-India &amp; Destination Weddings
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gold-border-soft pt-6">
              {STATS.map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <p className="font-serif text-2xl font-semibold text-gold-gradient sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.16em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-ivory px-4 py-2 font-sans text-[11px] uppercase tracking-[0.16em] text-espresso">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                HD &amp; Airbrush Certified
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-ivory px-4 py-2 font-sans text-[11px] uppercase tracking-[0.16em] text-espresso">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                Bridal Specialist
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Corner({ className }: { className?: string }) {
  return <span aria-hidden className={className} />;
}
