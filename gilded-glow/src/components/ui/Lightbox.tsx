"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/* ============================================================
   Lightbox — inline modal primitive (portal-free fixed overlay)
   Used by PortfolioGallery & Instagram wall.
   ============================================================ */

export interface LightboxImage {
  url: string;
  alt: string;
}

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  image?: LightboxImage;
  /** Optional rich content rendered beside / below the image */
  children?: React.ReactNode;
}

export function Lightbox({ open, onClose, image, children }: LightboxProps) {
  // Lock body scroll while open + close on Escape
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-espresso/80 backdrop-blur-md" />

          {/* Close button */}
          <button
            type="button"
            aria-label="Close preview"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-gold-border bg-ivory/90 text-espresso transition hover:bg-gold hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Panel */}
          <motion.div
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gold-border bg-ivory shadow-2xl md:flex-row"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {image && (
              <div className="relative h-[44vh] w-full shrink-0 bg-cream md:h-auto md:w-[62%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            {children && (
              <div
                className={cn(
                  "flex flex-1 flex-col gap-4 overflow-y-auto p-6 md:p-8",
                  !image && "w-full"
                )}
              >
                {children}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
