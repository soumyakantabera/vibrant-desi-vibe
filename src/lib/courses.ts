import type { CourseData } from "@/components/CoursePage";
import { BASIC_COURSE } from "@/lib/basic-course";
import { IMG } from "@/lib/images";

export const COURSES: Record<string, CourseData> = {
  "spoken-english": BASIC_COURSE,
  "communication-fundamentals": {
    slug: "communication-fundamentals",
    title: "Communication Fundamentals",
    tagline:
      "Brush up the basics, then speak in every class: a complete brush-up of grammar and everyday English, with speaking turns from the first class. 3 live classes a week, 70 minutes each: 36 live sessions in 3 months. About 6 learners, the same teacher. ₹1,399/month, inclusive of taxes.",
    entry:
      "For learners who understand English but cannot speak it yet. You need to read simple English. If you cannot yet, start with Basic Spoken English.",
    category: "Speak Confidently",
    categoryColor: "brand",
    icon: "mic",
    heroImage: IMG.spokenEnglish,
    midImage: IMG.womanLaptop,
    footerImage: IMG.studentLaptop2,
    duration: "36 sessions · 3 a week · 70 min each",
    durationQualifier:
      "A 3-month course of 36 live sessions: 3 live classes a week of 70 minutes. Extendable if you need more time.",
    format: "Live batch · about 6 learners",
    price: "₹1,399/month",
    liveNote:
      "✓ Live online · ✓ Classes in English · ✓ 36 sessions, 3 a week · ✓ Evening batches · ✓ About 6 in a batch · ✓ India only, fees in rupees",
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
        title: "Module 1 · Build the Base",
        items: [
          "To be: am, is, are",
          "Sentence building",
          "Nouns & articles",
          "Pronouns & possessives",
          "This, that, these, those",
          "Formal vs. informal greetings",
        ],
      },
      {
        title: "Module 2 · Daily Life English",
        items: [
          "Present simple tense",
          "Verbs: go, have, do",
          "Always, usually, never",
          "Prepositions: in, on, at",
          "Common phrasal verbs",
          "Meetings: simple phrases & updates",
        ],
      },
      {
        title: "Module 3 · Real Conversations",
        items: [
          "Family, friends & home",
          "Shopping & prices",
          "Asking directions",
          "Requests: can, could",
          "Weather & feelings",
          "Phone etiquette",
          "Interview: tell me about yourself",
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
    ],
    faqs: [
      {
        q: "How often are the classes?",
        a: "3 live classes a week of 70 minutes, 36 sessions in the 3-month course, not daily, in a batch of about 6 learners with the same teacher. The days can change from week to week, and the week's schedule comes on WhatsApp. Between classes you practise with the Bolo app whenever you like.",
      },
      {
        q: "Who is Communication Fundamentals for?",
        a: "For learners in India who know some English, or learnt it at school and lost it, and want to speak it. The course starts with a complete brush-up of the basics (grammar, everyday words, sentence patterns), then you speak in every class. You need to be able to read simple English.",
      },
      {
        q: "I only know a little English. Can I join?",
        a: "If you read simple English and understand it when you hear it, yes. If you cannot make simple sentences yet, start with Basic Spoken English: ₹1,199/month, 3 classes a week of 70 minutes, explained in Hindi or Bengali.",
      },
      {
        q: "I understand English but cannot speak it. Which course should I take?",
        a: "If you stop after a sentence or two, or translate in your head first, take Communication Fundamentals (₹1,399/month, 36 sessions in 3 months). If you can talk for a minute but repeat grammar mistakes, take Intermediate English Communication (₹1,999/month). If your grammar is fine and you only freeze in interviews or meetings, take Interactive Speaking (₹1,599/month). A teacher hears you before you pay and tells you which one fits.",
      },
      {
        q: "Can the teacher explain in Hindi or Bengali?",
        a: "Yes, when you are stuck. Your teacher can explain a word or a grammar point in Hindi or Bengali. Classes and speaking practice are in English.",
      },
      {
        q: "How long will it take me?",
        a: "Communication Fundamentals is a 3-month course of 36 live sessions: Build the Base, Daily Life English, then Real Conversations. If you need more time, you extend it month by month. The next step is Intermediate English Communication, or Interactive Speaking if your grammar is already good.",
      },
      {
        q: "I used an English speaking app. Can I still join?",
        a: "Yes. The words and listening you gained will help. An app waits for you, but in class about 6 people hear you and reply, and a teacher corrects the sentence. If you still lose the sentence halfway, Communication Fundamentals fits. If you can already hold a conversation, the teacher may suggest Interactive Speaking.",
      },
    ],
    prerequisites:
      "You can read simple English and understand it when you hear it. For learners 16+.",
    support: {
      anchor: "hindi-bengali-support",
      heading: "Hindi and Bengali support",
      body: "Your teacher can explain a word or a grammar point in Hindi or Bengali when you are stuck. Classes and speaking practice are in English.",
      points: [
        "The explanation is short; then you say the sentence again in English.",
        "The level check and the voice-note review are in English.",
        "Want the whole class explained in Hindi or Bengali? Take Basic Spoken English.",
      ],
    },
    visuals: {
      classBlocks: [
        {
          label: "Basics brush-up + speaking",
          minutes: 70,
          detail:
            "Every class starts with a basics brush-up, then speaking: reading, speaking and listening. Everyone speaks several times, with correction.",
          tone: "indigo",
        },
      ],
      skills: [
        { label: "Reading", icon: "book" },
        { label: "Speaking", icon: "record_voice_over" },
        { label: "Listening", icon: "headset" },
      ],
      medium: ["In English", "Hindi or Bengali help when stuck"],
      facts: [
        "36 sessions in 3 months, extendable",
        "3 classes a week",
        "About 6 learners",
        "Same teacher",
      ],
      roadmap: [
        {
          from: 1,
          to: 1,
          title: "Build the Base",
          goal: "Build correct sentences about yourself and the people and things around you.",
          tone: "coral",
          tracks: [
            {
              skill: "Grammar",
              items: [
                "To be: am, is, are",
                "Sentence building",
                "Nouns & articles",
                "Pronouns & possessives",
                "This, that, these, those",
              ],
            },
            { skill: "Speaking", items: ["Formal vs. informal greetings"] },
          ],
        },
        {
          from: 2,
          to: 2,
          title: "Daily Life English",
          goal: "Talk about your routine, your day and your work in simple, correct English.",
          tone: "indigo",
          tracks: [
            {
              skill: "Grammar",
              items: [
                "Present simple tense",
                "Verbs: go, have, do",
                "Always, usually, never",
                "Prepositions: in, on, at",
                "Common phrasal verbs",
              ],
            },
            { skill: "Speaking", items: ["Meetings: simple phrases & updates"] },
          ],
        },
        {
          from: 3,
          to: 3,
          title: "Real Conversations",
          goal: "Handle the everyday conversations: at home, in a shop, on the phone, in an interview.",
          tone: "brand",
          tracks: [
            {
              skill: "Speaking",
              items: [
                "Family, friends & home",
                "Shopping & prices",
                "Asking directions",
                "Requests: can, could",
                "Weather & feelings",
                "Phone etiquette",
                "Interview: tell me about yourself",
              ],
            },
          ],
        },
      ],
      roadmapNote:
        "A 3-month course of 36 live sessions, one module a month. Every class is a basics brush-up, then speaking. The course is extendable: if you need more time, you extend month by month.",
    },
    metaDescription:
      "Brush up the basics, then speak in every class. 36 live online sessions in 3 months, 3 a week, about 6 learners.",
  },
  "intermediate-english": {
    slug: "intermediate-english",
    title: "Intermediate English Communication",
    tagline:
      "Speaking, listening, reading, writing and grammar, towards upper intermediate. 3 live classes a week, 70 minutes each, 48 sessions in 4 months: 20 minutes of grammar, then 50 minutes of using it. About 6 learners, ₹1,999/month, inclusive of taxes. For learners at around B1 whose English works but is not yet accurate.",
    category: "Speak Confidently",
    categoryColor: "brand",
    icon: "trend",
    heroImage: IMG.speaking,
    midImage: IMG.girlReading,
    footerImage: IMG.teacherWoman,
    duration: "48 sessions · 3 a week · 70 min each",
    durationQualifier:
      "A 4-month course of 48 live sessions: 3 live classes a week of 70 minutes. Extendable if you need more time.",
    format: "Live batch · about 6 learners",
    price: "₹1,999/month",
    liveNote:
      "✓ Live online · ✓ In English · ✓ 20 min grammar + 50 min communication · ✓ Evening batches · ✓ About 6 in a batch · ✓ India only, fees in rupees",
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
          "Recordings and shadow speaking between classes",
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
          minutes: 20,
          detail:
            "Parts of speech, tenses, agreement, connectors, modals, conditionals: one structure per class, used in a sentence before the block ends.",
          tone: "coral",
        },
        {
          label: "Communication",
          minutes: 50,
          detail:
            "Speaking, writing, active listening and reading. The grammar from the first block goes straight into a timed turn, a role-play or a discussion.",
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
        "48 sessions in 4 months, extendable",
        "3 classes a week",
        "About 6 learners",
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
        "Recordings between classes",
        "Shadow speaking",
        "Flashcards",
        "Podcasts",
      ],
    },
    faqs: [
      {
        q: "How often are the classes?",
        a: "3 live classes a week of 70 minutes, 48 sessions in the 4-month course, not daily, in a batch of about 6 learners with the same teacher. The days can change from week to week, and the week's schedule comes on WhatsApp. Between classes you practise with the Bolo app whenever you like.",
      },
      {
        q: "Does Intermediate cover business emails and workplace English?",
        a: "Yes. Intermediate English Communication (₹1,999/month, inclusive of taxes, 3 live classes a week) covers workplace emails, updates and follow-ups, professional tone, polite disagreement and saying no: with the grammar that makes them sound right. For meetings, client calls, stand-ups and presentations under pressure, take Interactive Speaking (₹1,599/month, 3 live classes a week).",
      },
      {
        q: "Should I take Intermediate or Communication Fundamentals?",
        a: "Take Intermediate if you can talk for a minute about your studies or work, even with errors. If the problem is wrong tenses, broken flow and fillers, Intermediate English Communication fixes it. If you are still building simple sentences, start with Communication Fundamentals (3 live classes a week). The 1-minute self-check and the live course consultation decide it.",
      },
      {
        q: "How is Intermediate different from Interactive Speaking?",
        a: "Intermediate keeps a 20-minute grammar block in every class and covers all four skills: speaking, writing, active listening and reading. Interactive Speaking (₹1,599/month) has no grammar block: it is 70 minutes of speaking reps for people whose grammar is fine and who freeze anyway.",
      },
      {
        q: "Is this an advanced spoken English course?",
        a: "No, it is an intermediate course, for people at around B1. Level names differ between institutes, so go by what you can do. You should already be able to talk about your work, with mistakes. If your grammar mostly holds and you only freeze in front of people, Interactive Speaking fits better. If you already speak easily in meetings and want finer style or a certificate, a specialist tutor or an exam board is the better choice.",
      },
      {
        q: "How do I stop making the same grammar mistakes when I speak?",
        a: "Find the few mistakes you repeat, learn the correct pattern, and use it while talking about your own work, with someone who hears the slip. That is how each class here is built: 20 minutes on one grammar point, then 50 minutes of using it in speech and writing. The same point comes back in later classes.",
      },
      {
        q: "How long will it take me?",
        a: "Intermediate English Communication is a 4-month course of 48 live sessions: Foundation, Expanding & Connecting, then Fluency & Confidence. It is billed one month at a time, and if you need more time, you extend it month by month.",
      },
      {
        q: "I work full time. How much time does this course need?",
        a: "3.5 live hours a week: 3 classes of 70 minutes. Practice in the Bolo app between classes is up to you. Tell us your shift and free evenings on WhatsApp before you pay, and a teacher checks which batch fits.",
      },
    ],
    metaDescription:
      "Speaking, listening, reading, writing and grammar for learners at around B1. Live online, 3 classes a week, small batches.",
  },
  "interactive-speaking": {
    slug: "interactive-speaking",
    title: "Interactive Speaking",
    tagline:
      "Live speaking under pressure: group discussions, interviews, meetings, client calls and presentations. 3 live classes a week, 70 minutes each, 36 sessions in 3 months, about 6 learners, ₹1,599/month, inclusive of taxes. For learners whose grammar is fine but who freeze in real time.",
    category: "Speak Confidently",
    categoryColor: "brand",
    icon: "headset",
    heroImage: IMG.interactiveSpeaking,
    midImage: IMG.girlReading,
    footerImage: IMG.groupClass,
    duration: "36 sessions · 3 a week · 70 min each",
    durationQualifier:
      "A 3-month course of 36 live sessions: 3 live classes a week of 70 minutes. Extendable if you need more time.",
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
        title: "Month 1 · Confident Conversations",
        items: [
          "Icebreakers & small talk",
          "Active listening",
          "Pronunciation & rhythm",
          "Overcoming hesitation",
          "A speaking routine between classes",
          "Formal introductions at work",
        ],
      },
      {
        title: "Month 2 · Expanding Expression",
        items: [
          "Opinions & polite debate",
          "Group discussions",
          "Storytelling techniques",
          "Idioms & role-plays",
          "Handling interruptions",
          "Team meetings & status updates",
        ],
      },
      {
        title: "Month 3 · Spontaneous Speaking",
        items: [
          "Impromptu speaking",
          "Public speaking basics",
          "Thinking on your feet",
          "Networking simulations",
          "Final presentation",
        ],
      },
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
    faqs: [
      {
        q: "How often are the classes?",
        a: "3 live classes a week of 70 minutes, 36 sessions in the 3-month course, not daily, in a batch of about 6 learners with the same teacher. The days can change from week to week, and the week's schedule comes on WhatsApp. Between classes you practise with the Bolo app whenever you like.",
      },
      {
        q: "Is this a Business English course?",
        a: "It covers the speaking side of Business English. Interactive Speaking (₹1,599/month, inclusive of taxes, 3 live classes a week, about 6 learners) includes team meetings, status updates, client calls, clarifying requirements and presentations with Q&A, as live role-plays. Workplace emails and professional tone are in Intermediate English Communication (₹1,999/month).",
      },
      {
        q: "Do you cover job interviews?",
        a: "Yes. Interactive Speaking includes live interview rounds: the 90-second pitch, HR questions and STAR answers, in a batch of about 6. If the interview is the only gap and you already talk, take GDPI & Interview Preparation: 13 classes in 4 weeks, ₹4,999.",
      },
      {
        q: "Is a small group better than a one-to-one tutor for speaking in meetings?",
        a: "It depends on what you need. A one-to-one tutor gives you more speaking time. In our batch of about 6 you speak for about 8 to 10 minutes in each hour, but in front of people who interrupt, disagree and ask questions, as in a real meeting. If you want only private classes, choose a one-to-one provider.",
      },
      {
        q: "How long is the course?",
        a: "Interactive Speaking is a 3-month course of 36 live sessions, one theme a month: Confident Conversations, Expanding Expression, then Spontaneous Speaking, ending with a final presentation. If you need more time, you extend it month by month. Progress depends on coming to all three classes and speaking between them, so we do not promise a date.",
      },
      {
        q: "How is this different from practising with an AI speaking app?",
        a: "An app gives you unlimited practice alone, and that is useful. In Interactive Speaking about 6 people interrupt, disagree and ask follow-up questions, as in a real meeting, and a teacher notices when you freeze and why. Many learners can use both.",
      },
    ],
    visuals: {
      classBlocks: [
        {
          label: "Communication",
          minutes: 70,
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
      facts: [
        "36 sessions in 3 months, extendable",
        "3 classes a week",
        "About 6 learners",
        "Evening batches",
      ],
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
                "A speaking routine between classes",
                "Formal introductions at work",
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
      "For learners whose grammar is fine but who freeze under pressure: group discussions, interviews, meetings. Live online, 3 classes a week.",
  },
};
