/*
 * GDPI Preparation: a 1-month job-interview course for private-company hiring:
 * freshers (campus placements, off-campus drives) and job switchers (HR,
 * manager and final rounds). The same practice carries over to MBA and
 * government interviews, but the course does not teach exam content, so the
 * page keeps those mentions light.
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
  waMessage:
    "Hi, I'd like to join a course consultation for GDPI & Interview Preparation. My interview or admission date: ___. My goal: ___.",
  waSeat:
    "Hi, I want to book a seat in the next GDPI Preparation batch (₹4,999, 13 classes in 4 weeks).",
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
  wat: { label: "Written round & current affairs", short: "Written" },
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
          "“Tell me about yourself” rebuilt for the role you are applying for",
        ],
        output: "Diagnostic sheet · final 60–90 second intro",
      },
      {
        n: 2,
        kind: "private",
        title: "Your résumé, line by line",
        line: "Résumé, projects, internships, work",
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
          "Freshers: why this field · Switchers: why now, and what you bring",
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
        title: "Written round: email and essay",
        line: "Placement essays and formal emails",
        items: [
          "A formal email in five parts, and a 200–300 word essay in 15–20 minutes",
          "Stand → 2–3 arguments → counter-view → conclusion, the shape every essay round wants",
          "Your writing marked overnight on structure, argument and English",
        ],
        output: "Timed written round 1, marked · email and essay templates",
      },
      {
        n: 6,
        kind: "gd",
        title: "Placement GD: how you are marked",
        line: "Campus and mass-hiring drives",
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
          "Your industry, the company in the news, and the topics drives repeat",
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
        line: "In the order your drive runs",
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
          "HR + manager panel built from your résumé and the job description",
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
  { n: "3", t: "Timed written rounds, marked", d: "Email or essay" },
  { n: "5", t: "GD, group-exercise and case rounds", d: "Recorded, scored" },
  { n: "3", t: "Extempores", d: "2 minutes, no notes" },
  { n: "4 h", t: "One-to-one with your teacher", d: "Week 1: your résumé, your English" },
] as const;

/**
 * The rounds in private-company hiring, by route. These are the usual shape,
 * not one employer's rules: the page tells learners to read their own mail.
 * One light row says what carries over to MBA and government interviews.
 */
export const GDPI_ROUNDS: {
  who: string;
  track: "jobs" | "other";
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
    who: "MBA or government interview",
    track: "other",
    rounds: ["pi"],
    note: "The speaking practice carries over; we do not teach the exam's content",
    when: "Check your own call letter",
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
  { k: "A single mock interview", lo: 399, hi: 999, v: "₹399–₹999", note: "One session" },
  {
    k: "Multi-mock GD-PI packages",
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
    key: "fresher",
    tag: "Main track",
    title: "Freshers: campus and off-campus",
    who: "Final-year students and recent graduates facing placement drives, walk-ins and first-job interviews.",
    veil: "veil-coral",
    asks: [
      "Tell me about yourself",
      "Your projects and internships",
      "Why this company, why this role",
      "Strengths, weaknesses, a gap year",
    ],
  },
  {
    key: "switch",
    tag: "Main track",
    title: "Job switchers",
    who: "Working people moving companies or roles: manager, technical-communication and HR rounds.",
    veil: "veil-navy",
    asks: [
      "Why are you leaving?",
      "A time you solved a problem (STAR)",
      "Salary expectations",
      "Notice period and joining date",
    ],
  },
  {
    key: "other",
    tag: "Also helps",
    title: "MBA or government interview",
    who: "The intro, clear answers and GD practice carry over. We do not teach GK, banking awareness or exam content.",
    veil: "veil-green",
    asks: ["Tell me about yourself", "Why this course or service", "A current-affairs opinion"],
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
  { icon: "pen", t: "Email and essay templates", d: "Plus 3 marked timed written rounds" },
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
    "You have a job interview, placement drive or MBA admission round in the next few weeks",
    "You can speak in English sentences, and freeze in interviews",
    "You want HR-round, GD and panel practice with 6–8 people, not videos",
    "You want feedback on your own résumé, not a generic question list",
  ],
  no: [
    "You cannot yet form a sentence in English: start with Basic Spoken English",
    "You want an aptitude-test or entrance-exam course",
    "You want technical or subject coaching: we train how you say it",
    "You want a guaranteed job, call or seat: nobody can promise that",
  ],
} as const;

