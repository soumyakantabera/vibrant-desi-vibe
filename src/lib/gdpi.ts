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
  perClass: 385, // ₹4,999 ÷ 13, rounded
  weeks: 4,
  classes: 13,
  privateClasses: 4,
  groupClasses: 9,
  privateMinutes: 60,
  groupMinutes: 90,
  batchMin: 6,
  batchMax: 8,
  /** 4 × 60 min + 9 × 90 min = 17.5 hours */
  liveHours: 17.5,
  waMessage: "Hi, I want a free consultation for the 1-month GDPI Preparation course (₹4,999).",
  waSeat: "Hi, I want to book a seat in the next GDPI Preparation batch (₹4,999, 1 month).",
  waCurriculum:
    "Hi, please send me the full GDPI Preparation curriculum: all 13 classes, week by week.",
  curriculumCta: "Get the full curriculum",
  promise:
    "1 month, ₹4,999 inclusive of taxes. A teacher replies on WhatsApp within 24 hours. No sales calls.",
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
    format: "One-to-one · 4 × 60 min",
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
        title: "The “why” answers",
        line: "Why MBA / why a government job",
        items: [
          "MBA: why MBA, why now, why this institute, goals, specialisation",
          "Government: why this service, why leave a private job, your state",
          "The follow-up a panel asks after each “why”, practised aloud",
        ],
        output: "10 polished core answers",
      },
      {
        n: 4,
        kind: "private",
        title: "English & communication deep review",
        line: "Intense 1:1 review, recorded",
        items: [
          "Class 1–3 recordings reviewed: grammar, pronunciation, vocabulary, flow",
          "Communication audit: clarity, structure, pace, fillers, eye contact, body language",
          "Rapid-fire questions, live correction, every repeated slip drilled out",
        ],
        output: "Error list · communication report · drill plan for weeks 2–4",
      },
    ],
  },
  {
    week: 2,
    name: "WAT, group round, first PI",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Write under time, learn how group rounds are marked, sit your first panel.",
    classes: [
      {
        n: 5,
        kind: "wat",
        title: "WAT: the round most IIMs kept",
        line: "200–300 words in 15–20 min",
        items: [
          "Stand → 2–3 arguments → counter-view → conclusion, in 15–20 minutes",
          "Abstract, business and current-affairs prompts · précis for the government track",
          "Your essay marked overnight on structure, argument and English",
        ],
        output: "Timed WAT 1, marked · your WAT template",
      },
      {
        n: 6,
        kind: "gd",
        title: "GD and group exercise: how you are marked",
        line: "XLRI, MDI, Symbiosis GE, SBI PO",
        items: [
          "What the panel watches: content, initiation, listening, summary",
          "Group exercises (SBI PO, Symbiosis GE): a task or case to solve together, not a debate",
          "Five ways to open, entering a loud room, disagreeing without a fight",
        ],
        output: "2 timed rounds (1 GD, 1 group exercise) · peer and teacher scoring",
      },
      {
        n: 7,
        kind: "pi",
        title: "PI round 1: standard questions",
        line: "Hot seat, 2-person panel",
        items: [
          "7–8 minute panel for each learner: intro, strengths, hobbies, academics",
          "Eye contact, answer length, recovering from a blank",
          "Peers sit on the panel too: you learn what interviewers see",
        ],
        output: "Mock PI 2 for every learner · recorded",
      },
    ],
  },
  {
    week: 3,
    name: "Case rounds, extempore, hard PI",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Think on your feet: cases, 2-minute extempore and the stress round.",
    classes: [
      {
        n: 8,
        kind: "gd",
        title: "Case GDs and group exercises",
        line: "Stakeholders, options, a decision",
        items: [
          "Short business, social and banking cases: read, discuss, decide in 15 minutes",
          "One frame per type: stakeholders, for/against/middle path, PESTEL",
          "Building on someone else's point, then closing the round with a summary",
        ],
        output: "2 case rounds · recorded",
      },
      {
        n: 9,
        kind: "wat",
        title: "Current affairs, extempore, WAT 2",
        line: "2 minutes, no notes",
        items: [
          "Extempore: a topic, 30 seconds to think, 2 minutes to speak (FMS-style)",
          "MBA: business news and sectors · Bank: RBI, inclusion, digital payments · Government: your state",
          "A balanced opinion without picking a party, then a second timed WAT",
        ],
        output: "3 extempores each · timed WAT 2, marked",
      },
      {
        n: 10,
        kind: "pi",
        title: "PI round 2: stress + situational",
        line: "Tough questions, recorded",
        items: [
          "“Your scores are low. Why should we pick you?” · gap years, failures, ethics",
          "Bank panels: questions drawn from your personality-test profile",
          "Saying “I don't know” well, and politely taking a question back",
        ],
        output: "Mock PI 3: 8-minute stress round for every learner · recorded",
      },
    ],
  },
  {
    week: 4,
    name: "Full mock panels",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Rehearse your real day end to end, then fix the two weakest spots.",
    classes: [
      {
        n: 11,
        kind: "mock",
        title: "Full mock: WAT + group round",
        line: "In the order your call letter runs",
        items: [
          "WAT 3 (15 min) → GD or group exercise (15 min) → panel feedback",
          "Marked on the same scorecard as week 2, so you see the change",
        ],
        output: "Scorecard for each learner · WAT 3 marked",
      },
      {
        n: 12,
        kind: "mock",
        title: "Full mock PI panel",
        line: "12–15 min, from your own form",
        items: [
          "3–4 panelists, questions built from your own form, SOP or DAF",
          "Bank track: a 4–5 member panel, as IBPS PO interviews usually run",
          "Recorded, with written notes on freeze points",
        ],
        output: "Mock PI 4 recording + written feedback",
      },
      {
        n: 13,
        kind: "mock",
        title: "Final mock + interview-day kit",
        line: "Fix two weak spots, then go",
        items: [
          "Your two weakest areas from the mocks, drilled again",
          "Entering and leaving the room, dress, online setup: camera, light, mic, a glitch plan",
          "Documents checklist and the night before",
        ],
        output: "Interview-Day Kit",
      },
    ],
  },
];

