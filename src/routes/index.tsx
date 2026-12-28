import { photos } from "@/lib/photos";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, jsonLdScript, lodgingSchema } from "@/lib/schema";
import { useT } from "@/i18n";
import { OffersBooking } from "@/components/OffersBooking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bougainvilla Retreat | Maison d'Hôtes avec Piscine près de Casablanca" },
      {
        name: "description",
        content:
          "Découvrez Bougainvilla Retreat, une magnifique maison d'hôtes avec piscine à Mohammedia et près de Casablanca. Réservez votre séjour de détente absolue.",
      },
      {
        property: "og:title",
        content: "Bougainvilla Retreat | Maison d'Hôtes avec Piscine près de Casablanca",
      },
      {
        property: "og:description",
        content:
          "Découvrez Bougainvilla Retreat, une magnifique maison d'hôtes avec piscine à Mohammedia et près de Casablanca. Réservez votre séjour de détente absolue.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      jsonLdScript(lodgingSchema()),
      jsonLdScript(breadcrumbSchema([{ name: "Home", item: "/" }])),
    ],
  }),
  component: Home,
});

function Home() {
  const t = useT();
  
  const amenities = t("amenities");
  const rooms = t("rooms");
  const faqs = t("faqs");
  const testimonials = t("testimonials");
  const distances = t("distances");

  const heroAlt = "piscine-a-mohammedia-bougainvilla";

  return (
    <Layout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={photos.heroDome.src}
            srcSet={photos.heroDome.srcSet}
            sizes="100vw"
            alt={heroAlt}
            fetchPriority="high"
            width={1600}
            height={1194}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/60" />
        </div>
        <div className="container-page flex min-h-[88vh] flex-col justify-end pb-16 pt-32 text-white">
          <span className="eyebrow text-white/90">{t("home_hero_eyebrow")}</span>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl text-white">
            {t("home_hero_title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">{t("home_hero_lead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" hash="offres-reservations" className="btn-primary">
              {t("book_now")}
            </Link>
            <Link to="/rooms" className="btn-outline border-white/60 text-white hover:bg-white/10">
              {t("explore_rooms")}
            </Link>
          </div>
        </div>
      </section>

      {/* Why stay here */}
      <section className="section-pad">
        <div className="container-page grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="eyebrow">{t("home_why_eyebrow")}</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">{t("home_why_title")}</h2>
            <p className="mt-5 text-lg text-muted-foreground">{t("home_why_lead")}</p>
            <ul className="mt-6 grid gap-2 text-[15px]">
              {t("home_why_bullets").map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span aria-hidden className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={photos.garden.src} srcSet={photos.garden.srcSet} sizes="(min-width: 768px) 50vw, 100vw" alt="maison-d-hotes-avec-piscine-casablanca" loading="lazy" decoding="async" width={1600} height={1100} className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover shadow-[var(--shadow-elegant)]" />
            <img src={photos.terrace.src} alt="" loading="lazy" decoding="async" width={1600} height={1100} className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <img src={photos.breakfast.src} alt="" loading="lazy" decoding="async" width={1600} height={1100} className="aspect-[4/5] w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      {/* Offers & WhatsApp booking */}
      <OffersBooking roomNames={rooms.map((r) => r.name)} />

      {/* Amenities strip */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">{t("home_amenities_eyebrow")}</span>
              <h2 className="mt-2 font-display text-4xl">{t("home_amenities_title")}</h2>
            </div>
            <Link to="/amenities" className="btn-outline">{t("see_all_amenities")}</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.slice(0, 8).map((a) => (
              <div key={a.title} className="card-soft p-6">
                <h3 className="font-display text-xl">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms preview */}
      <section className="bg-secondary/40 section-pad">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">{t("home_rooms_eyebrow")}</span>
              <h2 className="mt-2 font-display text-4xl">{t("home_rooms_title")}</h2>
            </div>
            <Link to="/rooms" className="btn-outline">{t("all_rooms")}</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {rooms.map((r) => (
              <article key={r.slug} className="card-soft flex flex-col">
                <img src={photos.roomSuiteInterior.src} srcSet={photos.roomSuiteInterior.srcSet} sizes="(min-width: 768px) 33vw, 100vw" alt={`${r.name} — ${SITE.name}, ${SITE.city}`} loading="lazy" decoding="async" width={1600} height={1100} className="aspect-[4/3] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl">{r.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.blurb}</p>
                  <Link to="/" hash="offres-reservations" className="btn-primary mt-5 self-start text-sm">
                    {t("check_availability")}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Location teaser */}
      <section className="section-pad">
        <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="eyebrow">{t("home_location_eyebrow")}</span>
            <h2 className="mt-2 font-display text-4xl">{t("home_location_title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("home_location_lead")}</p>
            <dl className="mt-6 grid gap-3 text-sm">
              {distances.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between border-b border-border/60 pb-2">
                  <dt className="text-foreground">{d.label}</dt>
                  <dd className="font-medium text-primary">{d.value}</dd>
                </div>
              ))}
            </dl>
            <Link to="/location" className="btn-outline mt-6">{t("getting_here")}</Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-elegant)]">
            <iframe
              title="Map of Bougainvilla Retreat, Mohammedia"
              src={`https://www.google.com/maps?q=${SITE.geo.lat},${SITE.geo.lng}&z=13&output=embed`}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/40 section-pad">
        <div className="container-page">
          <span className="eyebrow">{t("home_testimonials_eyebrow")}</span>
          <h2 className="mt-2 font-display text-4xl">{t("home_testimonials_title")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((tst, i) => (
              <figure key={i} className="card-soft p-6">
                <blockquote className="text-lg leading-relaxed">"{tst.quote}"</blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  — {tst.name} · <span className="text-primary">{tst.source}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="section-pad">
        <div className="container-page grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <span className="eyebrow">{t("home_faq_eyebrow")}</span>
            <h2 className="mt-2 font-display text-4xl">{t("home_faq_title")}</h2>
            <p className="mt-4 text-muted-foreground">{t("home_faq_lead")}</p>
            <Link to="/faq" className="btn-outline mt-6">{t("all_questions")}</Link>
          </div>
          <dl className="space-y-6">
            {faqs.slice(0, 5).map((f) => (
              <div key={f.q}>
                <dt className="font-display text-xl">{f.q}</dt>
                <dd className="mt-2 text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-pad">
        <div className="container-page rounded-3xl bg-gradient-to-br from-primary to-primary-glow p-10 text-primary-foreground md:p-16">
          <h2 className="max-w-3xl font-display text-4xl text-primary-foreground md:text-5xl">
            {t("home_cta_title")}
          </h2>
          <p className="mt-4 max-w-2xl text-primary-foreground/90">{t("home_cta_lead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/" hash="offres-reservations"
              className="inline-flex items-center rounded-full bg-background/95 px-5 py-3 text-sm font-medium text-ink hover:bg-background"
            >
              {t("book_now")}
            </Link>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-background/60 px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-background/10"
            >
              {t("chat_whatsapp")}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
