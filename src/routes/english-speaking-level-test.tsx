import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/GuidePage";
import { HeroPoints, HeroStats } from "@/components/HeroFacts";
import { LevelTest } from "@/components/LevelTest";
import { OmrSheet } from "@/components/snapshots/PageSnapshots";
import { body } from "@/content/pages/level-test";
import { IMG } from "@/lib/images";
import { LEVEL_TEST_PATH as PATH } from "@/lib/level-test";
import { LEVEL_TEST_FAQS, LEVEL_TEST_UPDATED } from "@/content/faqs/level-test";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/english-speaking-level-test")({
  component: Page,
  head: () => pageHead(PATH),
});

function Page() {
  return (
    <GuidePage
      eyebrow="Level check · 1 minute · no sign-up"
      breadcrumb="Level check"
      h1={
        <>
          Find your spoken English level.{" "}
          <span className="text-sunshine">Then hear it from a teacher.</span>
        </>
      }
      standfirst="Answer four questions about what you can say in English. Get a rough level and the one course that fits."
      heroFacts={
        <>
          <HeroPoints
            items={[
              {
                icon: "target",
                lead: "Then your goal",
                rest: "your deadline and your class timings",
              },
              {
                icon: "teacher",
                lead: "A teacher confirms it",
                rest: "live, or from a 2-minute voice note",
              },
            ]}
          />
          <HeroStats
            label="The English level test at a glance"
            items={[
              { value: "1 minute", label: "English level test, no sign-up" },
              { value: "Speaking only", label: "no grammar quiz, nothing to type" },
              { value: "A1 to B2", label: "your spoken English level" },
              { value: "Your course", label: "the one that fits your level and goal" },
            ]}
          />
        </>
      }
      shortAnswer="Score each of 4 can-do questions 2, 1 or 0 (out of 8). 0–2 (around A1): Basic Spoken English, ₹1,199/month, 2 × 90 min a week. 3–4 (around A2): Communication Fundamentals, ₹1,399/month, 3 × 60 min a week, 12 sessions a month. 5–6 (around B1): Intermediate English Communication, ₹1,999/month. 7–8 (around B1+ to B2): Interactive Speaking, ₹1,599/month, or GDPI & Interview Preparation (₹4,999, 13 classes in 4 weeks) for an interview within 3 months. Then a teacher hears you in a live course consultation, or reviews a 2-minute voice note within 24 hours."
      snapshot={<OmrSheet />}
      heroImage={IMG.studentLaptop2}
      heroAlt="Adult learner checking their English speaking level on a laptop"
      lastUpdated={LEVEL_TEST_UPDATED}
      body={body}
      levelTestPromo={false}
      heroCta={{ href: "#level-test", label: "Start the level check" }}
      beforeBody={<LevelTest />}
      faqs={LEVEL_TEST_FAQS}
      faqTitle="English speaking level test — questions"
      waMessage="Hi, I'd like to join a course consultation to confirm my spoken English level. My goal: ___. My deadline: ___. I can attend 2 or 3 fixed live classes a week: yes / no."
      ctaTitle="Not sure about your answers?"
      ctaBody="A teacher hears you speak for about a minute in the live course consultation and tells you your level in plain words. Or send a 2-minute voice note on WhatsApp."
    />
  );
}
