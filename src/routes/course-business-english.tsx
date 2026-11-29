import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/business-english";

/**
 * Business English landing page, restored 29 Nov 2026 on its old URL (it
 * redirected to Interactive Speaking from 4 Nov). Business English is taught
 * in Interactive Speaking and Intermediate; this page routes working
 * professionals to the right one and quotes those fees.
 */
const PATH = "/course-business-english";
const PUBLISHED = "2026-11-29";
const UPDATED = "2026-11-29";

export const Route = createFileRoute("/course-business-english")({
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
        about: [
          { "@id": `${abs("/course-interactive-speaking")}#course` },
          { "@id": `${abs("/course-intermediate-english")}#course` },
        ],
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
  const page = PAGES[PATH];
  return (
    <GuidePage
      eyebrow="Business English · live online · for working professionals"
      breadcrumb="Business English"
      h1={
        <>
          Business English for work. <span className="text-sunshine">Meetings, calls, emails.</span>
        </>
      }
      standfirst="Taught live in Interactive Speaking: 3 months, ₹1,599/month inclusive of taxes, about 6 per batch, twice a week. Emails and tone are in Intermediate, ₹1,999/month."
      heroImage={IMG.businessEnglish}
      heroAlt="Indian professional speaking in a live online Business English class"
      lastUpdated={UPDATED}
      body={body}
      faqs={page.faqs ?? []}
      faqTitle="Business English: clear answers"
      waMessage="Hi, I'd like a free consultation for Business English."
      ctaTitle="Bring a meeting or call from this week"
      ctaBody="We will practise it in a live batch of about 6."
    />
  );
}