/**
 * What one learner gets, counted. The market sells GDPI by mock count, so the
 * page says ours plainly. Keep in step with GDPI_WEEKS above.
 */
export const GDPI_COUNTS = [
  { n: "4", t: "Recorded mock interviews", d: "1 private + 3 panel rounds" },
  { n: "3", t: "Timed WATs, marked", d: "Structure, argument, English" },
  { n: "5", t: "GD, group-exercise and case rounds", d: "Recorded, scored" },
  { n: "3", t: "Extempores", d: "2 minutes, no notes" },
  { n: "4 h", t: "One-to-one with your teacher", d: "Week 1: your form, your English" },
] as const;

/**
 * The second round by exam, as reported for the 2026–27 cycle. Formats change
 * by institute and year: the page tells learners to check their own call
 * letter. Sources: institute notices and coverage checked 6 December 2026.
 */
export const GDPI_ROUNDS: {
  who: string;
  track: "mba" | "govt";
  rounds: ClassKind[];
  note: string;
  when: string;
}[] = [
  {
    who: "Most IIMs (CAT)",
    track: "mba",
    rounds: ["wat", "pi"],
    note: "WAT + PI; most have dropped the GD, a few run PI only",
    when: "Feb–Apr 2027, after the CAT result in early January",
  },
  {
    who: "XLRI (XAT)",
    track: "mba",
    rounds: ["wat", "gd", "pi"],
    note: "Essay, GD in some panels, then PI",
    when: "Into March",
  },
  {
    who: "Symbiosis (SNAP)",
    track: "mba",
    rounds: ["gd", "pi", "wat"],
    note: "Group exercise + interaction; some institutes add a WAT",
    when: "After the SNAP result (12 Jan 2027, expected)",
  },
  {
    who: "FMS, MDI and others",
    track: "mba",
    rounds: ["wat", "gd", "pi"],
    note: "Mixes of extempore, WAT, GD and PI by school",
    when: "Feb–Apr 2027",
  },
  {
    who: "SBI PO",
    track: "govt",
    rounds: ["gd", "pi"],
    note: "Group exercise (20 marks) + interview (30); a psychometric test goes to the panel",
    when: "Phase III, December 2026",
  },
  {
    who: "IBPS PO / RBI Grade B",
    track: "govt",
    rounds: ["pi"],
    note: "Interview only; IBPS PO is 100 marks, 20% of the final merit",
    when: "After the Mains result",
  },
  {
    who: "UPSC, state PSC",
    track: "govt",
    rounds: ["pi"],
    note: "Personality test built from your DAF",
    when: "After Mains",
  },
];

