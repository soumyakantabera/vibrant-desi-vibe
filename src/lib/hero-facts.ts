import type { HeroStat } from "@/components/HeroFacts";
import { FROM_FEE, LINEUP } from "@/lib/fees";
import { RATING } from "@/lib/rating";

/**
 * The page head tiles that more than one page uses. Each tile answers something
 * people search for (batch size, teacher, fees, course length, interviews,
 * office English), and makes sense read alone. Never a count of our
 * own courses, guides or articles: it tells a visitor nothing.
 */
const months = Object.values(LINEUP).flatMap((c) => c.months ?? []);

/* What sets us apart comes first: the room, not the price (STRATEGY-JAN-MAR-2027.md). */
export const ROOM_FACT: HeroStat = {
  value: "Small batch",
  label: "about 6 people who answer you back",
};

export const TEACHER_FACT: HeroStat = {
  value: "Same teacher",
  label: "live online, from first class to last",
};

export const SPEAK_FACT: HeroStat = {
  value: "You speak",
  label: "in every class, not just listen",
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
