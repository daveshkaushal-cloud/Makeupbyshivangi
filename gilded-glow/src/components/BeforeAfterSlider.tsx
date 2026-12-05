"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { TRANSFORMATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

/* ============================================================
   BeforeAfterSlider — SIGNATURE FEATURE
   - Two stacked images: before (base) + after (clipped top)
   - Draggable gold divider w/ circular handle (< >)
   - Pointer events + setPointerCapture + touch
   - Category switcher (3 looks) w/ framer-motion crossfade
   - Skin Prep & Key Products panel below
   ============================================================ */

export function BeforeAfterSlider() {
  const [active, setActive] = React.useState(0);
  const transformation = TRANSFORMATIONS[active];

  return (
    <section
      id="transformations"
      className="relative scroll-mt-20 bg-gradient-to-b from-ivory via-cream to-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeading
          script="The Signature Transformation"
          title="Before & After"
          subtitle="Drag the gold divider to reveal the artistry — from freshly prepped skin to luminous, camera-ready bridal glam."
        />

        {/* Category tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {TRANSFORMATIONS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn(
                "rounded-full px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 sm:text-xs",
                active === i
                  ? "bg-gradient-to-r from-gold via-champagne to-gold text-espresso shadow-[0_8px_20px_-8px_rgba(200,146,54,0.6)]"
                  : "border border-gold-border bg-ivory text-espresso/75 hover:border-gold hover:text-bronze"
              )}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Slider + description */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={transformation.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <SliderPair
                  before={transformation.beforeImage}
                  after={transformation.afterImage}
                  alt={transformation.name}
                />
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 font-serif text-lg italic text-muted">
              {transformation.tagline}
            </p>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-muted">
              {transformation.description}
            </p>
          </div>

          {/* Skin prep & products panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gold-border bg-ivory p-5 shadow-[0_20px_50px_-30px_rgba(30,18,10,0.35)] sm:p-6">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-gold" />
                <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-espresso">
                  Skin Prep &amp; Key Products
                </h3>
              </div>
              <p className="mt-2 font-serif text-xl text-espresso">
                {transformation.name}
              </p>

              <ul className="mt-5 divide-y divide-gold-border-soft">
                <AnimatePresence mode="wait">
                  <motion.li
                    key={transformation.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    {transformation.products.map((p) => (
                      <div
                        key={p.name}
                        className="flex items-start gap-3 py-3"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="font-serif text-base leading-tight text-espresso">
                            {p.name}
                          </p>
                          <p className="mt-0.5 font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
                            {p.purpose}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.li>
                </AnimatePresence>
              </ul>

              <div className="mt-5 rounded-xl border border-gold-border-soft bg-cream/60 p-4">
                <p className="font-sans text-[11px] leading-relaxed text-muted">
                  Every look begins with a bespoke skin-prep ritual, customised
                  to your skin type and the lighting of your venue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- The draggable slider pair ---------- */

function SliderPair({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState(50);
  const draggingRef = React.useRef(false);

  const clamp = (n: number) => Math.min(100, Math.max(0, n));

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(clamp(x));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-gold-border bg-cream shadow-[0_30px_70px_-30px_rgba(30,18,10,0.45)] sm:aspect-[16/10]"
      role="slider"
      aria-label={`Before and after comparison for ${alt}. Drag to reveal.`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
    >
      {/* Before (base) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={before}
        alt={`${alt} — before`}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* After (clipped) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={after}
        alt={`${alt} — after`}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      />

      {/* BEFORE / AFTER pills */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-gold-border bg-espresso/70 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-md">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-gold-border bg-gold/90 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso backdrop-blur-md">
        After
      </span>

      {/* Divider line + handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-10"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        {/* gold line */}
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-bronze via-gold to-champagne shadow-[0_0_16px_rgba(200,146,54,0.7)]" />
        {/* handle */}
        <div className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-gold bg-ivory shadow-[0_6px_18px_-4px_rgba(30,18,10,0.45)]">
          <div className="flex items-center">
            <ChevronLeft className="h-4 w-4 text-bronze" />
            <ChevronRight className="-ml-1 h-4 w-4 text-bronze" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Shared section heading ---------- */

export function SectionHeading({
  script,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  script: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <p
        className={cn(
          "font-script text-2xl sm:text-3xl",
          light ? "text-champagne" : "text-bronze"
        )}
      >
        {script}
      </p>
      <h2
        className={cn(
          "mt-1 font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl",
          light ? "text-ivory" : "text-espresso"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 font-sans text-sm leading-relaxed sm:text-base",
            light ? "text-ivory/70" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-5 h-px bg-gradient-to-r from-transparent via-gold to-transparent",
          align === "center" ? "mx-auto w-24" : "w-24"
        )}
      />
    </motion.div>
  );
}
