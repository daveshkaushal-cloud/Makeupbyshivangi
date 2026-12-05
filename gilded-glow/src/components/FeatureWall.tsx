"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Quote, Play, Instagram, Heart } from "lucide-react";
import { PRESS_LOGOS, TESTIMONIALS, INSTA_POSTS, INSTAGRAM_URL, ARTIST_HANDLE } from "@/lib/data";
import { SectionHeading } from "@/components/BeforeAfterSlider";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

/* ============================================================
   FeatureWall
   1. As Featured In — press wordmark marquee
   2. Bridal Love Notes — testimonials
   3. Instagram Wall — reels grid w/ play overlay
   ============================================================ */

export function FeatureWall() {
  const [activeInsta, setActiveInsta] = React.useState<number | null>(null);

  return (
    <section
      id="feature-wall"
      className="relative scroll-mt-20 bg-gradient-to-b from-cream via-ivory to-cream py-20 sm:py-24 lg:py-28"
    >
      {/* ---------- 1. As Featured In ---------- */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-script text-2xl text-bronze sm:text-3xl">
            As Featured In
          </p>
          <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            Recognised by India&apos;s leading wedding &amp; fashion press
          </p>
        </div>

        {/* Marquee */}
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-10 pr-10">
            {[...PRESS_LOGOS, ...PRESS_LOGOS].map((logo, i) => (
              <PressBadge key={`${logo}-${i}`} name={logo} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gold-hairline" />
      </div>

      {/* ---------- 2. Bridal Love Notes ---------- */}
      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          script="Bridal Love Notes"
          title="Words From Our Brides"
          subtitle="The most treasured reviews — straight from the women who entrusted us with their most photographed day."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col rounded-2xl border border-gold-border bg-ivory p-6 shadow-[0_18px_44px_-26px_rgba(30,18,10,0.3)]"
            >
              <Quote className="h-7 w-7 text-gold/60" />
              <blockquote className="mt-3 flex-1 font-serif text-[15px] italic leading-relaxed text-espresso/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-gold-border-soft pt-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.portrait}
                  alt={`Portrait of bride ${t.brideName}`}
                  className="h-10 w-10 rounded-full border border-gold-border object-cover"
                />
                <div className="leading-tight">
                  <p className="font-serif text-sm font-semibold text-espresso">
                    {t.brideName}
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.16em] text-muted">
                    {t.venue} · {t.city}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gold-hairline" />
      </div>

      {/* ---------- 3. Instagram Wall ---------- */}
      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <Instagram className="h-7 w-7 text-gold" />
          <p className="font-script text-2xl text-bronze sm:text-3xl">
            The Reels Wall
          </p>
          <h3 className="font-serif text-2xl font-semibold text-espresso sm:text-3xl">
            {ARTIST_HANDLE}
          </h3>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] uppercase tracking-[0.2em] text-bronze underline-offset-4 hover:underline"
          >
            Follow on Instagram
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {INSTA_POSTS.map((post, i) => (
            <motion.button
              key={post.id}
              type="button"
              onClick={() => setActiveInsta(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-gold-border-soft bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label={`View Instagram post: ${post.caption}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/45" />
              <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold bg-gold/90 text-espresso shadow-lg">
                  <Play className="h-5 w-5 fill-espresso" />
                </span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-espresso/85 to-transparent p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-sans text-[10px] leading-snug text-ivory line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-ivory px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-espresso transition hover:border-gold hover:-translate-y-0.5"
          >
            <Heart className="h-4 w-4 text-gold" />
            See more on Instagram
          </a>
        </div>
      </div>

      {/* Instagram lightbox */}
      <Lightbox
        open={activeInsta !== null}
        onClose={() => setActiveInsta(null)}
        image={
          activeInsta !== null
            ? {
                url: INSTA_POSTS[activeInsta].imageUrl.replace("w=700", "w=1200"),
                alt: INSTA_POSTS[activeInsta].caption,
              }
            : undefined
        }
      >
        {activeInsta !== null && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Instagram className="h-5 w-5 text-gold" />
              <span className="font-sans text-xs font-semibold tracking-wide text-espresso">
                {ARTIST_HANDLE}
              </span>
            </div>
            <p className="font-serif text-xl text-espresso">
              {INSTA_POSTS[activeInsta].caption}
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-gold via-champagne to-gold px-4 py-2 font-sans text-xs font-medium text-espresso"
            >
              <Play className="h-3.5 w-3.5 fill-espresso" />
              Watch on Instagram
            </a>
          </div>
        )}
      </Lightbox>
    </section>
  );
}

/* ---------- Press wordmark badge ---------- */

function PressBadge({ name }: { name: string }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center whitespace-nowrap rounded-full border border-gold-border-soft bg-ivory/70 px-5 py-2.5 font-serif text-base tracking-wide text-espresso/80 backdrop-blur-sm"
      )}
    >
      {name}
    </span>
  );
}
