import { createFileRoute, Link } from "@tanstack/react-router";

import { BrandIcon } from "@/components/BrandIcon";
import { BrochureBand } from "@/components/Brochure";
import { FaqSection } from "@/components/FaqSection";
import { Icon, type IconName } from "@/components/Icon";
import { Layout } from "@/components/Layout";
import { AllSessions } from "@/components/TotalSessions";
import { LevelTest } from "@/components/LevelTest";
import { PrescriptionPad } from "@/components/snapshots/PageSnapshots";
import { SmartImage } from "@/components/SmartImage";
import {
  CONSULTATION,
  CONSULTATION_FAQS,
  CONSULTATION_NOT_THIS,
  CONSULTATION_PATH,
  CONSULTATION_PROOF,
  CONSULTATION_STEPS,
  PROOF_CARD_CLASS,
} from "@/lib/consultation";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { tone } from "@/lib/tones";
import { usePageLabel } from "@/lib/use-page-label";
import { CHAT_CTA, CONSULT_SUBTITLE, DEMO_CTA, DEMO_MSG, chatHref } from "@/lib/whatsapp";

/**
 * The live course consultation (December 2026, moved from /free-consultation).
 * Compact on purpose: what you get, the self-check, how it works, who it is
 * for, FAQ. Book a consultation here jumps to the self-check, whose result
 * opens WhatsApp with every answer written in. "Free" appears only in the
 * button subtitle and the FAQ.
 */

export const Route = createFileRoute("/course-consultation")({
  component: Page,
  head: () => pageHead(CONSULTATION_PATH),
});

const FOR: { icon: IconName; text: string }[] = [
  { icon: "school", text: "Placement students and job seekers" },
  { icon: "computer", text: "Working professionals" },
  { icon: "rocket", text: "Self-employed people" },
  { icon: "messages", text: "Adults in India starting from Hindi or Bengali" },
];

function Page() {
  const page = usePageLabel();
  return (
    <Layout waMessage={DEMO_MSG} footerImage={IMG.womanLaptop}>
      <section className="hero-teal relative">
        <div className="absolute inset-0 z-0">
          <SmartImage src={IMG.womanLaptop} fill priority sizes="100vw" />
          <div className="absolute inset-0 hero-veil" />
        </div>
        <div className="container-x grid items-center gap-10 pt-8 pb-10 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="min-w-0 text-cream">
            <span className="eyebrow eyebrow-white">
              <Icon name="compass" size={14} /> Live course consultation
            </span>
            <h1 className="mt-3 text-[2rem] leading-[1.08] text-cream md:text-6xl">
              Talk to an English teacher <span className="text-sunshine">before you join.</span>
            </h1>
            <ul className="mt-4 flex flex-wrap gap-2">
              {CONSULTATION.pills.map((pill, i) => (
                <li
                  key={pill}
                  className={`label-shape px-3 py-1.5 text-xs font-display font-extrabold ${
                    ["tint-red", "tint-blue", "tint-saffron", "tint-violet"][i % 4]
                  }`}
                >
                  <span>{pill}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 max-w-md" data-consult-cta>
              <a
                href="#level-test"
                className="btn btn-sun btn-lg w-full"
                data-cta-goal="consultation"
              >
                <Icon name="compass" size={19} />
                <span>{DEMO_CTA}</span>
              </a>
              <p className="mt-1.5 text-center text-[13px] font-semibold text-white">
                {CONSULT_SUBTITLE}
              </p>
              <p className="mt-1 text-center text-sm">
                <a
                  href={chatHref(undefined, page)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-display font-bold text-white underline underline-offset-4"
                  data-cta-goal="whatsapp_chat"
                >
                  <BrandIcon name="whatsapp" size={16} color="#ffffff" /> or{" "}
                  {CHAT_CTA.replace("Ask", "ask")}
                </a>
              </p>
            </div>
          </div>
          <PrescriptionPad />
        </div>
      </section>

      <AllSessions />

      <section className="section bg-white">
        <div className="container-x">
          <p className="eyebrow">What you get</p>
          <h2 className="section-title mt-2">Hear your level. Get one course.</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {CONSULTATION_PROOF.map((card) => (
              <div key={card.kicker} className={`rounded-2xl p-5 ${PROOF_CARD_CLASS[card.tone]}`}>
                <p className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-[0.14em]">
                  <Icon name={card.icon} size={14} /> {card.kicker}
                </p>
                <p className="mt-2 font-display text-xl font-extrabold">{card.title}</p>
                <p className="mt-1 text-sm leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight bg-paper" aria-label="Start with the self-check">
        <div className="container-x max-w-2xl">
          <LevelTest className="mb-0" />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title mt-2">Four steps, all on WhatsApp</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CONSULTATION_STEPS.map((step, i) => {
              const t = tone(i);
              return (
                <li key={step.title} className={`rounded-2xl p-5 ${t.soft}`}>
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${t.solid}`}>
                    {step.icon === "whatsapp" ? (
                      <BrandIcon name="whatsapp" size={18} color="#ffffff" />
                    ) : (
                      <Icon name={step.icon} size={18} />
                    )}
                  </span>
                  <h3 className="mt-3 font-display font-bold text-ink">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/80">{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <BrochureBand />

      <section className="section bg-paper">
        <div className="container-x grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-soft p-6">
            <h2 className="font-display text-xl font-extrabold text-ink">Who it is for</h2>
            <ul className="mt-4 space-y-3">
              {FOR.map((item) => (
                <li key={item.text} className="flex items-center gap-3 text-ink">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand-deep">
                    <Icon name={item.icon} size={17} />
                  </span>
                  <span className="font-semibold">{item.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink/80">
              Not a beginner course, not daily, not outside India.
            </p>
          </div>
          <div className="rounded-2xl bg-terra-soft p-6">
            <h2 className="font-display text-xl font-extrabold text-terra-ink">What it is not</h2>
            <ul className="mt-4 space-y-3">
              {CONSULTATION_NOT_THIS.map((item) => (
                <li key={item.text} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-terra-ink">
                    <Icon name={item.icon} size={17} />
                  </span>
                  <span className="pt-1.5">{item.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink/80">
              Want to sit in one real class first? The{" "}
              <Link to="/course-demo-session" className="font-semibold underline">
                ₹199 Demo Class
              </Link>{" "}
              is adjusted in your fee if you join within 48 hours.
            </p>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={CONSULTATION_FAQS}
        eyebrow="Before you book"
        title="Questions about the consultation"
        subtitle="WhatsApp replies 10am–midnight IST."
        cta={
          <a href="#level-test" className="btn btn-sun btn-lg" data-cta-goal="consultation">
            <Icon name="compass" size={18} /> <span>{DEMO_CTA}</span>
          </a>
        }
      />
    </Layout>
  );
}
