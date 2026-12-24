import { Link, useRouterState } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { ConsultCta } from "@/components/ConsultCta";
import { CONSULTATION, CONSULTATION_PATH, CONSULTATION_PROOF } from "@/lib/consultation";
import { LEVEL_TEST_PATH } from "@/lib/level-test";
import { DEMO_SESSION } from "@/lib/demo-session";

/** Pages that mention the ₹199 Demo Class: home, courses, fees, consultation. */
const DEMO_PAGES = /^\/(?:$|course-|english-class-fees-india|course-consultation)/;

/**
 * The final call to action on every page (snapshot 11 of the homepage
 * order): what happens in the consultation as three step tiles, then the
 * shared Book a consultation button with its subtitle and "or ask on
 * WhatsApp".
 */
export function ConsultOffer({
  message,
  levelLink = false,
}: {
  /** Page-specific WhatsApp message, so the lead says which page it came from. */
  message?: string;
  /** Also link the 1-minute level check. */
  levelLink?: boolean;
  /** Kept for old call sites. */
  tone?: "sun" | "deep";
  compact?: boolean;
}) {
  const path = useRouterState({ select: (st) => st.location.pathname });
  const demoHere = DEMO_PAGES.test(path);
  // The consultation page already ends with the self-check and its FAQ.
  if (path.replace(/\/$/, "") === CONSULTATION_PATH) return null;
  return (
    <section className="section-tight bg-brand-deep text-white" data-cta-location="consult_offer">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1.05fr_1fr] md:gap-12">
          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-sunshine-light">
              Live course consultation
            </p>
            <h2 className="section-title mt-2 font-display font-extrabold text-white">
              {CONSULTATION.headline}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/85 md:text-base">
              With {CONSULTATION.ledBy}, {CONSULTATION.schedule}, in a small group.
            </p>
            <ol className="consult-steps mt-6 space-y-4">
              {CONSULTATION_PROOF.map((card, i) => (
                <li key={card.kicker} className="relative flex gap-4">
                  <span
                    className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sunshine font-display text-base font-extrabold text-ink"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 pt-1">
                    <strong className="block font-display text-base font-extrabold text-white md:text-lg">
                      {card.title}
                    </strong>
                    <span className="mt-0.5 block text-sm leading-relaxed text-white/80">
                      {card.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:pt-8">
            <ConsultCta message={message} tone="dark" />
            <div className="mt-5 flex flex-col gap-1 border-t border-white/15 pt-4 text-sm">
              {levelLink && (
                <Link
                  to={LEVEL_TEST_PATH}
                  className="inline-flex min-h-[48px] items-center gap-1.5 font-semibold text-white underline underline-offset-4"
                  data-cta-goal="level_check"
                >
                  <Icon name="target" size={15} /> Not sure of your course? Check your level in 1
                  minute, no sign-up
                </Link>
              )}
              <Link
                to="/course-consultation"
                className="inline-flex min-h-[48px] items-center gap-1.5 font-semibold text-white underline underline-offset-4"
              >
                What happens in the consultation <Icon name="arrow-right" size={14} />
              </Link>
              {demoHere && (
                <Link
                  to="/course-demo-session"
                  className="inline-flex min-h-[48px] items-center gap-1.5 font-semibold text-white/85 underline underline-offset-4"
                >
                  <Icon name="play" size={14} /> Want to see a class first? {DEMO_SESSION.title},
                  ₹199
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
