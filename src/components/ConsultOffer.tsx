import { Link, useRouterState } from "@tanstack/react-router";
import { FeeText } from "@/components/FeeText";
import { Icon } from "@/components/Icon";
import { WaButton } from "@/components/ui-bits";
import { DemoButton } from "@/components/DemoButton";
import { CONSULTATION, CONSULTATION_PROOF, PROOF_CARD_CLASS } from "@/lib/consultation";
import { DEMO_CTA, DEMO_MSG } from "@/lib/whatsapp";

const PILL_CLASS = [
  "bg-terra-soft text-[#8A3626]",
  "bg-slate-soft text-[#1F3D63]",
  "bg-brand-soft text-brand-deep",
  "bg-plum-soft text-[#4E3470]",
] as const;

/**
 * High-visibility consultation closer. Layout mounts the sun band on every
 * page so the offer is never a quiet footer link. Deep tone is for dark
 * sections that already sit on cream.
 */
/** Pages that show the ₹199 Demo Class button: home, courses, fees, consultation. */
const DEMO_PAGES = /^\/(?:$|course-|english-class-fees-india|free-consultation)/;

export function ConsultOffer({
  tone = "sun",
  compact,
  message,
}: {
  tone?: "sun" | "deep";
  compact?: boolean;
  /** Page-specific WhatsApp message, so the lead says which page it came from. */
  message?: string;
}) {
  // The ₹199 Demo Class button sits on pages where the course fees are already
  // on screen. On articles and guides (until 29 Nov 2026 it was on every page)
  // it drew people to the cheapest option before they had seen a course.
  const demoHere = useRouterState({ select: (st) => DEMO_PAGES.test(st.location.pathname) });
  const sun = tone === "sun";
  return (
    <section
      className={sun ? "bg-paper py-14 md:py-20" : "hero-light cta-wash py-12 md:py-16"}
      data-cta-location="consult_offer"
    >
      <div className="container-x max-w-5xl mx-auto text-center">
        <p
          className={`font-display text-xs uppercase tracking-[0.16em] font-extrabold ${sun ? "text-brand-deep" : "text-sunshine"}`}
        >
          <FeeText text={CONSULTATION.hook} />
        </p>
        <h2
          className={`section-title mt-3 font-display font-extrabold ${sun ? "text-ink" : "text-cream"}`}
        >
          {CONSULTATION.headline}
        </h2>
        <p
          className={`mt-4 mx-auto max-w-2xl text-base md:text-lg leading-relaxed ${sun ? "text-ink/85" : "text-white"}`}
        >
          {CONSULTATION.punch}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {CONSULTATION.pills.map((pill, i) => (
            <span
              key={pill}
              className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-display font-extrabold ${PILL_CLASS[i] ?? PILL_CLASS[0]}`}
            >
              {pill}
            </span>
          ))}
        </div>
        {!compact && (
          <div className="mt-7 grid gap-3 sm:grid-cols-3 text-left">
            {CONSULTATION_PROOF.map((card) => (
              <div
                key={card.kicker}
                className={`rounded-2xl p-4 md:p-5 ${PROOF_CARD_CLASS[card.tone]}`}
              >
                <p className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-[0.14em]">
                  <Icon name={card.icon} size={16} /> {card.kicker}
                </p>
                <p className="mt-2 font-display text-xl font-extrabold text-white">{card.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/90">{card.body}</p>
              </div>
            ))}
          </div>
        )}
        <div className="mt-7 flex flex-wrap gap-3 justify-center">
          <WaButton message={message ?? DEMO_MSG} variant="sun" size="lg" goal="free_consultation">
            {DEMO_CTA}
          </WaButton>
          {demoHere && <DemoButton />}
          <Link
            to="/free-consultation"
            className={sun ? "btn btn-outline btn-lg border-ink text-ink" : "btn btn-white btn-lg"}
          >
            See what you get
          </Link>
        </div>
      </div>
    </section>
  );
}
