"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, CheckCircle2, CalendarHeart } from "lucide-react";
import { PACKAGES, waLink } from "@/lib/data";
import { bookingStore } from "@/lib/bookingStore";
import { SectionHeading } from "@/components/BeforeAfterSlider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/* ============================================================
   BookingSection — date-first enquiry + WhatsApp
   - Reads prefill from bookingStore via useSyncExternalStore
   - Builds formatted WhatsApp message, opens wa.me
   - "Submit Enquiry" shows inline success state
   ============================================================ */

interface FormState {
  name: string;
  whatsapp: string;
  eventDate: string;
  city: string;
  packageId: string;
  functionType: string;
  people: string;
}

const initialForm: FormState = {
  name: "",
  whatsapp: "",
  eventDate: "",
  city: "",
  packageId: "",
  functionType: "",
  people: "1",
};

const PACKAGE_OPTIONS = [
  ...PACKAGES.map((p) => ({ id: p.id, name: p.name })),
  { id: "not-sure", name: "Not sure yet" },
];

const PEOPLE_OPTIONS = ["1", "2", "3", "4", "5+"];

export function BookingSection() {
  // Read prefill from the shared store
  const prefill = useSyncExternalStore(
    bookingStore.subscribe,
    bookingStore.getSnapshot,
    bookingStore.getServerSnapshot
  );

  const [form, setForm] = React.useState<FormState>(initialForm);
  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});

  // Sync prefill → form whenever the store changes
  React.useEffect(() => {
    setForm((f) => ({
      ...f,
      eventDate: prefill.eventDate ?? f.eventDate,
      city: prefill.city ?? f.city,
      packageId: prefill.packageId ?? f.packageId,
      functionType: prefill.functionType ?? f.functionType,
    }));
  }, [prefill]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    if (submitted) setSubmitted(false);
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.whatsapp.trim()) e.whatsapp = "Please enter your WhatsApp number";
    if (!form.eventDate) e.eventDate = "Please pick an event date";
    if (!form.city.trim()) e.city = "Please enter your venue / city";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const packageName = React.useMemo(() => {
    const found = PACKAGE_OPTIONS.find((o) => o.id === form.packageId);
    return found ? found.name : "Not sure yet";
  }, [form.packageId]);

  const buildMessage = (): string => {
    return [
      "*New Bridal Enquiry — Gilded Glow by Shivangi*",
      `Bride: ${form.name || "-"}`,
      `WhatsApp: ${form.whatsapp || "-"}`,
      `Event Date(s): ${form.eventDate || "-"}`,
      `Venue / City: ${form.city || "-"}`,
      `Function Type: ${form.functionType || "-"}`,
      `Package: ${packageName}`,
      `People (Bride + Family): ${form.people}`,
    ].join("\n");
  };

  const handleWhatsApp = () => {
    if (!validate()) return;
    window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="booking"
      className="relative scroll-mt-20 bg-gradient-to-b from-ivory to-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          script="Book Your Date"
          title="Date-First Enquiry"
          subtitle="Share a few details and we'll confirm availability within 24 hours. Prefer to chat? Send the same details straight to Shivangi on WhatsApp."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-gold-border bg-ivory shadow-[0_30px_70px_-30px_rgba(30,18,10,0.4)]">
          {/* header strip */}
          <div className="flex items-center gap-2 border-b border-gold-border-soft bg-cream/60 px-6 py-4 sm:px-8">
            <CalendarHeart className="h-4 w-4 text-gold" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-espresso">
              Bridal Enquiry Form
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8"
            noValidate
          >
            <Field
              label="Bride / Client Name"
              required
              error={errors.name}
            >
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="e.g. Ananya"
                aria-label="Bride or client name"
                className={inputCls(errors.name)}
              />
            </Field>

            <Field
              label="WhatsApp Number"
              required
              error={errors.whatsapp}
            >
              <div className="flex">
                <span className="inline-flex h-11 items-center rounded-l-lg border border-r-0 border-gold-border bg-cream px-3 font-sans text-sm text-muted">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  value={form.whatsapp}
                  onChange={(e) =>
                    update("whatsapp", e.target.value.replace(/[^0-9]/g, ""))
                  }
                  placeholder="98765 43210"
                  aria-label="WhatsApp number"
                  className={cn(
                    inputCls(errors.whatsapp),
                    "rounded-l-none"
                  )}
                />
              </div>
            </Field>

            <Field
              label="Event Date(s)"
              required
              error={errors.eventDate}
            >
              <input
                type="date"
                required
                value={form.eventDate}
                onChange={(e) => update("eventDate", e.target.value)}
                aria-label="Event date"
                className={inputCls(errors.eventDate)}
              />
            </Field>

            <Field
              label="Venue / City"
              required
              error={errors.city}
            >
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                placeholder="e.g. The Leela, Udaipur"
                aria-label="Venue or city"
                className={inputCls(errors.city)}
              />
            </Field>

            <Field label="Selected Package">
              <select
                value={form.packageId}
                onChange={(e) => update("packageId", e.target.value)}
                aria-label="Selected package"
                className={inputCls(undefined)}
              >
                <option value="">Select a package</option>
                {PACKAGE_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Number of People (Bride + Family)">
              <select
                value={form.people}
                onChange={(e) => update("people", e.target.value)}
                aria-label="Number of people"
                className={inputCls(undefined)}
              >
                {PEOPLE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>

            {/* Optional function type (hidden-aligned with availability bar) */}
            <input type="hidden" value={form.functionType} readOnly />

            {/* Buttons */}
            <div className="mt-2 flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <Button
                type="button"
                onClick={handleWhatsApp}
                size="lg"
                className="flex-1 bg-emerald-600 from-emerald-600 via-emerald-500 to-emerald-600 text-white shadow-[0_10px_28px_-10px_rgba(16,185,129,0.6)]"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </Button>
              <Button
                type="submit"
                size="lg"
                variant="dark"
                className="flex-1"
              >
                <Send className="h-4 w-4" />
                Submit Enquiry
              </Button>
            </div>

            {/* Success state */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="sm:col-span-2"
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-gold bg-cream/70 p-5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-serif text-lg text-espresso">
                        Thank you, {form.name.split(" ")[0] || "lovely"}!
                      </p>
                      <p className="mt-1 font-sans text-sm text-muted">
                        Your enquiry has been received. Shivangi&apos;s studio
                        will be in touch within 24 hours to confirm your date.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        <p className="mt-5 text-center font-sans text-xs text-muted">
          By submitting, you agree to be contacted regarding your bridal
          enquiry. We respect your privacy — your details are never shared.
        </p>
      </div>
    </section>
  );
}

/* ---------- helpers ---------- */

function inputCls(error?: string): string {
  return cn(
    "h-11 w-full rounded-lg border bg-cream/50 px-3 font-sans text-sm text-espresso outline-none transition placeholder:text-muted/60",
    "focus:border-gold focus:ring-2 focus:ring-gold/30",
    error ? "border-red-400" : "border-gold-border"
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1 block font-sans text-[11px] text-red-500">
          {error}
        </span>
      )}
    </label>
  );
}
