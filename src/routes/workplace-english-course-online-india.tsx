import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { WORKPLACE_FAQS } from "@/content/faqs/workplace";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/workplace";

const PATH = "/workplace-english-course-online-india";
const UPDATED = "2026-12-24";

export const Route = createFileRoute("/workplace-english-course-online-india")({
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
    return head;
  },
});

function Page() {
  return (
    <GuidePage
      eyebrow="Workplace English Guide"
      breadcrumb="Workplace English guide"
      h1={
        <>
          How to improve your English speaking in the office.{" "}
          <span className="text-sunshine">Meetings, calls, updates, emails.</span>
        </>
      }
      standfirst="What to say in the moments that matter at work, and whether you need a course or just practice. If you need one: Interactive Speaking ₹1,599/month, Intermediate ₹1,999/month."
      heroImage={IMG.businessEnglish}
      heroAlt="Indian professional practising English for an online workplace meeting"
      lastUpdated={UPDATED}
      body={body}
      faqs={WORKPLACE_FAQS}
      faqTitle="Workplace English — Straight Answers"
      waMessage="Hi, I want a course consultation for Business English."
      ctaTitle="Bring one real workplace problem"
      ctaBody="Tell us the meeting, call, email or presentation situation that is difficult. We will tell you honestly whether Business English or another course is the better fit."
    />
  );
}