/**
 * Public price bands for GDPI and interview prep, checked 6 December 2026 on
 * providers' own pages and comparison listings. Bands, not brands: prices move
 * every cycle and several exclude GST.
 */
export const GDPI_MARKET = [
  {
    k: "AI mock-interview apps",
    lo: 99,
    hi: 299,
    v: "₹99/mock · ₹299/month",
    note: "No human panel",
  },
  { k: "A single mock PI", lo: 399, hi: 999, v: "₹399–₹999", note: "One session" },
  {
    k: "Bank PO interview programmes",
    lo: 2600,
    hi: 3500,
    v: "₹2,600–₹3,500",
    note: "Interview only",
  },
  {
    k: "RBI Grade B interview programmes",
    lo: 10000,
    hi: 13500,
    v: "₹10,000–₹13,500",
    note: "1–3 mocks",
  },
  {
    k: "MBA mock-count packages",
    lo: 5999,
    hi: 17999,
    v: "₹5,999–₹17,999",
    note: "2–15 mock PIs, some + GST",
  },
  {
    k: "Premium and one-to-one programmes",
    lo: 19999,
    hi: 30000,
    v: "₹19,999–₹30,000",
    note: "Top tiers, mostly private",
  },
] as const;

/** Where the market numbers come from (shown under the chart, and in the plan). */
export const GDPI_MARKET_CHECKED = "6 December 2026";

