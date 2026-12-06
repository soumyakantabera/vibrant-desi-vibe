/*
 * GDPI Preparation: a 1-month course for MBA WAT-GD-PI rounds, government-job
 * interview boards and general interview rounds.
 *
 * One source for the page copy, the FAQ (visible accordion + FAQPage JSON-LD)
 * and the Course JSON-LD. Plain data only: src/lib/seo.ts imports this file,
 * so it must not import seo.ts back.
 */

export const GDPI = {
  path: "/course-gdpi-preparation",
  title: "GDPI Preparation",
  fee: 4999,
  feeText: "₹4,999",
  perClass: 417, // ₹4,999 ÷ 12, rounded
  weeks: 4,
  classes: 12,
  privateClasses: 3,
  groupClasses: 9,
  privateMinutes: 60,
  groupMinutes: 90,
  batchMin: 6,
  batchMax: 8,
  /** 3 × 60 min + 9 × 90 min = 16.5 hours */
  liveHours: 16.5,
  waMessage: "Hi, I want a free consultation for the 1-month GDPI Preparation course (₹4,999).",
  waSeat: "Hi, I want to book a seat in the next GDPI Preparation batch (₹4,999, 1 month).",
} as const;

export type ClassKind = "private" | "gd" | "pi" | "wat" | "mock";

export const CLASS_KIND: Record<ClassKind, { label: string; short: string }> = {
  private: { label: "Private 1:1", short: "1:1" },
  gd: { label: "Group discussion", short: "GD" },
  pi: { label: "Personal interview", short: "PI" },
  wat: { label: "WAT & current affairs", short: "WAT" },
  mock: { label: "Full mock panel", short: "Mock" },
};

export type GdpiClass = {
  n: number;
  kind: ClassKind;
  title: string;
  /** One line under the title on the grid. */
  line: string;
  items: string[];
  output: string;
};

export type GdpiWeek = {
  week: number;
  name: string;
  format: string;
  goal: string;
  classes: GdpiClass[];
};

export const GDPI_WEEKS: GdpiWeek[] = [
  {
    week: 1,
    name: "Private revision",
    format: "One-to-one · 3 × 60 min",
    goal: "Find your gaps, build your own answer bank, walk into the group ready.",
    classes: [
      {
        n: 1,
        kind: "private",
        title: "Diagnostic + 60-second intro",
        line: "Cold mock PI, recorded",
        items: [
          "10-minute cold mock interview, recorded",
          "Freeze points, fillers, pace and camera presence marked",
          "“Tell me about yourself” rebuilt for your panel: MBA or government",
        ],
        output: "Diagnostic sheet · final 60–90 second intro",
      },
      {
        n: 2,
        kind: "private",
        title: "Your form, line by line",
        line: "Application form / DAF / résumé",
        items: [
          "Name, hometown, state, graduation subject, work, hobbies, gap years",
          "Every line of your form turned into the question a panel will ask",
          "Answer notes you can revise in 10 minutes before the interview",
        ],
        output: "Personal Question Bank: 30–40 likely questions",
      },
      {
        n: 3,
        kind: "private",
        title: "The “why” answers + your error list",
        line: "Why MBA / why a government job",
        items: [
          "MBA: why MBA, why now, why this institute, goals, specialisation",
          "Government: why this service, why leave a private job, your state",
          "Your repeated grammar and pronunciation slips, fixed one by one",
        ],
        output: "10 polished core answers · personal error list",
      },
    ],
  },
  {
    week: 2,
    name: "GD foundations + first PI",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Learn how a GD is marked, then speak in one. Sit your first panel.",
    classes: [
      {
        n: 4,
        kind: "gd",
        title: "How a GD is scored",
        line: "Openings, entries, summaries",
        items: [
          "What the panel watches: content, initiation, listening, summary",
          "Five ways to open: definition, fact, quote, question, short story",
          "Entering a loud GD and disagreeing without a fight",
        ],
        output: "2 timed GDs · peer and teacher scoring",
      },
      {
        n: 5,
        kind: "gd",
        title: "GD topic types",
        line: "Abstract, current, business, case",
        items: [
          "Abstract topics, current affairs, economy, social issues, case GDs",
          "One frame per type: stakeholders, for/against/middle path, PESTEL",
          "Building on someone else's point instead of repeating it",
        ],
        output: "2 GDs on different topic types · recorded",
      },
      {
        n: 6,
        kind: "pi",
        title: "PI round 1: standard questions",
        line: "Hot seat, 2-person panel",
        items: [
          "7–8 minute panel for each learner: intro, strengths, hobbies, academics",
          "Eye contact, answer length, recovering from a blank",
          "Peers sit on the panel too: you learn what interviewers see",
        ],
        output: "Every learner in the hot seat at least once",
      },
    ],
  },
  {
    week: 3,
    name: "WAT, current affairs, hard PI",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Write under time, form opinions fast, survive the stress round.",
    classes: [
      {
        n: 7,
        kind: "wat",
        title: "WAT / essay writing",
        line: "200–300 words in 15–20 min",
        items: [
          "Stand → 2–3 arguments → counter-view → conclusion",
          "Government track: précis and descriptive answers",
          "Turning your WAT into your first GD point",
        ],
        output: "1 timed WAT, marked overnight · 1 GD on the same topic",
      },
      {
        n: 8,
        kind: "wat",
        title: "Current affairs + opinions",
        line: "Balanced, not political",
        items: [
          "Economy, budget, RBI, schemes, India and the world, tech and AI",
          "A balanced opinion in 2 minutes without picking a party",
          "MBA: business news and sectors · Government: your state's issues",
        ],
        output: "Rapid-fire 2-minute opinions · 1 GD on the week's news",
      },
      {
        n: 9,
        kind: "pi",
        title: "PI round 2: stress + situational",
        line: "Tough questions, recorded",
        items: [
          "“Your scores are low. Why should we pick you?”",
          "Gap years, failures, ethics and situational questions",
          "Saying “I don't know” well, and politely taking a question back",
        ],
        output: "8-minute stress PI for every learner · recorded",
      },
    ],
  },
  {
    week: 4,
    name: "Full mock panels",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Rehearse the real day end to end, then fix the two weakest spots.",
    classes: [
      {
        n: 10,
        kind: "mock",
        title: "Full mock: WAT + GD",
        line: "Run like the real day",
        items: [
          "WAT (15 min) → GD (15 min) → panel feedback",
          "Marked on the same scorecard as week 2, so you see the change",
        ],
        output: "Scorecard for each learner",
      },
      {
        n: 11,
        kind: "mock",
        title: "Full mock PI panel",
        line: "12–15 min, from your own form",
        items: [
          "2–3 panelists, questions built from your own form or DAF",
          "Recorded, with written notes on freeze points",
        ],
        output: "Mock PI recording + written feedback",
      },
      {
        n: 12,
        kind: "mock",
        title: "Final mock + interview-day kit",
        line: "Fix two weak spots, then go",
        items: [
          "Your two weakest areas from the mocks, drilled again",
          "Entering and leaving the room, dress, online setup: camera, light, mic",
          "Documents checklist and the night before",
        ],
        output: "Interview-Day Kit",
      },
    ],
  },
];

