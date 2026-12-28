import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLang } from "@/i18n";
import { OFFERS_COPY, WEEKLY_MENU, type OffersCopy } from "@/i18n/offers";
import {
  PRICES,
  estimate,
  formatDH,
  weekdayIndex,
  type BookingSelection,
  type Estimate,
  type Meal,
  type Service,
} from "@/lib/offers";
import { SITE } from "@/lib/site";

export const OFFERS_SECTION_ID = "offres-reservations";

// WhatsApp expects the phone number without symbols
const WA_NUMBER = SITE.phoneHref.replace(/[^\d]/g, "");
const SERVICES: Service[] = ["stay", "restaurant", "bbq"];
const MEALS: Meal[] = ["breakfast", "lunch", "dinner"];
const MAX_GUESTS = 30;

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s().-]{6,20}$/),
  notes: z.string().trim().max(500),
});

const fieldClass =
  "mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-base text-foreground outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20";
const labelClass = "text-xs font-medium uppercase tracking-wider text-muted-foreground";

function localToday() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** 2027-01-04 -> "Lundi 04/01/2027" */
function prettyDate(iso: string, days: string[]) {
  const idx = weekdayIndex(iso);
  const [y, m, d] = iso.split("-");
  const day = idx === null ? "" : `${days[idx] ?? ""} `;
  return `${day}${d ?? ""}/${m ?? ""}/${y ?? ""}`;
}

