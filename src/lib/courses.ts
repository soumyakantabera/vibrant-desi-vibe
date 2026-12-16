import type { CourseData } from "@/components/CoursePage";
import { IMG } from "@/lib/images";

export const COURSES: Record<string, CourseData> = {
  "communication-fundamentals": {
    slug: "communication-fundamentals",
    title: "Communication Fundamentals",
    tagline:
      "From the basics to speaking with confidence: a complete brush-up of grammar and everyday English, then speaking in every class. 3 live classes a week, 60 minutes each, about 6 learners, the same teacher. ₹1,499/month, inclusive of taxes.",
    entry:
      "Starts with a complete brush-up of the basics, so you can join with a little English. You need to read simple English.",
    category: "Speak Confidently",
    categoryColor: "brand",
    icon: "mic",
    heroImage: IMG.spokenEnglish,
    midImage: IMG.womanLaptop,
    footerImage: IMG.studentLaptop2,
    duration: "3 classes a week · 60 min each",
    durationQualifier:
      "Most learners need 4–6 months before they can talk for 2 minutes about their studies or work without stopping.",
    format: "Live batch · about 6 learners",
    price: "₹1,499/month",
    liveNote:
      "✓ Live online · ✓ Classes in English · ✓ 3 classes a week, not daily · ✓ Evening batches · ✓ About 6 in a batch · ✓ India only, fees in rupees",
    outcomes: [
      "Introduce yourself and talk about your studies or work in full sentences",
      "Describe your day, your work and your plans without losing the sentence halfway",
      "Give an opinion and a reason, out loud, in a group",
      "Ask questions and follow up in a conversation",
      "Handle a short phone call in English",
      "Stop translating in your head before every sentence",
    ],
    modules: [
      {
        title: "Introduce yourself",
        items: [
          "Name, city, studies or work, in 3–4 sentences",
          "The sentence patterns you will use every week",
          "Pronunciation of the words you say most",
          "Speaking turns with correction, every class",
        ],
      },
      {
        title: "Describe your studies or work",
        items: [
          "Present tenses through your own routine",
          "Linking words: and, but, because, so",
          "Explaining what you do, step by step",
          "Answering follow-up questions",
        ],
      },
      {
        title: "Talk about the past",
        items: [
          "Past tense through real stories: last weekend, last project",
          "Time words: yesterday, last week, ago",
          "Telling a short story in order",
          "Correcting the past-tense slips that repeat",
        ],
      },
      {
        title: "Give an opinion",
        items: [
          "I think, I feel, in my view, because",
          "Agreeing and disagreeing politely",
          "Speaking for 60 seconds on a familiar topic",
          "Listening to others and responding",
        ],
      },
      {
        title: "Ask questions",
        items: [
          "Question forms that do not sound like translation",
          "Asking for clarification at work or college",
          "Polite requests: can, could, would",
          "Keeping a conversation going",
        ],
      },
      {
        title: "Phone and video calls",
        items: [
          "Opening and closing a call",
          "Asking someone to repeat or slow down",
          "Leaving a short message",
          "A short call with correction afterwards",
        ],
      },
    ],
    faqs: [
      {
        q: "Who is Communication Fundamentals for?",
        a: "For adults in India who know some English, or learnt it at school and lost it, and want to speak it. The course starts with a complete brush-up of the basics (grammar, everyday words, sentence patterns), then you speak in every class. You need to be able to read simple English.",
      },
      {
        q: "I only know a little English. Can I join?",
        a: "Yes. Communication Fundamentals starts with a complete brush-up of the basics, so you can join with a little English. It does not start from zero: if you cannot read simple English yet, the teacher will tell you in the consultation, before you pay anything.",
      },
      {
        q: "Are the classes daily?",
        a: "No. Communication Fundamentals has 3 live classes a week, 60 minutes each. Between classes, the Bolo practice library is there whenever you want it, with a weekly teacher review.",
      },
      {
        q: "Can the teacher explain in Hindi or Bengali?",
        a: "Yes, when you are stuck. Your teacher can explain a word or a grammar point in Hindi or Bengali. Classes and speaking practice are in English.",
      },
      {
        q: "How long will it take me?",
        a: "Most learners need 4–6 months before they can talk for 2 minutes about their studies or work without stopping; starting from the basics takes longer. The next step is Intermediate English Communication, or Interactive Speaking if your grammar is already good.",
      },
      {
        q: "I am in a Basic Spoken English batch. What happens to me?",
        a: "Nothing changes for you. Basic Spoken English closed to new learners in December 2026; current Basic learners finish their batches as promised, with the same teacher, at their current fee.",
      },
      {
        q: "What if I miss a class?",
        a: "Every class is recorded and shared. A reschedule can be requested only within the same week and depends on teacher and slot availability.",
      },
    ],
    prerequisites:
      "You can read simple English. The course brushes up the basics from the start. For adults 18+.",
    support: {
      anchor: "hindi-bengali-support",
      heading: "Hindi and Bengali support",
      body: "Your teacher can explain a word or a grammar point in Hindi or Bengali when you are stuck. Classes and speaking practice are in English.",
      points: [
        "The explanation is short; then you say the sentence again in English.",
        "The level check and the voice-note review are in English.",
        "Already in a Basic Spoken English batch? You finish it as promised, with the same teacher.",
      ],
    },
    visuals: {
      classBlocks: [
        {
          label: "Speaking job",
          minutes: 60,
          detail:
            "One speaking job per class (introduce yourself, describe your work, give an opinion, a short call). Everyone speaks several times, with correction.",
          tone: "indigo",
        },
      ],
      skills: [
        { label: "Speaking", icon: "record_voice_over" },
        { label: "Listening", icon: "headset" },
        { label: "Pronunciation", icon: "mic" },
      ],
      medium: ["In English", "Hindi or Bengali help when stuck"],
      facts: ["3 classes a week, not daily", "About 6 learners", "Same teacher", "Evening batches"],
      roadmap: [
        {
          from: 1,
          to: 2,
          title: "Full sentences",
          goal: "Introduce yourself and describe your day and your work in full sentences.",
          tone: "coral",
          tracks: [
            {
              skill: "Speaking",
              items: ["Self-introduction", "Your routine", "Your studies or work"],
            },
            {
              skill: "Grammar",
              items: ["Present simple and continuous", "Sentence patterns", "Linking words"],
            },
          ],
        },
        {
          from: 3,
          to: 4,
          title: "Stories and opinions",
          goal: "Tell what happened and say what you think, with a reason.",
          tone: "indigo",
          tracks: [
            { skill: "Speaking", items: ["A short story in the past", "A 60-second opinion"] },
            { skill: "Grammar", items: ["Past tense", "Questions", "Can, could, would"] },
          ],
        },
        {
          from: 5,
          to: 6,
          title: "Two minutes without stopping",
          goal: "Talk for 2 minutes about your studies or work, and handle a short call.",
          tone: "brand",
          tracks: [
            {
              skill: "Speaking",
              items: ["Two-minute talk", "Phone and video calls", "Follow-up questions"],
            },
          ],
        },
      ],
      roadmapNote:
        "Topics come back every few weeks, harder each time, so you keep what you learn. Most learners need 4–6 months.",
    },
    metaDescription:
      "From the basics to speaking with confidence: a complete brush-up, then speaking in every class. Live online, 3 classes a week, about 6 learners, the same teacher.",
  },
  "intermediate-english": {
    slug: "intermediate-english",
    title: "Intermediate English Communication",
    tagline:
      "Speaking, listening, reading, writing and grammar, towards upper intermediate. 2 live classes a week, 90 minutes each: 30 minutes of grammar, then an hour of using it. About 6 learners, ₹1,999/month, inclusive of taxes. For adults at around B1 whose English works but is not yet accurate.",
    category: "Speak Confidently",
    categoryColor: "brand",
    icon: "trend",
    heroImage: IMG.speaking,
    midImage: IMG.girlReading,
    footerImage: IMG.teacherWoman,
    duration: "2 classes a week · 90 min each",
    durationQualifier: "Most learners need 8–12 months to move from B1 to upper intermediate.",
    format: "Live batch · about 6 learners",
    price: "₹1,999/month",
    liveNote:
      "✓ Live online · ✓ In English · ✓ 30 min grammar + 1 hr communication · ✓ Evening batches · ✓ About 6 in a batch · ✓ India only, fees in rupees",
    prerequisites:
      "You already talk about familiar topics in English, with errors (around CEFR B1). If you cannot yet talk about familiar topics, start with Communication Fundamentals.",
    outcomes: [
      "Use all 8 parts of speech, tenses and articles correctly while you talk",
      "Speak for 60–90 seconds on a random topic with fewer fillers (um, ah, like)",
      "Link ideas with connectors and modals instead of short broken sentences",
      "Follow podcasts, news clips and simplified TED-style talks, then discuss them",
      "Agree, disagree and interrupt politely in a debate or decision meeting",
      "Give a 2–3 minute presentation and handle the Q&A",
      "Write clear workplace emails, updates and follow-ups in the right tone",
      "Say no, ask for more time and give feedback politely at work",
    ],
    modules: [
      {
        title: "Grammar Foundation",
        items: [
          "Parts of speech: all 8",
          "Tenses & articles",
          "Subject-verb agreement",
          "Wh- and Yes/No questions",
        ],
      },
      {
        title: "Sound & Fluency Drills",
        items: [
          "The LSRW communication loop: listen, speak, read, write",
          "Vowels, consonants and word stress",
          "Timed speaking challenges: 60–90 seconds on random topics",
          "Fluency drills that cut fillers: um, ah, like",
        ],
      },
      {
        title: "Expanding & Connecting",
        items: [
          "Connectors & modals",
          "Declining invitations & summarising points",
          "Describing experiences",
          "Negotiation skills",
        ],
      },
      {
        title: "Listening to Real English",
        items: [
          "Simplified TED-style talks",
          "Podcasts and news clips",
          "Comprehension tasks after every clip",
          "Discussion on what you heard",
        ],
      },
      {
        title: "Fluency & Confidence",
        items: [
          "Conditionals: zero, first, second",
          "Debates, discussion, problem-solving and decision-making language",
          "Agreeing, disagreeing and interrupting politely",
          "2–3 minute presentations + Q&A, situational role-play, storytelling",
        ],
      },
      {
        title: "Vocabulary & Practice",
        items: [
          "News & current events, work & career",
          "Idioms, collocations, phrasal verbs",
          "Daily recordings and shadow speaking",
          "Flashcards and podcasts between classes",
        ],
      },
      {
        title: "Workplace Messages & Emails",
        items: [
          "Clear subject lines and action requests",
          "Formal, neutral and friendly tone",
          "Updates, follow-ups and escalation messages",
          "Common Indian-English phrases: when to keep or replace them",
        ],
      },
      {
        title: "Professional Tone at Work",
        items: [
          "Polite disagreement with colleagues and seniors",
          "Saying no or requesting more time",
          "Giving and receiving practical feedback",
          "Grammar that makes a message sound sure, not rude",
        ],
      },
    ],
    visuals: {
      classBlocks: [
        {
          label: "Grammar",
          minutes: 30,
          detail:
            "Parts of speech, tenses, agreement, connectors, modals, conditionals: one structure per class, used in a sentence before the block ends.",
          tone: "coral",
        },
        {
          label: "Communication",
          minutes: 60,
          detail:
            "Speaking, writing, active listening and reading. The grammar from the first half goes straight into a timed turn, a role-play or a discussion.",
          tone: "indigo",
        },
      ],
      skills: [
        { label: "Speaking", icon: "record_voice_over" },
        { label: "Writing", icon: "clipboard" },
        { label: "Active listening", icon: "headset" },
        { label: "Reading", icon: "book" },
      ],
      medium: ["In English"],
      facts: [
        "2 classes a week, not daily",
        "About 6 learners",
        "Continuous course",
        "Evening batches",
      ],
      roadmap: [
        {
          from: 1,
          to: 2,
          title: "Foundation",
          goal: "Fix the grammar under your sentences and train the mouth to say them cleanly.",
          tone: "coral",
          tracks: [
            {
              skill: "Grammar",
              items: [
                "Parts of speech: all 8",
                "Tenses & articles",
                "Subject-verb agreement",
                "Wh- and Yes/No questions",
              ],
            },
            {
              skill: "Speaking",
              items: [
                "LSRW communication loop",
                "Timed speaking challenges (60–90 seconds, random topics)",
                "Fluency drills that cut fillers (um, ah, like)",
              ],
            },
            { skill: "Pronunciation", items: ["Vowels, consonants & word stress"] },
          ],
        },
        {
          from: 3,
          to: 3,
          title: "Expanding & Connecting",
          goal: "Join short sentences into connected speech, and understand real English at real speed.",
          tone: "brand",
          tracks: [
            { skill: "Grammar", items: ["Connectors & modals"] },
            {
              skill: "Speaking",
              items: [
                "Declining invitations & summarising points",
                "Describing experiences",
                "Negotiation skills",
              ],
            },
            {
              skill: "Listening",
              items: [
                "Authentic material (simplified TED-style talks, podcasts, news clips) with comprehension and discussion tasks",
              ],
            },
          ],
        },
        {
          from: 4,
          to: 4,
          title: "Fluency & Confidence",
          goal: "Think, argue, present and tell a story in English without rehearsing it first.",
          tone: "indigo",
          tracks: [
            { skill: "Grammar", items: ["Conditionals: zero, first, second"] },
            {
              skill: "Speaking",
              items: [
                "Debates, discussion & problem-solving",
                "Decision-making language: agreeing, disagreeing, interrupting politely",
                "Situational role-play",
                "Storytelling with emotion, detail and natural sequencing",
              ],
            },
            { skill: "Presentation", items: ["2–3 minute presentations + Q&A"] },
            {
              skill: "Workplace writing",
              items: ["Emails, updates and follow-ups", "Polite no, feedback and asking for time"],
            },
          ],
        },
      ],
      roadmapNote:
        "Month spans are the plan for a typical batch. The course is extendable: if a phase needs longer, your teacher holds it, and the extension is confirmed in writing on WhatsApp.",
      vocabulary: [
        "News & current events",
        "Work & career",
        "Idioms",
        "Collocations",
        "Phrasal verbs",
      ],
      practice: [
        "Role-plays",
        "Storytelling",
        "Daily recordings",
        "Shadow speaking",
        "Flashcards",
        "Podcasts",
      ],
    },
    faqs: [
      {
        q: "Does Intermediate cover business emails and workplace English?",
        a: "Yes. Intermediate English Communication (₹1,999/month, inclusive of taxes, 2 live classes a week) covers workplace emails, updates and follow-ups, professional tone, polite disagreement and saying no: with the grammar that makes them sound right. For meetings, client calls, stand-ups and presentations under pressure, take Interactive Speaking (₹1,599/month, 2 live classes a week).",
      },
      {
        q: "Should I take Intermediate or Communication Fundamentals?",
        a: "One test: can you talk for a minute about your studies or work, even with errors? If yes, and the problem is wrong tenses, broken flow and fillers, take Intermediate English Communication (₹1,999/month). If you understand English but freeze and lose the sentence halfway, start with Communication Fundamentals (₹1,499/month, 3 live classes a week). The 1-minute self-check and the live course consultation decide it.",
      },
      {
        q: "How is Intermediate different from Interactive Speaking?",
        a: "Intermediate keeps a 30-minute grammar block in every class and covers all four skills: speaking, writing, active listening and reading. Interactive Speaking (₹1,599/month) has no grammar block: it is 90 minutes of speaking reps for people whose grammar is fine and who freeze anyway.",
      },
      {
        q: "What happens in one class?",
        a: "90 minutes, live, about 6 learners. The first 30 minutes are grammar: one structure, used in a sentence. The next hour is communication: timed turns, role-plays, listening tasks, discussion and short writing, using what you just learned.",
      },
      {
        q: "Is the class taught in Hindi?",
        a: "No. Intermediate English Communication is taught in English, because at this level hearing English is part of the training. Explanations in Hindi or Bengali are part of Communication Fundamentals only.",
      },
      {
        q: "How long will it take me?",
        a: "Most learners need 8–12 months of classes and practice to move from B1 to upper intermediate. The course is continuous and billed one month at a time, so you stay as long as you need.",
      },
      {
        q: "What if I miss a class?",
        a: "Every class is recorded and shared. A reschedule can be requested only within the same week and depends on teacher and slot availability.",
      },
    ],
    metaDescription:
      "Speaking, listening, reading, writing and grammar for adults at around B1. Live online, 2 classes a week, small batches.",
  },
  "interactive-speaking": {
    slug: "interactive-speaking",
    title: "Interactive Speaking",
    tagline:
      "Live speaking under pressure: group discussions, interviews, meetings, client calls and presentations. 2 live classes a week, 90 minutes each, about 6 learners, ₹1,599/month, inclusive of taxes. For learners whose grammar is fine but who freeze in real time.",
    category: "Speak Confidently",
    categoryColor: "brand",
    icon: "headset",
    heroImage: IMG.interactiveSpeaking,
    midImage: IMG.girlReading,
    footerImage: IMG.groupClass,
    duration: "2 classes a week · 90 min each",
    durationQualifier: "Most learners notice a real difference in 3–6 months.",
    format: "Live batch · about 6 learners",
    price: "₹1,599/month",
    liveNote:
      "✓ Live online · ✓ In English · ✓ Meetings, client calls & interview rounds · ✓ Evening batches · ✓ About 6 in a batch · ✓ India only, fees in rupees",
    outcomes: [
      "Speak for 2 minutes on any topic",
      "Lead group conversations",
      "Tell stories that hold attention",
      "Answer 'tell me about yourself' without freezing",
      "Practise HR and STAR answers out loud",
      "Think in English, not translate",
      "Give a clear status update in a standup or team meeting",
      "Handle client calls, questions and misunderstandings calmly",
      "Present an idea with a clear beginning, middle and action",
    ],
    modules: [
      {
        title: "Warm-Ups & Word Games",
        items: [
          "Tongue twisters",
          "1-min just-a-minute",
          "Word association",
          "Picture description",
        ],
      },
      {
        title: "Story Telling",
        items: [
          "The 4-part story formula",
          "Personal anecdotes",
          "Adding humour",
          "Voice modulation",
        ],
      },
      {
        title: "Debates & Discussions",
        items: [
          "For & against structure",
          "Active listening",
          "Polite disagreement",
          "Closing arguments",
        ],
      },
      {
        title: "Role-Plays",
        items: ["Travel & hotel", "Customer service", "Doctor & patient", "Job networking events"],
      },
      {
        title: "Meetings, Updates & Client Calls",
        items: [
          "Joining, opening and closing a discussion",
          "Giving a short status update",
          "Clarifying requirements and checking understanding",
          "Handling an unexpected question without freezing",
        ],
      },
      {
        title: "Presentations & Explaining Work",
        items: [
          "Explaining a process in simple English",
          "Structuring a recommendation or proposal",
          "Voice, pace and signposting",
          "Responding to Q&A and saying when you need to check",
        ],
      },
      {
        title: "Interview rounds",
        items: [
          "90-second pitch, live, on the mic",
          "HR: why this company, why you",
          "STAR stories for conflict, failure, leadership",
          "Read the interviewer, then answer",
        ],
      },
    ],
    testimonials: [
      {
        quote:
          "SQL was easy. The Monday standup was not. I speak the dashboard now: no translating in my head.",
        name: "Ananya Iyer",
        detail: "Interactive Speaking · Data Analyst, Bengaluru",
        waMessage:
          "Hi, I saw Ananya's story and I'd like to join a course consultation for Interactive Speaking.",
      },
    ],
    faqs: [
      {
        q: "Is this a Business English course?",
        a: "It covers the speaking side of Business English. Interactive Speaking (₹1,599/month, inclusive of taxes, 2 live classes a week, about 6 learners) includes team meetings, status updates, client calls, clarifying requirements and presentations with Q&A, as live role-plays. Workplace emails and professional tone are in Intermediate English Communication (₹1,999/month).",
      },
      {
        q: "Do you cover job interviews?",
        a: "Yes. Interactive Speaking includes live interview rounds: the 90-second pitch, HR questions and STAR answers, in a batch of about 6. If the interview is the only gap and you already talk, take GDPI & Interview Preparation: 13 classes in 4 weeks, ₹4,999.",
      },
      {
        q: "Are the classes daily?",
        a: "No. Interactive Speaking has 2 live classes a week, 90 minutes each. Between classes, the Bolo practice library is there whenever you want it, with a weekly teacher review. Before an interview, GDPI & Interview Preparation runs 13 classes in 4 weeks.",
      },
    ],
    visuals: {
      classBlocks: [
        {
          label: "Communication",
          minutes: 90,
          detail:
            "The whole class is speaking reps: no grammar lecture. Reading, public speaking and listening, with you on the mic every block.",
          tone: "indigo",
        },
      ],
      skills: [
        { label: "Reading", icon: "book" },
        { label: "Public speaking", icon: "present_to_all" },
        { label: "Listening", icon: "headset" },
      ],
      medium: ["In English"],
      facts: ["2 classes a week, not daily", "About 6 learners", "Evening batches"],
      roadmap: [
        {
          from: 1,
          to: 1,
          title: "Confident Conversations",
          goal: "Start talking before the inner editor stops you.",
          tone: "indigo",
          tracks: [
            {
              skill: "Speaking",
              items: [
                "Icebreakers & small talk",
                "Overcoming hesitation",
                "Daily speaking routine",
              ],
            },
            { skill: "Listening", items: ["Active listening"] },
            { skill: "Pronunciation", items: ["Pronunciation & rhythm"] },
          ],
        },
        {
          from: 2,
          to: 2,
          title: "Expanding Expression",
          goal: "Hold an opinion, tell a story and keep the floor in a group.",
          tone: "coral",
          tracks: [
            {
              skill: "Speaking",
              items: [
                "Opinions & polite debate",
                "Group discussions",
                "Handling interruptions",
                "Team meetings & status updates",
              ],
            },
            { skill: "Storytelling", items: ["Storytelling techniques"] },
            { skill: "Vocabulary", items: ["Idioms & role-plays"] },
          ],
        },
        {
          from: 3,
          to: 3,
          title: "Spontaneous Speaking",
          goal: "Speak with no preparation: to a room, a stranger or an interviewer.",
          tone: "brand",
          tracks: [
            {
              skill: "Speaking",
              items: [
                "Impromptu speaking",
                "Thinking on your feet",
                "Networking simulations",
                "Client calls & clarifying requirements",
              ],
            },
            { skill: "Public speaking", items: ["Public speaking basics", "Final presentation"] },
            { skill: "Interview", items: ["90-second pitch, HR and STAR answers out loud"] },
          ],
        },
      ],
    },
    metaDescription:
      "For learners whose grammar is fine but who freeze under pressure: group discussions, interviews, meetings. Live online, 2 classes a week.",
  },
};
