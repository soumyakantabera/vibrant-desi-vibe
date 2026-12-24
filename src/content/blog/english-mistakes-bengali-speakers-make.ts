import type { ArticleBody } from "./blocks";

/** /blog/english-mistakes-bengali-speakers-make (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Most of these slips are good Bengali in English words. Once you see where one comes from, it is easier to catch. Read the list and mark the two you make most. Work on those first.",
  },
  { t: "h2", text: "Slips that come from grammar" },
  {
    t: "table",
    caption: "Eight slips and where they come from.",
    head: ["Slip", "Say this", "Why it happens"],
    rows: [
      ["My brother engineer.", "My brother is an engineer.", "আমার দাদা ইঞ্জিনিয়ার has no “is”"],
      ["My mother, he is at home.", "My mother is at home.", "সে is used for both he and she"],
      [
        "I ate medicine and water.",
        "I took medicine and drank water.",
        "খাওয়া works for all three",
      ],
      ["I have two brother.", "I have two brothers.", "দুই ভাই keeps the noun the same"],
      ["I no go today.", "I'm not going today.", "না is one word; English changes the verb"],
      ["You are coming?", "Are you coming?", "আপনি আসছেন? only changes the tone"],
      ["I am understanding.", "I understand.", "Know, want and understand stay simple"],
      ["Why you are late?", "Why are you late?", "The order turns around in an English question"],
    ],
  },
  { t: "h2", text: "Slips in sound" },
  {
    t: "table",
    caption: "Say each pair aloud. If both words sound the same, practise that pair.",
    head: ["Pair", "What to do"],
    rows: [
      ["very / berry", "For v, touch your top teeth to your lower lip"],
      ["zoo / Jew", "For z, make a long s and add your voice"],
      ["same / shame", "For s, keep the tongue forward and the lips relaxed"],
      ["ship / sheep", "Hold the second one longer"],
    ],
  },
  { t: "h2", text: "How to work on two slips at a time" },
  {
    t: "ol",
    items: [
      "Record yourself for one minute about your family. That topic needs he, she, is and plurals.",
      "Listen once for the first slip only. Count it.",
      "Say those sentences again, corrected.",
      "Next time, listen for the second slip.",
    ],
  },
  {
    t: "p",
    text: "Your accent can stay. People in India and abroad understand a Bengali accent. Fix the sounds that change one word into another, and leave the rest.",
  },
  { t: "h2", text: "If you cannot hear your own slips" },
  {
    t: "p",
    text: "That is common, because the sentence sounds right to you. Someone else has to stop you. In [Basic Spoken English from Bengali](/course-spoken-english-bengali), the teacher explains the slip in Bengali and you say the sentence again in English. If you already speak in full sentences, the [level check](/english-speaking-level-test) will point you to a higher course.",
  },
  { t: "cta", course: "/course-spoken-english" },
];
