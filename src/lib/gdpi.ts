/*
 * GDPI Preparation: a 1-month interview course. Private-job interviews come
 * first (campus placements, off-campus drives, job switches: HR, manager and
 * final rounds); MBA WAT-GD-PI rounds and government boards are second tracks.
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
    goal: "Find your gaps, build answers from your own résumé, walk into the group ready.",
    classes: [
      {
        n: 1,
        kind: "private",
        title: "Diagnostic + 60-second intro",
        line: "Cold mock PI, recorded",
        items: [
          "10-minute cold mock interview, recorded",
          "Freeze points, fillers, pace and camera presence marked",
          "“Tell me about yourself” rebuilt for your interview: job, MBA or government",
        ],
        output: "Diagnostic sheet · final 60–90 second intro",
      },
      {
        n: 2,
        kind: "private",
        title: "Your résumé, line by line",
        line: "Résumé / application form / DAF",
        items: [
          "Education, projects, internships, work, skills, hobbies, gap years",
          "Every line of your résumé turned into the question an interviewer will ask",
          "Answer notes you can revise in 10 minutes before the interview",
        ],
        output: "Personal Question Bank: 30–40 likely questions",
      },
      {
        n: 3,
        kind: "private",
        title: "The “why” answers",
        line: "Why this company / why this role",
        items: [
          "Jobs: why this company, why this role, why should we hire you, why are you leaving",
          "MBA: why MBA, why now · Government: why this service, your state",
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
    name: "Written round, GD, first HR round",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Write under time, learn how group rounds are marked, sit your first HR round.",
    classes: [
      {
        n: 5,
        kind: "wat",
        title: "Written round: email, essay, WAT",
        line: "Placement essays, formal emails, the MBA WAT",
        items: [
          "A formal email in five parts, and a 200–300 word essay in 15–20 minutes",
          "Stand → 2–3 arguments → counter-view → conclusion · précis for the government track",
          "Your writing marked overnight on structure, argument and English",
        ],
        output: "Timed written round 1, marked · email and essay templates",
      },
      {
        n: 6,
        kind: "gd",
        title: "Placement GD: how you are marked",
        line: "Campus drives, B-school GDs, bank group exercise",
        items: [
          "What the panel watches: content, initiation, listening, summary",
          "Group exercises: a task or case to solve together, not a debate",
          "Five ways to open, entering a loud room, disagreeing without a fight",
        ],
        output: "2 timed rounds (1 GD, 1 group exercise) · peer and teacher scoring",
      },
      {
        n: 7,
        kind: "pi",
        title: "HR round 1: the standard questions",
        line: "Hot seat, 2-person panel",
        items: [
          "7–8 minute HR round for each learner: intro, strengths, weaknesses, why us",
          "Eye contact, answer length, recovering from a blank",
          "Peers sit on the panel too: you learn what interviewers see",
        ],
        output: "Mock interview 2 for every learner · recorded",
      },
    ],
  },
  {
    week: 3,
    name: "Case rounds, extempore, manager round",
    format: "Group of 6–8 · 3 × 90 min",
    goal: "Think on your feet: cases, 2-minute extempore and the tough-question round.",
    classes: [
      {
        n: 8,
        kind: "gd",
        title: "Case GDs and group exercises",
        line: "Stakeholders, options, a decision",
        items: [
          "Short workplace, business and social cases: read, discuss, decide in 15 minutes",
          "One frame per type: stakeholders, for/against/middle path, PESTEL",
          "Building on someone else's point, then closing the round with a summary",
        ],
        output: "2 case rounds · recorded",
      },
      {
        n: 9,
        kind: "wat",
        title: "Current affairs, extempore, written round 2",
        line: "2 minutes, no notes",
        items: [
          "Extempore or JAM: a topic, 30 seconds to think, 2 minutes to speak",
          "Jobs: your industry and the company in the news · MBA: business · Bank and govt: your state",
          "A balanced opinion without picking a party, then a second timed written round",
        ],
        output: "3 extempores each · timed written round 2, marked",
      },
      {
        n: 10,
        kind: "pi",
        title: "Manager round: situational + stress",
        line: "STAR stories, tough questions",
        items: [
          "“Why should we hire you?” · gaps, job switches, failures, salary expectations",
          "Situational questions answered with STAR: situation, task, action, result",
          "Saying “I don't know” well, and politely taking a question back",
        ],
        output: "Mock interview 3: 8-minute manager round for every learner · recorded",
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
        title: "Full mock: written + group round",
        line: "In the order your drive or call letter runs",
        items: [
          "Written round 3 (15 min) → GD or group exercise (15 min) → panel feedback",
          "Marked on the same scorecard as week 2, so you see the change",
        ],
        output: "Scorecard for each learner · written round 3 marked",
      },
      {
        n: 12,
        kind: "mock",
        title: "Full mock interview panel",
        line: "12–15 min, from your own résumé",
        items: [
          "HR + manager panel built from your résumé (or your SOP, form or DAF)",
          "Salary, notice period and offer questions answered calmly",
          "Recorded, with written notes on freeze points",
        ],
        output: "Mock interview 4 recording + written feedback",
      },
      {
        n: 13,
        kind: "mock",
        title: "Final mock + interview-day kit",
        line: "Fix two weak spots, then go",
        items: [
          "Your two weakest areas from the mocks, drilled again",
          "Entering and leaving the room, dress, online setup: camera, light, mic, a glitch plan",
          "Documents checklist, the thank-you email, and the night before",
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
  { n: "3", t: "Timed written rounds, marked", d: "Email, essay or WAT" },
  { n: "5", t: "GD, group-exercise and case rounds", d: "Recorded, scored" },
  { n: "3", t: "Extempores", d: "2 minutes, no notes" },
  { n: "4 h", t: "One-to-one with your teacher", d: "Week 1: your résumé, your English" },
] as const;

/**
 * The rounds after the test, by hiring route and exam. Private-job rows are
 * the usual shape, not one employer's rules. MBA and government rows are as
 * reported for the 2026–27 cycle. Formats change by employer, institute and
 * year: the page tells learners to check their own mail or call letter.
 * Sources: institute notices and coverage checked 6 December 2026.
 */
