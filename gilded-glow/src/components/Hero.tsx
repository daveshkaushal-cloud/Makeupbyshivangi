"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, CalendarHeart, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { bookingStore, scrollToBooking } from "@/lib/bookingStore";

/* ============================================================
   Hero — editorial split: text left, portrait right,
   glassmorphic availability bar, floating trust pills.
   ============================================================ */

const FUNCTION_TYPES = [
  "Bridal",
  "Engagement / Sangeet",
  "Reception",
  "Party / Editorial",
];

const TRUST = [
  { label: "500+ Brides Transformed", icon: Sparkles },
  { label: "100% Luxury International Vanity", icon: Check },
  { label: "Pan-India & Destination Weddings", icon: MapPin },
];

export function Hero() {
  const [eventDate, setEventDate] = React.useState("");
  const [functionType, setFunctionType] = React.useState("");
  const [city, setCity] = React.useState("");

  const handleCheckAvailability = () => {
    bookingStore.set({ eventDate, functionType, city });
    scrollToBooking();
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-ivory pt-10 sm:pt-14"
    >
      {/* Decorative gold radial glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-champagne/20 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 xl:gap-12">
        {/* LEFT: copy */}
        <motion.div
          className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-script text-3xl text-bronze sm:text-4xl">
            Gilded Glow by Shivangi
          </p>

          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            <span className="text-gold-gradient italic">Timeless Bridal Radiance</span>
            ,<br className="hidden sm:block" /> Crafted for Your Forever
          </h1>

          <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-muted sm:text-xs">
            Makeup Artist · Pan-India &amp; Destination Weddings
          </p>

          <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-muted sm:text-base">
            HD &amp; airbrush artistry that enhances your natural Indian skin —
            never cakey, always luminous. Built on an international luxury
            vanity and eight years of bridal devotion.
          </p>

          {/* Floating trust pills */}
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {TRUST.map((t) => (
              <li
                key={t.label}
                className="inline-flex items-center gap-2 rounded-full border border-gold-border-soft bg-ivory/70 px-3.5 py-2 font-sans text-[11px] font-medium tracking-wide text-espresso backdrop-blur-sm sm:text-xs"
              >
                <t.icon className="h-3.5 w-3.5 text-gold" />
                {t.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#transformations">View Transformations</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#portfolio">Explore the Lookbook</a>
            </Button>
          </div>
        </motion.div>

        {/* RIGHT: editorial portrait */}
        <motion.div
          className="relative order-1 lg:order-2 lg:col-span-6 xl:col-span-7"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-gold-border bg-ivory shadow-[0_40px_80px_-30px_rgba(30,18,10,0.45)] lg:aspect-[5/6] lg:max-w-none">
            {/* gold inner frame */}
            <div className="pointer-events-none absolute inset-3 z-10 rounded-[1.5rem] border border-gold/40" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80"
              alt="Indian bride in editorial bridal makeup with traditional gold jewellery"
              className="h-full w-full object-cover"
            />
            {/* corner caption */}
            <div className="absolute bottom-4 left-4 z-20 rounded-xl border border-gold-border bg-espresso/70 px-3.5 py-2 backdrop-blur-md">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-champagne">
                Editorial Bridal
              </p>
              <p className="font-serif text-sm text-ivory">HD Glow · Delhi NCR</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick-Action Availability Bar */}
      <motion.div
        className="relative z-20 mx-auto -mt-6 max-w-5xl px-4 pb-10 sm:px-6 lg:-mt-10 lg:px-8"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="rounded-2xl border border-gold-border bg-ivory/80 p-4 shadow-[0_24px_60px_-30px_rgba(30,18,10,0.4)] backdrop-blur-xl sm:p-5 lg:p-6">
          <div className="mb-3 flex items-center gap-2">
            <CalendarHeart className="h-4 w-4 text-gold" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-espresso">
              Check Date Availability
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Event Date">
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                aria-label="Event date"
                className="h-11 w-full rounded-lg border border-gold-border bg-cream/60 px-3 font-sans text-sm text-espresso outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
            </Field>
            <Field label="Function Type">
              <select
                value={functionType}
                onChange={(e) => setFunctionType(e.target.value)}
                aria-label="Function type"
                className="h-11 w-full rounded-lg border border-gold-border bg-cream/60 px-3 font-sans text-sm text-espresso outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              >
                <option value="">Select function</option>
                {FUNCTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="City">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Udaipur"
                aria-label="City"
                className="h-11 w-full rounded-lg border border-gold-border bg-cream/60 px-3 font-sans text-sm text-espresso placeholder:text-muted/60 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
            </Field>
            <div className="flex items-end">
              <Button
                onClick={handleCheckAvailability}
                size="md"
                className="w-full"
              >
                Check Availability
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hairline */}
      <div className="gold-hairline mx-auto max-w-7xl" />
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
