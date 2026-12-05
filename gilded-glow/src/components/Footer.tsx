import * as React from "react";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { GgEmblem } from "@/components/GgEmblem";
import { NAV_LINKS, INSTAGRAM_URL, ARTIST_HANDLE, waLink } from "@/lib/data";

/* ============================================================
   Footer — espresso dark, gold hairline top border
   ============================================================ */

const POLICIES = [
  {
    title: "Outstation & Destination Travel",
    desc: "For destination weddings, travel and stay are arranged by the client. Shivangi travels with a dedicated assistant on bridal days.",
  },
  {
    title: "Advance Booking",
    desc: "A 50% non-refundable advance blocks your date. The balance is due 7 days before the event.",
  },
  {
    title: "Bridal Trial Policy",
    desc: "Complimentary trial with the Complete Trousseau package; standalone trials available on request at the Delhi NCR studio.",
  },
];

export function Footer() {
  return (
    <footer className="relative mt-auto bg-espresso text-ivory">
      {/* Gold top hairline */}
      <div className="gold-hairline" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <GgEmblem className="h-12 w-12" />
              <div className="leading-none">
                <div className="font-serif text-xl font-semibold text-ivory">
                  Gilded Glow
                </div>
                <div className="mt-1 font-sans text-[10px] uppercase tracking-[0.22em] text-champagne">
                  By Shivangi
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-ivory/70">
              Timeless bridal radiance, crafted for your forever. HD &amp;
              airbrush artistry on an international luxury vanity, available
              pan-India and for destination weddings.
            </p>

            <ul className="mt-6 space-y-3 font-sans text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  Studio 12, Greater Kailash II,<br />
                  New Delhi 110048, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={waLink("Hi Shivangi, I'd like to enquire about bridal makeup availability.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-champagne"
                >
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href="mailto:hello@gildedglowbyshivangi.com"
                  className="transition hover:text-champagne"
                >
                  hello@gildedglowbyshivangi.com
                </a>
              </li>
            </ul>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-border bg-ivory/5 px-4 py-2 font-sans text-xs text-ivory transition hover:border-gold hover:text-champagne"
            >
              <Instagram className="h-4 w-4 text-gold" />
              {ARTIST_HANDLE}
            </a>
          </div>

          {/* Quick links */}
          <nav className="lg:col-span-3" aria-label="Footer">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-ivory/75 transition hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="font-sans text-sm text-ivory/75 transition hover:text-champagne"
                >
                  Book Your Date
                </a>
              </li>
            </ul>
          </nav>

          {/* Policies */}
          <div className="lg:col-span-5">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
              Bridal Booking Policies
            </h3>
            <div className="mt-4 space-y-4">
              {POLICIES.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-gold-border bg-ivory/5 p-4"
                >
                  <p className="font-serif text-base text-ivory">{p.title}</p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-ivory/65">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold-border-soft pt-6 sm:flex-row">
          <p className="font-sans text-xs text-ivory/60">
            © 2026 Gilded Glow by Shivangi. All rights reserved.
          </p>
          <p className="font-script text-lg text-bronze">
            Crafted with devotion in Delhi
          </p>
        </div>
      </div>
    </footer>
  );
}
