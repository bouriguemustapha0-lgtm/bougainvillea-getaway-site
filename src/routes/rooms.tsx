import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, jsonLdScript } from "@/lib/schema";
import roomTwinBeds from "@/assets/room-twin-beds-1024.webp";
import roomTwinBedsSm from "@/assets/room-twin-beds-640.webp";
import roomSuite from "@/assets/room-suite-1024.webp";
import roomSuiteSm from "@/assets/room-suite-640.webp";
import roomSuiteInterior from "@/assets/room-suite-interior-1024.webp";
import roomSuiteInteriorSm from "@/assets/room-suite-interior-640.webp";
import { useT } from "@/i18n";

const imgs = [
  { lg: roomTwinBeds, sm: roomTwinBedsSm },
  { lg: roomSuite, sm: roomSuiteSm },
  { lg: roomSuiteInterior, sm: roomSuiteInteriorSm },
];

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: `Chambres & Suites | ${SITE.name}, Mohammedia` },
      {
        name: "description",
        content:
          "Chambres avec balcon à Bougainvilla Retreat, Mohammedia — vue piscine ou jardin, salle de bains privative et linge frais. Réservez en direct sur Booking.com ou Agoda.",
      },
      { property: "og:title", content: `Chambres & Suites | ${SITE.name}` },
      { property: "og:description", content: "Chambres avec balcon, vues sur piscine ou jardin." },
      { property: "og:url", content: "/rooms" },
    ],
    links: [{ rel: "canonical", href: "/rooms" }],
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Rooms & Suites", item: "/rooms" },
        ]),
      ),
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  const t = useT();
  const rooms = t("rooms");
  return (
    <Layout>
      <section className="border-b border-border bg-secondary/40 py-20">
        <div className="container-page max-w-3xl">
          <span className="eyebrow">{t("home_rooms_eyebrow")}</span>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">{t("rooms_h1")}</h1>
          <p className="mt-5 text-lg text-muted-foreground">{t("rooms_lead")}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-16">
          {rooms.map((r, i) => {
            const img = imgs[i % imgs.length] ?? { lg: roomTwinBeds, sm: roomTwinBedsSm };
            return (
            <article key={r.slug} className={`grid gap-10 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <img
                src={img.lg}
                srcSet={`${img.sm} 640w, ${img.lg} 1024w`}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={`${r.name} — ${SITE.name}, ${SITE.city}`}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                width={1024}
                height={768}
                className="aspect-[4/3] w-full rounded-2xl bg-muted object-cover shadow-[var(--shadow-elegant)]"
              />
              <div>
                <h2 className="font-display text-4xl">{r.name}</h2>
                <p className="mt-4 text-muted-foreground">{r.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {r.features.map((f) => (
                    <li key={f} className="rounded-full bg-secondary px-3 py-1 text-xs">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/" hash="offres-reservations" className="btn-primary text-sm">
                    {t("book_now")}
                  </Link>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-sm"
                  >
                    {t("chat_whatsapp")}
                  </a>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">{t("rooms_pricing_note")}</p>
              </div>
            </article>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
