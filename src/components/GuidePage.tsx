import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { Layout } from "@/components/Layout";
import { AllSessions } from "@/components/TotalSessions";
import { WhyDifferent } from "@/components/WhyDifferent";
import { ArticleBody, ArticleToc, ShortAnswer, articleEnd } from "@/components/ArticleBody";
import { FaqSection } from "@/components/FaqSection";
import { SmartImage } from "@/components/SmartImage";
import { ConsultCta } from "@/components/ConsultCta";
import { RATING } from "@/lib/rating";
import { TeacherPromise } from "@/components/TeacherPromise";
import { CourseFitCheck } from "@/components/CourseFitCheck";
import { Icon } from "@/components/Icon";
import { articleToc, type ArticleBody as ArticleBlocks } from "@/content/blog/blocks";
import type { Faq } from "@/lib/site-facts";
import { CHAT_MSG } from "@/lib/whatsapp";
import { formatIsoDate } from "@/lib/compare";
import { PackageBand } from "@/components/package/PackageSections";
import { useRouterState } from "@tanstack/react-router";

/**
 * Guides where the reader is choosing between kinds of class. Only these carry
 * the comparison by category. Every other guide links to the comparison page,
 * so its own answer is most of the page and one page owns the comparison
 * (Google: reduce duplicate content; Bing: one topic per URL).
 */
const CHOOSING = new Set([
  "/best-online-spoken-english-classes-india",
  "/online-vs-offline-spoken-english-classes",
  "/before-you-pay-spoken-english-course",
  "/english-class-fees-india",
]);

/**
 * Shared shell for the long-form landing pages (`/spoken-english-classes-kolkata`,
 * `/english-class-fees-india`, `/best-online-spoken-english-classes-india`).
 *
 * Each of these exists because the site had no page at all for a query it
 * genuinely serves. They are long-form and answer-shaped rather than
 * brochure-shaped, because the thing that makes them worth ranking — and worth
 * an AI assistant citing — is that they answer the question honestly even for
 * someone who never buys anything.
 *
 * The visible FAQ list and the FAQPage JSON-LD come from the same `faqs` array
 * in src/lib/seo.ts, so they cannot disagree.
 */
