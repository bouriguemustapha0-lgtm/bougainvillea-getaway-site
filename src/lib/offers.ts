// Prices and estimate rules for the "Offers & Booking" section.
// Values come straight from the owner; keep them in one place.

export const PRICES = {
  stayOnePerson: 600, // DH / night, breakfast included
  stayTwoPeople: 900, // DH / night, breakfast included
  breakfast: 100, // DH / person
  lunch: 150, // DH / person
  dinner: 150, // DH / person
  bbqDay: 800, // DH / day, 10h–18h
} as const;

export type Service = "stay" | "restaurant" | "bbq";
export type Meal = "breakfast" | "lunch" | "dinner";

export type BookingSelection = {
  service: Service;
  guests: number;
  /** YYYY-MM-DD, stay only */
  arrival: string;
  /** YYYY-MM-DD, stay only */
  departure: string;
  stayLunch: boolean;
  stayDinner: boolean;
  stayBbq: boolean;
  meals: Record<Meal, boolean>;
  bbqBreakfast: boolean;
  bbqMeals: boolean;
};

export type LineId = "stay" | "breakfast" | "lunch" | "dinner" | "bbq" | "mealsOnRequest";
/** amount === null means "price confirmed on WhatsApp". */
export type EstimateLine = { id: LineId; amount: number | null };
export type Estimate = {
  lines: EstimateLine[];
  total: number;
  /** true when at least one line has no fixed price */
  onRequest: boolean;
  nights: number;
};

const DAY_MS = 86_400_000;

function parseISO(iso: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const t = Date.parse(`${iso}T00:00:00Z`);
  return Number.isNaN(t) ? null : t;
}

export function nightsBetween(arrival: string, departure: string): number {
  const a = parseISO(arrival);
  const d = parseISO(departure);
  if (a === null || d === null) return 0;
  return Math.max(0, Math.round((d - a) / DAY_MS));
}

/** Monday = 0 … Sunday = 6, or null when the date is not valid. */
export function weekdayIndex(iso: string): number | null {
  const t = parseISO(iso);
  if (t === null) return null;
  return (new Date(t).getUTCDay() + 6) % 7;
}

export function estimate(sel: BookingSelection): Estimate {
  const guests = Math.max(1, Math.floor(sel.guests) || 1);
  const lines: EstimateLine[] = [];
  let nights = 0;

  if (sel.service === "stay") {
    nights = nightsBetween(sel.arrival, sel.departure);
    const billedNights = Math.max(1, nights);
    // 3+ guests: no published rate, confirmed on WhatsApp.
    const perNight =
      guests === 1 ? PRICES.stayOnePerson : guests === 2 ? PRICES.stayTwoPeople : null;
    lines.push({ id: "stay", amount: perNight === null ? null : perNight * billedNights });
    if (sel.stayLunch) lines.push({ id: "lunch", amount: PRICES.lunch * guests });
    if (sel.stayDinner) lines.push({ id: "dinner", amount: PRICES.dinner * guests });
    if (sel.stayBbq) lines.push({ id: "bbq", amount: PRICES.bbqDay });
  } else if (sel.service === "restaurant") {
    if (sel.meals.breakfast) lines.push({ id: "breakfast", amount: PRICES.breakfast * guests });
    if (sel.meals.lunch) lines.push({ id: "lunch", amount: PRICES.lunch * guests });
    if (sel.meals.dinner) lines.push({ id: "dinner", amount: PRICES.dinner * guests });
  } else {
    lines.push({ id: "bbq", amount: PRICES.bbqDay });
    if (sel.bbqBreakfast) lines.push({ id: "breakfast", amount: PRICES.breakfast * guests });
    if (sel.bbqMeals) lines.push({ id: "mealsOnRequest", amount: null });
  }

  return {
    lines,
    total: lines.reduce((sum, l) => sum + (l.amount ?? 0), 0),
    onRequest: lines.some((l) => l.amount === null),
    nights,
  };
}

/** 2700 -> "2 700 DH" (same output on server and browser). */
export function formatDH(amount: number): string {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DH`;
}
