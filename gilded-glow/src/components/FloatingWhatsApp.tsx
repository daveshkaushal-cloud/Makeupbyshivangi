"use client";

import * as React from "react";
import { waLink } from "@/lib/data";

/* ============================================================
   FloatingWhatsApp — fixed bottom-right pulse button
   Opens a pre-filled WhatsApp chat in a new tab.
   Inline SVG WhatsApp glyph (lucide has no WA logo).
   ============================================================ */

export function FloatingWhatsApp() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const message =
    "Hi Shivangi, I'd like to enquire about bridal makeup availability.";

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shivangi on WhatsApp"
      className={[
        "fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full",
        "bg-gradient-to-br from-emerald-600 to-emerald-700 text-white",
        "shadow-[0_12px_30px_-6px_rgba(16,185,129,0.6)] ring-2 ring-gold/70",
        "transition-all duration-300 hover:scale-105 animate-wa-pulse",
        "bottom-[calc(1.25rem+env(safe-area-inset-bottom))]",
        show ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <WhatsAppGlyph className="h-7 w-7" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}

/* Inline WhatsApp logo SVG (paths adapted from the official WA glyph) */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M16.04 3.2c-7.06 0-12.8 5.73-12.8 12.8 0 2.26.6 4.46 1.74 6.4L3.2 28.8l6.6-1.73a12.74 12.74 0 0 0 6.24 1.6h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06a12.72 12.72 0 0 0-9.06-3.75zm0 23.04h-.01c-1.9 0-3.77-.51-5.4-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.4a10.6 10.6 0 0 1-1.62-5.66c0-5.87 4.78-10.64 10.65-10.64 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.12 7.53c0 5.87-4.78 10.64-10.65 10.64zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55-.18-.01-.4-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.75.75.32 1.34.51 1.79.66.75.24 1.44.21 1.98.13.6-.09 1.89-.77 2.16-1.51.27-.74.27-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}
