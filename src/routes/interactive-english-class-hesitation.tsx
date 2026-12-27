import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { INTERACTIVE_FREEZE_FAQS } from "@/content/faqs/interactive-freeze";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/interactive-freeze";

const PATH = "/interactive-english-class-hesitation";
const PUBLISHED = "2026-09-02";
const UPDATED = "2026-12-27";

export const Route = createFileRoute("/interactive-english-class-hesitation")({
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
        datePublished: PUBLISHED,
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
      eyebrow="Interactive Speaking · 3 months"
      breadcrumb="Interactive English"
      h1={
        <>
          How to stop hesitating when you speak English.{" "}
          <span className="text-sunshine">Practise with real people.</span>
        </>
      }
      standfirst="You know the words, then you freeze. Games, debates and 1-minute prompts: you talk every class. A 3-month course of 36 live sessions, extendable. ₹1,599/mo, inclusive of taxes, about 6 learners."
      heroImage={IMG.interactiveSpeaking}
      heroAlt="Small live interactive English class where every learner speaks"
      lastUpdated={UPDATED}
      body={body}
      faqs={INTERACTIVE_FREEZE_FAQS}
      faqTitle="Freeze and interactive class"
      waMessage="Hi, I freeze when I speak and I want a course consultation for Interactive Speaking Class."
      ctaTitle="Count how often you speak"
      ctaBody="One Interactive hour. About 6 learners."
    />
  );
}
