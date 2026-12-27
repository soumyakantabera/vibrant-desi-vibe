import { body as bengaliBody } from "@/content/pages/spoken-english-in-bengali";
import { body as hindiBody } from "@/content/pages/spoken-english-in-hindi";
import { CLASS_12_VIEWS } from "@/content/pages/class-12-guides";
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
  ...CLASS_12_VIEWS,
  "/after-cat-result-gd-pi-preparation": {
    path: "/after-cat-result-gd-pi-preparation",
    eyebrow: "GD and interview preparation",
    breadcrumb: "After your CAT result",
    h1: "CAT 2026 result out",
    h1Accent: "prepare for GD and interviews in English",
    standfirst:
      "The CAT 2026 result is out. The score decides who is called; what you say in the group discussion and the interview decides what happens next. Start with 4 one-to-one classes, then practise in a group of 6–8.",
    shortAnswer:
      "Once your result is out, spend the gap before the calls on speaking, not only on reading about interviews. If you already speak English and a GD or interview is within a month or two, GDPI & Interview Preparation is 13 live classes in 4 weeks, 4 of them one-to-one and 9 in a batch of 6–8, ₹4,999 inclusive of taxes. It trains the round, not CAT content. The first 4 classes are one-to-one, so you can start before a group is ready.",
    image: IMG.interview,
    alt: "A mock interview panel in a live online class",
    waMessage:
      "Hi, my CAT result is out and I'd like a course consultation for GDPI & Interview Preparation. My interview or GD date: ___.",
    ctaTitle: "Interview in the next three months?",
    ctaBody:
      "Take the short level check first. If you already speak well, a teacher confirms GDPI & Interview Preparation in the consultation. If not, you hear that before you pay.",
    faqTitle: "After your CAT result: questions",
    body: [
      {
        t: "p",
        text: "A result gives you a number. The next stage asks for something else: a clear 60-second introduction, an answer to \u201cwhy this programme?\u201d, and a few sentences in a group discussion that someone remembers. All three are spoken English under pressure, and all three improve with practice that someone corrects. This page covers what to do in the weeks between your result and your calls. We do not teach CAT content; [GDPI & Interview Preparation](/course-gdpi-preparation) trains the rounds.",
      },
      { t: "h2", text: "Dates to plan around" },
      {
        t: "table",
        head: ["Exam", "Result", "What to do now"],
        rows: [
          [
            "CAT 2026",
            "Declared 23 December 2026",
            "Prepare now. Shortlists come from each institute",
          ],
          ["SNAP 2026", "12 January 2027", "Start your introduction and one-to-one practice"],
          [
            "XAT 2027 (exam 3 January)",
            "Expected in the last week of January",
            "Begin speaking practice after the exam",
          ],
        ],
      },
      {
        t: "p",
        text: "Checked on 25 December 2026. Dates can change, so confirm them on the exam\u2019s own site: [CAT](https://iimcat.ac.in), [SNAP](https://www.snaptest.org) and [XAT](https://xatonline.in). Each institute publishes its own shortlist and interview dates.",
      },
      { t: "h2", text: "What to do each week before the call" },
      {
        t: "ol",
        items: [
          "**Result week.** Write your introduction and read it aloud. Record yourself once. It will sound different from how it reads.",
          "**Weeks 1 to 2.** Prepare [answers to the questions every panel asks](/blog/mba-personal-interview-questions-in-english): tell me about yourself, why this programme, strengths and weaknesses, a failure, where you see yourself. Short answers, one real example each.",
          "**Weeks 2 to 3.** Practise group discussion with other people, out loud. Entering the discussion, adding a point, and disagreeing politely matter more than the number of words you speak.",
          "**Call week.** Mock interviews with someone who stops you and says what went wrong. Do not memorise answers word for word; keep the first sentence and your example.",
        ],
      },
      { t: "h2", text: "The English problems that cost candidates most" },
      {
        t: "ul",
        items: [
          "**Freezing at the first question.** A learnt opening line gets you started; after that you are only talking.",
          "**Long answers that wander.** Panels stop you at 90 seconds. Start with the answer, then the example.",
          "**Not entering a group discussion.** Waiting for a gap that never comes. A short opening phrase fixes more than extra vocabulary.",
          "**Word-for-word translation.** Sentences built in your first language and translated lose their meaning. Short sentences in English are safer.",
        ],
      },
      { t: "h2", text: "Is GDPI & Interview Preparation right for you?" },
      {
        t: "table",
        head: ["What", "GDPI & Interview Preparation"],
        rows: [
          ["Classes", "13 live classes in 4 weeks"],
          ["Batch", "6–8 learners in the 9 group classes; the other 4 are one-to-one"],
          ["Fee", "₹4,999, inclusive of taxes"],
          ["For", "Adults who already speak English and have a GD or interview within a few weeks"],
          ["Not for", "CAT content, or anyone who cannot yet speak in full sentences"],
        ],
      },
      {
        t: "p",
        text: "If you are not sure of your level, take the [level check](/english-speaking-level-test). If you speak well but freeze, [Interactive Speaking](/course-interactive-speaking) may fit first.",
      },
    ],
  },
  "/spoken-english-for-beginners-india": {
    path: "/spoken-english-for-beginners-india",
    eyebrow: "Start from the first sentence",
    breadcrumb: "Spoken English for beginners",
    h1: "Spoken English for beginners in India",
    h1Accent: "where to start and what it takes",
    standfirst:
      "If a full English sentence is still hard, start with Basic Spoken English: 3 live classes a week, explained in Hindi or Bengali, about 6 learners, ₹1,199/month.",
    shortAnswer:
      "Start with sentences about yourself, not grammar rules. Basic Spoken English begins there: 3 live classes a week of 70 minutes, explained in Hindi or Bengali, about 6 learners, ₹1,199/month inclusive of taxes. It is a 3-month course of 36 live sessions and can be extended. If you already understand simple English and only cannot say it, Communication Fundamentals (₹1,399/month) is the better start.",
    image: IMG.spokenEnglish,
    alt: "Adult learner practising spoken English in a small live online class",
    waMessage:
      "Hi, I want to start spoken English from first sentences. I'd like a course consultation for Basic Spoken English.",
    ctaTitle: "Not sure where you start?",
    ctaBody:
      "Take the short level check. A teacher then hears your English and tells you if Basic or Fundamentals fits.",
    faqTitle: "Starting spoken English: questions",
    body: [
      {
        t: "p",
        text: "Starting English as an adult feels late. The first goal is small: say who you are, where you live and what you do, without a pause in the middle. Everything after that is the same skill with more words.",
      },
      { t: "h2", text: "Which starting place is yours" },
      {
        t: "path",
        title: "Two questions before you choose",
        steps: [
          {
            q: "Can you write three correct sentences about yesterday?",
            exitOn: "no",
            exit: "[Basic Spoken English](/course-spoken-english), explained in Hindi or Bengali",
          },
          {
            q: "Can you follow a teacher who explains in simple English?",
            exitOn: "no",
            exit: "[Basic Spoken English](/course-spoken-english), then Fundamentals later",
          },
        ],
        end: "You understand more than you can say. Start with [Communication Fundamentals](/course-communication-fundamentals).",
      },
      {
        t: "p",
        text: "The two courses side by side, with hours and fees: [Basic Spoken English or Communication Fundamentals](/blog/basic-spoken-english-or-communication-fundamentals).",
      },
      { t: "h2", text: "What to learn first, and in what order" },
      {
        t: "timeline",
        items: [
          {
            when: "Month 1",
            title: "Sentences about yourself",
            text: "am, is, are. Your name, city, family and work. English word order, which differs from Hindi and Bengali.",
          },
          {
            when: "Month 2",
            title: "Your day",
            text: "Present simple, asking the price, asking for directions, always and never.",
          },
          {
            when: "Month 3",
            title: "Yesterday and tomorrow",
            text: "Past and future, a phone call, and 60 seconds on something you know well.",
          },
        ],
        say: "This is the plan for a typical batch, 36 sessions in all. If you need longer, you add a month.",
      },
      { t: "h2", text: "Your first ten sentences" },
      {
        t: "example",
        label: "Change the words to yours, then say each one aloud",
        lines: [
          "My name is … I live in …",
          "I work in a … / I am studying …",
          "There are four people in my family.",
          "I wake up at six. I go to work by bus.",
          "How much is this?",
          "Where is the bus stop, please?",
          "I don’t understand. Please say it again.",
          "I went to the market yesterday.",
          "I will call you in the evening.",
          "Thank you. See you tomorrow.",
        ],
      },
      { t: "h2", text: "Hindi or Bengali in the class" },
      {
        t: "p",
        text: "In Basic Spoken English the teacher explains in Hindi or Bengali and you speak in English. Each 70-minute class has about 20 minutes on one grammar point and 50 minutes of speaking. As the months go on, the class uses less of your language. To see how sentences change from one language to the other, read the guide [in Hindi](/spoken-english-in-hindi) or [in Bengali](/spoken-english-in-bengali).",
      },
      { t: "h2", text: "Starting alone, without a class" },
      {
        t: "ul",
        items: [
          "YouTube teachers in Hindi or Bengali explain basic grammar well, and it costs nothing.",
          "A vocabulary app is fine for the first few weeks. Say each new word inside a sentence.",
          "Record your ten sentences and listen the next day. You will hear some mistakes yourself.",
          "Join a live class when you can read simple sentences but cannot say them without looking. At that point you need someone to listen and correct you.",
        ],
      },
      { t: "h2", text: "Who should wait, and what we do not promise" },
      {
        t: "ul",
        items: [
          "We teach learners aged 16 and above, in India. There are no classes for children.",
          "There are 3 classes a week, on a schedule sent on WhatsApp. If you want a class every day, look elsewhere.",
          "We give no certificate, no job promise and no date for fluency.",
        ],
      },
      { t: "cta", course: "/course-spoken-english" },
    ],
  },
  "/spoken-english-in-hindi": {
    path: "/spoken-english-in-hindi",
    eyebrow: "हिंदी में गाइड · Spoken English in Hindi",
    breadcrumb: "Spoken English in Hindi",
    h1: "English बोलना कैसे सीखें",
    h1Accent: "हिंदी में पूरा प्लान",
    standfirst:
      "घर पर क्या करें, कौन-सी गलतियाँ छोड़ें, और क्लास की ज़रूरत कब है। फ़ीस और समय भी साफ़ लिखे हैं।",
    shortAnswer:
      "पहले छोटे वाक्य ज़ोर से बोलिए: कौन, काम, फिर बाकी बात (I work in a bank)। अपनी आवाज़ रिकॉर्ड कीजिए और किसी से गलतियाँ ठीक करवाइए। अगर एक पूरा वाक्य भी मुश्किल है, तो Basic Spoken English हिंदी में समझाकर सिखाया जाता है: 3 महीने में 36 लाइव क्लास, हफ़्ते में 3, ₹1,199/माह, टैक्स सहित।",
    image: IMG.speaking,
    alt: "Adult learner practising spoken English in a live online class",
    waMessage:
      "Namaste, mujhe Basic Spoken English course (Hindi se English) ke baare mein jaanna hai. Please batch aur fees bataiye.",
    ctaTitle: "WhatsApp पर हिंदी में पूछिए",
    ctaBody: "अपना लेवल और समय बताइए। हम सही कोर्स और फ़ीस लिखकर भेजेंगे।",
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    body: hindiBody,
  },
  "/spoken-english-in-bengali": {
    path: "/spoken-english-in-bengali",
    eyebrow: "বাংলায় গাইড · Spoken English in Bengali",
    breadcrumb: "Spoken English in Bengali",
    h1: "ইংরেজি বলতে শিখুন",
    h1Accent: "বাংলায় পুরো পরিকল্পনা",
    standfirst:
      "বাড়িতে কী করবেন, কোন ভুলগুলো ছাড়বেন, আর কখন ক্লাস দরকার। ফি আর সময়ও পরিষ্কার লেখা আছে।",
    shortAnswer:
      "আগে ছোট বাক্য জোরে বলুন: কে, কাজ, তারপর বাকি কথা (I work in a bank)। নিজের গলা রেকর্ড করুন আর কাউকে দিয়ে ভুল ঠিক করিয়ে নিন। একটা পুরো বাক্যও কঠিন হলে Basic Spoken English বাংলায় বুঝিয়ে শেখানো হয়: 3 মাসে 36টা লাইভ ক্লাস, সপ্তাহে 3টে, ₹1,199/মাস, ট্যাক্স সহ।",
    image: IMG.speaking,
    alt: "Adult learner practising spoken English in a live online class",
    waMessage:
      "Nomoskar, ami Basic Spoken English course (Bangla theke English) somporke jante chai. Please batch ar fees janan.",
    ctaTitle: "WhatsApp-এ বাংলায় জিজ্ঞাসা করুন",
    ctaBody: "আপনার লেভেল আর সময় জানান। আমরা সঠিক কোর্স আর ফি লিখে পাঠাব।",
    faqTitle: "প্রায়ই জিজ্ঞাসা করা প্রশ্ন",
    body: bengaliBody,
  },
  "/intermediate-spoken-english-course-india": {
    path: "/intermediate-spoken-english-course-india",
    eyebrow: "Intermediate or advanced",
    breadcrumb: "Intermediate spoken English",
    h1: "Intermediate or advanced spoken English course",
    h1Accent: "Which is right for you?",
    standfirst:
      "You can say the sentence. It just comes out with the wrong tense, three ums and no link to the next idea. That is intermediate, and it is a different problem from not having the sentences yet.",
    shortAnswer:
      "If you can talk but tenses slip, fillers creep in and ideas do not connect, you need an intermediate course, even if an institute calls it advanced. If your grammar holds and you freeze in front of people, you need speaking practice under pressure. We have no course named Advanced: the first person fits Intermediate English Communication (₹1,999/month, 48 sessions in 4 months), the second Interactive Speaking (₹1,599/month, 36 sessions in 3 months).",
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
      { t: "h2", text: "Intermediate or advanced: find your line" },
      {
        t: "table",
        caption: "Course names differ between institutes. Go by what you can do.",
        head: ["What you can do today", "Level, roughly", "What fits"],
        rows: [
          [
            "You stop after a sentence or two",
            "Below B1",
            "[Communication Fundamentals](/course-communication-fundamentals), ₹1,399/month",
          ],
          [
            "You talk about familiar things, with repeated grammar mistakes and fillers",
            "Around B1: intermediate",
            "[Intermediate English Communication](/course-intermediate-english), ₹1,999/month",
          ],
          [
            "Your grammar mostly holds, but you freeze or ramble in meetings",
            "B1+ to B2: often sold as advanced",
            "[Interactive Speaking](/course-interactive-speaking), ₹1,599/month",
          ],
          [
            "You speak easily in meetings and want finer style or a certificate",
            "C1 and above",
            "Not us. A specialist one-to-one tutor or an exam board fits better",
          ],
        ],
      },
      {
        t: "p",
        text: "Before you pay any institute for an “advanced” course, ask two questions: what must I be able to do on the first day, and will a teacher hear me speak before I join? If nobody checks, the name on the course tells you nothing.",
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
            "[Communication Fundamentals](/course-communication-fundamentals): 36 sessions, 3 × 70 min a week, ₹1,399/month",
          ],
          [
            "You finished, but with 8+ fillers, tense slips and almost no connectors",
            "Intermediate",
            "[Intermediate English Communication](/course-intermediate-english): 48 sessions, 3 × 70 min a week, ₹1,999/month",
          ],
          [
            "Clean grammar on the recording, but you freeze in front of people",
            "Freeze, not grammar",
            "[Interactive Speaking](/course-interactive-speaking): 36 sessions, 3 × 70 min a week, ₹1,599/month",
          ],
          [
            "Fine in chat, lost in meetings and client calls",
            "Workplace",
            "[Interactive Speaking](/course-interactive-speaking): 36 sessions, 3 × 70 min a week, ₹1,599/month",
          ],
        ],
      },
      { t: "h2", text: "What the intermediate course covers" },
      {
        t: "p",
        text: "Every 70-minute class has the same rhythm: **20 minutes of grammar, then 50 minutes of communication**. Speaking, writing, active listening and reading. The grammar goes straight into a timed turn, a role-play or a discussion.",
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
          "Not native-level English in a few months. Connected, more accurate speech in a 4-month course of 48 live sessions, extended if you need it: yes.",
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
      "Fluency is the minutes you spoke, corrected, and spoke again. If you understand English but cannot speak yet, Communication Fundamentals is a 3-month course of 36 live classes, extendable: ₹1,399/month, around 6 learners, inclusive of taxes.",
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
        text: "Free fails when you do not know what to practise next, when nobody names the error, or when you skip days. A live batch of around 6 from ₹1,199/month inclusive of taxes buys those three things. If you already have them, [practise on your own](/free-english-speaking-practice-vs-paid-class).",
      },
      {
        t: "ul",
        items: [
          "Understand English but cannot finish a sentence → [Communication Fundamentals](/course-communication-fundamentals), 3-month course of 36 live sessions, extendable.",
          "Simple sentences work, flow does not → [Intermediate English Communication](/course-intermediate-english), 4-month course of 48 live sessions, ₹1,999/month.",
          "Have the words, freeze anyway → [Interactive Speaking](/interactive-english-class-hesitation), 3-month course of 36 live sessions, ₹1,599/month.",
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
            "Weekly schedule, 3 classes a week; ₹1,399/month, 3-month course of 36 live sessions, extendable",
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
      "Campus intro, HR screen, tell-me-about-yourself. Communication Fundamentals at ₹1,399/month if you cannot speak in full sentences yet; GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks) if you can talk but freeze in HR. Inclusive of taxes. No placement promise.",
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
            "Communication Fundamentals, 36 sessions, 3 × 70 min a week, ~6 learners",
            "₹1,399/month",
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

  "/is-learn-with-smile-genuine": {
    path: "/is-learn-with-smile-genuine",
    eyebrow: "Before you trust us",
    breadcrumb: "Is Learn With Smile genuine?",
    h1: "Is Learn With Smile genuine?",
    h1Accent: "The facts you can check",
    standfirst:
      "A registered Kolkata business, 7 years of live online classes, a public Google rating, monthly billing and a written refund rule: with a link for each so you can check it yourself.",
    shortAnswer: `Yes. Learn With Smile is a registered sole proprietorship in Kolkata (GSTIN 19CFGPD7931C1ZL) that has taught live online spoken English for 7 years to 500+ learners. It is rated ${RATING.value}★ from ${RATING.count} ${RATING.source} reviews. You pay one month at a time through Razorpay (no auto-debit, no loans) and the refund rule is in writing.`,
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
          "**Teaching since:** 7 years, 500+ learners.",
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
          "Fees are inclusive of taxes: Basic Spoken English ₹1,199/month, Communication Fundamentals ₹1,399/month, Intermediate English Communication ₹1,999/month, Interactive Speaking ₹1,599/month, GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks).",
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
          "No classes for anyone under 16.",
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
          "Afternoon, evening or night IST slots. Every monthly course has 3 live classes a week, 70 minutes each: 36 sessions in the 3-month courses and 48 in the 4-month Intermediate course.",
          "About 6 learners in a batch, the same teacher for the whole course.",
          "Every class is recorded for revision.",
        ],
      },
      { t: "h2", text: "Step 4: Pay the first month" },
      {
        t: "p",
        text: "You get a Razorpay link on WhatsApp: UPI, Google Pay, PhonePe, Paytm, Visa, Mastercard or RuPay. One month at a time, inclusive of taxes: Basic Spoken English ₹1,199/month, Communication Fundamentals ₹1,399/month, Intermediate English Communication ₹1,999, Interactive Speaking ₹1,599 a month; GDPI & Interview Preparation ₹4,999 for its 4 weeks. No auto-debit, no loans. Cancel before the month's first class for a full refund ([refunds](/refunds)).",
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
      "Every class is live, with about 6 learners and the same teacher every time. Communication Fundamentals: 3 classes a week of 70 minutes, a short grammar brush-up then speaking that uses it. Intermediate English Communication: 3 classes a week of 70 minutes, 20 minutes of grammar then 50 minutes of use. Interactive Speaking: 3 classes a week, all 70 minutes speaking. Between classes you practise in the Bolo app when it suits you, and your teacher reviews your reading and speaking every week.",
    image: IMG.groupClass,
    alt: "Small live online English batch with a teacher",
    waMessage: "Hi, I want to know which class format fits me. I'd like a course consultation.",
    ctaTitle: "Find the class that fits",
    ctaBody: "Take the level check: a teacher recommends one course and sends the fee in writing.",
    faqTitle: "The class: questions",
    body: [
      { t: "h2", text: "Communication Fundamentals: 36 sessions, 3 × 70 minutes a week" },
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
            "50–55",
            "Reading, speaking and listening. You use the structure out loud, and the teacher corrects the same error until it goes.",
          ],
        ],
      },
      {
        t: "p",
        text: "₹1,399/month inclusive of taxes; it is a 3-month course of 36 live sessions, extendable. The teacher can explain in Hindi or Bengali when a concept stalls. [Course page](/course-communication-fundamentals).",
      },
      { t: "h2", text: "Intermediate English Communication: 48 sessions, 3 × 70 minutes a week" },
      {
        t: "table",
        head: ["Block", "Minutes", "What happens"],
        rows: [
          [
            "Grammar",
            "20",
            "Parts of speech, tenses, agreement, connectors, modals, conditionals: one structure per class, used in a sentence before the block ends.",
          ],
          [
            "Communication",
            "50",
            "Speaking, writing, active listening and reading. The grammar goes straight into a timed turn, a role-play, a discussion or a workplace email.",
          ],
        ],
      },
      {
        t: "p",
        text: "₹1,999/month inclusive of taxes; a 4-month course of 48 live sessions, extendable. [Course page](/course-intermediate-english).",
      },
      { t: "h2", text: "Interactive Speaking: 36 sessions, 3 × 70 minutes a week" },
      {
        t: "p",
        text: "No grammar lecture. Debates, stories, role-plays, team meetings, status updates, client calls, presentations and interview rounds: with you on the mic in every block. ₹1,599/month inclusive of taxes; a 3-month course of 36 live sessions, extendable. [Course page](/course-interactive-speaking).",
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
      "A 25–40 student room plus a commute is a different product from a live batch of around 6 from ₹1,199/month inclusive of taxes. We sell the online row and say so.",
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
            "₹1,399/mo Fundamentals, inclusive of taxes",
          ],
          ["Peer energy", "Same room", "Debates, prompts, WhatsApp group"],
          ["Campus", "Walk-in centre", "Online: join from home"],
        ],
      },
      { t: "h2", text: "When offline is still the right buy" },
      {
        t: "ul",
        items: [
          "You will not open a laptop three times a week unless someone is waiting in a building.",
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
        label: "36 sessions: three classes a week for three months",
        lines: [
          "Offline: a 70-minute class plus 45 minutes each way = 2 hours 40 minutes per class.",
          "36 classes × 2 hours 40 minutes = 96 hours, of which 42 are class.",
          "Online: 36 classes × 70 minutes = 42 hours.",
          "Difference: about 54 hours. More than a full working week.",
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
          "**A map.** Communication Fundamentals, then Intermediate, or Interactive Speaking if you freeze: you are not guessing. From ₹1,199/month.",
          "**A named teacher** who heard last Tuesday’s error.",
          "**A seat** in a batch of around 6, so you cannot hide. Inclusive of taxes. No material fee.",
        ],
      },
      {
        t: "p",
        text: "1:1 apps buy minutes without a map. Large classrooms buy presence without minutes. Comparison: [institutes, 2026](/english-institute-comparison-india).",
      },
      { t: "h2", text: "\u201cI used an app and I still freeze\u201d" },
      {
        t: "p",
        text: "The app was not a waste. You have more words and less fear than before. What it cannot copy is another person: someone who interrupts, disagrees, asks a second question and waits for your answer. That is a different skill, and it needs people.",
      },
      {
        t: "ul",
        items: [
          "**You can hold a simple conversation, then go blank under pressure.** [Interactive Speaking](/course-interactive-speaking), ₹1,599/month: meetings, calls and interviews, about 6 learners.",
          "**You know the words but cannot finish a sentence aloud.** [Communication Fundamentals](/course-communication-fundamentals), ₹1,399/month.",
          "**You are not sure.** Take the [1-minute level check](/english-speaking-level-test). If the app is still enough for you, we will say so.",
        ],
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
      "Budget ₹8,000–₹35,000 for coaching plus the exam fee: ₹19,000 for Academic or General Training since 1 April 2026, paid to IDP. Learn With Smile does not run an IELTS room. If you cannot hold a conversation yet, do not buy IELTS first: start with Communication Fundamentals at ₹1,399/month.",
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
            "Does not sell IELTS: spoken English from ₹1,199/month",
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
};
