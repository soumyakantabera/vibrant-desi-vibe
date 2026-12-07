import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FaqSection } from "@/components/FaqSection";
import { SectionHeader, WaButton } from "@/components/ui-bits";
import { Icon } from "@/components/Icon";
import { LevelTestButton } from "@/components/LevelTestPromo";
import { SnapshotCard, SnapIcons } from "@/components/SnapshotCard";
import { BoloMention } from "@/components/bolo/BoloSections";
import { COURSES } from "@/lib/courses";
import { IMG } from "@/lib/images";
import { SmartImage } from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import { PaymentTrust } from "@/components/PaymentTrust";
import { CourseLadder } from "@/components/CourseVisuals";
import { PAGES, abs, pageHead, COURSE_SEO } from "@/lib/seo";
import { COURSE_CATEGORIES, type CourseSlug } from "@/lib/course-categories";
import { CHAT_CTA, DEMO_CTA } from "@/lib/whatsapp";
import { FeeText, MarketCopy, feeHeadline } from "@/components/FeeText";
import { INTL_FEE, intlUnit } from "@/lib/intl-fees";
import { useFxList } from "@/hooks/use-intl-market";
import { GdpiGoldenCard } from "@/components/gdpi/GdpiGolden";
import { GDPI } from "@/lib/gdpi";

type CoursePath = `/course-${CourseSlug}`;

/** Basic Spoken English taught through the learner's language (same course and fee). */
const MEDIUM_SLUGS = ["spoken-english-hindi", "spoken-english-bengali"] as const;
const MEDIUM_LINKS = [
  { to: "/course-spoken-english-hindi", label: "Hindi to English", slug: "spoken-english-hindi" },
  {
    to: "/course-spoken-english-bengali",
    label: "Bengali to English",
    slug: "spoken-english-bengali",
  },
] as const;

export const Route = createFileRoute("/english-career")({
  component: Page,
  head: () => {
    const page = PAGES["/english-career"];
    const head = pageHead("/english-career");
    // Course hub: an ItemList of every live programme gives Google (and AI
    // answer engines) the whole catalogue with prices from a single fetch.
    const hubSlugs: string[] = [...COURSE_CATEGORIES.flatMap((g) => [...g.slugs]), ...MEDIUM_SLUGS];
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: page.title,
        description: page.description,
        numberOfItems: hubSlugs.length + 1,
        itemListElement: hubSlugs
          .map((slug, i) => {
            const c = COURSES[slug];
            return {
              "@type": "ListItem",
              position: i + 1,
              url: abs(`/course-${slug}`),
              name: COURSE_SEO[slug]?.title ?? c.title,
              description: c.metaDescription,
            };
          })
          .concat({
            // Golden course: the 1-month GDPI intensive (separate data, src/lib/gdpi.ts).
            "@type": "ListItem",
            position: hubSlugs.length + 1,
            url: abs(GDPI.path),
            name: PAGES[GDPI.path].title,
            description: PAGES[GDPI.path].description,
          }),
      }),
    });
    return head;
  },
});

