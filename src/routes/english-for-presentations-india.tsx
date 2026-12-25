import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { PRESENTATIONS_FAQS } from "@/content/faqs/presentations";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/presentations";

const PATH = "/english-for-presentations-india";
const PUBLISHED = "2026-09-02";
const UPDATED = "2026-12-24";

export const Route = createFileRoute("/english-for-presentations-india")({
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
      eyebrow="Explain your work · 3 minutes"
      breadcrumb="Presentation English"
      h1={
        <>
          How to explain your work in English <span className="text-sunshine">in 3 minutes.</span>
        </>
      }
      standfirst="One result, three points, one ask. For standups, reviews and client presentations. To practise live: Interactive Speaking, ₹1,599/month."
      heroImage={IMG.presentation}
      heroAlt="Indian professional presenting work in a live English class"
      lastUpdated={UPDATED}
      body={body}
      faqs={PRESENTATIONS_FAQS}
      faqTitle="Presentations and standups"
      waMessage="Hi, I want a course consultation to explain my work in English."
      ctaTitle="Bring one real update"
      ctaBody="We will run it in a live group of around 6."
    />
  );
}
