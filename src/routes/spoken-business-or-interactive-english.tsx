import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { WHICH_CLASS_FAQS } from "@/content/faqs/which-class";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/which-class";

const PATH = "/spoken-business-or-interactive-english";
const UPDATED = "2026-09-21";

export const Route = createFileRoute("/spoken-business-or-interactive-english")({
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
      eyebrow="Fundamentals · Intermediate · Interactive · GDPI"
      breadcrumb="Which English class"
      h1={
        <>
          Which English class do I need?{" "}
          <span className="text-sunshine">Pick by your gap, not the course name</span>
        </>
      }
      standfirst="Building sentences → Fundamentals. Grammar and flow → Intermediate. Freeze → Interactive Speaking. Interview soon → GDPI."
      heroImage={IMG.spokenEnglish}
      heroAlt="Indian adult choosing a live English class on a laptop"
      lastUpdated={UPDATED}
      body={body}
      faqs={WHICH_CLASS_FAQS}
      faqTitle="Which class — straight answers"
      waMessage="Hi, I'd like a course consultation to choose the right course."
      ctaTitle="We'll place you in one course"
      ctaBody="Spoken, Interactive or Business — not all three."
    />
  );
}