export const GDPI_FAQS: { q: string; a: string }[] = [
  {
    q: "What does GDPI mean?",
    a: "GDPI stands for group discussion and personal interview, the two speaking rounds in many campus placements and MBA admissions. In a group discussion, a small group talks through one topic while a panel marks each person. In a personal interview, the panel asks about your résumé, your choices and your goals. This course practises both, and the written round that often comes before them.",
  },
  {
    q: "How many live sessions are in GDPI & Interview Preparation?",
    a: "13 live classes in 4 weeks: 4 one-to-one classes of 60 minutes in week 1, then 9 group classes of 90 minutes. That is 17.5 live hours.",
  },
  {
    q: "What is the fee for GDPI Preparation, and is there an admission fee?",
    a: "₹4,999 for the full month, inclusive of taxes. There is no admission fee, no registration fee and no separate charge for study material or mock recordings.",
  },
  {
    q: "Who is this course for?",
    a: "People with an interview or admission date: freshers in campus placements, off-campus drives and walk-ins, working people switching jobs, and MBA and higher-studies aspirants facing a GD and personal interview. You should already speak in English sentences. Every mock interview is built from your own résumé and the job you are applying for.",
  },
  {
    q: "I have a private-company job interview. Will this course help?",
    a: "Yes, that is the main track. You rehearse the HR round (tell me about yourself in 60 seconds, why this company, strengths and weaknesses, gaps, salary and notice period), the manager round with STAR stories, and the placement GD, across 13 classes and 4 recorded mock interviews. This 1-month course replaced our 2-month Interview Preparation course in December 2026. If you cannot hold a conversation in English yet, start with Communication Fundamentals.",
  },
  {
    q: "How is the 1-month GDPI course structured?",
    a: "13 live classes over 4 weeks. Week 1 is four private one-to-one sessions of 60 minutes each on your résumé and answers, the last an intensive review of your English and communication. Weeks 2 to 4 are nine 90-minute group classes in a batch of 6 to 8 learners: written rounds, group discussions and group exercises, case rounds, extempore, HR and manager rounds, ending with full mock panels.",
  },
  {
    q: "Is the GDPI course online, and how big is the batch?",
    a: "Yes. All 13 classes are live online with a teacher, 17.5 hours in all. The four classes in week 1 are one-to-one. The nine group classes have 6 to 8 learners, so everyone speaks in every group discussion.",
  },
  {
    q: "How is a group discussion marked?",
    a: "In our classes, every group round is marked 1 to 5 on five lines: content (facts, examples and a clear point of view), initiation (opening or entering at the right moment), listening (building on others), leadership (steering the room without shouting) and summary (closing the discussion in 30 seconds). Week 4 uses the same sheet as week 2, so you can see what changed.",
  },
  {
    q: "How many mock interviews, written rounds and GDs do I get?",
    a: "Each learner gets 4 recorded mock interviews (1 private, 3 in front of a panel), 3 timed written rounds (email or essay) marked by the teacher, 5 GD, group-exercise or case rounds, and 3 two-minute extempores, plus 4 hours one-to-one in week 1, including a full English and communication review.",
  },
  {
    q: "Can I use this course for an MBA or government interview?",
    a: "Yes, for the group discussion and personal interview rounds of an MBA or higher-studies admission: you practise a 60-second introduction, clear answers under pressure, group discussions and full mock panels. We do not teach exam content such as GK, banking awareness or the entrance test itself; take a specialist course for that.",
  },
  {
    q: "Do I have to wait for a batch to start?",
    a: "No. The first 4 classes are one-to-one with a teacher, so you can begin before your group does. The 9 group classes follow, with 6–8 learners. A teacher gives you both dates on WhatsApp before you pay.",
  },
  {
    q: "When should I join?",
    a: "About 4 weeks before your interview, or as soon as you start applying or a placement drive is announced. Job switchers often get an interview within 1–2 weeks of applying, so start the course when you start applying. If your interview is sooner than 4 weeks, message us on WhatsApp before you pay and we will tell you honestly what fits.",
  },
  {
    q: "Can you guarantee a job?",
    a: "No. We rehearse the interview, the group discussion and the written round with you. The result depends on your profile, the role and the panel. Nobody honest can promise a job.",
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
  viz: "ladder" | "gst" | "covers";
}[] = [
  {
    viz: "ladder",
    q: "How much does an interview preparation course cost in India?",
    a: "Public prices checked on 6 December 2026: AI mock-interview apps ₹99–₹299, a single mock interview ₹399–₹999, multi-mock GD-PI packages ₹5,999–₹17,999 (some plus GST), and premium one-to-one programmes ₹19,999–₹30,000. GDPI Preparation is ₹4,999 inclusive of taxes: below every multi-mock package, above a single session.",
  },
  {
    viz: "gst",
    q: "Do GDPI course prices include GST?",
    a: "Not always. Several packages are quoted before 18% GST, so a ₹5,999 package costs ₹7,079 at checkout. ₹4,999 for GDPI Preparation already includes taxes, with no admission or registration fee on top.",
  },
  {
    viz: "covers",
    q: "Is an AI mock-interview app enough for GDPI preparation?",
    a: "It helps you rehearse answers, but it has no human panel, no group discussion and no teacher marking your written round. Use one between classes for extra practice; use a live course or a human mock to practise the panel itself.",
  },
];

/**
 * Job-interview questions people search for and ask assistants, each answered
 * in full beside a diagram. They join the page's FAQPage JSON-LD and llms
 * output; the visible text is the same text, so crawlers and readers match.
 */
export const GDPI_GUIDE_FAQS: {
  q: string;
  a: string;
  viz: "rounds" | "intro" | "star" | "hr";
}[] = [
  {
    viz: "rounds",
    q: "What are the rounds in a private-company job interview in India?",
    a: "Most private-company hiring in India runs in this order: an online or written test (aptitude, sometimes an email or essay), a group discussion in many campus and mass-hiring drives, a technical or manager round, and then the HR round before the offer. Experienced hires usually skip the test and the GD and go straight to the manager and HR rounds. Each employer sets its own order, so read the recruiter's mail.",
  },
  {
    viz: "intro",
    q: "How do I answer “Tell me about yourself” in a job interview?",
    a: "Use present, past, future in 60 to 90 seconds. Present: who you are now, your degree or role, in one line. Past: two proofs, such as a project, an internship or a result, with numbers. Future: why this role at this company is your next step. Then stop and let the interviewer pick a thread. Do not recite your résumé, your family details or your hobbies unless asked.",
  },
  {
    viz: "star",
    q: "What is the STAR method for interview answers?",
    a: "STAR is a way to answer “tell me about a time when…” questions: Situation (the context, in one line), Task (what you had to do), Action (what you did, the longest part) and Result (what changed, with a number if you can). A good STAR answer runs about 1 to 2 minutes, and most of the time goes to Action. Manager rounds and experienced-hire interviews lean on it.",
  },
  {
    viz: "hr",
    q: "What are the most common HR interview questions?",
    a: "The same ten come up again and again: tell me about yourself; why this company; why this role; your strengths; your weaknesses; why should we hire you; where you see yourself in five years; why you are leaving your job, or a gap in your résumé; your salary expectations; and do you have any questions for us. Prepare a short, true answer to each, and say it out loud.",
  },
];

/** Course JSON-LD for the page (pushed by pageHead in src/lib/seo.ts). */
export function gdpiCourseLd(abs: (p: string) => string, orgId: string) {
  const url = abs(GDPI.path);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: "GDPI & Interview Preparation",
    alternateName: "Job Interview & GD Preparation (1 month)",
    image: [abs("/og/default.jpg")],
    typicalAgeRange: "16+",
    isAccessibleForFree: false,
    description:
      "4-week interview course for freshers, job switchers and MBA candidates who already speak English: HR, manager, group-discussion and written rounds. 4 private one-to-one classes, including an English and communication review, then 9 live group classes in a batch of 6–8. ₹4,999 inclusive of taxes, no admission fee.",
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
