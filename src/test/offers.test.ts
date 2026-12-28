import { describe, expect, it } from "vitest";
import { estimate, weekdayIndex, type BookingSelection } from "@/lib/offers";

const base: BookingSelection = {
  service: "stay",
  guests: 2,
  arrival: "2027-01-04",
  departure: "2027-01-05",
  stayLunch: false,
  stayDinner: false,
  stayBbq: false,
  meals: { breakfast: false, lunch: false, dinner: false },
  bbqBreakfast: false,
  bbqMeals: false,
};

describe("offers estimate", () => {
  it("charges 600 DH per night for 1 person", () => {
    expect(estimate({ ...base, guests: 1 }).total).toBe(600);
  });

  it("charges 900 DH per night for 2 people", () => {
    expect(estimate({ ...base, departure: "2027-01-07" }).total).toBe(2700);
  });

  it("adds lunch and dinner at 150 DH per person and BBQ at 800 DH to a stay", () => {
    const e = estimate({ ...base, stayLunch: true, stayDinner: true, stayBbq: true });
    expect(e.total).toBe(900 + 300 + 300 + 800);
  });

  it("gives no fixed stay price for 3 or more guests", () => {
    const e = estimate({ ...base, guests: 3 });
    expect(e.onRequest).toBe(true);
    expect(e.total).toBe(0);
  });

  it("prices restaurant meals per person: breakfast 100, lunch 150, dinner 150", () => {
    const e = estimate({
      ...base,
      service: "restaurant",
      guests: 4,
      meals: { breakfast: true, lunch: true, dinner: true },
    });
    expect(e.total).toBe(400 + 600 + 600);
  });

  it("charges 800 DH per day for the BBQ area whatever the group size", () => {
    expect(estimate({ ...base, service: "bbq", guests: 8 }).total).toBe(800);
  });

  it("adds Moroccan breakfast at 100 DH per person to the BBQ day", () => {
    expect(estimate({ ...base, service: "bbq", guests: 6, bbqBreakfast: true }).total).toBe(1400);
  });

  it("maps a date to its weekday, Monday first", () => {
    expect(weekdayIndex("2027-01-04")).toBe(0); // Monday
    expect(weekdayIndex("2027-01-08")).toBe(4); // Friday (couscous)
    expect(weekdayIndex("2027-01-10")).toBe(6); // Sunday
  });
});
