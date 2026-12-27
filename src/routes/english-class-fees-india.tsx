import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { FEES_FAQS } from "@/content/faqs/fees";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/fees";
import { ConsultStrip, PricingGrid } from "@/components/package/PackageSections";
import { GdpiGoldenCard } from "@/components/gdpi/GdpiGolden";
import { MarketGap } from "@/components/package/MarketSections";

const PATH = "/english-class-fees-india";

/**
 * Prices go stale, and this page's whole value is that its numbers are real.
 * This is a content revision date, not the build date: rebuilding unchanged
 * code must not claim that the research was reviewed again.
 */
const UPDATED = "2026-12-27";

// The literal, not PATH: @tanstack/router-plugin statically analyses this
// call to generate the route tree and cannot follow a constant. With a
// variable here the route silently does not register, and the page ships with
// no canonical and no metadata -- which is what the prerender guard caught.
export const Route = createFileRoute("/english-class-fees-india")({
  component: Page,
  head: () => {
    const head = pageHead(PATH);
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${abs(PATH)}#article`,
        headline: PAGES[PATH].title,
        description: PAGES[PATH].description,
        url: abs(PATH),
        mainEntityOfPage: { "@type": "WebPage", "@id": abs(PATH) },
        inLanguage: "en-IN",
        datePublished: "2026-09-28",
        dateModified: UPDATED,
        author: {
          "@type": "Person",
          "@id": `${abs("/educator")}#person`,
          name: "Sunanda Dey",
          url: abs("/educator"),
        },
        publisher: { "@id": `${abs("/")}#organization` },
      }),
    });
    head.meta.push({ property: "article:modified_time", content: UPDATED });
    return head;
  },
});

function Page() {
  return (
    <GuidePage
      sessions
      packageBand={false}
      faqOnPaper
      eyebrow="Fees Guide"
      breadcrumb="Online English Class Fees in India"
      h1={
        <>
          Online English Class Fees in India 2026 — From{" "}
          <span className="text-sunshine">₹1,199/mo, inclusive of taxes · About 6 learners</span>
        </>
      }
      standfirst="Group classes ₹800–₹3,000/mo, 1:1 ₹100–₹2,000/session, apps ₹300–₹800/mo — priced honestly. Learn With Smile: Basic Spoken English ₹1,199/mo, Communication Fundamentals ₹1,399/mo, about 6 learners, inclusive of taxes."
      heroImage={IMG.studentLaptop}
      heroAlt="Indian learner comparing online English class fees on a laptop"
      lastUpdated={UPDATED}
      body={body}
      faqs={FEES_FAQS}
      faqTitle="English Class Fees in India — Questions & Answers"
      waMessage="Hi, I'd like a course consultation and the fees in writing."
      ctaTitle="Want a quote for your specific goal?"
      ctaBody="Tell us what you need on WhatsApp and we'll tell you which course fits and what it costs — including when the answer is that you don't need us."
    >
      <section className="section bg-paper" id="fees">
        <div className="container-x">
          <h2 className="mb-2 section-title">Learn With Smile fees, side by side</h2>
          <p className="mb-6 max-w-3xl text-ink/80">
            Every monthly fee includes live classes with the same teacher, practice materials and
            the Bolo app to practise whenever you want, and a weekly teacher review.
          </p>
          <PricingGrid />
          {/* The 1-month GDPI & interview course: one fee, kept apart from the monthly courses. */}
          <div className="mt-10 md:mt-14" id="golden-course">
            <GdpiGoldenCard goal="gdpi_golden_fees" />
          </div>
          <ConsultStrip />
        </div>
      </section>
      <MarketGap />
    </GuidePage>
  );
}
