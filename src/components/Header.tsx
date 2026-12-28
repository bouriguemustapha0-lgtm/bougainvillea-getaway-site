import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { useT, useLang, LanguageSwitcher } from "@/i18n";
import { OFFERS_COPY } from "@/i18n/offers";

export function Header() {
  const [open, setOpen] = useState(false);
  const t = useT();
  const { lang } = useLang();
  const offers = { hash: "offres-reservations", label: OFFERS_COPY[lang].nav };
  const nav = [
    { to: "/", label: t("nav_home") },
    { to: "/rooms", label: t("nav_rooms") },
    { to: "/amenities", label: t("nav_amenities") },
    { to: "/location", label: t("nav_location") },
    { to: "/gallery", label: t("nav_gallery") },
    { to: "/about", label: t("nav_about") },
    { to: "/faq", label: t("nav_faq") },
    { to: "/contact", label: t("nav_contact") },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-w-0 items-center gap-2" aria-label={`${SITE.name} home`}>
          <img
            src="/logo.png"
            alt=""
            aria-hidden
            className="h-9 w-auto shrink-0 object-contain"
          />
          <span className="truncate font-display text-xl leading-none xl:text-lg 2xl:text-xl">{SITE.name}</span>
        </Link>

        <nav className="hidden shrink-0 items-center gap-3 whitespace-nowrap xl:flex 2xl:gap-5" aria-label="Primary">
          {nav.slice(0, 1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[13px] text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-medium" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/"
            hash={offers.hash}
            className="text-[13px] font-medium text-primary transition-colors hover:text-primary/80"
          >
            {offers.label}
          </Link>
          {nav.slice(1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[13px] text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-medium" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Link to="/" hash="offres-reservations" className="btn-primary text-sm">
            {t("book_now")}
          </Link>
        </div>

        <button
          className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border"
          aria-label={t("menu_label")}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
        >
          <span className="sr-only">{t("menu_label")}</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-foreground" />
            <span className="block h-0.5 w-5 bg-foreground" />
            <span className="block h-0.5 w-5 bg-foreground" />
          </div>
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-background">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile">
            <Link
              to="/"
              hash={offers.hash}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm font-medium text-primary hover:bg-secondary"
            >
              {offers.label}
            </Link>
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm hover:bg-secondary"
                activeProps={{ className: "text-primary font-medium bg-secondary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="px-3 pt-2 md:hidden">
              <LanguageSwitcher />
            </div>
            <Link to="/" hash="offres-reservations" onClick={() => setOpen(false)} className="btn-primary mt-2 text-sm md:hidden">
              {t("book_now")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
