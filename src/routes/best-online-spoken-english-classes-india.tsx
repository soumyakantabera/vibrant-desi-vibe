import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { BEST_ONLINE_FAQS } from "@/content/faqs/best-online";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/comparison";

const PATH = "/best-online-spoken-english-classes-india";

// Content revision date, deliberately not the deployment date.
const UPDATED = "2026-09-22";

// The literal, not PATH: @tanstack/router-plugin statically analyses this
// call to generate the route tree and cannot follow a constant. With a
// variable here the route silently does not register, and the page ships with
// no canonical and no metadata -- which is what the prerender guard caught.
export const Route = createFileRoute("/best-online-spoken-english-classes-india")({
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
      eyebrow="Comparison"
      breadcrumb="Best Online Spoken English Classes, Compared"
      h1={
        <>
          Best Online Spoken English in India — Live,{" "}
          <span className="text-sunshine">About 6 learners, from ₹1,199/mo</span>
        </>
      }
      standfirst="Written by one of the providers. Organised by who each option suits — not a ranking. Learn With Smile: live teacher, about 6 learners, five courses, from ₹1,199/mo inclusive of taxes."
      heroImage={IMG.speaking}
      heroAlt="Indian learners comparing online English class options"
      lastUpdated={UPDATED}
      body={body}
      faqs={BEST_ONLINE_FAQS}
      faqTitle="Choosing an Online English Class — Questions & Answers"
      waMessage="Hi, I'm comparing spoken English classes and I'd like a course consultation."
      ctaTitle="Take three trials in one week"
      ctaBody="Ours is one of them. Chat on WhatsApp and we'll share the next slot."
    />
  );
}
