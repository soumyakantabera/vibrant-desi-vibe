import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { WORKING_PROFESSIONALS_FAQS } from "@/content/faqs/working-professionals";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/working-professionals";

const PATH = "/english-for-working-professionals-india";
const PUBLISHED = "2026-09-02";
const UPDATED = "2026-12-24";

export const Route = createFileRoute("/english-for-working-professionals-india")({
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
      eyebrow="Working professionals · IST"
      breadcrumb="Working professionals"
      h1={
        <>
          English speaking course for working professionals.{" "}
          <span className="text-sunshine">Live, after office.</span>
        </>
      }
      standfirst="Freeze in meetings? Interactive Speaking, ₹1,599/month. Same grammar mistakes? Intermediate, ₹1,999/month. Afternoon, evening and night batches, 2 classes a week."
      heroImage={IMG.studentLaptop}
      heroAlt="Working professional in an evening live English class"
      lastUpdated={UPDATED}
      body={body}
      faqs={WORKING_PROFESSIONALS_FAQS}
      faqTitle="English while you work"
      waMessage="Hi, I work and I want a course consultation for evening or night English."
      ctaTitle="Tell us your shift"
      ctaBody="We suggest afternoon, evening or night — and Spoken, Interactive or Business."
    />
  );
}
