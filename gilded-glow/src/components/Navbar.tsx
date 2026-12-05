"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { NAV_LINKS, waLink } from "@/lib/data";
import { scrollToBooking } from "@/lib/bookingStore";
import { Button } from "@/components/ui/Button";
import { GgLogoLockup } from "@/components/GgEmblem";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCta = () => {
    setMobileOpen(false);
    scrollToBooking();
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-gold-border-soft bg-ivory/80 backdrop-blur-xl shadow-[0_4px_24px_-12px_rgba(30,18,10,0.25)]"
          : "border-transparent bg-ivory/55 backdrop-blur-md"
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        {/* Logo */}
        <a
          href="#top"
          aria-label="Gilded Glow by Shivangi — home"
          className="shrink-0"
        >
          <GgLogoLockup />
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-espresso/80 transition-colors hover:text-bronze"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={waLink(
              "Hi Shivangi, I'd like to enquire about bridal makeup availability."
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-full border border-gold-border bg-ivory text-emerald-600 transition hover:-translate-y-0.5 hover:border-gold hover:bg-emerald-600 hover:text-white"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
          <Button onClick={handleCta} size="md">
            Check Date Availability
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full border border-gold-border bg-ivory text-espresso transition hover:bg-gold/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="overflow-hidden border-t border-gold-border-soft bg-ivory/95 backdrop-blur-xl">
              <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-3 font-sans text-sm font-medium uppercase tracking-[0.14em] text-espresso/85 transition hover:bg-gold/10 hover:text-bronze"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 border-t border-gold-border-soft px-4 py-4 sm:px-6">
                <Button onClick={handleCta} size="lg" className="w-full">
                  Check Date Availability
                </Button>
                <a
                  href={waLink(
                    "Hi Shivangi, I'd like to enquire about bridal makeup availability."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-gold-border bg-ivory font-sans text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