export const GDPI_TRACKS = [
  {
    key: "mba",
    tag: "MBA",
    title: "B-school WAT · GD · PI",
    who: "CAT, XAT, CMAT, SNAP, MAT takers waiting for, or holding, calls.",
    asks: [
      "Why MBA, why now, why us",
      "Your graduation subject, in depth",
      "Work experience and goals",
      "Business and economy news",
    ],
  },
  {
    key: "govt",
    tag: "Govt",
    title: "Government interview boards",
    who: "Bank PO / SO, RBI Grade B, SSC, state PSC, PSU, UPSC personality test.",
    asks: [
      "Questions from your DAF or form",
      "Your home state and district",
      "The job itself: what a PO or officer does",
      "Ethics and situational questions",
    ],
  },
  {
    key: "general",
    tag: "General",
    title: "General and HR rounds",
    who: "Campus, off-campus and general rounds where the panel asks about you.",
    asks: [
      "Tell me about yourself",
      "Strengths, weaknesses, gaps",
      "Current affairs opinions",
      "Why should we pick you",
    ],
  },
] as const;

export const GDPI_SCORECARD = {
  gd: [
    { k: "Content", d: "Facts, examples and a clear point of view" },
    { k: "Initiation", d: "Opening or entering at the right moment" },
    { k: "Listening", d: "Building on others instead of repeating them" },
    { k: "Leadership", d: "Steering the room without shouting" },
    { k: "Summary", d: "Closing the discussion in 30 seconds" },
  ],
  pi: [
    { k: "Intro", d: "60–90 seconds, fitted to the panel" },
    { k: "Clarity", d: "Short answers that end on a point" },
    { k: "Depth", d: "Your subject, your form, your state" },
    { k: "Composure", d: "Stress questions without freezing" },
    { k: "Presence", d: "Eye contact, posture, camera setup" },
  ],
} as const;

