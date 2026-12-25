import { ConsultCta } from "./ConsultCta";
import { Icon } from "./Icon";
import { ADMISSION, LINEUP, fullCourseText, perHourText, type FeeSlug } from "@/lib/fees";
import { waConsult } from "@/lib/whatsapp";

/**
 * The fee box on a course page (wording plan, "Showing the price without
 * sounding cheap"): what the monthly fee includes, then the fee, then Book a
 * consultation with its subtitle and the facts line. Phones stack it; on a
 * computer the fee and the button sit side by side.
 */
export function FeeBox({ slug }: { slug: FeeSlug }) {
  const c = LINEUP[slug];
  const perWeek = c.perWeek ?? 2;
  const minutes = c.classMinutes ?? 90;
  // A course with a set number of classes a month states it; the others get
  // weekly minutes × 52 weeks ÷ 12 months, in hours.
  const live = c.perMonth
    ? `${c.perMonth} live sessions a month, ${(c.perMonth * minutes) / 60} hours with the same teacher`
    : `About ${Math.round((perWeek * minutes * 52) / 12 / 60)} live hours a month with the same teacher`;
  const perHour = perHourText(c);
  const items = [
    live,
    "Batch of about 6",
    "Weekly teacher review",
    "Practice materials and the Bolo app, whenever you want",
    "Pay month by month, no auto-debit",
  ];
  return (
    <div
      className="mb-8 grid gap-5 rounded-2xl border-2 border-brand/25 bg-white p-4 sm:p-5 md:p-7 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-10"
      data-cta-location="fee_box"
    >
      <div>
        <h3 className="font-display text-lg font-extrabold text-ink">{`What ${c.display} a month includes`}</h3>
        <ul className="mt-3 grid gap-2">
          {items.map((t) => (
            <li key={t} className="flex items-start gap-2 text-[15px] text-ink/85">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Icon name="check" size={12} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-ink/10 pt-5 sm:rounded-2xl sm:border-0 sm:bg-paper sm:p-5">
        <p className="text-sm font-semibold text-ink/70">{c.name}</p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <strong className="font-display text-4xl font-extrabold leading-none text-ink">
            {c.display}
          </strong>
          <span className="font-semibold text-ink/75">a month, taxes included</span>
        </p>
        {/* The whole cost, so nobody has to ask: total and price per live hour. */}
        <p className="mt-2 text-sm leading-relaxed text-ink/85">
          {`${c.stayShort}: ${fullCourseText(c)} in class fees, paid one month at a time, plus a one-time ${ADMISSION.display} admission.`}
          {perHour && ` ${perHour} for each live class hour.`}
        </p>
        <ConsultCta
          message={waConsult(c.name)}
          className="mt-4"
          factsText={`${perWeek} live classes a week · for learners in India who want to speak English, not just read it`}
        />
      </div>
    </div>
  );
}
