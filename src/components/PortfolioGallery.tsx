"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Sparkles, Scissors, Gem } from "lucide-react";
import {
  PORTFOLIO,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/lib/data";
import { SectionHeading } from "@/components/BeforeAfterSlider";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

/* ============================================================
   PortfolioGallery — The Lookbook
   - Filter tabs w/ animated gold underline (layoutId)
   - Editorial masonry (CSS columns)
   - Hover zoom + caption overlay
   - Lightbox w/ look details
   ============================================================ */

type FilterKey = "all" | PortfolioCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Looks" },
  { key: "bridal", label: "Bridal" },
  { key: "engagement", label: "Engagement & Sangeet" },
  { key: "reception", label: "Reception" },
  { key: "editorial", label: "Editorial & Party" },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06 },
  },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function PortfolioGallery() {
  const [filter, setFilter] = React.useState<FilterKey>("all");
  const [activeItem, setActiveItem] = React.useState<PortfolioItem | null>(null);

  const items = React.useMemo(
    () =>
      filter === "all"
        ? PORTFOLIO
        : PORTFOLIO.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section
      id="portfolio"
      className="relative scroll-mt-20 bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          script="The Lookbook"
          title="A Portfolio of Radiance"
          subtitle="An edited selection of brides, sangeet muses and editorial faces — each finished for the camera, the lighting and the moment."
        />

        {/* Filter tabs */}
        <div className="no-scrollbar mt-10 flex justify-start gap-1 overflow-x-auto pb-2 sm:justify-center">
          {FILTERS.map((f) => {
            const isActive = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={isActive}
                className={cn(
                  "relative shrink-0 px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 sm:text-xs",
                  isActive
                    ? "text-bronze"
                    : "text-espresso/55 hover:text-espresso"
                )}
              >
                {f.label}
                {isActive && (
                  <motion.span
                    layoutId="portfolio-underline"
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-bronze via-gold to-champagne"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Masonry grid */}
        <motion.div
          key={filter}
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-10 columns-2 gap-4 [column-fill:balance] sm:gap-5 md:columns-3"
        >
          {items.map((p) => (
            <motion.button
              key={p.id}
              variants={item}
              type="button"
              onClick={() => setActiveItem(p)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold-border-soft bg-ivory text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mb-5"
              aria-label={`Open ${p.title} — ${p.brideName}`}
            >
              <CardImage p={p} />
              <CaptionOverlay p={p} />
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={!!activeItem}
        onClose={() => setActiveItem(null)}
        image={
          activeItem
            ? { url: activeItem.imageUrl, alt: `${activeItem.title} — ${activeItem.brideName}` }
            : undefined
        }
      >
        {activeItem && <LookDetails p={activeItem} />}
      </Lightbox>
    </section>
  );
}

/* ---------- Card image w/ aspect variety ---------- */

function CardImage({ p }: { p: PortfolioItem }) {
  const aspect =
    p.aspect === "tall"
      ? "aspect-[3/4]"
      : p.aspect === "wide"
      ? "aspect-[4/3]"
      : "aspect-square";
  return (
    <div className={cn("relative w-full overflow-hidden", aspect)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.imageUrl}
        alt={`${p.title} — bridal makeup by Shivangi featuring ${p.brideName}`}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* gold border reveal on hover */}
      <div className="pointer-events-none absolute inset-0 border border-gold/0 transition-all duration-500 group-hover:border-gold/60 group-hover:inset-1.5" />
    </div>
  );
}

function CaptionOverlay({ p }: { p: PortfolioItem }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-espresso/85 via-espresso/40 to-transparent p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
      <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-champagne">
        {p.categoryLabel} · {p.city}
      </p>
      <p className="mt-1 font-serif text-lg text-ivory">
        {p.brideName} · {p.title}
      </p>
    </div>
  );
}

/* ---------- Lightbox look details ---------- */

function LookDetails({ p }: { p: PortfolioItem }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-bronze">
          {p.categoryLabel}
        </p>
        <h3 className="mt-1 font-serif text-2xl text-espresso">{p.title}</h3>
        <p className="mt-1 font-script text-2xl text-bronze">{p.brideName}</p>
      </div>
      <div className="gold-hairline" />
      <dl className="grid grid-cols-1 gap-3">
        <Detail icon={Sparkles} label="Finish" value={p.finish} />
        <Detail icon={MapPin} label="City / Venue" value={p.city} />
        <Detail icon={Scissors} label="Hair & Styling" value={p.hairCredits} />
        <Detail icon={Gem} label="Draping" value={p.drapingCredits} />
      </dl>
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-gold-border-soft bg-cream/50 p-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
      <div>
        <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-muted">
          {label}
        </dt>
        <dd className="mt-0.5 font-serif text-sm text-espresso">{value}</dd>
      </div>
    </div>
  );
}
