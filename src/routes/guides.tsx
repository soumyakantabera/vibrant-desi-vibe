import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { BrochureBand } from "@/components/Brochure";
import { Layout } from "@/components/Layout";
import { FaqSection } from "@/components/FaqSection";
import { SectionHeader } from "@/components/ui-bits";
import { HeroPoints, HeroStats } from "@/components/HeroFacts";
import { ConsultCta } from "@/components/ConsultCta";
import { Icon } from "@/components/Icon";
import { FROM_FEE, SELL_ORDER } from "@/lib/fees";
import { IMG } from "@/lib/images";
import { Bookshelf } from "@/components/snapshots/PageSnapshots";
import { SmartImage } from "@/components/SmartImage";
import { GUIDE_CARDS, GUIDE_GROUPS } from "@/lib/guides";
import { tone } from "@/lib/tones";
import { GUIDES_FAQS } from "@/content/faqs/guides";
import { PAGES, abs, pageHead } from "@/lib/seo";

const PATH = "/guides";

export const Route = createFileRoute("/guides")({
  component: Page,
  head: () => {
    const head = pageHead(PATH);
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${abs(PATH)}#collection`,
        name: PAGES[PATH].title,
        description: PAGES[PATH].description,
        url: abs(PATH),
        hasPart: GUIDE_CARDS.map((g) => ({
          "@type": "WebPage",
          url: abs(g.to),
          name: g.title,
        })),
      }),
    });
    return head;
  },
});

const BOOKS = GUIDE_GROUPS.map((g) => ({
  id: g.id,
  title: g.title,
  count: GUIDE_CARDS.filter((c) => c.group === g.id).length,
}));

function Page() {
  return (
    <Layout
      waMessage="Hi, I read your guides and I'd like a course consultation."
      footerImage={IMG.blogDesk}
    >
      <section className="hero-teal relative">
        <div className="absolute inset-0 z-0">
          <SmartImage src={IMG.blogDesk} fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x grid items-center gap-6 md:gap-10 pt-5 pb-8 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="hero-bob hero-copy min-w-0 text-cream">
            <nav aria-label="Breadcrumb" className="text-sm text-white/90">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-sunshine font-semibold">Guides</li>
              </ol>
            </nav>
            <span className="eyebrow eyebrow-white mt-5">Guides</span>
            <h1 className="mt-4 text-3xl md:text-5xl text-cream leading-[1.1]">
              English class guides — <span className="text-sunshine">fees, fit, cities</span>
            </h1>
            <p className="mt-4 text-base text-white">
              Straight answers before you pay, from Learn With Smile, which runs live online spoken
              English classes across India.
            </p>
            <HeroPoints
              items={[
                {
                  icon: "compass",
                  lead: "Which course fits",
                  rest: "your level, job and deadline",
                },
                {
                  icon: "rupee",
                  lead: "What it costs",
                  rest: "with taxes, and for how many months",
                },
                {
                  icon: "messages",
                  lead: "English for work",
                  rest: "interviews and group discussions",
                },
              ]}
            />
            <HeroStats
              label="Guides in numbers"
              items={[
                { value: `${GUIDE_CARDS.length} guides`, label: "free to read, no sign-up" },
                { value: `${GUIDE_GROUPS.length} topics`, label: "from fees to interviews" },
                { value: `${SELL_ORDER.length} courses`, label: "explained and compared" },
                { value: FROM_FEE.display, label: "a month, our lowest fee" },
              ]}
            />
            <div className="mt-6 max-w-2xl" data-cta-location="hero">
              <ConsultCta tone="dark" facts={false} levelTest />
            </div>
          </div>
          <Bookshelf books={BOOKS} />
        </div>
      </section>

      {GUIDE_GROUPS.map((group, gi) => {
        const cards = GUIDE_CARDS.filter((g) => g.group === group.id);
        return (
          <Fragment key={group.id}>
            {gi === Math.floor(GUIDE_GROUPS.length / 2) && <BrochureBand />}
            <section className={`section ${gi % 2 ? "bg-paper" : "bg-white"}`} id={group.id}>
              <div className="container-x">
                <SectionHeader eyebrow="Guides" title={group.title} subtitle={group.blurb} />
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {cards.map((g, i) => (
                    <Link
                      key={g.to}
                      to={g.to}
                      className={`group flex h-full min-w-0 flex-col rounded-2xl border p-4 transition hover:shadow-xl ${tone(i).soft} ${tone(i).border}`}
                    >
                      <h3 className="font-display text-lg font-extrabold leading-tight text-ink">
                        {g.title}
                      </h3>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/80">{g.sub}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-display font-bold text-brand-deep">
                        Read guide <Icon name="arrow-right" size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </Fragment>
        );
      })}
      <FaqSection faqs={GUIDES_FAQS} title="Before you pick a guide" />
    </Layout>
  );
}
