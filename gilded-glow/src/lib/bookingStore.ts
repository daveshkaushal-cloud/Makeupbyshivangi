/* ============================================================
   Booking store — tiny module singleton
   Lets any section pre-fill the booking form (selected package,
   function type, city, event date) and scroll to #booking.
   Read in BookingSection via useSyncExternalStore.
   ============================================================ */

export interface BookingPrefill {
  packageId?: string;
  packageName?: string;
  functionType?: string;
  city?: string;
  eventDate?: string;
  people?: string;
}

type Listener = () => void;

const listeners = new Set<Listener>();
let state: BookingPrefill = {};

/** Stable empty prefill reference used as the server snapshot. */
const EMPTY_PREFILL: BookingPrefill = Object.freeze({}) as BookingPrefill;

export const bookingStore = {
  getSnapshot: (): BookingPrefill => state,
  /** Server snapshot — returns the initial empty prefill for SSR/prerender. */
  getServerSnapshot: (): BookingPrefill => EMPTY_PREFILL,
  set: (patch: Partial<BookingPrefill>): void => {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe: (l: Listener): (() => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

/** Scroll to the booking section smoothly. */
export function scrollToBooking(): void {
  if (typeof document === "undefined") return;
  const el = document.getElementById("booking");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