export const GDPI_ROUNDS: {
  who: string;
  track: "jobs" | "mba" | "govt";
  rounds: ClassKind[];
  note: string;
  when: string;
}[] = [
  {
    who: "Campus placements (freshers)",
    track: "jobs",
    rounds: ["wat", "gd", "pi"],
    note: "Aptitude or written test, a GD in many drives, then technical and HR interviews",
    when: "Placement season, mostly July–March",
  },
  {
    who: "Off-campus and walk-in drives",
    track: "jobs",
    rounds: ["wat", "gd", "pi"],
    note: "Online test or a written email, sometimes a GD or JAM, then an HR round",
    when: "All year, as drives are announced",
  },
  {
    who: "Job switch (experienced)",
    track: "jobs",
    rounds: ["pi"],
    note: "Manager and technical rounds, then HR: salary, notice period, why you are leaving",
    when: "All year, often within 1–2 weeks of applying",
  },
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
    key: "jobs",
    tag: "Main track",
    title: "Private-job interviews",
    who: "Freshers in campus placements and off-campus drives, and working people switching jobs: HR, manager and final rounds.",
    asks: [
      "Tell me about yourself",
      "Why this company, why this role",
      "Strengths, weaknesses, gaps, job switches",
      "Salary expectations and notice period",
    ],
  },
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
    { k: "Depth", d: "Your résumé, projects and role" },
    { k: "Composure", d: "Stress questions without freezing" },
    { k: "Presence", d: "Eye contact, posture, camera setup" },
  ],
} as const;

export const GDPI_KIT = [
  { icon: "speak", t: "60–90 sec intro", d: "Fitted to your panel" },
  { icon: "clipboard", t: "Question Bank", d: "30–40 questions from your own résumé" },
  { icon: "check", t: "10 core answers", d: "Why this company, why hire you, strengths, goals" },
  { icon: "messages", t: "GD & group-exercise toolkit", d: "Openings, case frames, summaries" },
  { icon: "pen", t: "Email, essay & WAT templates", d: "Plus 3 marked timed written rounds" },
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
    "You have a job interview, placement drive or call in the next 1–2 months",
    "You can speak in English sentences and freeze in interviews",
    "You want HR-round, GD and panel practice with 6–8 people, not videos",
    "You want feedback on your own résumé, not a generic question list",
  ],
  no: [
    "You cannot yet form a sentence in English: start with Basic Spoken English",
    "You want a written-exam course (aptitude tests, CAT, bank or SSC prelims)",
    "You want technical, GK or banking-awareness coaching: we train how you say it",
    "You want a guaranteed job, call or seat: nobody can promise that",
  ],
} as const;