export const GDPI_KIT = [
  { icon: "speak", t: "60–90 sec intro", d: "Fitted to your panel" },
  { icon: "clipboard", t: "Question Bank", d: "30–40 questions from your own form" },
  { icon: "check", t: "10 core answers", d: "Why MBA / why government, goals, strengths" },
  { icon: "messages", t: "GD toolkit", d: "Openings, entries, summaries, topic frames" },
  { icon: "pen", t: "WAT template", d: "Plus a marked timed essay" },
  { icon: "globe", t: "Current-affairs sheet", d: "The month's news, ready to quote" },
  { icon: "video", t: "3+ recorded mocks", d: "Replay them before the real panel" },
  { icon: "shield", t: "Interview-Day Kit", d: "Dress, documents, online setup" },
] as const;

export const GDPI_FEE_LINES = [
  { k: "Admission fee", v: "₹0" },
  { k: "Registration fee", v: "₹0" },
  { k: "Study material & question bank", v: "₹0" },
  { k: "Mock recordings", v: "₹0" },
  { k: "3 private + 9 group live classes", v: "₹4,999" },
] as const;

export const GDPI_FIT = {
  yes: [
    "You have a call, or expect one in the next 1–2 months",
    "You can speak in English sentences and freeze in panels",
    "You want to practise GDs with 6–8 people, not read about them",
    "You want feedback on your own form, not a generic question list",
  ],
  no: [
    "You cannot yet form a sentence in English: start with Basic Spoken English",
    "You want a written-exam course (CAT, bank or SSC prelims)",
    "You want a guaranteed call, seat or job: nobody can promise that",
  ],
} as const;

export const GDPI_FAQS: { q: string; a: string }[] = [
  {
    q: "What is the fee for GDPI Preparation, and is there an admission fee?",
    a: "₹4,999 for the full month, inclusive of taxes. There is no admission fee, no registration fee and no separate charge for study material or mock recordings. That is about ₹417 per live class.",
  },
  {
    q: "How is the 1-month GDPI course structured?",
    a: "12 live classes over 4 weeks, 3 a week. Week 1 is three private one-to-one sessions of 60 minutes each. Weeks 2 to 4 are nine 90-minute group classes in a batch of 6 to 8 learners: group discussions, WAT, current affairs and personal-interview panels, ending with full mock rounds.",
  },
  {
    q: "Why is the first week one-to-one?",
    a: "Your interview is built from your own form: application, DAF or résumé. In the private week the teacher records a cold mock interview, goes through your form line by line and fixes your core answers, so you join the group with your own question bank instead of a generic list.",
  },
  {
    q: "Why 6 to 8 learners in the group weeks?",
    a: "A group discussion needs real voices to compete with. Below 6 it stops feeling like a GD; above 8 not everyone gets enough turns. With 6 to 8, every learner speaks in every class and sits in the interview hot seat.",
  },
  {
    q: "Is it for MBA or for government job interviews?",
    a: "Both, plus general and HR rounds. Group discussions are common to everyone. Interview practice splits by track: MBA learners get academics, work experience and B-school questions; government aspirants get DAF, home-state, ethics and job-role questions.",
  },
  {
    q: "When should I join?",
    a: "About 4 weeks before your interview date. If your panel is sooner than that, message us on WhatsApp before you pay and we will tell you honestly what fits.",
  },
  {
    q: "Can you guarantee a call, a seat or a job?",
    a: "No. We rehearse the group discussion, the written test and the interview with you. The result depends on your scores, your profile and the panel. Nobody honest can promise a seat.",
  },
];

/** Course JSON-LD for the page (pushed by pageHead in src/lib/seo.ts). */
export function gdpiCourseLd(abs: (p: string) => string, orgId: string) {
  const url = abs(GDPI.path);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: "GDPI Preparation (1 month)",
    description:
      "1-month GDPI course for MBA WAT-GD-PI rounds and government-job interviews: 3 private one-to-one classes, then 9 live group classes in a batch of 6–8. ₹4,999 inclusive of taxes, no admission fee.",
    url,
    inLanguage: "en-IN",
    educationalLevel: "Intermediate",
    timeRequired: "P1M",
    teaches: GDPI_KIT.map((k) => `${k.t}: ${k.d}`),
    provider: { "@id": orgId },
    offers: {
      "@type": "Offer",
      price: GDPI.fee,
      priceCurrency: "INR",
      valueAddedTaxIncluded: true,
      availability: "https://schema.org/InStock",
      category: "Online batch course",
      url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: "PT16H30M",
      maximumAttendeeCapacity: GDPI.batchMax,
      location: { "@type": "VirtualLocation", url },
    },
    syllabusSections: GDPI_WEEKS.map((w) => ({
      "@type": "Syllabus",
      name: `Week ${w.week}: ${w.name}`,
      description: w.classes.map((c) => c.title).join("; "),
    })),
  };
}