function Page() {
  useFxList();
  const wa = "Hi, I want a free consultation for English and Career.";
  return (
    <Layout waMessage={wa} footerImage={IMG.groupClass}>
      <section className="hero-teal relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SmartImage src={IMG.speaking} alt="English class India" fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x pt-6 pb-14 md:pt-8 md:pb-20 grid lg:grid-cols-[1.3fr_1fr] gap-10 items-start">
          <div className="hero-bob text-cream min-w-0 w-full">
            <span className="eyebrow eyebrow-white">
              <Icon name="mic" size={14} /> English & Career
            </span>
            <h1 className="mt-4 text-3xl md:text-6xl text-cream leading-[1.05]">
              Speak Better English. <span className="text-sunshine">Master In-Demand Skills.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-white">
              Four live programmes. Basic Spoken (also taught{" "}
              <Link to="/course-spoken-english-hindi" className="underline hover:text-sunshine">
                Hindi to English
              </Link>{" "}
              and{" "}
              <Link to="/course-spoken-english-bengali" className="underline hover:text-sunshine">
                Bengali to English
              </Link>
              ), Intermediate Spoken and Interactive Speaking, plus the 1-month GDPI & Interview
              Preparation course. Business English — meetings, calls and emails — is taught inside
              Interactive Speaking and Intermediate. GDPI & Interview Preparation is the room when
              an HR round, GD or panel is the bottleneck.{" "}
              <FeeText text="From ₹999/month, inclusive of taxes." />
            </p>
            <p className="mt-3 text-sm text-white/90 max-w-2xl">
              Adult rooms for learners 15+: about 6 learners, 1 hr 30 min, up to 2 classes/week.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-display font-bold">
              {COURSE_CATEGORIES.flatMap((g) => [...g.slugs]).map((slug) => {
                const c = COURSES[slug];
                return (
                  <span
                    key={slug}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 border border-cream/20 px-2.5 py-1 text-white"
                  >
                    {c.title} · <FeeText text={c.price} />
                  </span>
                );
              })}
              <Link
                to="/course-gdpi-preparation"
                className="gold-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
              >
                ★ GDPI Preparation · ₹4,999 one month
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-3" data-cta-location="hero">
              <WaButton message={wa} variant="wa" size="lg">
                {CHAT_CTA}
              </WaButton>
              <WaButton message={wa} variant="sun" size="lg">
                {DEMO_CTA}
              </WaButton>
              <LevelTestButton />
            </div>
            <PaymentTrust tone="dark" className="mt-4" />
            <p className="mt-3 text-sm font-semibold text-white/95">
              Message anytime. We reply 10am–midnight IST every day.
            </p>
          </div>
          <div className="w-full min-w-0 flex justify-center lg:block">
            <div className="relative w-full max-w-[28rem] lg:max-w-none">
              <SnapshotCard
                badge="Live · English Track"
                eyebrow="Whole track from"
                headline={feeHeadline("₹999/month", "spoken-english")}
                subnote={
                  <MarketCopy
                    inr="₹999–₹1,999/month · inclusive of taxes · Razorpay"
                    usd={`${intlUnit()} · ${INTL_FEE["spoken-english"].display} to ${INTL_FEE["intermediate-english"].display}`}
                  />
                }
                rows={[
                  {
                    tone: "brand",
                    icon: SnapIcons.book,
                    big: "4 programmes",
                    small: "Adults 15+ · live rooms",
                  },
                  {
                    tone: "indigo",
                    icon: SnapIcons.people,
                    big: "Small rooms",
                    small: "Around 6 learners · never mixed",
                  },
                  {
                    tone: "coral",
                    icon: SnapIcons.spark,
                    big: "WhatsApp",
                    small: "Fees, slots and recordings",
                  },
                ]}
                footer="Message Anytime · Replies 10am–midnight IST every day"
              />
              <BoloMention />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Clear Categories"
            title={
              <FeeText text="4 Programmes · Small live rooms · From ₹999/month, inclusive of taxes" />
            }
            subtitle="Basic Spoken, Intermediate Spoken, Interactive Speaking and GDPI & Interview Preparation. Pick the outcome, then the fee and duration."
          />
          {/* Work & Career is now one course: GDPI & Interview Preparation
              (the 2-month Interview Preparation course was retired Dec 2026).
              The old category anchor stays so #work-and-career links land here. */}
          <div id="work-and-career" className="scroll-mt-28">
            <section
              id="golden-course"
              aria-labelledby="golden-course-title"
              className="mb-12 scroll-mt-28"
            >
              <h2 id="golden-course-title" className="sr-only">
                Work &amp; Career: GDPI &amp; Interview Preparation
              </h2>
              <GdpiGoldenCard goal="gdpi_golden_hub" />
            </section>
          </div>
          <div className="space-y-10">
            {COURSE_CATEGORIES.map((group) => (
              <section
                key={group.title}
                id={group.id}
                aria-labelledby={`${group.id}-title`}
                className="scroll-mt-28"
              >
                <div className="mb-5 flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand-deep">
                    <Icon name={group.icon} size={22} />
                  </span>
                  <div>
                    <h2
                      id={`${group.id}-title`}
                      className="font-display font-extrabold text-ink section-title"
                    >
                      {group.title}
                    </h2>
                    <p className="mt-1 text-ink/80">{group.description}</p>
                  </div>
                </div>
                <Reveal stagger className="grid items-stretch gap-4 sm:grid-cols-2 md:gap-6">
                  {group.slugs.map((s) => {
                    const c = COURSES[s];
                    return (
                      <Link
                        key={s}
                        to={`/course-${s}` as CoursePath}
                        className="group card-soft flex h-full min-w-0 flex-col transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/25 hover:border-brand/40"
                      >
                        <SmartImage
                          src={c.heroImage}
                          alt={c.title}
                          className="mb-3 w-full rounded-xl"
                          ratio="16/9"
                          imgClassName="group-hover:scale-105 transition duration-500"
                          position="center 22%"
                          sizes="(min-width: 640px) 45vw, 100vw"
                        />
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="h-9 w-9 rounded-xl flex items-center justify-center bg-brand-soft text-brand-deep">
                            <Icon name={c.icon} size={20} />
                          </span>
                          <span className="pill bg-slate-soft text-[#1F3D63] border-indigo-pop/25">
                            <FeeText text={c.price} />
                          </span>
                          <span className="pill bg-brand-soft text-brand-deep">{c.duration}</span>
                        </div>
                        <h3 className="text-lg font-display font-bold text-ink">{c.title}</h3>
                        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/85">
                          <FeeText text={c.tagline} />
                        </p>
                        <span className="syllabus-cta mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-4 py-2 text-sm font-display font-bold transition bg-brand-soft text-brand-deep group-hover:bg-brand group-hover:text-white group-active:bg-brand group-active:text-white group-focus-within:bg-brand group-focus-within:text-white">
                          View Full Syllabus <Icon name="arrow-right" size={14} />
                        </span>
                      </Link>
                    );
                  })}
                </Reveal>
                {group.id === "speak-confidently" && (
                  <div
                    className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-bolo-mint/40 px-5 py-4"
                    aria-label="Basic Spoken English in your language"
                  >
                    <span className="inline-flex items-center gap-2 font-display font-bold text-ink">
                      <Icon name="translate" size={20} className="text-bolo-teal" />
                      Basic Spoken English in your language:
                    </span>
                    {MEDIUM_LINKS.map((m) => (
                      <Link
                        key={m.to}
                        to={m.to}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-bolo-teal shadow-sm hover:underline"
                      >
                        {m.label} <Icon name="arrow-right" size={14} />
                      </Link>
                    ))}
                    <span className="w-full text-sm text-ink/75 sm:w-auto">
                      <FeeText text="Same course and fee (₹999/month) — a teacher who explains in your language." />
                    </span>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <CourseLadder />

      <FaqSection
        faqs={PAGES["/english-career"].faqs ?? []}
        eyebrow="Course FAQs"
        title="Choosing Between Our Courses"
        subtitle="Basic Spoken, Intermediate, Interactive or GDPI & Interview Preparation? Start here."
        waMessage="Hi, I want a free consultation to choose my spoken English course."
      />

      <section className="hero-light section bg-paper">
        <div className="container-x grid lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
          <SmartImage
            src={IMG.womanOffice}
            alt="Indian professional"
            className="rounded-3xl shadow-2xl h-[360px] w-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <div className="text-cream">
            <h2 className="text-cream section-title">Not sure which course fits?</h2>
            <p className="mt-3 text-white/95">
              Tell us the goal — interview, office promotion, daily confidence — we'll recommend the
              right course during 10am–midnight IST every day on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <WaButton message={wa} variant="wa" size="lg">
                {CHAT_CTA}
              </WaButton>
              <WaButton message={wa} variant="sun" size="lg">
                {DEMO_CTA}
              </WaButton>
            </div>
            <PaymentTrust tone="light" className="mt-5" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
