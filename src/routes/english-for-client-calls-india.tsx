import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { CLIENT_CALLS_FAQS } from "@/content/faqs/client-calls";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/client-calls";

const PATH = "/english-for-client-calls-india";
const PUBLISHED = "2026-09-02";
const UPDATED = "2026-12-24";

export const Route = createFileRoute("/english-for-client-calls-india")({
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
      eyebrow="Business communication · client calls"
      breadcrumb="Client-call English"
      h1={
        <>
          How to speak on client calls in English.{" "}
          <span className="text-sunshine">Clarity, not accent.</span>
        </>
      }
      standfirst="Four lines to have ready, what to say when you do not know, and a full call you can copy. To practise live: Interactive Speaking, ₹1,599/month, about 6 learners."
      heroImage={IMG.businessEnglish}
      heroAlt="Indian professional on a live client call in English"
      lastUpdated={UPDATED}
      body={body}
      faqs={CLIENT_CALLS_FAQS}
      faqTitle="Client calls — clear answers"
      waMessage="Hi, I want a course consultation for client-call English."
      ctaTitle="Bring a real call from this week"
      ctaBody="We will practise it in a live batch of around 6."
    />
  );
}
