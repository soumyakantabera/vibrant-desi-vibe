import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroPoints, HeroStats } from "@/components/HeroFacts";
import { ConsultCta } from "@/components/ConsultCta";
import { BrochureBand } from "@/components/Brochure";
import { Layout } from "@/components/Layout";
import { FROM_FEE, SELL_ORDER } from "@/lib/fees";
import { FaqSection } from "@/components/FaqSection";
import { SectionHeader } from "@/components/ui-bits";
import { Icon } from "@/components/Icon";
import { MetroMap } from "@/components/snapshots/PageSnapshots";
import { BoloMention } from "@/components/bolo/BoloSections";
import { COURSES } from "@/lib/courses";
import { IMG } from "@/lib/images";
import { SmartImage } from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import { PaymentTrust } from "@/components/PaymentTrust";
import { CourseLadder } from "@/components/CourseVisuals";
import { ENGLISH_CAREER_FAQS } from "@/content/faqs/english-career";
import { PAGES, abs, pageHead, COURSE_SEO } from "@/lib/seo";
import { COURSE_CATEGORIES, type CourseSlug } from "@/lib/course-categories";
import { GdpiGoldenCard } from "@/components/gdpi/GdpiGolden";
import { GDPI } from "@/lib/gdpi";

type CoursePath = `/course-${CourseSlug}`;

export const Route = createFileRoute("/english-career")({
  component: Page,
  head: () => {
    const page = PAGES["/english-career"];
    const head = pageHead("/english-career");
    // Course hub: an ItemList of every live programme gives Google (and AI
    // answer engines) the whole catalogue with prices from a single fetch.
    const hubSlugs: string[] = COURSE_CATEGORIES.flatMap((g) => [...g.slugs]);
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
  const wa = "Hi, I want a course consultation for English and Career.";
  return (
    <Layout waMessage={wa} footerImage={IMG.groupClass}>
      <section className="hero-teal relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SmartImage src={IMG.speaking} fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x pt-6 pb-8 md:pt-8 md:pb-20 grid lg:grid-cols-[1.3fr_1fr] gap-6 md:gap-10 items-start">
          <div className="hero-bob hero-copy text-cream min-w-0 w-full">
            <span className="eyebrow eyebrow-white">
              <Icon name="mic" size={14} /> English & Career
            </span>
            <h1 className="mt-4 text-3xl md:text-6xl text-cream leading-[1.05]">
              Speak Better English. <span className="text-sunshine">Master In-Demand Skills.</span>
            </h1>
            <p className="mt-4 text-base text-white">
              Live online English courses for learners aged 16 and above who want to speak English,
              not just read it.
            </p>
            <HeroPoints
              items={[
                {
                  icon: "translate",
                  lead: "New to English?",
                  rest: "Basic Spoken English, in Hindi or Bengali",
                },
                { icon: "messages", lead: "English at work", rest: "Meetings, calls and emails" },
                { icon: "calendar", lead: "Interview close?", rest: "Take the 4-week GDPI course" },
              ]}
            />
            <HeroStats
              label="English courses in numbers"
              items={[
                { value: `${SELL_ORDER.length} courses`, label: "live online, 4 of them monthly" },
                { value: "About 6", label: "learners, the same teacher" },
                { value: "2 or 3", label: "live classes a week, not daily" },
                { value: FROM_FEE.display, label: "a month and up, taxes included" },
              ]}
            />
            <div className="mt-6 max-w-2xl" data-cta-location="hero">
              <ConsultCta tone="dark" message={wa} facts={false} levelTest />
            </div>
            <PaymentTrust tone="dark" className="mt-3" />
          </div>
          <div className="w-full min-w-0 flex justify-center lg:block">
            <div className="relative w-full max-w-[28rem] lg:max-w-none">
              <MetroMap />
              <BoloMention />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Clear Categories"
            title="Live courses in small rooms · From ₹1,199/month, inclusive of taxes"
            subtitle="Basic Spoken English, Communication Fundamentals, Interactive Speaking, Intermediate English Communication and GDPI & Interview Preparation. Pick the outcome, then the fee and format."
          />
          <div className="space-y-10">
            {COURSE_CATEGORIES.map((group) => (
              <section
                key={group.title}
                id={group.id}
                aria-labelledby={`${group.id}-title`}
                className="scroll-mt-28"
              >
                <div className="mb-5 flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep">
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
                          <span className="pill bg-slate-soft text-slate-ink border-indigo-pop/25">
                            {c.price}
                          </span>
                          <span className="pill bg-brand-soft text-brand-deep">{c.duration}</span>
                        </div>
                        <h3 className="text-lg font-display font-bold text-ink">{c.title}</h3>
                        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/85">
                          {c.tagline}
                        </p>
                        <span className="syllabus-cta mt-4 inline-flex w-fit items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-display font-bold transition bg-brand-soft text-brand-deep group-hover:bg-brand group-hover:text-white group-active:bg-brand group-active:text-white group-focus-within:bg-brand group-focus-within:text-white">
                          View Full Syllabus <Icon name="arrow-right" size={14} />
                        </span>
                      </Link>
                    );
                  })}
                </Reveal>
                {group.id === "speak-confidently" && (
                  <div
                    className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-bolo-mint/40 px-5 py-4"
                    aria-label="Hindi and Bengali support"
                  >
                    <span className="inline-flex items-center gap-2 font-display font-bold text-ink">
                      <Icon name="translate" size={20} className="text-bolo-teal" />
                      Think in Hindi or Bengali?
                    </span>
                    {(
                      [
                        ["/course-spoken-english-hindi", "Hindi to English"],
                        ["/course-spoken-english-bengali", "Bengali to English"],
                      ] as const
                    ).map(([to, label]) => (
                      <Link
                        key={to}
                        to={to}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-bold text-bolo-teal shadow-md hover:underline"
                      >
                        {label} <Icon name="arrow-right" size={14} />
                      </Link>
                    ))}
                    <span className="w-full text-sm text-ink/75 sm:w-auto">
                      In Basic Spoken English, the teacher explains in Hindi or Bengali and you
                      speak in English.
                    </span>
                  </div>
                )}
              </section>
            ))}
          </div>
          {/* Work & Career is now one course: GDPI & Interview Preparation
              (after the four monthly courses since 25 December 2026; the 2-month Interview Preparation course was retired Dec 2026).
              The old category anchor stays so #work-and-career links land here. */}
          <div id="work-and-career" className="scroll-mt-28">
            <section
              id="golden-course"
              aria-labelledby="golden-course-title"
              className="mt-12 scroll-mt-28"
            >
              <h2 id="golden-course-title" className="sr-only">
                Work &amp; Career: GDPI &amp; Interview Preparation
              </h2>
              <GdpiGoldenCard goal="gdpi_golden_hub" />
            </section>
          </div>
        </div>
      </section>

      <BrochureBand />

      <CourseLadder />

      <FaqSection
        faqs={ENGLISH_CAREER_FAQS}
        eyebrow="Course FAQs"
        title="Choosing Between Our Courses"
        subtitle="Basic, Fundamentals, Interactive, Intermediate or GDPI & Interview Preparation? Start here."
        waMessage="Hi, I want a course consultation to choose my spoken English course."
      />
    </Layout>
  );
}