export const GDPI_TRACKS = [
  {
    key: "mba",
    tag: "MBA",
    title: "B-school WAT · GD · PI",
    who: "CAT, XAT, CMAT, SNAP, MAT takers waiting for, or holding, calls. Most IIM rounds are now WAT + PI.",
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
    who: "Bank PO / SO (incl. the SBI PO group exercise), RBI Grade B, state PSC, PSU, UPSC personality test.",
    asks: [
      "Questions from your DAF or form",
      "Banking awareness: RBI, inclusion, payments",
      "The job itself: what a PO or officer does",
      "Ethics, situations, your home state",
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
  { icon: "messages", t: "GD & group-exercise toolkit", d: "Openings, case frames, summaries" },
  { icon: "pen", t: "WAT template", d: "Plus 3 marked timed essays" },
  { icon: "globe", t: "Current-affairs sheet", d: "The month's news, ready to quote" },
  { icon: "video", t: "4 recorded mock PIs", d: "Replay them before the real panel" },
  { icon: "shield", t: "Interview-Day Kit", d: "Dress, documents, online setup" },
] as const;

export const GDPI_FEE_LINES = [
  { k: "Admission fee", v: "₹0" },
  { k: "Registration fee", v: "₹0" },
  { k: "Study material & question bank", v: "₹0" },
  { k: "Mock recordings", v: "₹0" },
  { k: "4 private + 9 group live classes", v: "₹4,999" },
] as const;

export const GDPI_FIT = {
  yes: [
    "You have a call, or expect one in the next 1–2 months",
    "You can speak in English sentences and freeze in panels",
    "You want WAT, GD and panel practice with 6–8 people, not videos",
    "You want feedback on your own form, not a generic question list",
  ],
  no: [
    "You cannot yet form a sentence in English: start with Basic Spoken English",
    "You want a written-exam course (CAT, bank or SSC prelims)",
    "You want GK, banking-awareness or UPSC content coaching: we train how you say it",
    "You want a guaranteed call, seat or job: nobody can promise that",
  ],
} as const;

export const GDPI_FAQS: { q: string; a: string }[] = [
  {
    q: "What is the fee for GDPI Preparation, and is there an admission fee?",
    a: "₹4,999 for the full month, inclusive of taxes. There is no admission fee, no registration fee and no separate charge for study material or mock recordings. That is about ₹385 per live class.",
  },
  {
    q: "How is the 1-month GDPI course structured?",
    a: "13 live classes over 4 weeks. Week 1 is four private one-to-one sessions of 60 minutes each, the last an intensive review of your English and communication. Weeks 2 to 4 are nine 90-minute group classes in a batch of 6 to 8 learners: WAT, group discussions and group exercises, case rounds, extempore and personal-interview panels, ending with full mock rounds.",
  },
  {
    q: "How many mock interviews, WATs and GDs do I get?",
    a: "Each learner gets 4 recorded mock interviews (1 private, 3 in front of a panel), 3 timed WATs marked by the teacher, 5 GD, group-exercise or case rounds, and 3 two-minute extempores, plus 4 hours one-to-one in week 1, including a full English and communication review.",
  },
  {
    q: "Do IIMs still have a group discussion?",
    a: "Most IIMs now run a written ability test (WAT) and a personal interview, and have dropped the GD. GDs and group exercises are still used by XLRI and several other B-schools, Symbiosis (group exercise) and the SBI PO Phase III (a group exercise worth 20 marks). The course trains both, and gives WAT and the interview the most time. Check your own call letter for your format.",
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
    q: "I only have a job interview (HR round). Is this course for me?",
    a: "Yes. The general track rehearses the job HR round: tell me about yourself in 60 seconds, strengths and gaps, why should we pick you, and current-affairs opinions, in the same 13 classes and 4 recorded mock interviews. This 1-month course replaced our 2-month Interview Preparation course in December 2026. If you cannot hold a conversation in English yet, start with Basic Spoken English (₹999/month).",
  },
  {
    q: "Is it for MBA or for government job interviews?",
    a: "Both, plus general and HR rounds. Group discussions are common to everyone. Interview practice splits by track: MBA learners get academics, work experience and B-school questions; government aspirants get DAF, home-state, ethics and job-role questions.",
  },
  {
    q: "When should I join?",
    a: "About 4 weeks before your interview date, or as soon as your shortlist arrives. For the 2027 MBA cycle, CAT results are expected in early January with most IIM WAT-PI rounds from February to April; SNAP results are expected on 12 January. SBI PO Phase III runs from December. If your panel is sooner than 4 weeks, message us on WhatsApp before you pay and we will tell you honestly what fits.",
  },
  {
    q: "Can you guarantee a call, a seat or a job?",
    a: "No. We rehearse the group discussion, the written test and the interview with you. The result depends on your scores, your profile and the panel. Nobody honest can promise a seat.",
  },
];

/** ₹4,999 ÷ 17.5 live hours, and ÷ the 15 marked rounds in GDPI_COUNTS. */
export const GDPI_PER_HOUR = 286;
export const GDPI_PER_ROUND = 333;

/**
 * Price questions, answered beside the market chart (each with its own small
 * chart). They join GDPI_FAQS in the page's FAQPage JSON-LD; the FAQ list at
 * the foot of the page shows GDPI_FAQS only, so nothing appears twice.
 */
export const GDPI_PRICE_FAQS: {
  q: string;
  a: string;
  viz: "ladder" | "unit" | "gst" | "covers";
}[] = [
  {
    viz: "ladder",
    q: "How much does a GDPI course cost in India?",
    a: "Public prices checked on 6 December 2026: AI mock-interview apps ₹99–₹299, a single mock PI ₹399–₹999, bank PO interview programmes ₹2,600–₹3,500, MBA mock-count packages ₹5,999–₹17,999 (some plus GST), RBI Grade B interview programmes ₹10,000–₹13,500, and premium one-to-one programmes ₹19,999–₹30,000. GDPI Preparation is ₹4,999 inclusive of taxes: below every multi-mock MBA package, above a single session.",
  },
  {
    viz: "unit",
    q: "What does ₹4,999 work out to per class, per hour and per mock round?",
    a: "About ₹385 per live class (13 classes), ₹286 per live hour (17.5 hours) and ₹333 per marked round (4 mock interviews, 3 WATs, 5 group rounds and 3 extempores). A single mock interview bought on its own costs ₹399–₹999.",
  },
  {
    viz: "gst",
    q: "Do GDPI course prices include GST?",
    a: "Not always. Several packages are quoted before 18% GST, so a ₹5,999 package costs ₹7,079 at checkout. ₹4,999 for GDPI Preparation already includes taxes, with no admission or registration fee on top.",
  },
  {
    viz: "covers",
    q: "Is an AI mock-interview app enough for GDPI preparation?",
    a: "It helps you rehearse answers, but it has no human panel, no group discussion and no teacher marking your WAT. Use one between classes for extra practice; use a live course or a human mock to practise the panel itself.",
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
      "1-month GDPI course for MBA WAT-GD-PI rounds and government-job interviews: 4 private one-to-one classes, including an English and communication review, then 9 live group classes in a batch of 6–8. ₹4,999 inclusive of taxes, no admission fee.",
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
      courseWorkload: "PT17H30M",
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
