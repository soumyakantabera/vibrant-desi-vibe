/**
 * Needs guides: the English each next step actually tests (November 2026).
 *
 * Facts are from public sources listed in
 * research_notes/india-state-seo-geo-research-nov-2026.md §7. Rules:
 * - Never promise a job, a score or a selection (ASCI education guidelines).
 * - Never claim to teach a written exam syllabus. We help with *speaking*:
 *   interviews, calls, group discussions, explaining your work.
 * - Interview language is often the candidate's choice — say "if you choose
 *   English", never "the interview is in English".
 */

export type NeedKey = "bpo" | "it" | "analyst" | "bank" | "govt" | "campus";

export type Need = {
  key: NeedKey;
  path: string;
  /** Short label used in tables on state pages. */
  label: string;
  title: string;
  description: string;
  /** Set when the guide's own words change; else the launch date. */
  updated?: string;
  h1: string;
  eyebrow: string;
  standfirst: string;
  shortAnswer: string;
  course: { path: string; name: string };
  keywords: string[];
  summary: string;
  waMessage: string;
  faqs: { q: string; a: string }[];
};

export const NEEDS: Record<NeedKey, Need> = {
  bpo: {
    key: "bpo",
    path: "/english-for-bpo-jobs-india",
    label: "BPO / voice process",
    title: "English for BPO Jobs | Voice Round & Versant Prep",
    description:
      "What the BPO voice round and Versant/SVAR spoken tests check, how to practise for them, and which live class fits. From ₹1,399/month, about 6 per batch.",
    updated: "2026-12-24",
    h1: "English for BPO and voice-process jobs",
    eyebrow: "Jobs · BPO / voice process",
    standfirst:
      "Many voice roles start with a spoken-English screen, Versant or SVAR, before HR and the client round. Here is what it checks and how to practise.",
    shortAnswer:
      "Voice-process hiring usually tests spoken English early: an AI-scored test (Versant or SVAR) or a voice round, then HR and operations. Practise clear sentences, listening and repeating, and a calm customer call. If you understand English but stop after a sentence or two, start with Communication Fundamentals (₹1,399/month, Hindi or Bengali explanations when needed); if you speak but freeze, Interactive Speaking.",
    course: {
      path: "/course-communication-fundamentals",
      name: "Communication Fundamentals",
    },
    keywords: [
      "english for bpo jobs",
      "bpo voice process english preparation",
      "versant test practice india",
      "svar test spoken english",
      "english for call center job interview",
      "voice and accent training online india",
    ],
    summary:
      "Guide: English for BPO / voice-process jobs in India. Versant (Pearson, AI-scored, ~15–20 minutes) and SHL SVAR spoken tests appear early in many voice hiring processes, then HR, operations and client rounds. Practise sentence clarity, listen-and-repeat, and customer-call structure. Learn With Smile: Communication Fundamentals ₹1,399/month (3 live classes a week), Interactive Speaking ₹1,599/month. No job guarantee.",
    waMessage:
      "Hi, I am preparing for a BPO / voice-process job. Which English course should I take?",
    faqs: [
      {
        q: "Which English test do BPO companies use?",
        a: "Many voice-process employers use an AI-scored spoken test (Pearson's Versant or SHL's SVAR are common) usually early in the process, before HR and operations rounds. Companies rarely publish which test or cut-off they use, so the safest preparation is real speaking practice: reading aloud, listen-and-repeat, short answers and customer-call role-plays.",
      },
      {
        q: "Can I prepare for a BPO job if I studied in a Hindi or Bengali school?",
        a: "Yes, if you understand English when you read or hear it. Communication Fundamentals is taught in English, and the teacher can explain a hard point in Hindi or Bengali when needed. ₹1,399/month, 36 sessions, 3 live classes a week, about 6 learners, practice in the Bolo app between classes. Take the 1-minute level check, then book a course consultation.",
      },
      {
        q: "Do you guarantee a BPO job?",
        a: "No. No honest course can. We help you speak clearly and calmly in English (which is what the voice round checks) and you practise it every week with a teacher.",
      },
    ],
  },

  it: {
    key: "it",
    path: "/english-for-software-engineers-india",
    label: "IT professionals, software engineers and GCC jobs",
    title: "English for IT Professionals and Software Engineers",
    description:
      "Standups, demos, client calls and project explanations in clear English, for working engineers and freshers. Practise live from ₹1,599/month, about 6 per batch.",
    updated: "2026-12-24",
    h1: "English for IT professionals and software engineers",
    eyebrow: "Jobs · software / IT / GCC",
    standfirst:
      "Your code works. Now explain the delay, the design or the bug to someone who did not write it. For working engineers, and for freshers facing the communication round.",
    shortAnswer:
      "To speak clearly as an engineer, say the result first, then the reason, then the next step, and leave the technical detail for questions. If you freeze in standups, demos and client calls, take Interactive Speaking (₹1,599/month, 36 sessions in 3 months). If the same grammar mistakes repeat, Intermediate English Communication (₹1,999/month, 48 sessions in 4 months). For an interview within weeks, GDPI & Interview Preparation (₹4,999, 1 month).",
    course: { path: "/course-interactive-speaking", name: "Interactive Speaking" },
    keywords: [
      "english for software engineers india",
      "communication round preparation it freshers",
      "english for standup meetings",
      "explain project in interview english",
      "gcc interview communication skills",
      "english for it professionals online class",
    ],
    summary:
      "Guide: English for software engineers and IT/GCC freshers in India. Communication assessments appear early in campus and lateral drives (some employers add Versant after aptitude), HR rounds ask you to explain your project in English, and the job runs on standups and client calls. Learn With Smile: Interactive Speaking ₹1,599/month (36 sessions in 3 months), GDPI & Interview Preparation ₹4,999 (1 month), about 6 per batch.",
    waMessage:
      "Hi, I am a software engineer / IT fresher. I want to speak better English in interviews and standups.",
    faqs: [
      {
        q: "How can a software engineer improve English communication at work?",
        a: "Practise three things aloud: a standup update in under a minute, one technical decision explained without technical words, and the reason for a delay with a new date. Say the result first. Then practise with people who interrupt, because that is what happens in a real call.",
      },
      {
        q: "How do IT companies test English for freshers?",
        a: "Usually with a communication assessment early in the drive (sometimes an AI-scored spoken test such as Versant) and then in the HR and technical rounds, where you explain your project in English. Practise a 60-second project explanation and clear answers to HR questions out loud.",
      },
      {
        q: "Which Learn With Smile course is best for software engineers?",
        a: "Interactive Speaking (36 sessions in 3 months, ₹1,599/month, about 6 learners) for standups, demos and client calls; Intermediate English Communication (48 sessions in 4 months, ₹1,999/month) if you speak easily but the same grammar mistakes repeat; GDPI & Interview Preparation (1 month, ₹4,999) if the interview is the only gap. Every course includes the Bolo practice app and a weekly teacher review.",
      },
      {
        q: "Will this guarantee a placement?",
        a: "No. We help you explain your work clearly and calmly in English; selection depends on the employer.",
      },
    ],
  },

  analyst: {
    key: "analyst",
    path: "/english-for-data-analysts-india",
    label: "Data / business analyst",
    title: "How to Explain Data Insights in English | For Analysts",
    description:
      "Explain a chart in one clear sentence: what changed, why, so what, next step. Examples for reviews and client calls, and live practice from ₹1,599/month.",
    updated: "2026-12-24",
    h1: "How to explain data insights in English",
    eyebrow: "Jobs · analyst",
    standfirst:
      "For data and business analysts. Your SQL can be perfect, but if the meeting does not understand the number, it moves on without you.",
    shortAnswer:
      "Say four things in order: what changed, why, so what, and the next step. Start with the meaning, not the chart. If you know the insight but freeze when people ask questions, take Interactive Speaking (₹1,599/month, 36 sessions in 3 months, about 6 learners). If your grammar slips while you explain, Intermediate English Communication (₹1,999/month, 48 sessions in 4 months).",
    course: { path: "/course-interactive-speaking", name: "Interactive Speaking" },
    keywords: [
      "english for data analysts",
      "how to explain data insights in english",
      "business analyst communication skills",
      "analyst interview english preparation",
      "present dashboard to stakeholders english",
    ],
    summary:
      "Guide: English for data and business analysts in India. Explain an insight in one sentence (what changed, why, so what, next step) to non-technical stakeholders, in interviews, reviews and client calls. Learn With Smile Interactive Speaking: 36 sessions in 3 months, ₹1,599/month, about 6 per batch, Bolo practice app included.",
    waMessage:
      "Hi, I work (or want to work) as an analyst. I want to explain my work better in English.",
    faqs: [
      {
        q: "How can a data analyst improve English communication?",
        a: "Practise turning one chart into one sentence for a non-technical listener: what changed, why, so what, and the next step. Say it out loud, record it, and get feedback. Learn With Smile's Interactive Speaking (36 sessions in 3 months, ₹1,599/month) does this live in a batch of about 6, with weekly teacher review in the Bolo app.",
      },
      {
        q: "Is workplace English practice useful for analyst interviews?",
        a: "Yes, interviews ask you to walk through a project and explain a finding. If the interview is your only gap, GDPI & Interview Preparation (1 month, ₹4,999) focuses on that.",
      },
    ],
  },

  bank: {
    key: "bank",
    path: "/english-for-bank-po-interview",
    label: "Bank PO / bank interview",
    title: "English for Bank PO Interview | Speak Calmly in English",
    description:
      "After the written exam, the bank PO interview checks how you speak. If you choose English, practise these answers out loud: live batch, about 6 learners.",
    h1: "English for the bank PO interview",
    eyebrow: "Government & bank · interview",
    standfirst:
      "We do not teach the written exam. We help with the part after it: speaking calmly to a panel. In English, if that is the language you choose.",
    shortAnswer:
      "IBPS publishes no rule forcing English in the PO interview; candidates report answering in English or Hindi. If you choose English, practise a 60-second introduction, 'why banking', and current-affairs answers out loud. GDPI & Interview Preparation (₹4,999, 13 classes in 4 weeks) does this live; if basic sentences are hard, start with Communication Fundamentals (₹1,399/month).",
    course: { path: "/course-gdpi-preparation", name: "GDPI & Interview Preparation" },
    keywords: [
      "bank po interview english preparation",
      "ibps po interview in english or hindi",
      "sbi po interview english speaking",
      "bank interview introduction in english",
      "english speaking for bank exam interview",
    ],
    summary:
      "Guide: English for bank PO interviews. IBPS publishes no language clause for the interview and candidates report using English or Hindi; if you choose English, practise a 60-second introduction, 'why banking' and current-affairs answers aloud. Learn With Smile does not teach the written exam. GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks); Communication Fundamentals ₹1,399/month.",
    waMessage:
      "Hi, I have a bank PO interview coming up and want to practise answering in English.",
    faqs: [
      {
        q: "Is the IBPS PO interview in English or Hindi?",
        a: "IBPS does not publish a language rule for the PO interview, and candidates report answering in English or Hindi. Choose the language you can speak calmly in. If you choose English, practise your introduction and common answers out loud.",
      },
      {
        q: "Does Learn With Smile teach the bank exam?",
        a: "No. We help with speaking: the interview, introductions and explaining your answers calmly in English. GDPI & Interview Preparation is 1 month at ₹4,999: 4 private classes, then a batch of 6–8.",
      },
    ],
  },

  govt: {
    key: "govt",
    path: "/english-for-government-job-interview",
    label: "Government job interview",
    title: "English for Govt Job Interviews | UPSC & State PSC",
    description:
      "UPSC lets you pick the interview language. If you pick English, practise speaking calmly to a panel. What we can help with, live, about 6 per batch.",
    h1: "English for government job interviews",
    eyebrow: "Government · interview / personality test",
    standfirst:
      "For the UPSC personality test you choose the interview language. If you choose English, the panel wants calm, clear answers, not big words.",
    shortAnswer:
      "UPSC lets candidates choose the interview language (English, Hindi or a listed Indian language, with an interpreter for others); state PSCs set their own rules. SSC dropped interviews for non-gazetted posts in 2016. If you choose English, practise structured answers aloud. GDPI & Interview Preparation (₹4,999, 1 month) does this live; we do not teach any written exam.",
    course: { path: "/course-gdpi-preparation", name: "GDPI & Interview Preparation" },
    keywords: [
      "upsc interview in english preparation",
      "personality test english speaking practice",
      "state psc interview english",
      "government job interview english tips",
    ],
    summary:
      "Guide: English for government job interviews in India. UPSC lets candidates choose the interview language (English, Hindi or an Eighth Schedule language, with an interpreter); state PSCs set their own rules; SSC removed interviews for non-gazetted posts from 2016. If you choose English, practise calm, structured answers aloud. Learn With Smile GDPI & Interview Preparation ₹4,999 (1 month); no written-exam coaching.",
    waMessage: "Hi, I have a government job interview and want to practise speaking in English.",
    faqs: [
      {
        q: "Can I give the UPSC interview in Hindi?",
        a: "Yes. UPSC lets candidates choose the interview language: English, Hindi or a listed Indian language, with an interpreter for languages other than English and Hindi. Check the current year's notice and DAF instructions. Choose the language you can speak most calmly in.",
      },
      {
        q: "Does Learn With Smile coach government exams?",
        a: "No. We help only with speaking: interview and personality-test answers in English, if you choose English. GDPI & Interview Preparation is 1 month at ₹4,999: 4 private classes, then a batch of 6–8.",
      },
    ],
  },

  campus: {
    key: "campus",
    path: "/english-for-campus-placements-india",
    label: "Campus placements & higher studies",
    title: "English for Campus Placements | GD, HR & Admissions",
    description:
      "Group discussions, HR rounds and admission interviews test spoken English. What to practise, and which course fits: from ₹1,199/month, about 6 per batch.",
    h1: "English for campus placements and higher studies",
    eyebrow: "Students · placements / admissions",
    standfirst:
      "Group discussion, HR round, admission interview: three places where students who know the answer still lose because the words don't come out.",
    shortAnswer:
      "Placements test spoken English in group discussions, communication assessments and HR rounds; higher-studies admissions add interviews. Practise entering a GD, a 60-second introduction and 'why this course'. Intermediate English Communication (₹1,999/month) builds flow; GDPI & Interview Preparation (₹4,999, 13 classes in 4 weeks) targets the interview; Communication Fundamentals (₹1,399/month) brushes up the basics.",
    course: { path: "/course-intermediate-english", name: "Intermediate English Communication" },
    keywords: [
      "english for campus placement",
      "group discussion english tips",
      "hr round english preparation students",
      "english for admission interview india",
      "spoken english for college students online",
    ],
    summary:
      "Guide: English for campus placements and higher-studies admissions. Group discussions, communication assessments, HR rounds and admission interviews. Practise entering a GD, a 60-second introduction and 'why this course'. Learn With Smile: Communication Fundamentals ₹1,399/month, Intermediate English Communication ₹1,999/month, GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks).",
    waMessage:
      "Hi, I am a student preparing for placements / admission interviews. Which English course fits?",
    faqs: [
      {
        q: "How can college students improve English for placements?",
        a: "Speak out loud between classes, not just read: a 60-second introduction, one group-discussion point and one HR answer, said out loud and recorded. Learn With Smile courses include the Bolo app for practice between classes and a weekly teacher review; Intermediate English Communication (₹1,999/month) builds flow, GDPI & Interview Preparation (₹4,999, 1 month) targets the interview.",
      },
      {
        q: "I studied in a Hindi or Bengali school. Am I behind for placements?",
        a: "You are behind on practice, not on ability. Communication Fundamentals (₹1,399/month, 36 sessions, 3 live classes a week) brushes up the basics and gets you speaking in full sentences; the teacher can explain in Hindi or Bengali when needed.",
      },
    ],
  },
};

export const NEED_KEYS = Object.keys(NEEDS) as NeedKey[];
