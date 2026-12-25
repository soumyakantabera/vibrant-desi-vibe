import type { HeroStat } from "@/components/HeroFacts";
import { FROM_FEE, LINEUP } from "@/lib/fees";
import { RATING } from "@/lib/rating";

/**
 * The page head tiles that more than one page uses. Each tile answers something
 * people search for (fees, course length, batch size, Hindi or Bengali help,
 * interviews, office English), and makes sense read alone. Never a count of our
 * own courses, guides or articles: it tells a visitor nothing.
 */
const months = Object.values(LINEUP).flatMap((c) => c.months ?? []);

export const SMALL_BATCH_FACT: HeroStat = {
  value: "Small batches",
  label: "about 6 learners, the same teacher",
};

export const FEE_FACT: HeroStat = {
  value: `From ${FROM_FEE.display}`,
  label: "a month, taxes included",
};

export const LENGTH_FACT: HeroStat = {
  value: `${Math.min(...months)} to ${Math.max(...months)} months`,
  label: "to finish a spoken English course",
};

export const RATING_FACT: HeroStat = {
  value: `${RATING.value} on ${RATING.source}`,
  label: `from ${RATING.count} learner reviews`,
};

export const LEARNERS_FACT: HeroStat = {
  value: "500+ learners",
  label: "taught spoken English in 7 years",
};

export const OFFICE_FACT: HeroStat = {
  value: "Office English",
  label: "for meetings, client calls and emails",
};
