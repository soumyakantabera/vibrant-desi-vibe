import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { HOW_LONG_FAQS } from "@/content/faqs/how-long";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/how-long";

const PATH = "/how-long-to-learn-spoken-english";
const UPDATED = "2026-12-27";

export const Route = createFileRoute("/how-long-to-learn-spoken-english")({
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
        datePublished: UPDATED,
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
      eyebrow="Course lengths · 3 / 3 / 4 months"
      breadcrumb="How Long to Learn Spoken English"
      h1={
        <>
          How Long to Learn Spoken English:{" "}
          <span className="text-sunshine">Months, Not 30 Days</span>
        </>
      }
      standfirst="Full sentences about your work: a 3-month course of 36 live sessions if you understand English. Less freezing: a 3-month course of 36 live sessions if your grammar is fine. Speaking minutes, not brochure months."
      heroImage={IMG.spokenEnglish}
      heroAlt="Indian adult practising spoken English in a live online class"
      lastUpdated={UPDATED}
      body={body}
      faqs={HOW_LONG_FAQS}
      faqTitle="How long does spoken English take — straight answers"
      waMessage="Hi, I'd like to know how long a course would take for my level and goal."
      ctaTitle="See how much you speak"
      ctaBody="A teacher hears your level and tells you a realistic timeline."
    />
  );
}
