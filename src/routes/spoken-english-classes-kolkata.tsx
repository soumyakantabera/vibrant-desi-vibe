import { createFileRoute, Link } from "@tanstack/react-router";

import { Layout } from "@/components/Layout";
import { ArticleBody } from "@/components/ArticleBody";
import { ConsultCta } from "@/components/ConsultCta";
import { FaqSection } from "@/components/FaqSection";
import { Icon, type IconName } from "@/components/Icon";
import { ProofVideo } from "@/components/ProofVideo";
import { SmartImage } from "@/components/SmartImage";
import { IMG } from "@/lib/images";
import { LINEUP, LINEUP_ORDER, type CourseSlug } from "@/lib/fees";
import { PROOF_MEDIA } from "@/lib/proof-media";
import { RATING } from "@/lib/rating";
import { CONTACT, PAGES, SITE_URL, abs, pageHead } from "@/lib/seo";
import { tone } from "@/lib/tones";
import { body } from "@/content/pages/kolkata";

const PATH = "/spoken-english-classes-kolkata";
const WA = "Hi, I'm from Kolkata and I'd like to book a consultation.";
const ADDRESS = `${CONTACT.street}, ${CONTACT.locality} ${CONTACT.postalCode}`;

// The literal, not PATH: @tanstack/router-plugin statically analyses this
// call to generate the route tree and cannot follow a constant. With a
// variable here the route silently does not register, and the page ships with
// no canonical and no metadata -- which is what the prerender guard caught.
export const Route = createFileRoute("/spoken-english-classes-kolkata")({
  component: Page,
  head: () => {
    const head = pageHead(PATH);
    // The one page tied to a real address: the Kolkata office.
    head.meta.push(
      { name: "geo.region", content: "IN-WB" },
      { name: "geo.placename", content: "Kolkata" },
      { name: "geo.position", content: `${CONTACT.latitude};${CONTACT.longitude}` },
      { name: "ICBM", content: `${CONTACT.latitude}, ${CONTACT.longitude}` },
    );
    // Points at the EducationalOrganization (address, map, Google profile)
    // rather than a priced Service of its own.
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${abs(PATH)}#webpage`,
        url: abs(PATH),
        name: "Spoken English classes in Kolkata",
        about: { "@id": `${SITE_URL}/#organization` },
        spatialCoverage: [
          { "@type": "City", name: "Kolkata" },
          { "@type": "State", name: "West Bengal" },
        ],
      }),
    });
    return head;
  },
});

/** Block 2: one line each, flat tints, no borders. */
const FACTS: [IconName, string][] = [
  ["location_on", "Office: 75/2/4 Raja Ram Mohan Roy Road"],
  ["computer", "Classes live online"],
  ["calendar", "2 or 3 a week"],
  ["rupee", "From ₹1,199 a month, all-inclusive"],
  ["user", "Learners 16+"],
  ["star", `${RATING.value} from ${RATING.count} ${RATING.source} reviews`],
];

/** Block 4: who the Kolkata classes are for. No colleges or employers named as partners. */
const WHO: [IconName, string, string][] = [
  ["school", "College students", "Before campus placements: GD, HR round and the 60-second intro."],
  ["target", "Graduates", "Looking for the first job, and the interview that comes with it."],
  [
    "headset",
    "IT and office staff",
    "Client calls, standups and status updates in Sector V and New Town.",
  ],
  ["present_to_all", "Self-employed", "Pitching to clients and suppliers in English."],
];

/** Block 6: one Kolkata line per course. */
const KOLKATA_LINE: Record<CourseSlug, string> = {
  "spoken-english": "Learn English from Bengali or Hindi, from the first sentence.",
  "communication-fundamentals":
    "The teacher can explain in Bengali when you're stuck; the class is in English.",
  "interactive-speaking": "Client calls and team meetings, in real time.",
  "intermediate-english": "English that sounds finished at work.",
  "gdpi-preparation": "Campus placements and MBA interviews.",
};

