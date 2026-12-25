import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { BrochureBand } from "@/components/Brochure";
import { Layout } from "@/components/Layout";
import { FaqSection } from "@/components/FaqSection";
import { SectionHeader } from "@/components/ui-bits";
import { ConsultCta } from "@/components/ConsultCta";
import { Icon } from "@/components/Icon";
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
          <div className="hero-bob min-w-0 text-cream">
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
            <p className="mt-5 text-lg text-white/95">
              Which course fits, what it costs, how long it takes. Straight answers before you pay.
            </p>
            <p className="mt-3 text-base text-white/90">
              Learn With Smile runs live online spoken English classes across India, in batches of
              about 6 with the same teacher. These guides cover courses, fees, workplace English,
              interviews and cities.
            </p>
            <div className="mt-6 max-w-xl" data-cta-location="hero">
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
