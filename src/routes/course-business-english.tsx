import { EXAM_FORMAT } from "@/lib/monthly-exam";
import { createFileRoute } from "@tanstack/react-router";

import { MonthlyExam } from "@/components/course/MonthlyExam";
import { GuidePage } from "@/components/GuidePage";
import { DeskPlanner } from "@/components/snapshots/CourseSnapshots";
import { IMG } from "@/lib/images";
import { BUSINESS_ENGLISH_FAQS } from "@/content/faqs/business-english";
import { PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/business-english";
import { LINEUP } from "@/lib/fees";
import { waConsult } from "@/lib/whatsapp";

const S = LINEUP["interactive-speaking"];
const M = LINEUP["intermediate-english"];

/**
 * Business English landing page, restored 29 Nov 2026 on its old URL (it
 * redirected to Interactive Speaking from 4 Nov). Business English is taught
 * in Interactive Speaking and Intermediate English Communication; this page
 * routes working adults to the right one and quotes those fees.
 */
const PATH = "/course-business-english";
const PUBLISHED = "2026-11-29";
const UPDATED = "2026-12-27";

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
  return (
    <GuidePage
      sessions
      eyebrow="Business English · live online · for working adults"
      breadcrumb="Business English"
      h1={
        <>
          Business English for work. <span className="text-sunshine">Meetings, calls, emails.</span>
        </>
      }
      standfirst={`Taught live in ${S.name} (${S.monthly}) and ${M.name} (${M.monthly}). 3 classes a week, about 6 in a batch.`}
      snapshot={<DeskPlanner />}
      heroImage={IMG.businessEnglish}
      heroAlt="Indian professional speaking in a live online Business English class"
      lastUpdated={UPDATED}
      body={body}
      faqs={BUSINESS_ENGLISH_FAQS}
      faqTitle="Business English: clear answers"
      waMessage={waConsult("Business English")}
      ctaTitle="Bring a meeting or call from this week"
      ctaBody="We will practise it in a live batch of about 6."
    >
      <MonthlyExam
        green
        answer={`Business English is taught inside ${S.name} and ${M.name}. In both, your teacher takes an exam at the end of every month, on what you did in class that month. ${EXAM_FORMAT}`}
        paper="Business English"
        topics={["Team meetings", "Status updates", "Client calls", "Work emails"]}
      />
    </GuidePage>
  );
}