function Page() {
  const page = PAGES[PATH];
  const pm = PROOF_MEDIA;
  return (
    <Layout waMessage={WA} footerImage={IMG.groupClass}>
      {/* 1. Hero */}
      <section className="hero-teal relative">
        <div className="absolute inset-0 z-0">
          <SmartImage
            src={IMG.groupClass}
            alt="Kolkata learners in a live online English class"
            fill
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="hero-bob container-x pt-8 pb-10 md:py-20 max-w-3xl text-cream">
          <nav aria-label="Breadcrumb" className="text-sm text-white/90">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-sunshine font-semibold">Kolkata</li>
            </ol>
          </nav>
          <span className="eyebrow eyebrow-white mt-5">
            <Icon name="location_on" size={14} /> Kolkata · office you can visit
          </span>
          <h1 className="mt-4 text-3xl md:text-5xl text-cream leading-[1.1]">
            Spoken English classes in Kolkata,{" "}
            <span className="text-sunshine">for interviews, meetings and campus placements</span>
          </h1>
          <p className="mt-5 text-lg text-white/95">
            Live online classes in small batches, with the same teacher, from a Kolkata team you can
            meet.
          </p>
          <div className="mt-7">
            <ConsultCta tone="dark" chatMessage={WA} facts={false} levelTest />
          </div>
        </div>
      </section>

      {/* 2. Facts row */}
      <section className="section pb-0" aria-label="Kolkata facts">
        <div className="container-x max-w-5xl">
          <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
            {FACTS.map(([icon, label], i) => {
              const t = tone(i);
              return (
                <li
                  key={label}
                  className={`flex items-center gap-3 rounded-2xl p-3 text-sm font-display font-bold leading-snug text-ink ${t.soft} ${i === 0 ? "col-span-2 md:col-span-1" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${t.solid}`}
                  >
                    <Icon name={icon} size={18} />
                  </span>
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. Teacher video filmed at the office: hidden until filled */}
      {pm.kolkataVideo && (
        <section className="section pb-0">
          <div className="container-x max-w-3xl">
            <ProofVideo video={pm.kolkataVideo} />
          </div>
        </section>
      )}

      {/* 4. Who in Kolkata this is for */}
      <section className="section">
        <div className="container-x max-w-5xl">
          <p className="eyebrow">Who it is for</p>
          <h2 className="section-title mt-2">Kolkata learners we teach</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WHO.map(([icon, title, line], i) => {
              const t = tone(i + 1);
              return (
                <li key={title} className={`flex gap-4 rounded-2xl p-4 lg:flex-col ${t.soft}`}>
                  <span
                    aria-hidden="true"
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${t.solid}`}
                  >
                    <Icon name={icon} size={20} />
                  </span>
                  <span>
                    <h3 className="font-display text-lg font-extrabold text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/80">{line}</p>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. The Kolkata problem, said honestly */}
      <section className="section bg-amber-soft">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">The Kolkata problem</p>
          <blockquote className="mt-3 font-display text-2xl font-extrabold leading-snug text-ink md:text-3xl">
            You studied in English for years and understand it well. When you have to speak, you
            translate from Bengali in your head, and freeze.
          </blockquote>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["mic", "You speak many times in every class, in a batch of about 6."],
              ["refresh", "Topics come back week after week, so you keep them."],
              ["teacher", "The same teacher hears the same error until it goes."],
            ].map(([icon, line]) => (
              <li
                key={line}
                className="flex gap-3 rounded-2xl bg-white p-4 text-sm leading-relaxed text-ink"
              >
                <Icon name={icon as IconName} size={20} className="mt-0.5 shrink-0 text-brand" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Courses */}
      <section className="section">
        <div className="container-x max-w-5xl">
          <p className="eyebrow">Courses</p>
          <h2 className="section-title mt-2">Five courses, the same fee as anywhere in India</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {LINEUP_ORDER.map((slug, i) => {
              const c = LINEUP[slug];
              const t = tone(i);
              return (
                <li key={slug} className={`flex flex-col rounded-2xl p-5 ${t.soft}`}>
                  <h3 className="font-display text-lg font-extrabold text-ink">{c.name}</h3>
                  <p className="mt-1 text-sm text-ink/80">{KOLKATA_LINE[slug]}</p>
                  <p className="mt-3 font-display font-extrabold text-ink">
                    {c.monthly}
                    <span className="font-sans text-sm font-normal text-ink/75">
                      {" "}
                      · {c.formatShort}
                    </span>
                  </p>
                  <Link
                    to={c.path}
                    className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 font-display text-sm font-bold text-brand-deep"
                  >
                    See the course <Icon name="arrow-right" size={14} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 7. Visit the office: hidden until real photo and hours are filled */}
      {pm.office && (
        <section className="section bg-brand-soft">
          <div className="container-x grid max-w-5xl gap-6 md:grid-cols-2 md:items-center">
            <img
              src={pm.office.photo}
              alt={pm.office.photoAlt}
              className="w-full rounded-3xl object-cover"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">Visit the office</p>
              <h2 className="section-title mt-2">Meet us in Kolkata</h2>
              <p className="mt-3 text-ink/85">{ADDRESS}</p>
              <p className="mt-1 text-ink/85">{pm.office.landmark}</p>
              <p className="mt-1 text-ink/85">Open: {pm.office.hours}</p>
              <p className="mt-1 text-ink/85">{pm.office.directions}</p>
              <p className="mt-3 text-sm text-ink/80">
                Meet the team, do the level check in person, ask about batches, pay. Classes are
                online; the office is for meeting us.
              </p>
              <a
                href={pm.office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-display font-bold text-brand-deep underline"
              >
                Open in Google Maps <Icon name="arrow-right" size={14} />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 8. Kolkata learner stories: hidden until real stories with permission */}
      {pm.kolkataStories.length > 0 && (
        <section className="section">
          <div className="container-x max-w-5xl">
            <p className="eyebrow">Kolkata learners</p>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {pm.kolkataStories.map((s, i) => (
                <li key={s.name} className={`rounded-2xl p-5 ${tone(i).soft}`}>
                  <p className="font-display font-extrabold text-ink">{s.name}</p>
                  <p className="text-sm text-ink/75">{s.role}</p>
                  <p className="mt-3 text-sm text-ink/85">{s.problem}</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{s.result}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 9. Reviews: a link to the Google profile, no copied stars */}
      <section className="section pt-0">
        <div className="container-x max-w-3xl">
          <a
            href={RATING.readUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] items-center justify-between gap-4 rounded-2xl bg-ink p-5 text-cream"
          >
            <span>
              <span className="block font-display text-lg font-extrabold">
                Read our {RATING.source} reviews
              </span>
              <span className="block text-sm text-white/80">
                {RATING.value} from {RATING.count} reviews, on our Kolkata business profile
              </span>
            </span>
            <Icon name="arrow-right" size={20} />
          </a>
        </div>
      </section>

      {/* Long-form Kolkata detail (commute, batch size, Bengali, fees, timings) */}
      <article className="section pt-0">
        <div className="container-x max-w-3xl">
          <h2 className="section-title">Learning spoken English in Kolkata, in detail</h2>
          <div className="mt-4">
            <ArticleBody body={body} waMessage={WA} />
          </div>
        </div>
      </article>

      {/* 10. FAQ */}
      <FaqSection
        faqs={page.faqs ?? []}
        eyebrow="FAQs"
        title="Spoken English in Kolkata: questions"
        subtitle="Straight answers. Message anytime; WhatsApp replies 10am–midnight IST."
        waMessage={WA}
        callout
      />

      {/* 11. Final call to action, with the address again */}
      <section className="hero-light relative overflow-hidden py-14 md:py-16">
        <div className="absolute inset-0 z-0 cta-wash" />
        <div className="container-x max-w-2xl text-center text-cream">
          <h2 className="section-title text-cream">Talk to a teacher before you join</h2>
          <div className="mt-6">
            <ConsultCta tone="dark" align="center" chatMessage={WA} facts={false} />
          </div>
          <p className="mt-6 text-sm text-white/90">Office: {ADDRESS}. Classes are live online.</p>
        </div>
      </section>
    </Layout>
  );
}
