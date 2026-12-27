import type { HeroStat } from "@/components/HeroFacts";
import { FROM_FEE, LINEUP } from "@/lib/fees";
import { RATING } from "@/lib/rating";

/**
 * The page head tiles that more than one page uses. Each tile answers something
 * people search for (batch size, teacher, fees, course length, interviews,
 * office English), and makes sense read alone. Never a count of our
 * own courses, guides or articles: it tells a visitor nothing.
 */
/* What sets us apart comes first: the room, not the price (STRATEGY-JAN-MAR-2027.md). */
export const ROOM_FACT: HeroStat = {
  value: "About 6 people",
  label: "in your batch, who answer you back",
};

export const TEACHER_FACT: HeroStat = {
  value: "Same teacher",
  label: "live online, from first class to last",
};

export const SPEAK_FACT: HeroStat = {
  value: "8–10 minutes",
  label: "you speak per class hour, our estimate",
};

export const FEE_FACT: HeroStat = {
  value: `From ${FROM_FEE.display}`,
  label: "a month, taxes included",
};

export const LENGTH_FACT: HeroStat = {
  value: `${LINEUP["spoken-english"].sessions} sessions`,
  label: `of 70 min in 3 months, or ${LINEUP["intermediate-english"].sessions} in 4`,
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
