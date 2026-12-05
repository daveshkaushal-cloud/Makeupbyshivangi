import * as React from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   GG Emblem — Gilded Glow by Shivangi brand mark
   Outer thin gold ring + inner monogram "GG" in Cormorant,
   with curved "GILDED GLOW" text along the top arc and a
   small "EST · DELHI NCR" along the bottom arc.
   Used by Navbar + Footer.
   ============================================================ */

interface GgEmblemProps {
  className?: string;
  /** show the curved wordmark ring around the monogram */
  ringed?: boolean;
  title?: string;
}

export function GgEmblem({
  className,
  ringed = true,
  title = "Gilded Glow by Shivangi",
}: GgEmblemProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={title}
      className={cn("h-11 w-11", className)}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="gg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8E5B1A" />
          <stop offset="35%" stopColor="#C89236" />
          <stop offset="50%" stopColor="#E8C678" />
          <stop offset="65%" stopColor="#C89236" />
          <stop offset="100%" stopColor="#8E5B1A" />
        </linearGradient>
      </defs>

      {/* Outer ring */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="url(#gg-gold)"
        strokeWidth="1.2"
      />
      {/* Inner thin ring */}
      <circle
        cx="60"
        cy="60"
        r="40"
        fill="none"
        stroke="url(#gg-gold)"
        strokeWidth="0.6"
        opacity="0.55"
      />

      {ringed && (
        <>
          {/* Top arc text: GILDED GLOW */}
          <path
            id="gg-top-arc"
            d="M 18 60 A 42 42 0 0 1 102 60"
            fill="none"
          />
          <text
            fill="url(#gg-gold)"
            fontFamily="var(--font-sans)"
            fontSize="6.5"
            letterSpacing="2.4"
            fontWeight="500"
          >
            <textPath href="#gg-top-arc" startOffset="50%" textAnchor="middle">
              GILDED GLOW
            </textPath>
          </text>
          {/* Bottom arc text: BY SHIVANGI */}
          <path
            id="gg-bottom-arc"
            d="M 22 60 A 38 38 0 0 0 98 60"
            fill="none"
          />
          <text
            fill="url(#gg-gold)"
            fontFamily="var(--font-sans)"
            fontSize="5"
            letterSpacing="1.6"
            fontWeight="400"
            opacity="0.8"
          >
            <textPath href="#gg-bottom-arc" startOffset="50%" textAnchor="middle">
              · BY SHIVANGI ·
            </textPath>
          </text>
        </>
      )}

      {/* Monogram GG */}
      <text
        x="60"
        y="60"
        textAnchor="middle"
        dominantBaseline="central"
        fill="url(#gg-gold)"
        fontFamily="var(--font-serif)"
        fontSize="34"
        fontWeight="600"
        letterSpacing="-1"
      >
        GG
      </text>
    </svg>
  );
}

/** Full lockup: emblem + wordmark text beside it */
export function GgLogoLockup({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <GgEmblem className="h-11 w-11 shrink-0" />
      <div className="leading-none">
        <div className="font-serif text-lg font-semibold tracking-tight text-espresso">
          Gilded Glow
        </div>
        <div className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.22em] text-bronze">
          By Shivangi
        </div>
      </div>
    </div>
  );
}
