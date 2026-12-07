import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { SmartImage } from "@/components/SmartImage";
import { WaButton } from "@/components/ui-bits";
import { IMG } from "@/lib/images";
import { GDPI } from "@/lib/gdpi";
import { FeePair, FeeText } from "@/components/FeeText";
import { INTL_FEE } from "@/lib/intl-fees";
import { useFxList } from "@/hooks/use-intl-market";

/** The GDPI fee: ₹4,999 in India, the labeled outside-India figure elsewhere. */
export function GdpiFee() {
  useFxList();
  return <FeePair inr={GDPI.feeText} usd={INTL_FEE["gdpi-preparation"].big} />;
}

/** Only the outside-India figure, for slots that are already outside-India copy. */
export function GdpiIntlFee() {
  useFxList();
  return <>{INTL_FEE["gdpi-preparation"].big}</>;
}

/**
 * GDPI Preparation as the "golden course" on other pages (home, course hub,
 * interview guides). Self-contained: it reads only src/lib/gdpi.ts and never
 * touches COURSES / COURSE_SLUGS, so the monthly courses, their grids, fees
 * and JSON-LD are unchanged. CSS: .gold-* in src/styles.css.
 */

const FACTS = [
  { big: "1 month", small: "4 weeks · 13 live classes" },
  { big: "4 + 9", small: "Private 1:1, then group" },
  { big: `${GDPI.batchMin}–${GDPI.batchMax}`, small: "Learners in a GD batch" },
  { big: "₹0", small: "Admission fee" },
] as const;

/** 13 bars: 4 private (gold), 9 group (gradient). */
function MonthStrip() {
  return (
    <div className="gold-strip" aria-hidden="true">
      {Array.from({ length: GDPI.classes }, (_, i) => (
        <span key={i} className={i < GDPI.privateClasses ? "is-private" : undefined} />
      ))}
    </div>
  );
}

function GoldenBadge() {
  return (
    <span className="gold-badge">
      <Icon name="star" size={13} filled /> Golden course
    </span>
  );
}

/** Wide featured card for the home page and the course hub. */
export function GdpiGoldenCard({ goal = "gdpi_golden" }: { goal?: string }) {
  return (
    <article className="gold-card" aria-labelledby="gdpi-golden-title" data-golden-course>
      <div className="gold-photo">
        <SmartImage
          src={IMG.interview}
          alt="A mock interview panel in a live online class"
          fill
          sizes="(min-width: 1024px) 38vw, 100vw"
        />
        <span aria-hidden="true" className="gold-veil" />
        <div className="relative flex h-full flex-col justify-between gap-6 p-6 md:p-7">
          <GoldenBadge />
          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-white/90">
              New · 1-month intensive
            </p>
            <p className="mt-1 font-display text-5xl md:text-6xl font-extrabold leading-none text-white gold-price">
              <GdpiFee />
            </p>
            <p className="mt-2 text-sm font-semibold text-white">
              One payment · inclusive of taxes · no admission fee
            </p>
          </div>
        </div>
      </div>
      <div className="relative flex flex-col p-6 md:p-8">
        <p className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-[#8a5300]">
          Freshers · Job switchers · HR and GD rounds
        </p>
        <h3
          id="gdpi-golden-title"
          className="mt-2 font-display text-3xl md:text-4xl font-extrabold leading-tight text-ink"
        >
          GDPI Preparation
        </h3>
        <p className="mt-3 text-ink/85">
          For campus placements, off-campus drives and job switches. Week 1 is four private
          one-to-one classes on your résumé, your answers and your English. Weeks 2–4 are nine live
          group classes in a batch of {GDPI.batchMin}–{GDPI.batchMax}: HR and manager rounds, group
          discussions, written rounds and full mock panels.
        </p>
        <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {FACTS.map((f) => (
            <div key={f.small} className="gold-fact">
              <dt className="sr-only">{f.small}</dt>
              <dd>
                <span className="block font-display text-xl font-extrabold text-ink">{f.big}</span>
                <span className="block text-xs font-semibold leading-snug text-ink/75">
                  {f.small}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-5">
          <MonthStrip />
          <p className="mt-1.5 flex justify-between text-[0.7rem] font-bold uppercase tracking-wider text-ink/65">
            <span>Week 1 · private</span>
            <span>Weeks 2–4 · group</span>
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link to="/course-gdpi-preparation" className="gold-cta">
            See the 13-class map <Icon name="arrow-right" size={16} />
          </Link>
          <WaButton message={GDPI.waCurriculum} variant="wa" goal={goal}>
            {GDPI.curriculumCta}
          </WaButton>
        </div>
      </div>
    </article>
  );
}

/** One-line golden strip for related guides (interview, government job, bank PO). */
export function GdpiGoldenStrip({ context }: { context?: string }) {
  return (
    <aside className="gold-strip-card" aria-label="GDPI Preparation course" data-golden-course>
      <div className="flex min-w-0 items-start gap-3">
        <span className="gold-icon" aria-hidden="true">
          <Icon name="messages" size={22} />
        </span>
        <div className="min-w-0">
          <GoldenBadge />
          <p className="mt-1.5 font-display text-lg font-extrabold leading-snug text-ink">
            {context ?? "Interview or GD coming up?"}{" "}
            <FeeText text="GDPI Preparation: 1 month, ₹4,999, no admission fee." />
          </p>
          <p className="mt-1 text-sm text-ink/80">
            4 private one-to-one classes, then 9 live group classes ({GDPI.batchMin}–{GDPI.batchMax}{" "}
            learners): HR and manager rounds, GDs, written rounds and full mock panels.
          </p>
        </div>
      </div>
      <Link to="/course-gdpi-preparation" className="gold-cta shrink-0">
        See the course <Icon name="arrow-right" size={16} />
      </Link>
    </aside>
  );
}