export function GuidePage({
  eyebrow,
  h1,
  standfirst,
  shortAnswer,
  heroImage,
  heroAlt,
  breadcrumb,
  body,
  faqs,
  faqTitle,
  waMessage,
  ctaTitle,
  ctaBody,
  lastUpdated,
  lang,
  packageBand = true,
  faqOnPaper = false,
  beforeBody,
  heroCta,
  heroFacts,
  snapshot,
  sessions = false,
  children,
}: {
  eyebrow: string;
  h1: ReactNode;
  standfirst: string;
  shortAnswer?: string;
  heroImage: string;
  heroAlt: string;
  breadcrumb: string;
  body: ArticleBlocks;
  faqs: Faq[];
  faqTitle: string;
  waMessage: string;
  ctaTitle: string;
  ctaBody: string;
  /** Shown as a visible date on pages whose facts go stale (the fees guide). */
  lastUpdated?: string;
  /** BCP 47 tag for a page written in another language (hi-IN, bn-IN). The
   *  site chrome stays English; the hero, article and FAQs carry this tag. */
  lang?: string;
  /** Off on pages that already show the full pricing grid. */
  packageBand?: boolean;
  /** Pale grey FAQ, for a page whose last section before it is white. */
  faqOnPaper?: boolean;
  /** Interactive block shown first, above the short answer (the level test, city facts). */
  beforeBody?: ReactNode;
  /** A jump button in the hero, e.g. straight down to the level test. */
  heroCta?: { href: string; label: string };
  /** Lines and number tiles between the standfirst and the button. */
  heroFacts?: ReactNode;
  /** Tilted picture beside the hero text (src/components/snapshots). */
  snapshot?: ReactNode;
  /** Total sessions of every course, right under the hero. On by default on the pages people choose from. */
  sessions?: boolean;
  /** The "take the free level test" card after the article. Off on the test pages. */
  /** Kept for old call sites; the end box replaced the level-test promo. */
  levelTestPromo?: boolean;
  children?: ReactNode;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const choosing = CHOOSING.has(pathname.replace(/\/+$/, ""));
  const toc = articleToc(body);
  // ctaTitle and ctaBody are kept for old call sites; the end box text comes
  // from the course facts (src/lib/article-end.ts).
  void ctaTitle;
  void ctaBody;
  const endBox = articleEnd(body);
  return (
    <Layout waMessage={waMessage} footerImage={heroImage}>
      <section className="hero-teal relative">
        <div className="absolute inset-0 z-0">
          <SmartImage src={heroImage} alt={heroAlt} fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div
          className={
            snapshot
              ? "container-x grid items-center gap-6 pt-5 pb-8 md:gap-10 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14"
              : "container-x max-w-3xl pt-8 pb-10 md:py-20"
          }
        >
          <div className="hero-bob hero-copy min-w-0 text-cream" lang={lang}>
            <nav aria-label="Breadcrumb" className="text-sm text-white/90">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/guides" className="hover:underline">
                    Guides
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-sunshine font-semibold">{breadcrumb}</li>
              </ol>
            </nav>
            <span className="eyebrow eyebrow-white mt-5">{eyebrow}</span>
            <h1 className="h1-article mt-4 text-3xl md:text-5xl text-cream leading-[1.1]">{h1}</h1>
            <p className="mt-5 text-lg text-white/95">{standfirst}</p>
            {heroFacts}
            {heroCta ? (
              <a
                href={heroCta.href}
                className="btn btn-sun btn-lg mt-6 flex w-full sm:inline-flex sm:w-auto"
              >
                {heroCta.label} <Icon name="arrow-right" size={18} className="rotate-90" />
              </a>
            ) : (
              <div lang="en-IN" className="mt-7">
                <div data-cta-location="hero">
                  <ConsultCta tone="dark" chatMessage={waMessage} facts={false} levelTest />
                </div>
                <p className="mt-4 text-sm text-white/95">
                  <a
                    href={RATING.readUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden font-semibold text-sunshine hover:underline sm:inline"
                  >
                    ★ {RATING.value} · {RATING.count} {RATING.source} reviews
                  </a>{" "}
                  <span className="hidden sm:inline">· </span>
                  <TeacherPromise />
                </p>
              </div>
            )}
            {lastUpdated && (
              <p className="mt-4 text-sm text-white/80">
                Last updated <time dateTime={lastUpdated}>{formatIsoDate(lastUpdated)}</time>.
                {choosing && " Fees and institute bands checked against public 2026 prices."}
              </p>
            )}
          </div>
          {snapshot}
        </div>
      </section>

      {(sessions || choosing) && <AllSessions />}

      <article className="section" lang={lang}>
        <div className="container-x max-w-3xl">
          {beforeBody}
          {shortAnswer && <ShortAnswer id="short-answer" text={shortAnswer} />}
          <ArticleToc items={toc} />
          <ArticleBody body={body} waMessage={waMessage} brochure />
          <div lang="en-IN">
            <CourseFitCheck end={endBox} />
            <p className="mt-6 text-sm text-ink/80">
              Comparing providers?{" "}
              <Link to="/english-institute-comparison-india" className="article-link">
                Fees and formats of online English institutes in India, 2026
              </Link>
            </p>
          </div>
        </div>
      </article>

      {choosing && (
        <div lang="en-IN">
          <WhyDifferent compact visuals={false} />
        </div>
      )}

      {packageBand && <PackageBand />}

      {children}

      <div lang={lang}>
        <FaqSection
          faqs={faqs}
          className={faqOnPaper ? "section bg-paper" : "section bg-white"}
          eyebrow="FAQs"
          title={faqTitle}
          subtitle="Straight answers. Message anytime; WhatsApp replies 10am–midnight IST."
          waMessage={waMessage}
          callout
        />
      </div>
    </Layout>
  );
}
