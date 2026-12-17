import type { ArticleBody } from "@/content/blog/blocks";
import { IMG } from "@/lib/images";
import { RATING } from "@/lib/rating";

export type GuideView = {
  path: string;
  eyebrow: string;
  breadcrumb: string;
  h1: string;
  h1Accent: string;
  standfirst: string;
  shortAnswer: string;
  image: string;
  alt: string;
  waMessage: string;
  ctaTitle: string;
  ctaBody: string;
  faqTitle: string;
  body: ArticleBody;
};

export const NEW_GUIDE_VIEWS: Record<string, GuideView> = {
  "/spoken-english-for-beginners-india": {
    path: "/spoken-english-for-beginners-india",
    eyebrow: "Brush up the basics",
    breadcrumb: "Spoken English for beginners",
    h1: "Spoken English for beginners in India",
    h1Accent: "Not from zero: full sentences",
    standfirst:
      "You understand more than you can say. Brush up the basics, then build full sentences. Communication Fundamentals: 3 live classes a week, about 6 learners, ₹1,499/month.",
    shortAnswer:
      "If you understand English but cannot yet finish a sentence out loud, start with Communication Fundamentals: a brush-up of the basics, then full sentences about your work or studies. 3 × 60-minute live classes a week, about 6 learners, ₹1,499/month inclusive of taxes. Most learners stay 4–6 months.",
    image: IMG.spokenEnglish,
    alt: "Adult learner practising spoken English in a small live online class",
    waMessage:
      "Hi, I understand English but struggle to speak. I'd like a course consultation for Communication Fundamentals.",
    ctaTitle: "Not sure where you start?",
    ctaBody:
      "Take the short level check. A teacher hears your English and tells you if Fundamentals fits, or if Interactive Speaking would suit you better.",
    faqTitle: "Starting spoken English: questions",
    body: [
      {
        t: "p",
        text: "Most adults who search for \u201cspoken English for beginners\u201d are not starting from zero. They studied English at school, read it at work, follow a film with subtitles, and still **cannot finish a sentence out loud**. They freeze in an interview, a phone call or a two-minute turn. That is [Communication Fundamentals](/course-communication-fundamentals). If you already have the words and freeze anyway, go to [Interactive Speaking](/interactive-english-class-hesitation). If a form asks for a band, sit IELTS with the test board: we do not sell that paper.",
      },
      { t: "h2", text: "What Fundamentals covers" },
      {
        t: "ol",
        items: [
          "**A brush-up of the basics.** Tenses, questions, articles and the sounds that trip Indian speakers (v/w, t/d, ending sounds). Fast for what you know, slower for what you never learned.",
          "**Sentences you can reuse.** Introduce yourself, explain your work or studies, ask for help, disagree politely.",
          "**Full sentences under a little pressure.** Speak for two minutes about your day, your job or your plans, with the same teacher hearing the same error every week.",
        ],
      },
      {
        t: "p",
        text: "The finish line is speaking in full sentences about your work or studies, not a client deck and not Band 7. Those come later, in [Intermediate English Communication](/course-intermediate-english) or [Interactive Speaking](/course-interactive-speaking). Time ranges: [how long spoken English takes](/how-long-to-learn-spoken-english).",
      },
      { t: "h2", text: "How the course runs" },
      {
        t: "table",
        head: ["What", "Communication Fundamentals"],
        rows: [
          ["Classes", "3 live classes a week, 60 minutes each"],
          ["Batch", "About 6 learners, the same named teacher"],
          ["Fee", "₹1,499/month, inclusive of taxes, paid one month at a time"],
          ["How long", "Most learners stay 4–6 months, then move to Intermediate"],
          ["Who", "Adults 18+ in India who understand English but struggle to speak it"],
        ],
      },
      { t: "h2", text: "Why apps and 30-student rooms do not fix this" },
      {
        t: "table",
        head: ["Format", "What you actually get"],
        rows: [
          [
            "1:1 app (EngVarta, Cambly)",
            "Minutes, no course map. Little to practise if you cannot yet build the sentence.",
          ],
          ["25–40 student classroom", "1–2 minutes a week. Silence looks like attending."],
          [
            "Recorded video / AI chat",
            "You talk to a screen that does not remember last Tuesday's v/w.",
          ],
          [
            "Learn With Smile, ~6 learners",
            "8–10 minutes an hour, a named teacher, ₹1,499/mo inclusive of taxes.",
          ],
        ],
      },
      { t: "h2", text: "Hindi and Bengali support" },
      {
        t: "p",
        text: "School medium decided how much English you heard between 6 and 16. It did not decide whether you can run a conversation at 28. Many of our learners went to Hindi or Bengali medium schools. The class is in English; when a concept stalls, the teacher can explain it in Hindi or Bengali, then you go straight back to English. That support is part of Communication Fundamentals, not a separate course.",
      },
      { t: "h2", text: "What we will not promise" },
      {
        t: "ul",
        items: [
          "No certificate. Indian interviews hear you. Visas read an exam-board score.",
          "No 30-day fluency.",
          "No job or salary outcome. Clearer speech removes one barrier. It is not a placement cell.",
        ],
      },
      { t: "h2", text: "Your first sentences" },
      {
        t: "example",
        label: "Weeks 1–2: sentences you will use immediately",
        lines: [
          "My name is … I live in … I work as … / I study …",
          "Could you say that again, please?",
          "Let me explain what I do in my job.",
          "Sorry, I didn't follow. Could you speak a little slower?",
          "Can I call you back in ten minutes?",
        ],
      },
      { t: "h2", text: "If you want to start on your own" },
      {
        t: "ul",
        items: [
          "**Vocabulary apps** are fine for a word habit in the first month.",
          "**YouTube teachers in Hindi or Bengali** explain basic grammar well, at no cost.",
          "**AI voice chat** lets you say your first sentences to something that answers back.",
          "**Move to a live class** when you can read simple sentences but cannot say them without notes: that gap needs someone to hear you and correct you.",
        ],
      },
      {
        t: "cta",
        course: "/course-communication-fundamentals",
      },
    ],
  },
  "/intermediate-spoken-english-course-india": {
    path: "/intermediate-spoken-english-course-india",
    eyebrow: "Intermediate",
    breadcrumb: "Intermediate spoken English",
    h1: "Intermediate spoken English in India",
    h1Accent: "From basic sentences to fluent talk",
    standfirst:
      "You can say the sentence. It just comes out with the wrong tense, three ums and no link to the next idea. That is intermediate, and it is a different problem from not having the sentences yet.",
    shortAnswer:
      "If simple sentences work but accuracy and flow do not, you need grammar and speaking in the same class, not a basics course, not a speaking club. Our Intermediate English Communication is 2 live classes a week of 90 minutes (30 min grammar, then an hour of use), ₹1,999/month inclusive of taxes, about 6 learners. Most learners need 8–12 months to reach upper intermediate.",
    image: IMG.speaking,
    alt: "Adult learner with headphones in a live intermediate spoken English class",
    waMessage: "Hi, I'd like a course consultation for Intermediate English Communication.",
    ctaTitle: "Not sure you are intermediate?",
    ctaBody:
      "Take the short level check and send one voice note. A teacher tells you honestly: Fundamentals, Intermediate or Interactive Speaking. Advice, not a class.",
    faqTitle: "Intermediate spoken English: questions",
    body: [
      {
        t: "p",
        text: "Most Indian learners who search for \u201cadvanced spoken English\u201d are not starting out and not advanced. They studied English for twelve years, they can read a news article, and they can introduce themselves. What breaks is **speed and accuracy together**: the moment they talk faster, \u201che go\u201d, \u201cI am knowing\u201d and \u201cyesterday I have gone\u201d come back, the fillers start, and the idea that needed three linked sentences comes out as six short ones.",
      },
      { t: "h2", text: "A 60-second self-test" },
      {
        t: "ol",
        items: [
          "Set a timer for 60 seconds. Talk about the last film or match you watched. Record it.",
          "Play it back. Count every um, ah, like and basically.",
          "Count the tense mistakes: especially past simple vs present perfect.",
          "Count how many times you used because, although, so, however, if.",
        ],
      },
      {
        t: "table",
        caption: "What your recording says about the right room.",
        head: ["What you heard", "Your level", "The room"],
        rows: [
          [
            "You could not finish 60 seconds, or stopped to translate every sentence",
            "Beginner",
            "[Communication Fundamentals](/course-communication-fundamentals): 3 × 60 min a week, ₹1,499/month",
          ],
          [
            "You finished, but with 8+ fillers, tense slips and almost no connectors",
            "Intermediate",
            "[Intermediate English Communication](/course-intermediate-english): 2 × 90 min a week, ₹1,999/month",
          ],
          [
            "Clean grammar on the recording, but you freeze in front of people",
            "Freeze, not grammar",
            "[Interactive Speaking](/course-interactive-speaking): 2 × 90 min a week, ₹1,599/month",
          ],
          [
            "Fine in chat, lost in meetings and client calls",
            "Workplace",
            "[Interactive Speaking](/course-interactive-speaking): 2 × 90 min a week, ₹1,599/month",
          ],
        ],
      },
      { t: "h2", text: "What the course covers" },
      {
        t: "p",
        text: "Every 90-minute class has the same rhythm: **30 minutes of grammar, then one hour of communication**. Speaking, writing, active listening and reading. The grammar from the first half goes straight into a timed turn, a role-play or a discussion in the second.",
      },
      {
        t: "table",
        caption: "Month spans are the plan for a typical batch. The course is extendable.",
        head: ["When", "Phase", "Grammar", "Speaking & listening"],
        rows: [
          [
            "Months 1–2",
            "Foundation",
            "All 8 parts of speech, tenses & articles, subject-verb agreement, Wh- and Yes/No questions",
            "LSRW loop, vowels/consonants/stress, 60–90 second timed turns, filler drills",
          ],
          [
            "Month 3",
            "Expanding & Connecting",
            "Connectors & modals",
            "Declining invitations, summarising, describing experiences, negotiation, podcasts/news/TED-style listening",
          ],
          [
            "Month 4",
            "Fluency & Confidence",
            "Conditionals: zero, first, second",
            "Debates, polite interrupting, decision-making language, 2–3 minute presentations + Q&A, role-play, storytelling",
          ],
        ],
      },
      {
        t: "p",
        text: "Vocabulary runs underneath all four months: news & current events, work & career, idioms, collocations and phrasal verbs. The full month-by-month roadmap and coverage map are on the [course page](/course-intermediate-english).",
      },
      { t: "h2", text: "Why intermediate learners stall" },
      {
        t: "ul",
        items: [
          "**More grammar books.** You already know the rule. You need to use it at speaking speed, with someone who hears the slip.",
          "**Only a speaking club.** Talking more with the same errors makes the errors faster. Practice without correction is rehearsal of mistakes.",
          "**Only an app.** Good for vocabulary and listening. It rarely makes you argue, interrupt politely or answer a question after a presentation.",
          "**A basics batch.** Too slow: you stop attending by week three.",
        ],
      },
      { t: "h2", text: "Five drills you can start free today" },
      {
        t: "ol",
        items: [
          "**Shadow speaking.** Play 30 seconds of a podcast or news clip, pause, repeat it with the same rhythm. Ten minutes a day.",
          "**The filler count.** One 60-second recording a day. Write the filler count on a calendar. Watch the number fall.",
          "**Connector swap.** Retell your day using because, although, so, however and if at least once each.",
          "**Conditional chain.** \u201cIf I wake up early, I will… If I had a car, I would…\u201d: five lines, out loud.",
          "**Retell, don't summarise.** Listen to a 2-minute clip and retell it in your own words in 60 seconds.",
        ],
      },
      {
        t: "example",
        label: "Same idea: basics vs intermediate target",
        lines: [
          "Before: I went office. Traffic was there. I was late. Boss was angry.",
          "After:  I was late to the office because the traffic was terrible, so my manager was a little upset.",
          "Before: If I will get leave, I go to Goa.",
          "After:  If I get leave next month, I will go to Goa.",
        ],
      },
      { t: "h2", text: "What we will not promise" },
      {
        t: "ul",
        items: [
          "Not native-level English in a few months. Connected, more accurate speech in 8–12 months: yes.",
          "No certificate or band score. Exam English is a separate paper; we do not sell IELTS.",
          "No job outcome. Clearer English removes one barrier; it is not a placement.",
        ],
      },
      {
        t: "cta",
        course: "/course-intermediate-english",
      },
    ],
  },
  "/how-to-speak-english-fluently": {
    path: "/how-to-speak-english-fluently",
    eyebrow: "Fluency",
    breadcrumb: "How to speak English fluently",
    h1: "How to speak English fluently",
    h1Accent: "Minutes, not 30-day ads",
    standfirst:
      "Fluency is the minutes you spoke, corrected, and spoke again. If you understand English but cannot speak yet, full sentences take about 4–6 months of live classes: ₹1,499/month, around 6 learners, inclusive of taxes.",
    shortAnswer:
      "Speak in short turns, get the same errors corrected, and follow a map. Full sentences take months, not 30 days. A batch of around 6 beats a room of 30. Drills you can do on your own are below; pay only if you need a seat.",
    image: IMG.speaking,
    alt: "Adult learner speaking English aloud during a live class",
    waMessage: "Hi, I want to speak English fluently. I'd like a course consultation.",
    ctaTitle: "Practise fluency in a live room",
    ctaBody:
      "If you already have a partner and a map, keep going on your own. If you need a teacher who remembers your errors, book a course consultation.",
    faqTitle: "Fluency: straight answers",
    body: [
      {
        t: "p",
        text: "People search “how to speak English fluently” because the ads promised 30 days and the classroom gave them a notebook. Fluency is not a personality. It is **retrieval speed**: can you finish the sentence before the inspection in your head cancels it.",
      },
      { t: "h2", text: "The only arithmetic that matters" },
      {
        t: "p",
        text: "In 60 minutes, about 40 are the speaking pool. Divide by headcount. Around 6 learners → 8–10 minutes of you. Around 30 → 1–2 minutes. Four months of the first is a different life from four months of the second. Full table: [speaking minutes](/blog/speaking-minutes-in-a-60-minute-class).",
      },
      { t: "h2", text: "Five drills that cost nothing" },
      {
        t: "ol",
        items: [
          "**A 60-second voice note every day.** Same topic twice a week so you can hear the error die.",
          "**Shadow 60 seconds of a podcast.** Mouth, not meaning. Then say the same thing in your words.",
          "**One human, 10 minutes.** Family, colleague, language exchange. Apps do not replace this.",
          "**Write the sentence, then say it with the paper face down.** Reading is not speaking.",
          "**Record the freeze.** The pause is the lesson. Habits we use in class: [5 speaking habits](/blog/5-speaking-habits-that-killed-my-hesitation).",
        ],
      },
      { t: "h2", text: "When a paid class is the cheaper path" },
      {
        t: "p",
        text: "Free fails when you do not know what to practise next, when nobody names the error, or when you skip days. A live batch of around 6 from ₹1,499/month inclusive of taxes buys those three things. If you already have them, [practise on your own](/free-english-speaking-practice-vs-paid-class).",
      },
      {
        t: "ul",
        items: [
          "Understand English but cannot finish a sentence → [Communication Fundamentals](/course-communication-fundamentals), most stay 4–6 months.",
          "Simple sentences work, flow does not → [Intermediate English Communication](/course-intermediate-english), 8–12 months, ₹1,999/month.",
          "Have the words, freeze anyway → [Interactive Speaking](/interactive-english-class-hesitation), 3–6 months, ₹1,599/month.",
          "Meetings and calls → [Interactive Speaking](/course-interactive-speaking), ₹1,599/month. Work emails → [Intermediate](/course-intermediate-english).",
        ],
      },
      { t: "h2", text: "Fluency tools compared" },
      {
        t: "table",
        head: ["Tool", "Best use", "Limit"],
        rows: [
          [
            "Duolingo-style apps",
            "A daily vocabulary habit",
            "Short tapped answers, not conversation",
          ],
          [
            "ELSA and other pronunciation apps",
            "Individual sounds and word stress",
            "Pronunciation is not fluency: you still need conversation",
          ],
          [
            "AI voice chat (ChatGPT, Gemini)",
            "Unlimited speaking practice at any hour",
            "It keeps talking even when your English is wrong",
          ],
          [
            "1:1 tutors (Cambly, italki, Preply)",
            "Lots of talk time with one person",
            "No shared syllabus; you choose and manage the tutor",
          ],
          [
            "Toastmasters",
            "Prepared speeches and confidence in front of people",
            "Peer feedback; not grammar teaching",
          ],
          [
            "Small live batch (Learn With Smile)",
            "Correction, a map, and people to talk to",
            "Fixed slots, 3 classes a week; ₹1,499/month, most stay 4–6 months",
          ],
        ],
      },
      { t: "h2", text: "The 4-3-2 drill" },
      {
        t: "p",
        text: "A classic fluency exercise from language-teaching research: tell the same short story three times. In 4 minutes, then 3, then 2. The content stays the same, so your brain stops inventing and starts retrieving. Speed and smoothness go up within one session. Do it alone with a timer, or with a partner who just listens.",
      },
      {
        t: "example",
        label: "Try it today",
        lines: [
          "Topic: “A day something went wrong at work or college.”",
          "4 minutes: everything you remember.",
          "3 minutes: the same story, without the details nobody needed.",
          "2 minutes: just the problem, what you did, and how it ended.",
        ],
      },
      {
        t: "cta",
        course: "/course-consultation",
      },
    ],
  },
  "/spoken-english-for-freshers-india": {
    path: "/spoken-english-for-freshers-india",
    eyebrow: "Freshers",
    breadcrumb: "Spoken English for freshers",
    h1: "Spoken English for freshers in India",
    h1Accent: "The 60-second chair",
    standfirst:
      "Campus intro, HR screen, tell-me-about-yourself. Communication Fundamentals at ₹1,499/month if you cannot speak in full sentences yet; GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks) if you can talk but freeze in HR. Inclusive of taxes. No placement promise.",
    shortAnswer:
      "If you cannot hold a two-minute conversation, take Communication Fundamentals first. If you can talk and still freeze in HR rounds, take GDPI & Interview Preparation (4 weeks). If the freeze is everywhere, not just interviews, Interactive Speaking. IELTS is for forms, not most Indian campus drives, and we do not sell it.",
    image: IMG.interview,
    alt: "Fresher practising a job interview in English on a video call",
    waMessage:
      "Hi, I'm a fresher and I'd like a course consultation for GDPI & Interview Preparation.",
    ctaTitle: "Practise the chair before the drive",
    ctaBody: "We will not promise a job. We will put you on the mic in a batch of around 6.",
    faqTitle: "Freshers: questions",
    body: [
      {
        t: "p",
        text: "Campus placement English is not IELTS. It is **sixty seconds** in a chair: who you are, one proof, why this role. The template is here: [tell me about yourself](/blog/tell-me-about-yourself-in-60-seconds). Most freshers fail that minute because they start at birthplace and never arrive at the job.",
      },
      { t: "h2", text: "Two different problems" },
      {
        t: "table",
        head: ["If this is true", "Take", "Fee"],
        rows: [
          [
            "You cannot finish a sentence on a phone call",
            "Communication Fundamentals, 3 × 60 min a week, ~6 learners",
            "₹1,499/month",
          ],
          [
            "You can chat, HR screens still collapse",
            "GDPI & Interview Preparation, 13 classes in 4 weeks",
            "₹4,999",
          ],
        ],
      },
      {
        t: "p",
        text: "Fees inclusive of taxes. Buying IELTS because “it will help in placements” is the expensive wrong room. [Spoken or IELTS](/blog/spoken-english-or-ielts).",
      },
      { t: "h2", text: "What interview English actually drills" },
      {
        t: "ul",
        items: [
          "60-second intro until it is boring: boring is the goal.",
          "STAR answers for internships, projects and part-time work. No fake experience.",
          "Salary and notice-period sentences you can say without apologising.",
        ],
      },
      { t: "h2", text: "What we will not print on a brochure" },
      {
        t: "ul",
        items: [
          "No placement cell and no salary doubling.",
          "No certificate that HR will ask for. They will hear you.",
          "A career gap or a back-paper is a fact. We practise how you say it; we do not erase it.",
        ],
      },
      { t: "h2", text: "Your options before placement season" },
      {
        t: "table",
        head: ["Option", "Good for", "Where it falls short"],
        rows: [
          [
            "College training and placement cell",
            "Free; aptitude, group discussion and company-specific prep",
            "Large groups; little one-to-one correction of how you speak",
          ],
          [
            "YouTube interview videos",
            "Seeing sample answers",
            "Memorised answers sound memorised; you never practise out loud with feedback",
          ],
          [
            "Friends doing mock interviews",
            "Free, realistic nerves",
            "Friends rarely correct structure or grammar",
          ],
          [
            "AI mock interviews (ChatGPT voice and similar)",
            "Unlimited practice of common questions",
            "Accepts weak answers; no sense of how you come across",
          ],
          [
            "Learn With Smile GDPI & Interview Preparation",
            "4 private classes, then live mocks in a batch of 6–8, recorded",
            "4 weeks, ₹4,999; we do not place you anywhere",
          ],
        ],
      },
      { t: "h2", text: "A 60-second fresher answer" },
      {
        t: "example",
        label: "Tell me about yourself: illustrative B.Com fresher",
        lines: [
          "I'm Priya, a B.Com graduate from Kolkata, applying for the accounts executive role.",
          "In my final year I handled GST invoices for a family business, about 40 a month, and learned Tally on the job.",
          "I also managed the budget for our college fest with a team of four and finished under plan.",
          "I'm looking for a role where I can build on that accounting work, which is why this position fits.",
        ],
      },
      {
        t: "p",
        text: "Present, proof, proof, fit. No birthplace, no list of hobbies. Full template: [the 60-second answer](/blog/tell-me-about-yourself-in-60-seconds).",
      },
      { t: "h2", text: "Group discussion: four lines that get you in" },
      {
        t: "ul",
        items: [
          "**Opening:** “I'd like to start by defining the problem…”",
          "**Adding:** “Building on Rahul's point…”",
          "**Disagreeing:** “I see it differently, because…”",
          "**Summarising:** “So far we agree on two things…”",
        ],
      },
      {
        t: "cta",
        course: "/course-consultation",
      },
    ],
  },
  "/spoken-english-for-homemakers-india": {
    path: "/spoken-english-for-homemakers-india",
    eyebrow: "Homemakers",
    breadcrumb: "Spoken English for homemakers",
    h1: "Spoken English for homemakers",
    h1Accent: "A voice for shops, school, yourself",
    standfirst:
      "Afternoon and evening IST batches. 6 months, ₹999/month inclusive of taxes, about 6 learners. Adults 15+. Not a children’s class. Not a certificate mill.",
    shortAnswer:
      "Homemakers join the same Spoken English room as everyone else: afternoon and evening IST, around 6 learners, ₹999/month inclusive of taxes. School medium and a career gap are not a wall.",
    image: IMG.girlReading,
    alt: "Homemaker practising spoken English at home on a laptop",
    waMessage:
      "Hi, I am a homemaker and I want a free consultation for daytime Basic Spoken English.",
    ctaTitle: "Join an afternoon or evening batch",
    ctaBody: "Tell us your window. We reply 10am–midnight IST every day. The consultation is free.",
    faqTitle: "Homemakers: questions",
    body: [
      {
        t: "p",
        text: "The search is often “spoken English for housewives”. The need is ordinary: a shop, a school meeting, a bank call, a relative who switched to English. You do not need a corporate deck. You need **sentences you will say this week**.",
      },
      { t: "h2", text: "What the 6 months is for" },
      {
        t: "ul",
        items: [
          "Introduce yourself without shrinking.",
          "Ask for a price, a date, a next step.",
          "Speak for two minutes on a topic you chose.",
          "Take a school or society meeting without going silent.",
        ],
      },
      {
        t: "p",
        text: "If work meetings and client calls are the next job, that is [Business English](/workplace-english-course-online-india) after this room, not instead of it.",
      },
      { t: "h2", text: "Timings that actually fit" },
      {
        t: "p",
        text: "Afternoon batches while the house is quiet, and evening batches. Every class is recorded, so a missed hour is revision, not a lost week. The class is live: the recording is not the class. [Working professionals](/english-for-working-professionals-india) use the evening slot; homemakers usually take morning.",
      },
      { t: "h2", text: "School medium, career gap, age" },
      {
        t: "p",
        text: "Hindi-medium, Bengali-medium, a decade at home: none of these is a wall. They are the starting point. We explain in Hindi or Bengali when a concept stalls, then go back to English. Adults 15+. Under-14s need a children’s platform: we will say so.",
      },
      { t: "h2", text: "Sentences for this week, not a textbook" },
      {
        t: "example",
        label: "Parent–teacher meeting",
        lines: [
          "Good morning, ma'am. I'm Aarav's mother.",
          "Could you tell me how he is doing in maths?",
          "What can I practise with him at home?",
          "Thank you. May I message you if I have a question?",
        ],
      },
      {
        t: "example",
        label: "At the doctor's",
        lines: [
          "My daughter has had a fever since last night.",
          "It's about 101 degrees, and she's eating less.",
          "How many times a day should she take this?",
          "Should we come back if it doesn't go down?",
        ],
      },
      {
        t: "example",
        label: "Bank or customer-care call",
        lines: [
          "I'm calling about my account ending 4521.",
          "₹2,000 was deducted twice on Monday.",
          "Could you tell me when it will be refunded?",
          "Can I have a reference number, please?",
        ],
      },
      { t: "h2", text: "Options homemakers usually consider" },
      {
        t: "table",
        head: ["Option", "Good for", "Where it falls short"],
        rows: [
          [
            "Duolingo-style apps",
            "A daily habit, vocabulary",
            "Very little real speaking; easy to drop",
          ],
          [
            "YouTube teachers in Hindi or Bengali",
            "Clear explanations in your language, free",
            "You listen, but you don't speak back",
          ],
          [
            "Neighbourhood spoken English centre",
            "Getting out, meeting people",
            "Fixed timings, travel, often large batches",
          ],
          [
            "1:1 online tutor",
            "Flexible timing",
            "Higher cost per hour; quality depends on the tutor",
          ],
          [
            "Learn With Smile Spoken English",
            "Afternoon or evening live batch of about 6; explanations in Hindi or Bengali when needed",
            "6 months, ₹999/month; needs a phone or laptop and a quiet hour",
          ],
        ],
      },
      {
        t: "cta",
        course: "/course-consultation",
      },
    ],
  },
  "/is-learn-with-smile-genuine": {
    path: "/is-learn-with-smile-genuine",
    eyebrow: "Before you trust us",
    breadcrumb: "Is Learn With Smile genuine?",
    h1: "Is Learn With Smile genuine?",
    h1Accent: "The facts you can check",
    standfirst:
      "A registered Kolkata business, 7 years of live online classes, a public Google rating, monthly billing and a written refund rule: with a link for each so you can check it yourself.",
    shortAnswer: `Yes. Learn With Smile is a registered sole proprietorship in Kolkata (GSTIN 19CFGPD7931C1ZL) that has taught live online spoken English for 7 years to 500+ adult learners. It is rated ${RATING.value}★ from ${RATING.count} ${RATING.source} reviews. You pay one month at a time through Razorpay (no auto-debit, no loans) and the refund rule is in writing.`,
    image: IMG.teacherWoman,
    alt: "Learn With Smile teacher taking a live online English class",
    waMessage: "Hi, I want to check a few things before I join.",
    ctaTitle: "Ask us anything first",
    ctaBody: "There is no payment to book the consultation. We reply 10am–midnight IST every day.",
    faqTitle: "Trust: questions",
    body: [
      { t: "h2", text: "Who runs it" },
      {
        t: "ul",
        items: [
          "**Legal name:** LEARN WITH SMILE SOLE PROPRIETORSHIP.",
          "**GSTIN:** 19CFGPD7931C1ZL. You can look it up on the GST portal.",
          "**Office:** 75/2/4, Raja Ram Mohan Roy Road, Kolkata 700008. One office; every class is live online.",
          "**Lead educator:** Sunanda Dey, with a team of trained teachers. Each batch keeps the same teacher. See [the educator page](/educator).",
          "**Teaching since:** 7 years, 500+ adult learners.",
        ],
      },
      { t: "h2", text: "Where to read the reviews" },
      {
        t: "p",
        text: `The only rating this site shows is the public Google Business Profile: **${RATING.value}★ from ${RATING.count} ${RATING.source} reviews**. Read every review there: [open the Google profile](${RATING.readUrl}). The learner stories on [success stories](/success-stories) are labelled as stories, not as reviews.`,
      },
      { t: "h2", text: "How you pay" },
      {
        t: "ul",
        items: [
          "One month at a time. Never several months upfront.",
          "No auto-debit, no UPI mandate, no loans, no EMI.",
          "Paid through Razorpay: UPI, Google Pay, PhonePe, Paytm, Visa, Mastercard, RuPay.",
          "Fees are inclusive of taxes: Communication Fundamentals ₹1,499/month, Intermediate English Communication ₹1,999/month, Interactive Speaking ₹1,599/month, GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks).",
        ],
      },
      { t: "h2", text: "How refunds work" },
      {
        t: "p",
        text: "Cancel a paid month **before its first live class** and the full fee is refunded, started within 2 working days. After that class has been held, that month is not refunded for a change of mind; you can stop any later month before it is billed. Duplicate charges and classes we cannot deliver are reviewed. Full wording: [refunds policy](/refunds) and [terms](/terms). Before paying anyone, the [10 checks before you pay](/before-you-pay-spoken-english-course) apply to us too.",
      },
      { t: "h2", text: "What we do not claim" },
      {
        t: "ul",
        items: [
          "No school or government certificate.",
          "No job, salary or fluency guarantee.",
          "No IELTS course: IELTS scores come from the test board.",
          "No classes for children under 15.",
          "No career counselling.",
        ],
      },
      { t: "h2", text: "Check it yourself" },
      {
        t: "p",
        text: "[Book a course consultation](/course-consultation) or message WhatsApp **+91 96744 79949**. You get the course, fee, timings and batch size in writing before you pay anything: compare that with what this page says.",
      },
    ],
  },
  "/how-to-join-learn-with-smile": {
    path: "/how-to-join-learn-with-smile",
    eyebrow: "Admission",
    breadcrumb: "How to join",
    h1: "How to join Learn With Smile",
    h1Accent: "4 steps, no checkout",
    standfirst:
      "No website checkout and no login to create. Take the level check, book a consultation, pick a batch time and pay one month, then your first live class.",
    shortAnswer:
      "Take the short level check on the [course consultation page](/course-consultation) and send your answers on WhatsApp +91 96744 79949. In the consultation you get your goal, the right course and the fee in writing. Choose an afternoon, evening or night IST batch. Pay the first month through a Razorpay link (UPI or card). Your Bolo app login arrives on WhatsApp after admission.",
    image: IMG.studentLaptop,
    alt: "Learner joining a live online English class from a laptop",
    waMessage: "Hi, I want to join. Please tell me the next step.",
    ctaTitle: "Start step 1 now",
    ctaBody:
      "Message us on WhatsApp. We reply 10am–midnight IST every day. There is no payment to book the consultation.",
    faqTitle: "Joining: questions",
    body: [
      { t: "h2", text: "Step 1: Take the level check" },
      {
        t: "p",
        text: "Open the [course consultation page](/course-consultation) and answer seven quick taps: your goal, your deadline and a few English questions. Your answers open WhatsApp (**+91 96744 79949**) with the message filled in. Admissions reply 10am–midnight IST every day.",
      },
      { t: "h2", text: "Step 2: The course consultation" },
      {
        t: "p",
        text: "A teacher hears your English, names the bottleneck and recommends **one** course: with the fee, class times, batch size and IST slot in writing. It is advice, not a class, and there is no payment to book. [What the consultation is](/course-consultation).",
      },
      { t: "h2", text: "Step 3: Choose your batch time" },
      {
        t: "ul",
        items: [
          "Afternoon, evening or night IST slots. Communication Fundamentals: 3 live classes a week, 60 minutes each. Intermediate and Interactive Speaking: 2 a week, 90 minutes each.",
          "About 6 learners in a batch, the same teacher for the whole course.",
          "Every class is recorded for revision.",
        ],
      },
      { t: "h2", text: "Step 4: Pay the first month" },
      {
        t: "p",
        text: "You get a Razorpay link on WhatsApp: UPI, Google Pay, PhonePe, Paytm, Visa, Mastercard or RuPay. One month at a time, inclusive of taxes: Communication Fundamentals ₹1,499/month, Intermediate English Communication ₹1,999, Interactive Speaking ₹1,599 a month; GDPI & Interview Preparation ₹4,999 for its 4 weeks. No auto-debit, no loans. Cancel before the month's first class for a full refund ([refunds](/refunds)).",
      },
      { t: "h2", text: "After you join" },
      {
        t: "p",
        text: "Your login for **Bolo**, the practice app, arrives on WhatsApp after admission: grammar and vocabulary sets you do whenever you want, reading and speaking practice, video lessons, and a weekly teacher review. Then your first live class. See [what happens in one class](/what-happens-in-a-live-english-class).",
      },
    ],
  },
  "/what-happens-in-a-live-english-class": {
    path: "/what-happens-in-a-live-english-class",
    eyebrow: "Inside one class",
    breadcrumb: "What happens in one class",
    h1: "What happens in one live class",
    h1Accent: "About 6 learners, everyone speaks",
    standfirst:
      "The same teacher, about 6 learners, everyone on the mic. Here is how the time is split in each course, and what you do between classes.",
    shortAnswer:
      "Every class is live, with about 6 learners and the same teacher every time. Communication Fundamentals: 3 classes a week of 60 minutes, a short grammar brush-up then speaking that uses it. Intermediate English Communication: 2 classes a week of 90 minutes, 30 minutes of grammar then an hour of use. Interactive Speaking: 2 classes a week, all 90 minutes speaking. Between classes you practise in the Bolo app when it suits you, and your teacher reviews your reading and speaking every week.",
    image: IMG.groupClass,
    alt: "Small live online English batch with a teacher",
    waMessage: "Hi, I want to know which class format fits me. I'd like a course consultation.",
    ctaTitle: "Find the class that fits",
    ctaBody: "Take the level check: a teacher recommends one course and sends the fee in writing.",
    faqTitle: "The class: questions",
    body: [
      { t: "h2", text: "Communication Fundamentals: 3 × 60 minutes a week" },
      {
        t: "table",
        head: ["Block", "Minutes", "What happens"],
        rows: [
          [
            "Brush-up",
            "15–20",
            "One structure at a time (tenses, questions, articles) taught through sentences you will say today.",
          ],
          [
            "Speaking",
            "40–45",
            "Reading, speaking and listening. You use the structure out loud, and the teacher corrects the same error until it goes.",
          ],
        ],
      },
      {
        t: "p",
        text: "₹1,499/month inclusive of taxes; most learners stay 4–6 months. The teacher can explain in Hindi or Bengali when a concept stalls. [Course page](/course-communication-fundamentals).",
      },
      { t: "h2", text: "Intermediate English Communication: 2 × 90 minutes a week" },
      {
        t: "table",
        head: ["Block", "Minutes", "What happens"],
        rows: [
          [
            "Grammar",
            "30",
            "Parts of speech, tenses, agreement, connectors, modals, conditionals: one structure per class, used in a sentence before the block ends.",
          ],
          [
            "Communication",
            "60",
            "Speaking, writing, active listening and reading. The grammar goes straight into a timed turn, a role-play, a discussion or a workplace email.",
          ],
        ],
      },
      {
        t: "p",
        text: "₹1,999/month inclusive of taxes; 8–12 months to upper intermediate. [Course page](/course-intermediate-english).",
      },
      { t: "h2", text: "Interactive Speaking: 2 × 90 minutes of speaking" },
      {
        t: "p",
        text: "No grammar lecture. Debates, stories, role-plays, team meetings, status updates, client calls, presentations and interview rounds: with you on the mic in every block. ₹1,599/month inclusive of taxes; most learners notice a real difference in 3–6 months. [Course page](/course-interactive-speaking).",
      },
      { t: "h2", text: "Between classes" },
      {
        t: "ul",
        items: [
          "**Bolo · Practice:** grammar and vocabulary sets whenever you want, plus reading and speaking practice.",
          "**Bolo · Watch:** video lessons chosen for your course. Tips to start speaking, grammar, fluency, what to do when your mind goes blank.",
          "**Bolo · Review:** every week your teacher reviews the reading and speaking you send.",
          "**Recordings:** every live class is recorded for revision. A missed class can be rescheduled within the same week if a seat is free.",
        ],
      },
      {
        t: "p",
        text: "All of it is in the one monthly fee. See [a full week](/bolo) or [how to join](/how-to-join-learn-with-smile).",
      },
    ],
  },
  "/online-vs-offline-spoken-english-classes": {
    path: "/online-vs-offline-spoken-english-classes",
    eyebrow: "Format",
    breadcrumb: "Online vs offline",
    h1: "Online vs offline spoken English classes",
    h1Accent: "Count the minutes, not the whiteboard",
    standfirst:
      "A 25–40 student room plus a commute is a different product from a live batch of around 6 from ₹1,499/month inclusive of taxes. We sell the online row and say so.",
    shortAnswer:
      "Online small-batch usually wins on speaking minutes and commute. Offline still wins on sitting in the same room as peers. Ask the cap before you ask the fee. Kids need a children’s platform either way.",
    image: IMG.studentLaptop,
    alt: "Learner comparing an online English class with a local coaching centre",
    waMessage:
      "Hi, I'm choosing between online and offline classes. I'd like a course consultation.",
    ctaTitle: "Count minutes in their room. Diagnose yours with us.",
    ctaBody:
      "Our consultation is counselling, not a class. If a neighbourhood room fits you better, we will say so.",
    faqTitle: "Online vs offline: questions",
    body: [
      {
        t: "p",
        text: "The honest comparison is not “technology vs tradition”. It is **minutes you spoke** and **hours you spent getting there**. City pages for [Kolkata](/spoken-english-classes-kolkata), [Mumbai](/spoken-english-classes-mumbai), [Delhi](/spoken-english-classes-delhi-ncr) and [Bengaluru](/spoken-english-classes-bengaluru) do that commute math in local terms.",
      },
      { t: "h2", text: "Side by side" },
      {
        t: "table",
        head: ["", "Typical city classroom", "Learn With Smile live online"],
        rows: [
          ["Headcount", "25–40", "About 6"],
          ["Your mic in 60 min", "1–2 min, sometimes weekly", "8–10 min, every class"],
          ["Commute", "45–120 min each way", "None"],
          [
            "Fee band",
            "₹1,500–₹6,000 / 3 months, GST extra often",
            "₹1,499/mo Fundamentals, inclusive of taxes",
          ],
          ["Peer energy", "Same room", "Debates, prompts, WhatsApp group"],
          ["Campus", "Walk-in centre", "Online: join from home"],
        ],
      },
      { t: "h2", text: "When offline is still the right buy" },
      {
        t: "ul",
        items: [
          "You will not open a laptop twice a week unless someone is waiting in a building.",
          "You want neighbours in the same batch more than you want minutes.",
          "A parent is paying for a place they can visit. Our classes are online.",
        ],
      },
      { t: "h2", text: "When online is the cheaper hour" },
      {
        t: "p",
        text: "If your constraint is speaking time, a live batch of around 6 beats a crowded room even if the crowded room is cheaper on the brochure. Cost per speaking minute is in the [fees guide](/english-class-fees-india).",
      },
      { t: "h2", text: "The commute arithmetic" },
      {
        t: "example",
        label: "Two classes a week for three months",
        lines: [
          "Offline: a 60-minute class plus 45 minutes each way = 2.5 hours per class.",
          "26 classes × 2.5 hours = 65 hours, of which 26 are class.",
          "Online: 26 classes × 1 hour = 26 hours.",
          "Difference: about 39 hours. Roughly a full working week.",
        ],
      },
      { t: "h2", text: "Questions to ask any centre, online or offline" },
      {
        t: "ol",
        items: [
          "What is the maximum batch size: in writing?",
          "How many minutes will I speak in a 60-minute class?",
          "Is GST included in the fee?",
          "Who is the teacher, and will it be the same person every class?",
          "What happens if I miss a class?",
          "Can I talk to someone or sit in before I pay?",
        ],
      },
      {
        t: "p",
        text: "Any provider, including us, should answer all six before you pay. Vague answers to the first two are the most common warning sign.",
      },
      { t: "h2", text: "Formats people combine" },
      {
        t: "ul",
        items: [
          "**Offline centre + free online practice**: the building for discipline, AI or exchange apps for extra speaking minutes.",
          "**Online class + a local club**: the class for correction, a Toastmasters or college club for speaking in front of people.",
          "**1:1 tutor for a deadline**. Two or three weeks of 1:1 before a specific interview can be worth it; it gets expensive as a six-month habit.",
        ],
      },
      {
        t: "cta",
        course: "/course-consultation",
      },
    ],
  },
  "/free-english-speaking-practice-vs-paid-class": {
    path: "/free-english-speaking-practice-vs-paid-class",
    eyebrow: "Free vs paid",
    breadcrumb: "Free practice vs a paid class",
    h1: "Free English practice vs a paid live class",
    h1Accent: "Apps, AI chat or a live class?",
    standfirst:
      "Podcasts, YouTube, AI voice chat and an exchange partner cost little and work if you show up. A live class buys a map, a correction and a seat. Here is the honest split.",
    shortAnswer:
      "If you already practise regularly with a human and know what to study next, spend nothing. Pay for a live batch of around 6 when you skip days, cannot name the next skill, or nobody corrects the same error twice.",
    image: IMG.blogDesk,
    alt: "Learner deciding between free English practice and a paid live class",
    waMessage:
      "Hi, I'm not sure if I need a paid spoken English class. I'd like a course consultation.",
    ctaTitle: "Unsure? Ask us to talk you out of it",
    ctaBody: "We will tell you if free is enough. That is a better first message than a brochure.",
    faqTitle: "Free vs paid: questions",
    body: [
      {
        t: "p",
        text: "We sell live classes. This page still starts with the free stack, because it is the honest one. If you can run it for 90 days, you do not need us yet.",
      },
      { t: "h2", text: "The free stack" },
      {
        t: "ol",
        items: [
          "One 10-minute voice note a day, listened back once.",
          "One human conversation a day: family, colleague, exchange partner.",
          "One page of sentences you will actually say this week, said with the paper face down.",
          "The [five speaking habits](/blog/5-speaking-habits-that-killed-my-hesitation) we give every new batch.",
        ],
      },
      { t: "h2", text: "What a live class is buying" },
      {
        t: "ul",
        items: [
          "**A map.** Communication Fundamentals, then Intermediate, or Interactive Speaking if you freeze: you are not guessing. From ₹1,499/month.",
          "**A named teacher** who heard last Tuesday’s error.",
          "**A seat** in a batch of around 6, so you cannot hide. Inclusive of taxes. No material fee.",
        ],
      },
      {
        t: "p",
        text: "1:1 apps buy minutes without a map. Large classrooms buy presence without minutes. Comparison: [institutes, 2026](/english-institute-comparison-india).",
      },
      { t: "h2", text: "A fair test" },
      {
        t: "p",
        text: "Run the free stack for two weeks. If you skipped more than four days, or you cannot name what improved, a live seat is probably cheaper than another year of podcasts. Book a course consultation and count your own minutes before you pay.",
      },
      { t: "h2", text: "Free and low-cost options, honestly rated" },
      {
        t: "table",
        head: ["Option", "What it does well", "What it can't do"],
        rows: [
          [
            "YouTube and podcasts",
            "Listening, pronunciation models, material to shadow",
            "You never speak back",
          ],
          [
            "Language-exchange apps (HelloTalk, Tandem)",
            "Real people, text and voice, free tiers",
            "Partners come and go; nobody tracks your errors",
          ],
          [
            "AI voice chat (ChatGPT, Gemini voice modes)",
            "Unlimited, low-pressure speaking practice",
            "Corrects you only if you ask; nobody notices when you skip a week",
          ],
          [
            "Duolingo and similar apps",
            "A daily habit, vocabulary, basic sentences",
            "Very little free speaking: tapping is not talking",
          ],
          [
            "Toastmasters (a small fee, not free)",
            "Speaking in front of people with peer feedback",
            "Dues in US dollars every six months plus club dues; quality varies by club",
          ],
        ],
      },
      { t: "h2", text: "A 4-week free plan you can test yourself with" },
      {
        t: "table",
        head: ["Week", "Daily, 15 minutes", "Weekly check"],
        rows: [
          [
            "1",
            "A 60-second voice note on your day; five sentences you will reuse",
            "Play Monday's and Sunday's notes back to back",
          ],
          [
            "2",
            "Shadow one minute of a clear video; one AI or exchange-partner chat",
            "Can you talk for 90 seconds without stopping?",
          ],
          [
            "3",
            "Week 1's topics again, with no notes",
            "Count the pauses longer than three seconds",
          ],
          [
            "4",
            "One real conversation a day: shop, office, phone",
            "Fewer pauses than week 1? Free is working. Stay free.",
          ],
        ],
      },
      {
        t: "p",
        text: "If week 4 sounds like week 1, the missing piece is usually **correction and accountability**, not more content. That is the part worth paying for, and the only part we would ask you to pay for.",
      },
      {
        t: "cta",
        course: "/course-consultation",
      },
    ],
  },
  "/ielts-coaching-fees-india": {
    path: "/ielts-coaching-fees-india",
    eyebrow: "IELTS fees",
    breadcrumb: "IELTS coaching fees in India",
    h1: "IELTS coaching fees in India, 2026",
    h1Accent: "Market fees, not our product",
    standfirst:
      "Market: ₹8,000–₹35,000 for a full course, often 20–40 in a room, plus the exam fee. ₹19,000 from April 2026, paid to IDP. Learn With Smile does not sell IELTS as a course. If you cannot hold a conversation yet, start with Spoken English.",
    shortAnswer:
      "Budget ₹8,000–₹35,000 for coaching plus the exam fee: ₹19,000 for Academic or General Training since 1 April 2026, paid to IDP. Learn With Smile does not run an IELTS room. If you cannot hold a conversation yet, do not buy IELTS first: start with Communication Fundamentals at ₹1,499/month.",
    image: IMG.ielts,
    alt: "IELTS candidate preparing Writing Task 2 with a teacher",
    waMessage:
      "Hi, I'm deciding between IELTS and a spoken English course. I'd like a course consultation.",
    ctaTitle: "Check if Spoken English is the right buy first",
    ctaBody: "If speaking is the gap, we will say so before you pay an exam shop for mocks.",
    faqTitle: "IELTS fees: questions",
    body: [
      {
        t: "p",
        text: "Two invoices get mixed up. **Coaching** is what an institute charges. **The exam** is what IDP charges: ₹19,000 for IELTS Academic or General Training in India since 1 April 2026, ₹19,250 for IELTS for UKVI. IDP has been the only IELTS provider in India since 2021. No honest coaching price includes it; check the current fee on IDP's site before you book.",
      },
      { t: "h2", text: "What coaching costs in India in 2026" },
      {
        t: "table",
        caption:
          "Public bands. Confirm on the provider's site. Learn With Smile does not sell an IELTS row.",
        head: ["Format", "Typical fee", "Room"],
        rows: [
          ["Large institute classroom", "₹15,000–₹35,000 package", "20–40 learners"],
          [
            "British Council-style module",
            "₹4,750 (12 live hrs) to ₹10,350 (15 hrs)",
            "Brand syllabus / certificate",
          ],
          ["1:1 online tutor", "₹500–₹2,000 / session", "Minutes, variable marking"],
          [
            "Learn With Smile",
            "Does not sell IELTS: spoken English from ₹1,499/month",
            "~6 learners, live speaking",
          ],
        ],
      },
      {
        t: "p",
        text: "Spoken English, Interactive and GDPI & Interview Preparation fees sit on the [India fees guide](/english-class-fees-india). Do not buy IELTS coaching to “get a better job in India” if no form asked for a band.",
      },
      { t: "h2", text: "What is not included anywhere honest" },
      {
        t: "ul",
        items: [
          "The exam fee: ₹19,000 since April 2026, paid to IDP. Check before booking.",
          "A guaranteed band. No ethical coach can promise Band 7.",
          "A school certificate from Learn With Smile. We do not issue one, and we do not sell IELTS.",
          "Speaking ability. If you cannot hold a conversation, cue-card drills will not build the sentence.",
        ],
      },
      { t: "h2", text: "Start with Spoken English if this is you" },
      {
        t: "p",
        text: "Band 5.5 because you cannot talk is a speaking problem. Cue-card drills will not build the sentence. Take [Communication Fundamentals](/course-communication-fundamentals) first. The picker: [Spoken or IELTS](/blog/spoken-english-or-ielts).",
      },
      { t: "h2", text: "Total cost, worked out" },
      {
        t: "table",
        caption:
          "Exam fee for IELTS Academic or General Training in India from 1 April 2026. Check IDP's site before booking.",
        head: ["Route", "Coaching", "Exam", "Total"],
        rows: [
          ["Self-study with official free practice tests", "₹0", "₹19,000", "₹19,000"],
          ["Online 1:1 tutor, 10 sessions at about ₹1,000", "₹10,000", "₹19,000", "About ₹29,000"],
          ["Large institute package", "₹15,000–₹35,000", "₹19,000", "₹34,000–₹54,000"],
          ["Any route + one retake", "—", "+₹19,000", "Often the biggest hidden cost"],
        ],
      },
      { t: "h2", text: "Free official preparation" },
      {
        t: "ul",
        items: [
          "The IELTS, IDP and British Council websites all publish free practice tests and sample answers: start there before paying anyone.",
          "Take one full practice test under timed conditions. The weakest of the four skills tells you what, if anything, to pay for.",
          "Writing Task 2 rewards a fixed structure: [the four-paragraph template](/blog/band-7-writing-4-paragraph-template).",
        ],
      },
      {
        t: "p",
        text: "If the weak skill is **Speaking** because you cannot yet hold a conversation, that is not an IELTS problem. It is a spoken English problem, and it is cheaper to fix first.",
      },
      {
        t: "cta",
        course: "/course-communication-fundamentals",
      },
    ],
  },
  "/english-for-it-professionals-india": {
    path: "/english-for-it-professionals-india",
    eyebrow: "IT & GCC",
    breadcrumb: "English for IT professionals",
    h1: "Spoken English for IT professionals in India",
    h1Accent: "Standups, tickets, client calls",
    standfirst:
      "You can write the ticket. The standup still goes silent. Interactive Speaking ₹1,599/month, or Communication Fundamentals ₹1,499/month if full sentences are the gap. About 6 learners. Inclusive of taxes. IST live.",
    shortAnswer:
      "If you cannot speak in full sentences yet, take Communication Fundamentals. If chat is fine and standups, tickets or clients freeze, take Interactive Speaking: ₹1,599/month, most notice a difference in 3–6 months, around 6 learners. No promotion guarantee.",
    image: IMG.businessEnglish,
    alt: "IT professional speaking in an English standup on a video call",
    waMessage: "Hi, I work in IT and freeze on calls. I'd like a course consultation.",
    ctaTitle: "Practise the standup live",
    ctaBody: "Bring a real ticket. We will not rewrite your career. We will put you on the mic.",
    faqTitle: "IT English: questions",
    body: [
      {
        t: "p",
        text: "Indian IT English is not a native accent. It is **yesterday / today / stuck** in 60 seconds, a ticket that names the owner, and a client call that repeats the number twice. Ananya’s standup story lives on the [presentations guide](/english-for-presentations-india). Neha’s client call lives on [client-call English](/english-for-client-calls-india).",
      },
      { t: "h2", text: "Which room" },
      {
        t: "table",
        head: ["If this is true", "Take", "Fee"],
        rows: [
          [
            "You cannot hold a simple conversation",
            "Communication Fundamentals, 4–6 months",
            "₹1,499/month",
          ],
          [
            "You know the words and freeze on the standup",
            "Interactive Speaking, usually 3–6 months",
            "₹1,599/month",
          ],
          [
            "Chat is fine; meetings, tickets, clients are not",
            "Interactive Speaking, usually 3–6 months",
            "₹1,599/month",
          ],
        ],
      },
      { t: "h2", text: "What the workplace drills cover for IT" },
      {
        t: "ul",
        items: [
          "Standup: yesterday, today, stuck. 60–90 seconds, no 18-slide deck.",
          "Ticket English: action, owner, deadline. Not “please do the needful”.",
          "Client call: names, numbers twice, next step, a time if you do not have the answer.",
          "Email: the five swaps in [professional phrases](/blog/5-email-phrases-that-sound-more-professional).",
        ],
      },
      { t: "h2", text: "Shifts, on-call, IST" },
      {
        t: "p",
        text: "Afternoon, evening and night live batches. Recording is revision when a release overruns. A same-week reschedule only if a seat exists. [Working professionals](/english-for-working-professionals-india).",
      },
      {
        t: "p",
        text: "We do not guarantee a promotion, an onsite, or a CTC jump. Clearer communication removes one barrier. Performance reviews still weigh the rest.",
      },
      { t: "h2", text: "Options for IT staff, compared" },
      {
        t: "table",
        caption: "Fair summary of what each format is built for. Many people combine two.",
        head: ["Option", "Good for", "Where it falls short"],
        rows: [
          [
            "Company L&D or soft-skills workshop",
            "Free to you; matches company norms",
            "Usually one-off or large groups: little repeated speaking with feedback",
          ],
          [
            "Self-paced video courses (LinkedIn Learning, Coursera)",
            "Frameworks for emails, meetings and presenting; any time",
            "Nobody hears you speak: you can finish the course and still freeze",
          ],
          [
            "Toastmasters club",
            "Regular prepared speeches with peer evaluation; many Indian cities and companies host clubs",
            "Peer feedback, not a teacher; little focus on call language or grammar",
          ],
          [
            "1:1 tutor apps (Cambly, italki, Preply, EngVarta)",
            "Flexible timing, plenty of talk time",
            "Quality depends on the tutor you pick; usually no syllabus that tracks your errors",
          ],
          [
            "AI voice practice (ChatGPT, Gemini voice modes)",
            "Rehearsing tomorrow's standup at midnight, privately",
            "No accountability; it rarely stops you on a repeated error unless you ask",
          ],
          [
            "Learn With Smile Interactive Speaking",
            "Live batch of about 6, same teacher, standups and client calls as role-plays",
            "Fixed IST slots; group, not 1:1; ₹1,599/month, usually 3–6 months",
          ],
        ],
      },
      { t: "h2", text: "A standup, before and after" },
      {
        t: "example",
        label: "Before: what goes silent",
        lines: [
          "“Actually yesterday I was working on that ticket only, the API one, and there were some issues, so I was checking…”",
          "(pause)",
          "“…so today I will try to complete.”",
        ],
      },
      {
        t: "example",
        label: "After: 60 seconds, three beats",
        lines: [
          "Yesterday: I fixed the login timeout on the payments API. It's in review.",
          "Today: I'll finish the retry logic and update the ticket by 3pm IST.",
          "Blocker: I need staging access from DevOps. Arjun, can you check after this call?",
        ],
      },
      {
        t: "p",
        text: "Same English level. The second version names the outcome, the time and the owner. That shape is what class drills until it comes out without thinking.",
      },
      { t: "h2", text: "Phrases for the moments that freeze IT calls" },
      {
        t: "table",
        head: ["Moment", "Say"],
        rows: [
          [
            "You didn't catch it",
            "“Sorry, could you repeat the last part? I want to get the number right.”",
          ],
          ["You don't know yet", "“I don't have that yet: I'll confirm by 4pm IST.”"],
          [
            "Pushing back on scope",
            "“We can do that, but it moves the release to Thursday. Which matters more?”",
          ],
          [
            "Closing the call",
            "“To recap: I'll fix the timeout, you'll send the logs, we check again on Friday.”",
          ],
        ],
      },
      {
        t: "cta",
        course: "/course-consultation",
      },
    ],
  },
};
