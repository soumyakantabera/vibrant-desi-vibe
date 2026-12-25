import { HeroPoints, HeroStats } from "@/components/HeroFacts";
import { ConsultCta } from "@/components/ConsultCta";
import { createFileRoute } from "@tanstack/react-router";
import { SUCCESS_STORIES_FAQS } from "@/content/faqs/success-stories";
import { pageHead } from "@/lib/seo";
import { BrochureBand } from "@/components/Brochure";
import { Layout } from "@/components/Layout";
import { RATING } from "@/lib/rating";
import { FaqSection } from "@/components/FaqSection";
import { SectionHeader } from "@/components/ui-bits";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { IMG } from "@/lib/images";
import { RailTickets } from "@/components/snapshots/PageSnapshots";
import { SmartImage } from "@/components/SmartImage";

export const Route = createFileRoute("/success-stories")({
  component: Page,
  head: () => pageHead("/success-stories"),
});

const STORIES = [
  {
    quote:
      "Quarter-close used to mean I typed in the chat while someone else spoke. Now I take the Mumbai call myself — names, numbers, next step.",
    name: "Neha Patel",
    detail: "Business English · Tax Analyst, Ahmedabad",
    waMessage:
      "Hi, I saw Neha's story and I want a course consultation for meetings and client-call English.",
  },
  {
    quote:
      "Partners asked me to walk the working papers in English. A batch of around six meant I rehearsed every week. I present now.",
    name: "Rohan Deshpande",
    detail: "Business English · Chartered Accountant, Mumbai",
    waMessage:
      "Hi, I saw Rohan's story and I want a course consultation for meetings and client-call English.",
  },
  {
    quote:
      "I knew the argument in Telugu. Bengaluru clients wanted it in English. Three months later I brief in both.",
    name: "Kavya Reddy",
    detail: "Spoken English · Advocate, Hyderabad",
    waMessage:
      "Hi, I saw Kavya's story and I want a course consultation for Communication Fundamentals.",
  },
  {
    quote:
      "SQL was easy. The Monday standup was not. I speak the dashboard now — no translating in my head.",
    name: "Ananya Iyer",
    detail: "Interactive Speaking · Data Analyst, Bengaluru",
    waMessage:
      "Hi, I saw Ananya's story and I want a course consultation for Interactive Speaking Class.",
  },
  {
    quote:
      "The promotion board was in English. Mock interviews, live, around six learners. I got the Assistant Manager seat.",
    name: "Vikram Singh",
    detail: "Spoken English · Bank Asst. Manager, Delhi",
    waMessage:
      "Hi, I saw Vikram's story and I want a course consultation for Communication Fundamentals.",
  },
  {
    quote:
      "Back office to BI Analyst. Salary moved. The English I use is client reviews and Monday standups — this room is built for that.",
    name: "Aditya Nair",
    detail: "Business English · BI Analyst, Pune",
    waMessage:
      "Hi, I saw Aditya's story and I want a course consultation for meetings and client-call English.",
  },
];

function Page() {
  return (
    <Layout
      waMessage="Hi, I read the success stories and I want a course consultation for spoken English."
      footerImage={IMG.graduation}
    >
      <section className="hero-teal relative">
        <div className="absolute inset-0 z-0">
          <SmartImage src={IMG.graduation} fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x grid items-center gap-6 md:gap-10 pt-5 pb-8 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="hero-bob hero-copy min-w-0 text-cream">
            <span className="eyebrow eyebrow-white">★ Real Outcomes</span>
            <h1 className="mt-4 text-4xl md:text-6xl text-cream leading-[1.05]">
              Real Indian Learners. <span className="text-sunshine">Real Results.</span>
            </h1>
            <p className="mt-4 text-base text-white">
              Named people in named cities. Every story below is a verified Learn With Smile
              learner.
            </p>
            <HeroPoints
              items={[
                {
                  icon: "trend",
                  lead: "Career switches",
                  rest: "bank promotions and client meetings",
                },
                {
                  icon: "pen",
                  lead: "English on the job",
                  rest: "at tax desks and in court briefs",
                },
                { icon: "teacher", lead: "Same teacher", rest: "in every live online class" },
              ]}
            />
            <HeroStats
              label="Learners in numbers"
              items={[
                { value: `${STORIES.length} stories`, label: "with names and cities" },
                {
                  value: `${RATING.value} ★`,
                  label: `from ${RATING.count} ${RATING.source} reviews`,
                },
                { value: "500+", label: "learners taught in 7 years" },
                { value: "About 6", label: "learners in a batch" },
              ]}
            />
            <div className="mt-6 max-w-2xl" data-cta-location="hero">
              <ConsultCta tone="dark" facts={false} levelTest />
            </div>
          </div>
          <RailTickets />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeader
            eyebrowTone="coral"
            eyebrow="Verified Stories"
            title="6 learner stories"
            subtitle="Spoken, workplace, standups and interviews in the live rooms. Named learners."
          />
          <TestimonialSlider items={STORIES} />
        </div>
      </section>

      <BrochureBand />

      <FaqSection
        faqs={SUCCESS_STORIES_FAQS}
        className="section bg-paper"
        eyebrow="Results FAQs"
        title="Do Online English Classes Actually Change Careers?"
        subtitle="What our learners achieved, and what English can and cannot do for you."
        waMessage="Hi, I read the success stories and I want a course consultation for spoken English."
      />
    </Layout>
  );
}
