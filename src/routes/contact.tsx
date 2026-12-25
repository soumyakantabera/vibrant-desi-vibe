import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { IMG } from "@/lib/images";
import { CONTACT_FAQS } from "@/content/faqs/contact";
import { CONTACT, PAGES, abs, pageHead } from "@/lib/seo";
import { body } from "@/content/pages/contact";

/**
 * Contact page, added 29 Nov 2026. AI agents check for About, Contact and
 * Privacy pages before recommending a business (is-agentic.com scan, 71/100,
 * flagged it missing).
 */
const PATH = "/contact";
const UPDATED = "2026-11-29";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => {
    const head = pageHead(PATH);
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": `${abs(PATH)}#webpage`,
        name: PAGES[PATH].title,
        description: PAGES[PATH].description,
        url: abs(PATH),
        inLanguage: "en-IN",
        dateModified: UPDATED,
        about: { "@id": `${abs("/")}#organization` },
        mainEntity: {
          "@type": "ContactPoint",
          contactType: "admissions",
          telephone: CONTACT.phone,
          email: CONTACT.email,
          url: CONTACT.whatsapp,
          areaServed: "IN",
          availableLanguage: ["en-IN", "hi-IN", "bn-IN"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "23:59",
          },
        },
      }),
    });
    return head;
  },
});

function Page() {
  return (
    <GuidePage
      eyebrow="Contact · WhatsApp first · no sales calls"
      breadcrumb="Contact"
      h1={
        <>
          Contact Learn With Smile. <span className="text-sunshine">A teacher replies.</span>
        </>
      }
      standfirst="WhatsApp +91 96744 79949, 10am to midnight IST, every day. Email info@learnwithsmile.app. Registered office in Kolkata; classes are live online."
      heroImage={IMG.teacherWoman}
      heroAlt="Learn With Smile teacher at her desk"
      lastUpdated={UPDATED}
      body={body}
      faqs={CONTACT_FAQS}
      faqTitle="Contact: clear answers"
      waMessage="Hi, I'd like a course consultation for spoken English."
      ctaTitle="Tell us your goal and your best time"
      ctaBody="A teacher replies with the right course, the fee and the next batch."
    />
  );
}
