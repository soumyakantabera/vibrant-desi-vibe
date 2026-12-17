import { createFileRoute } from "@tanstack/react-router";
import { RATING, RATING_DISPLAY, pageHead } from "@/lib/seo";
import { Layout } from "@/components/Layout";
import { SectionHeader, FeatureCard, WaButton, MottoBand } from "@/components/ui-bits";
import { Icon, type IconName } from "@/components/Icon";
import { IMG } from "@/lib/images";
import { SmartImage } from "@/components/SmartImage";

export const Route = createFileRoute("/about-us")({
  component: Page,
  head: () => pageHead("/about-us"),
});

type FeatureColor = "brand" | "sunshine" | "coral" | "indigo" | "sage";

const FEATURES: { icon: IconName; color: FeatureColor; t: string; d: string }[] = [
  {
    icon: "play",
    color: "brand",
    t: "Interactive Live Classes",
    d: "Real teacher, real time, real feedback. No passive videos.",
  },
  {
    icon: "gamepad",
    color: "sunshine",
    t: "Gamified Learning",
    d: "Flashcards, matching, live polls — learning that sticks.",
  },
  {
    icon: "heart",
    color: "coral",
    t: "Collaborative Learning",
    d: "Group discussions and team activities every class.",
  },
  {
    icon: "target",
    color: "indigo",
    t: "Student-Centred Design",
    d: "Built around your goals, pace and learning style.",
  },
  {
    icon: "trend",
    color: "sage",
    t: "Live Polls & Quizzes",
    d: "Real-time activities that check understanding instantly.",
  },
  {
    icon: "clock",
    color: "brand",
    t: "Flexible & Adaptable",
    d: "Afternoon, evening, night — we fit your life.",
  },
  {
    icon: "users",
    color: "indigo",
    t: "Small Batches (About 6 learners)",
    d: "More attention, more speaking, better results.",
  },
  {
    icon: "user",
    color: "coral",
    t: "Direct Teacher Support",
    d: "Contact the teacher directly outside class when genuine help is needed.",
  },
  {
    icon: "shield",
    color: "sage",
    t: "Chat on WhatsApp",
    d: "Message us. We’ll help you pick a course.",
  },
  {
    icon: "bulb",
    color: "sunshine",
    t: "Simple, Not Simplified",
    d: "Concepts broken down without losing depth.",
  },
  {
    icon: "rocket",
    color: "brand",
    t: "Career-First Outcomes",
    d: "Practice is tied to daily, workplace, interview or exam situations.",
  },
];

function Page() {
  return (
    <Layout
      waMessage="Hi, I read About Us and I want a course consultation for spoken English."
      footerImage={IMG.team}
    >
      <section className="hero-teal relative">
        <div className="absolute inset-0 z-0">
          <SmartImage src={IMG.team} alt="Indian learners community" fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="hero-bob container-x pt-10 pb-12 md:py-24 text-cream max-w-3xl">
          <span className="eyebrow eyebrow-white">
            <Icon name="smile" size={14} /> About Us
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl text-cream leading-[1.05]">
            We Noticed a Gap. <span className="text-sunshine">We Built the Bridge.</span>
          </h1>
          <p className="mt-5 text-lg text-white">
            Seven years of teaching, 500+ learners, and one belief: learning should be simple,
            practical and enjoyable. From ₹1,499/mo, inclusive of taxes. A Kolkata classroom,
            learners across India.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-center">
          <SmartImage
            src={IMG.studentLaptop2}
            alt="Indian student learning"
            className="rounded-3xl shadow-lg h-[400px] w-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <div>
            <SectionHeader
              align="left"
              eyebrow="Our Story"
              title="Why We Started Learn With Smile"
              subtitle="Because complex teaching was leaving good students behind."
            />
            <div className="space-y-4 text-ink/90 leading-relaxed">
              <p>
                For seven years we taught students across India and watched the same pattern: bright
                learners struggling not because they weren't smart, but because lessons were made
                too complex.
              </p>
              <p>
                We started Learn With Smile to fix that — with{" "}
                <strong>
                  simple teaching, small batches, and live classes built around the student
                </strong>
                , not the textbook.
              </p>
              <p>
                Today our gamified live classrooms run afternoons, evenings and nights across
                English and career skills — with a teacher who actually knows your name.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-brand-soft/40">
        <div className="container-x">
          <SectionHeader
            eyebrow="11 Learning Features"
            title="How We Teach Differently"
            subtitle="Eleven concrete principles that show up in every single live class."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <FeatureCard key={f.t} icon={f.icon} color={f.color} title={f.t}>
                {f.d}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <MottoBand>
        "Speak today. <em className="text-sunshine">Lead tomorrow.</em> Build your future with us."
      </MottoBand>

      <section className="bg-white py-14 md:py-16">
        <div className="container-x grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[
            { num: "7", label: "Years teaching", tone: "bg-tile-green" },
            { num: "500+", label: "Learners", tone: "bg-tile-blue" },
            { num: "95%", label: "Completion", tone: "bg-tile-violet" },
            {
              num: RATING_DISPLAY,
              label: `${RATING.source} rating · ${RATING.count} reviews`,
              tone: "bg-tile-saffron",
            },
          ].map((s) => (
            <div key={s.label} className={`${s.tone} rounded-2xl p-5 text-white md:p-6`}>
              <p className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
                {s.num}
              </p>
              <p className="mt-2 text-sm font-semibold text-white/90 md:text-base">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x text-center">
          <h2 className="section-title">Ready to learn the smile way?</h2>
          <p className="mt-3 text-ink/85 max-w-xl mx-auto">Chat on WhatsApp.</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <WaButton
              message="Hi, I read About Us and I want a course consultation for spoken English."
              variant="sun"
              size="lg"
            >
              Book a consultation
            </WaButton>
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