export function OffersBooking({ roomNames }: { roomNames: string[] }) {
  const { lang } = useLang();
  const c = OFFERS_COPY[lang];
  const menu = WEEKLY_MENU[lang];

  const [service, setService] = useState<Service>("stay");
  const [guests, setGuests] = useState(2);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [date, setDate] = useState("");
  const [stayLunch, setStayLunch] = useState(false);
  const [stayDinner, setStayDinner] = useState(false);
  const [stayBbq, setStayBbq] = useState(false);
  const [meals, setMeals] = useState<Record<Meal, boolean>>({
    breakfast: false,
    lunch: true,
    dinner: false,
  });
  const [bbqBreakfast, setBbqBreakfast] = useState(false);
  const [bbqMeals, setBbqMeals] = useState(false);
  const [room, setRoom] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [menuDay, setMenuDay] = useState(0);
  // Set after mount so the server and the browser render the same HTML.
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(localToday());
    setMenuDay(weekdayIndex(localToday()) ?? 0);
  }, []);

  const selection: BookingSelection = {
    service,
    guests,
    arrival,
    departure,
    stayLunch,
    stayDinner,
    stayBbq,
    meals,
    bbqBreakfast,
    bbqMeals,
  };
  const est = useMemo(
    () => estimate(selection),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [service, guests, arrival, departure, stayLunch, stayDinner, stayBbq, meals, bbqBreakfast, bbqMeals],
  );

  const restaurantDay = service === "restaurant" ? weekdayIndex(date) : null;

  function pickService(s: Service, scroll: boolean) {
    setService(s);
    setError(null);
    if (scroll) {
      document.getElementById("reservation-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function pickRestaurantDate(value: string) {
    setDate(value);
    const idx = weekdayIndex(value);
    if (idx !== null) setMenuDay(idx);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (service === "stay") {
      if (!arrival || !departure) return setError(c.errors.dates);
      if (today && arrival < today) return setError(c.errors.past);
      if (departure <= arrival) return setError(c.errors.order);
    } else {
      if (!date) return setError(c.errors.date);
      if (today && date < today) return setError(c.errors.past);
      if (service === "restaurant" && !MEALS.some((m) => meals[m])) return setError(c.errors.meal);
    }

    const parsed = contactSchema.safeParse({ name, phone, notes });
    if (!parsed.success) {
      const field = parsed.error.issues[0]?.path[0];
      return setError(field === "name" ? c.errors.name : c.errors.phone);
    }

    const text = buildMessage({
      c,
      selection,
      est,
      date,
      room,
      name: parsed.data.name,
      phone: parsed.data.phone,
      notes: parsed.data.notes,
      dayMenu: restaurantDay === null ? undefined : menu[restaurantDay],
    });
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const shownMenu = menu[menuDay];

  return (
    <section id={OFFERS_SECTION_ID} className="section-pad scroll-mt-16 bg-secondary/40">
      <div className="container-page">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl">{c.title}</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">{c.lead}</p>
        <p className="mt-6 inline-flex items-start gap-3 rounded-2xl border border-primary/30 bg-accent px-4 py-3 text-sm font-medium text-accent-foreground">
          <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 rounded-full" />
          <span>{c.badge}</span>
        </p>

        {/* Offer cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s) => {
            const sc = c.services[s];
            const active = service === s;
            return (
              <article
                key={s}
                className={`flex flex-col rounded-[1.25rem] border bg-card p-6 transition-shadow ${
                  active ? "border-primary shadow-[var(--shadow-soft)]" : "border-border"
                }`}
              >
                <span className="text-xs font-medium uppercase tracking-wider text-terracotta">
                  {sc.short}
                </span>
                <h3 className="mt-1 font-display text-3xl">{sc.name}</h3>
                <p className="mt-2 text-sm italic text-muted-foreground">{sc.desc}</p>
                <dl className="mt-5 grid gap-3 text-sm">
                  {sc.prices.map((p) => (
                    <div key={p.label} className="border-b border-border/60 pb-3">
                      <dt>{p.label}</dt>
                      <dd className="mt-0.5 font-display text-xl text-primary">{p.price}</dd>
                    </div>
                  ))}
                </dl>
                {sc.notes.length > 0 && (
                  <ul className="mt-4 grid gap-1.5 text-sm">
                    {sc.notes.map((n) => (
                      <li key={n} className="flex items-start gap-2">
                        <span aria-hidden className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-label={`${c.choose} — ${sc.name}`}
                    onClick={() => pickService(s, true)}
                    className={active ? "btn-primary w-full text-sm" : "btn-outline w-full text-sm"}
                  >
                    {active ? c.selected : c.choose}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Weekly menu */}
        <div className="mt-8 rounded-[1.25rem] border border-border bg-card p-6 md:p-8">
          <h3 className="font-display text-3xl">{c.menuTitle}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{c.menuLead}</p>
          <div
            role="tablist"
            aria-label={c.menuTitle}
            className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0"
          >
            {c.days.map((d, i) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={menuDay === i}
                onClick={() => setMenuDay(i)}
                className={`h-11 shrink-0 rounded-full border px-4 text-sm transition-colors ${
                  menuDay === i
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-secondary"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          {shownMenu && (
            <div role="tabpanel" className="mt-5 grid gap-4 sm:grid-cols-2">
              <MenuCard title={`${c.mealNames.lunch} — ${formatDH(PRICES.lunch)}`} dishes={shownMenu.lunch} />
              <MenuCard title={`${c.mealNames.dinner} — ${formatDH(PRICES.dinner)}`} dishes={shownMenu.dinner} />
            </div>
          )}
        </div>

        {/* Booking form */}
        <form
          id="reservation-form"
          onSubmit={onSubmit}
          noValidate
          className="mt-8 scroll-mt-20 rounded-[1.25rem] border border-border bg-card p-6 shadow-[var(--shadow-soft)] md:p-8"
        >
          <h3 className="font-display text-3xl">{c.formTitle}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{c.formLead}</p>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="grid min-w-0 gap-6">
              <fieldset>
                <legend className={labelClass}>{c.serviceLabel}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={service === s}
                      onClick={() => pickService(s, false)}
                      className={`h-12 rounded-md border px-3 text-sm font-medium transition-colors ${
                        service === s
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background hover:bg-secondary"
                      }`}
                    >
                      {c.services[s].name}
                    </button>
                  ))}
                </div>
              </fieldset>

              {service === "stay" ? (
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>{c.arrival}</span>
                    <input
                      type="date"
                      required
                      min={today}
                      value={arrival}
                      onChange={(e) => setArrival(e.target.value)}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>{c.departure}</span>
                    <input
                      type="date"
                      required
                      min={arrival || today}
                      value={departure}
                      onChange={(e) => setDeparture(e.target.value)}
                      className={fieldClass}
                    />
                  </label>
                </div>
              ) : (
                <label className="block">
                  <span className={labelClass}>{c.date}</span>
                  <input
                    type="date"
                    required
                    min={today}
                    value={date}
                    onChange={(e) =>
                      service === "restaurant" ? pickRestaurantDate(e.target.value) : setDate(e.target.value)
                    }
                    className={fieldClass}
                  />
                </label>
              )}

              {service === "restaurant" && (
                <div className="rounded-xl border border-primary/30 bg-accent p-4 text-sm text-accent-foreground">
                  <p className="font-medium">{c.restaurantReminder}</p>
                  {restaurantDay !== null && menu[restaurantDay] && (
                    <div className="mt-3 border-t border-primary/20 pt-3" data-testid="menu-of-day">
                      <p className="font-display text-xl text-ink">
                        {c.menuOfDay} {(c.days[restaurantDay] ?? "").toLowerCase()}
                      </p>
                      <p className="mt-1">
                        <strong>{c.mealNames.lunch} :</strong> {menu[restaurantDay]?.lunch.join(" • ")}
                      </p>
                      <p className="mt-1">
                        <strong>{c.mealNames.dinner} :</strong> {menu[restaurantDay]?.dinner.join(" • ")}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div>
                <span className={labelClass} id="guests-label">
                  {c.guests}
                </span>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={c.guestsFewer}
                    disabled={guests <= 1}
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="h-12 w-12 shrink-0 rounded-md border border-border bg-background text-xl hover:bg-secondary disabled:opacity-40"
                  >
                    −
                  </button>
                  <output
                    aria-labelledby="guests-label"
                    className="flex h-12 min-w-16 items-center justify-center rounded-md border border-input bg-background px-3 font-display text-2xl"
                  >
                    {guests}
                  </output>
                  <button
                    type="button"
                    aria-label={c.guestsMore}
                    disabled={guests >= MAX_GUESTS}
                    onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                    className="h-12 w-12 shrink-0 rounded-md border border-border bg-background text-xl hover:bg-secondary disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
                {service === "stay" && guests >= 3 && (
                  <p className="mt-2 text-sm text-terracotta">{c.guestsNote}</p>
                )}
              </div>

              {service === "stay" && roomNames.length > 0 && (
                <fieldset>
                  <legend className={labelClass}>{c.roomPref}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["", ...roomNames].map((r) => (
                      <button
                        key={r || "any"}
                        type="button"
                        aria-pressed={room === r}
                        onClick={() => setRoom(r)}
                        className={`min-h-11 rounded-full border px-4 py-2 text-sm transition-colors ${
                          room === r
                            ? "border-primary bg-accent text-accent-foreground"
                            : "border-border bg-background hover:bg-secondary"
                        }`}
                      >
                        {r || c.roomAny}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              <fieldset>
                <legend className={labelClass}>{c.optionsLabel}</legend>
                <div className="mt-2 grid gap-2">
                  {service === "stay" && (
                    <>
                      <Option checked={stayLunch} onChange={setStayLunch} label={c.optStayLunch} price={`${PRICES.lunch} ${c.perPerson}`} />
                      <Option checked={stayDinner} onChange={setStayDinner} label={c.optStayDinner} price={`${PRICES.dinner} ${c.perPerson}`} />
                      <Option checked={stayBbq} onChange={setStayBbq} label={c.optStayBbq} price={`${PRICES.bbqDay} ${c.perDay}`} />
                    </>
                  )}
                  {service === "restaurant" &&
                    MEALS.map((m) => (
                      <Option
                        key={m}
                        checked={meals[m]}
                        onChange={(v) => setMeals((prev) => ({ ...prev, [m]: v }))}
                        label={m === "breakfast" ? c.breakfastDish : c.mealNames[m]}
                        price={`${PRICES[m]} ${c.perPerson}`}
                      />
                    ))}
                  {service === "bbq" && (
                    <>
                      <Option checked={bbqBreakfast} onChange={setBbqBreakfast} label={c.optBbqBreakfast} price={`${PRICES.breakfast} ${c.perPerson}`} />
                      <Option checked={bbqMeals} onChange={setBbqMeals} label={c.optBbqMeals} price={c.onRequest} />
                    </>
                  )}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelClass}>{c.name}</span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className={labelClass}>{c.phone}</span>
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={20}
                    placeholder="+212 6…"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="block">
                <span className={labelClass}>{c.notes}</span>
                <textarea
                  rows={3}
                  maxLength={500}
                  placeholder={c.notesPlaceholder}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
            </div>

            {/* Summary */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-xl bg-ink p-6 text-background">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-background/60">
                  {c.summaryTitle}
                </span>
                <p className="mt-2 font-display text-2xl text-background">{c.services[service].name}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  {est.lines.map((l) => (
                    <div
                      key={l.id}
                      className="flex items-baseline justify-between gap-4 border-b border-background/10 pb-2"
                    >
                      <dt className="text-background/70">
                        {c.lines[l.id]}
                        {l.id === "stay" && est.nights > 0 ? ` · ${c.nights(est.nights)}` : ""}
                      </dt>
                      <dd className="shrink-0 font-medium">
                        {l.amount === null ? c.onRequest : formatDH(l.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-background/70">{c.totalLabel}</span>
                  <span className="text-right font-display text-3xl" data-testid="estimate-total">
                    {totalText(est, c)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-background/60">{c.totalNote}</p>

                {error && (
                  <p role="alert" className="mt-4 rounded-md bg-background px-3 py-2 text-sm text-destructive">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-md bg-terracotta text-terracotta-foreground shadow-sm transition-transform hover:scale-[1.01]"
                >
                  <WhatsAppIcon className="h-5 w-5 rounded-full" />
                  <span className="font-medium tracking-wide">{c.submit}</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function totalText(est: Estimate, c: OffersCopy) {
  if (!est.onRequest) return formatDH(est.total);
  if (est.total === 0) return c.onRequest;
  return `${formatDH(est.total)} ${c.plusOnRequest}`;
}

function MenuCard({ title, dishes }: { title: string; dishes: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-background p-5">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">{title}</h4>
      <p className="mt-2 font-display text-xl leading-snug">{dishes.join(" • ")}</p>
    </div>
  );
}

function Option({
  checked,
  onChange,
  label,
  price,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
  price: string;
}) {
  return (
    <label
      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${
        checked ? "border-primary bg-accent" : "border-border bg-background hover:bg-secondary/60"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 shrink-0 accent-primary"
      />
      <span className="min-w-0 flex-1">{label}</span>
      <span className="shrink-0 font-medium text-primary">{price}</span>
    </label>
  );
}

function buildMessage(a: {
  c: OffersCopy;
  selection: BookingSelection;
  est: Estimate;
  date: string;
  room: string;
  name: string;
  phone: string;
  notes: string;
  dayMenu: { lunch: string[]; dinner: string[] } | undefined;
}) {
  const { c, selection: s, est } = a;
  const m = c.msg;
  const lines: string[] = [m.hello, "", m.intro, `• ${m.service} : ${c.services[s.service].name}`];

  if (s.service === "stay") {
    lines.push(`• ${m.arrival} : ${prettyDate(s.arrival, c.days)}`);
    lines.push(`• ${m.departure} : ${prettyDate(s.departure, c.days)}`);
    lines.push(`• ${m.nights} : ${est.nights}`);
  } else {
    lines.push(`• ${m.date} : ${prettyDate(a.date, c.days)}`);
  }
  lines.push(`• ${m.guests} : ${s.guests}`);
  if (s.service === "stay" && a.room) lines.push(`• ${m.room} : ${a.room}`);

  const options: string[] = [];
  if (s.service === "stay") {
    if (s.stayLunch) options.push(`${c.lines.lunch} (${PRICES.lunch} ${c.perPerson})`);
    if (s.stayDinner) options.push(`${c.lines.dinner} (${PRICES.dinner} ${c.perPerson})`);
    if (s.stayBbq) options.push(`${c.lines.bbq} (${PRICES.bbqDay} ${c.perDay})`);
  } else if (s.service === "restaurant") {
    for (const meal of MEALS) {
      if (s.meals[meal]) {
        options.push(
          `${meal === "breakfast" ? c.breakfastDish : c.mealNames[meal]} (${PRICES[meal]} ${c.perPerson})`,
        );
      }
    }
  } else {
    if (s.bbqBreakfast) options.push(`${c.optBbqBreakfast} (${PRICES.breakfast} ${c.perPerson})`);
    if (s.bbqMeals) options.push(c.optBbqMeals);
  }
  lines.push(`• ${m.options} : ${options.length > 0 ? options.join(", ") : m.none}`);

  if (s.service === "restaurant" && a.dayMenu) {
    const parts: string[] = [];
    if (s.meals.lunch) parts.push(`${c.mealNames.lunch} — ${a.dayMenu.lunch.join(" • ")}`);
    if (s.meals.dinner) parts.push(`${c.mealNames.dinner} — ${a.dayMenu.dinner.join(" • ")}`);
    if (parts.length > 0) lines.push(`• ${m.menu} : ${parts.join(" | ")}`);
  }

  lines.push(`• ${m.total} : ${totalText(est, c)} ${m.totalSuffix}`);
  lines.push(`• ${m.name} : ${a.name}`);
  lines.push(`• ${m.phone} : ${a.phone}`);
  if (a.notes) lines.push(`• ${m.notes} : ${a.notes}`);
  lines.push("", m.thanks);
  return lines.join("\n");
}
