import { ConsultButton, ConsultCta } from "@/components/ConsultCta";
import { createFileRoute } from "@tanstack/react-router";
import { PAGES, pageHead } from "@/lib/seo";
import { Layout } from "@/components/Layout";
import { FaqSection } from "@/components/FaqSection";
import { SectionHeader, WaButton } from "@/components/ui-bits";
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
          <SmartImage
            src={IMG.graduation}
            alt="Indian graduates celebrating after completing their course"
            fill
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x grid items-center gap-10 pt-10 pb-12 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="hero-bob min-w-0 text-cream">
            <span className="eyebrow eyebrow-white">★ Real Outcomes</span>
            <h1 className="mt-4 text-4xl md:text-6xl text-cream leading-[1.05]">
              Real Indian Learners. <span className="text-sunshine">Real Results.</span>
            </h1>
            <p className="mt-5 text-lg text-white">
              Career switches. Client meetings. Tax desks. Court briefs. Bank promotions. Named
              people. Named cities. Every story below is a verified Learn With Smile learner.
            </p>
            <p className="mt-3 text-base text-white/90">
              They learnt in live online spoken English classes with Learn With Smile, in batches of
              about 6 with the same teacher.
            </p>
            <div className="mt-6 max-w-xl" data-cta-location="hero">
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
            title="6 Stories — Swipe or Scroll"
            subtitle="Spoken, workplace, standups and interviews in the live rooms. Named learners. On mobile, swipe. On desktop, a grid."
          />
          <TestimonialSlider items={STORIES} />
        </div>
      </section>

      <FaqSection
        faqs={PAGES["/success-stories"].faqs ?? []}
        eyebrow="Results FAQs"
        title="Do Online English Classes Actually Change Careers?"
        subtitle="What our learners achieved, and what English can and cannot do for you."
        waMessage="Hi, I read the success stories and I want a course consultation for spoken English."
      />

      <section className="section bg-brand-soft/40">
        <div className="container-x text-center">
          <h2 className="section-title">Want to be the next story?</h2>
          <p className="mt-3 text-ink/85 max-w-xl mx-auto">
            Tell us your goal — we'll match you to the right course.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <ConsultButton size="lg" />
            <WaButton
              message="Hi, I want a course consultation to choose my spoken English course."
              variant="wa"
              size="lg"
            >
              Chat on WhatsApp
            </WaButton>
          </div>
        </div>
      </section>
    </Layout>
  );
}