export const GDPI_FAQS: { q: string; a: string }[] = [
  {
    q: "What is the fee for GDPI Preparation, and is there an admission fee?",
    a: "₹4,999 for the full month, inclusive of taxes. There is no admission fee, no registration fee and no separate charge for study material or mock recordings. That is about ₹385 per live class.",
  },
  {
    q: "Who is this course for: private jobs, MBA or government?",
    a: "Private-job interviews first: freshers in campus placements and off-campus drives, and working people switching jobs, for the HR, manager and final rounds. MBA WAT-GD-PI rounds and government interview boards are second tracks. Group discussions and written rounds are shared by everyone; the mock interviews split by track and are built from your own résumé or form.",
  },
  {
    q: "I have a private-company job interview. Will this course help?",
    a: "Yes, that is the main track. You rehearse the HR round (tell me about yourself in 60 seconds, why this company, strengths and weaknesses, gaps, salary and notice period), the manager round with STAR stories, and the placement GD, across 13 classes and 4 recorded mock interviews. This 1-month course replaced our 2-month Interview Preparation course in December 2026. If you cannot hold a conversation in English yet, start with Basic Spoken English (₹999/month).",
  },
  {
    q: "How is the 1-month GDPI course structured?",
    a: "13 live classes over 4 weeks. Week 1 is four private one-to-one sessions of 60 minutes each on your résumé and answers, the last an intensive review of your English and communication. Weeks 2 to 4 are nine 90-minute group classes in a batch of 6 to 8 learners: written rounds, group discussions and group exercises, case rounds, extempore, HR and manager rounds, ending with full mock panels.",
  },
  {
    q: "How many mock interviews, written rounds and GDs do I get?",
    a: "Each learner gets 4 recorded mock interviews (1 private, 3 in front of a panel), 3 timed written rounds (email, essay or WAT) marked by the teacher, 5 GD, group-exercise or case rounds, and 3 two-minute extempores, plus 4 hours one-to-one in week 1, including a full English and communication review.",
  },
  {
    q: "Why is the first week one-to-one?",
    a: "Your interview is built from your own résumé (or your application form or DAF). In the private week the teacher records a cold mock interview, goes through your résumé line by line and fixes your core answers, so you join the group with your own question bank instead of a generic list.",
  },
  {
    q: "Why 6 to 8 learners in the group weeks?",
    a: "A group discussion needs real voices to compete with. Below 6 it stops feeling like a GD; above 8 not everyone gets enough turns. With 6 to 8, every learner speaks in every class and sits in the interview hot seat.",
  },
  {
    q: "Do you cover MBA and government interviews too?",
    a: "Yes, as second tracks. MBA learners get WAT practice and academics, work-experience and B-school questions; government and bank aspirants get DAF, home-state, ethics and job-role questions, and the group exercise some bank boards use. We train how you answer in English, not GK or banking-awareness content.",
  },
  {
    q: "Do IIMs still have a group discussion?",
    a: "Most IIMs now run a written ability test (WAT) and a personal interview, and have dropped the GD. GDs and group exercises are still used by XLRI and several other B-schools, Symbiosis (group exercise) and the SBI PO Phase III (a group exercise worth 20 marks). Many campus placement drives also run a GD. Check your own call letter for your format.",
  },
  {
    q: "When should I join?",
    a: "About 4 weeks before your interview, or as soon as you start applying or a placement drive is announced. Job switchers often get an interview within 1–2 weeks of applying, so start the course when you start applying. For the 2027 MBA cycle, most IIM WAT-PI rounds run from February to April. If your interview is sooner than 4 weeks, message us on WhatsApp before you pay and we will tell you honestly what fits.",
  },
  {
    q: "Can you guarantee a job, a call or a seat?",
    a: "No. We rehearse the interview, the group discussion and the written round with you. The result depends on your profile, the role and the panel. Nobody honest can promise a job or a seat.",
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
    name: "Job Interview & GDPI Preparation (1 month)",
    description:
      "1-month interview course for private-job HR, manager and campus placement rounds, with MBA WAT-GD-PI and government-board tracks: 4 private one-to-one classes, including an English and communication review, then 9 live group classes in a batch of 6–8. ₹4,999 inclusive of taxes, no admission fee.",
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
