import { BASIC_LANGUAGE_SEO } from "@/content/pages/basic-language-pages";
import { CLASS_12_SEO } from "@/content/pages/class-12-guides";
import type { PageSeo } from "@/lib/seo";
import { LEVEL_TEST_PATH } from "@/lib/level-test";
import { RATING } from "@/lib/rating";
import { CITIES, cityFaqs } from "@/lib/cities";
import { BEFORE_YOU_PAY_PATH, FAIR_BILLING } from "@/lib/fair-fees";

const UPDATED = "2026-09-22";
/** City pages (and the Hindi/Bengali guides) last changed — the shared fee table gained Intermediate. */
const CITY_UPDATED = "2026-12-17";

const NEW_GUIDES: Record<string, PageSeo> = {
  ...CLASS_12_SEO,
  ...BASIC_LANGUAGE_SEO,
  [LEVEL_TEST_PATH]: {
    path: LEVEL_TEST_PATH,
    title: "Spoken English Level Check: A Teacher Reviews Your Speaking",
    description:
      "A 1-minute self-check, then a live consultation or a 2-minute voice note reviewed by a teacher within 24 hours. Get your level and the course that fits.",
    ogDescription: "Check your spoken English level in 1 minute, no sign-up.",
    shortTitle: "Spoken English level check",
    keywords: [
      "english speaking test",
      "english speaking level test",
      "spoken english level check",
      "check my english speaking level",
      "english speaking assessment",
      "english level test india",
      "which spoken english course should i join",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Level check", path: LEVEL_TEST_PATH },
    ],
    summary:
      "The 1-minute spoken English self-check: 4 can-do questions scored 2/1/0 (out of 8), then goal, deadline and whether you can attend 2 or 3 fixed live classes a week. Seven taps. 0–2 around A1 → Basic Spoken English ₹1,199/month; 3–4 around A2 → Communication Fundamentals ₹1,399/month; 5–6 around B1 → Intermediate English Communication ₹1,999/month; 7–8 around B1+ to B2 → Interactive Speaking ₹1,599/month, or GDPI & Interview Preparation ₹4,999 (13 classes in 4 weeks) for an interview within 3 months. The result opens WhatsApp with every answer written in: book a live course consultation or send a 2-minute voice note for a teacher's review within 24 hours. A rough level, not a certificate. English only.",
    faqs: [
      {
        q: "How can I check my English speaking level online?",
        a: "Answer four can-do questions honestly (introducing yourself, the past tense, a one-minute talk, and a meeting or interview), scoring 2, 1 or 0 for each, out of 8. 0–2 is around A1, 3–4 around A2, 5–6 around B1 and 7–8 around B1+ to B2. Learn With Smile's 1-minute level check at /english-speaking-level-test does the scoring, asks your goal, deadline and whether you can attend fixed classes, and suggests one course. A teacher then hears you in a live course consultation or reviews a 2-minute voice note.",
      },
      {
        q: "Is the level check free?",
        a: "Yes. The self-check, the live course consultation and the voice-note review have no charge. You pay only if you join a course, one month at a time.",
      },
      {
        q: "Is this English speaking test a certificate?",
        a: "No. Your band is a rough level that points you to the right course. If a university, visa or employer asks for a certified score, sit an exam such as IELTS with the official test board. Most Indian job interviews judge how you speak in the room, not a certificate.",
      },
      {
        q: "What English speaking level do I need for a job in India?",
        a: "For most office and customer-facing roles, around B1 to B2: you can explain your work, answer follow-up questions and speak in a meeting without freezing. On this check that is roughly 5–8 out of 8. Below that, start with Basic Spoken English or Communication Fundamentals; at 7–8 with an interview within 3 months, GDPI & Interview Preparation.",
      },
      {
        q: "What do A1, A2, B1 and B2 mean?",
        a: "They are levels on the CEFR, the European scale used worldwide. A1: basic phrases. A2: simple everyday sentences. B1: can talk about familiar topics and give reasons. B2: can speak fluently enough with strangers, at work and in interviews. C1 and C2 are advanced and near-native.",
      },
      {
        q: "What should I do after the level check?",
        a: "Tap Book a consultation: WhatsApp opens with your score, goal, deadline and fixed-class answer written in, and we reply with the next session's time. Or tap Send a voice note and record 2 minutes about your studies or work; a teacher replies within 24 hours. Fees start at ₹1,199/month inclusive of taxes, billed one month at a time.",
      },
    ],
  },
  [BEFORE_YOU_PAY_PATH]: {
    path: BEFORE_YOU_PAY_PATH,
    title: "Before You Pay for a Spoken English Course | 10 Checks",
    description:
      "Refunds, loans, EMIs, auto-renewal, hidden charges: 10 checks to run on any spoken English course in India before you pay, and how we answer each.",
    shortTitle: "Before you pay for an English course",
    keywords: [
      "spoken english course refund policy",
      "english course refund india",
      "english speaking course emi",
      "is online english course safe to pay",
      "english course without loan",
      "english app auto renewal cancel",
      "spoken english course monthly payment",
      "english course complaint india",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.7,
    changefreq: "monthly",
    dateModified: "2026-11-03",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Before you pay", path: BEFORE_YOU_PAY_PATH },
    ],
    summary: `A 10-point checklist for paying for any spoken English course in India: months paid upfront, loans and EMIs, auto-renewal, written refund terms, tax-inclusive price, real deadlines, batch size and teacher, complaint handling, review patterns, and whether the trial is a class. Common complaint patterns (upfront yearly fees, refunds not paid, auto-renewing app plans, rotating tutors). Indian rules: CCPA Dark Patterns Guidelines 2023, Ministry of Education coaching guidelines 2024, National Consumer Helpline 1915. ${FAIR_BILLING}`,
    faqs: [
      {
        q: "Is it safe to pay for an online spoken English course in advance?",
        a: "Pay for one month at a time, never a year, and get the refund rule in writing before you pay. Avoid any plan that needs a loan, an EMI or a saved card. Learn With Smile bills one month at a time with no auto-debit, and refunds a month in full if you cancel before its first class.",
      },
      {
        q: "Can I get a refund on a spoken English course in India?",
        a: "It depends on the provider's written policy, so ask for it before paying. Some refund only a trial; some refund nothing once you start. At Learn With Smile, cancel a month before its first live class for a full refund, which we start within 2 working days. After that class, that month is not refunded for a change of mind.",
      },
      {
        q: "Should I take a loan or EMI to pay for an English course?",
        a: "Usually not. A spoken English course is a monthly habit, not a one-off purchase; a loan locks you into a year whether or not the class works for you. Learn With Smile never offers or arranges a loan or EMI: fees start at ₹1,199 a month, inclusive of taxes.",
      },
      {
        q: "How do I stop an English app subscription from renewing?",
        a: "Cancel it in the store, not by deleting the app: Google Play → Payments & subscriptions → Subscriptions, or iPhone Settings → your name → Subscriptions. Learn With Smile has nothing to cancel: there is no auto-debit, and each month is a fresh payment link.",
      },
      {
        q: "What is a dark pattern in online course selling?",
        a: "A design or sales trick that pushes you to pay. India's 2023 dark-pattern guidelines name 13, including false urgency (fake countdowns or 'last 2 seats'), the subscription trap (hard-to-cancel plans, trials that auto-debit) and drip pricing (charges revealed in stages).",
      },
    ],
  },
  "/spoken-english-in-hindi": {
    path: "/spoken-english-in-hindi",
    lang: "hi-IN",
    title: "Spoken English in Hindi | English Bolna Kaise Sikhe",
    description:
      "English बोलना कैसे सीखें: वाक्य का सही क्रम, हिंदी बोलने वालों की आम गलतियाँ, घर का अभ्यास और 6 महीने का कोर्स। हिंदी में समझाने वाली लाइव क्लास, ₹1,199/माह।",
    shortTitle: "Spoken English in Hindi",
    keywords: [
      "spoken english in hindi",
      "english bolna kaise sikhe",
      "hindi se english bolna sikhe",
      "english speaking course fees",
      "english बोलना कैसे सीखें",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Spoken English in Hindi", path: "/spoken-english-in-hindi" },
    ],
    summary:
      "Hindi-language guide to speaking English: how a Hindi sentence changes order in English, common mistakes Hindi speakers make, a 15-minute home routine, and when a live class helps. Basic Spoken English is explained in Hindi: 2 × 90-minute live classes a week, 6-month course, ₹1,199/month inclusive of taxes.",
    faqs: [
      {
        q: "English बोलना सीखने में कितना समय लगता है?",
        a: "शुरुआत कहाँ से है, इस पर निर्भर है। Basic Spoken English 6 महीने का कोर्स है और Communication Fundamentals 3 महीने का; दोनों बढ़ाए जा सकते हैं। 30 दिन में फ़्लुएंसी का दावा विज्ञापन है।",
      },
      {
        q: "English speaking course kitne ka hai?",
        a: "Learn With Smile mein Basic Spoken English ₹1,199/month hai, Communication Fundamentals ₹1,399/month, Interactive Speaking ₹1,599/month aur Intermediate English Communication ₹1,999/month. Sab tax ke saath, karib 6 logon ka live batch. Fees har mahine, koi auto-debit nahi.",
      },
      {
        q: "क्या टीचर हिंदी में समझाते हैं?",
        a: "Basic Spoken English में हाँ: हिंदी वालों का बैच अलग है, टीचर हिंदी में समझाते हैं और आप English में बोलते हैं। बाकी कोर्स English में हैं; Communication Fundamentals में अटकने पर हिंदी में मदद मिलती है।",
      },
      {
        q: "क्या घर पर बिना क्लास के English बोलना सीख सकते हैं?",
        a: "शुरुआत कर सकते हैं: ज़ोर से बोलना, रिकॉर्ड करना और सुनकर दोहराना। लेकिन अपनी गलतियाँ खुद पकड़ना मुश्किल है। कुछ हफ़्ते बाद भी अटकते हैं, तो छोटा लाइव बैच मदद करता है।",
      },
      {
        q: "कौन जॉइन कर सकता है?",
        a: "भारत में रहने वाले 16 साल या उससे ऊपर के लोग। क्लास लाइव ऑनलाइन है, हफ़्ते में 2 दिन, हर क्लास 90 मिनट। यह रोज़ की क्लास नहीं है।",
      },
    ],
  },
  "/spoken-english-in-bengali": {
    path: "/spoken-english-in-bengali",
    lang: "bn-IN",
    title: "Spoken English in Bengali | English Bolte Shikhun",
    description:
      "ইংরেজি বলতে শিখুন: বাক্যের সঠিক ক্রম, বাঙালিদের সাধারণ ভুল, বাড়ির অভ্যাস আর 6 মাসের কোর্স। বাংলায় বুঝিয়ে দেওয়া লাইভ অনলাইন ক্লাস, ₹1,199/মাস, ট্যাক্স সহ।",
    shortTitle: "Spoken English in Bengali",
    keywords: [
      "spoken english in bengali",
      "english bolte shikhun",
      "spoken english course in bengali fees",
      "bangla theke english bola",
      "ইংরেজি বলতে শিখুন",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Spoken English in Bengali", path: "/spoken-english-in-bengali" },
    ],
    summary:
      "Bengali-language guide to speaking English: how a Bengali sentence changes order in English, common mistakes Bengali speakers make (he/she, v/bh, s/sh), a 15-minute home routine, and when a live class helps. Basic Spoken English is explained in Bengali: 2 × 90-minute live classes a week, 6-month course, ₹1,199/month inclusive of taxes.",
    faqs: [
      {
        q: "ইংরেজি বলতে শিখতে কত সময় লাগে?",
        a: "কোথা থেকে শুরু করছেন তার ওপর নির্ভর করে। Basic Spoken English 6 মাসের কোর্স আর Communication Fundamentals 3 মাসের; দুটোই বাড়ানো যায়। 30 দিনে ফ্লুয়েন্সির দাবিটা বিজ্ঞাপন।",
      },
      {
        q: "Spoken English course-er fees koto?",
        a: "Learn With Smile-e Basic Spoken English ₹1,199/month, Communication Fundamentals ₹1,399/month, Interactive Speaking ₹1,599/month ar Intermediate English Communication ₹1,999/month. Sob tax soho, pray 6 joner live batch. Fees mashe mashe, kono auto-debit nei.",
      },
      {
        q: "টিচার কি বাংলায় বোঝান?",
        a: "Basic Spoken English-এ হ্যাঁ: বাঙালিদের ব্যাচ আলাদা, টিচার বাংলায় বোঝান আর আপনি ইংরেজিতে বলেন। বাকি কোর্সগুলো ইংরেজিতে; Communication Fundamentals-এ আটকে গেলে বাংলায় সাহায্য মেলে।",
      },
      {
        q: "ক্লাস কি কলকাতায় সামনাসামনি হয়?",
        a: "না। সব ক্লাস লাইভ অনলাইন। কলকাতায় আমাদের একটা অফিস আছে, সেখানে আগে থেকে সময় নিয়ে দেখা করা যায়, কিন্তু সেটা ক্লাসরুম নয়।",
      },
      {
        q: "কে জয়েন করতে পারেন?",
        a: "ভারতে থাকা 16 বছর বা তার বেশি বয়সী যে কেউ। ক্লাস সপ্তাহে 2 দিন, প্রতিটা 90 মিনিট। এটা রোজকার ক্লাস নয়।",
      },
    ],
  },
  "/guides": {
    path: "/guides",
    title: "English Class Guides | Fees, Fit, Cities",
    description:
      "Honest guides to choosing a live English class in India: which course fits, the total fee, how long it takes, who should not join. Freshers, IT, cities.",
    shortTitle: "Guides",
    keywords: [
      "spoken english class guides india",
      "english class fees india",
      "what happens in an english course consultation",
      "spoken english for working professionals india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.9,
    changefreq: "weekly",
    dateModified: "2026-12-17",
    summary:
      "Hub for every long-form English class guide: fees, fit, time, audience, cities, and what the course consultation delivers. From ₹1,199/month inclusive of taxes, batches of around 6.",
    faqs: [
      {
        q: "Where should I start if I want a live English class in India?",
        a: "If you are starting with first sentences, start with Basic Spoken English (2 classes a week, explained in Hindi or Bengali, ₹1,199/month). If you understand English but cannot finish a sentence aloud, start with Communication Fundamentals (3 classes a week, ₹1,399/month, about 6 learners). If basic sentences work but grammar and flow do not, take Intermediate English Communication (₹1,999/month). If you freeze with words you already have, or meetings and calls are the gap, take Interactive Speaking (₹1,599/month). Unsure? Book a course consultation: a teacher names the bottleneck and suggests one course. Fees, comparisons and city pages are linked from this hub. Chat on WhatsApp; we reply 10am–midnight IST every day.",
      },
      {
        q: "What do I get in the course consultation?",
        a: "A named diagnosis of your problem, one course recommendation with fee and IST slot in writing, and answers to every question you bring. It is advice, not a class: unlike a counsellor pitch or 15 minutes of app talk. Details: https://www.learnwithsmile.app/course-consultation",
      },
    ],
  },
  "/after-cat-result-gd-pi-preparation": {
    path: "/after-cat-result-gd-pi-preparation",
    title: "CAT 2026 Result Out: Prepare for GD and Interviews",
    description:
      "CAT 2026 result is out. What to do each week before WAT, GD and interview calls, key dates, and 4 one-to-one classes to start with. GDPI course, ₹4,999.",
    shortTitle: "After your CAT result",
    keywords: [
      "cat result next steps",
      "gd pi preparation after cat result",
      "mba interview preparation english",
      "group discussion preparation for mba",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-25",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "After your CAT result", path: "/after-cat-result-gd-pi-preparation" },
    ],
    summary:
      "What to do between a CAT result and the GD and interview rounds, for candidates who already speak English and want to do it well under pressure. GDPI & Interview Preparation: 13 classes in 4 weeks (4 one-to-one, 9 in a batch of 6–8), ₹4,999. It trains speaking in the rounds, not CAT scores or exam content. Check the official result date with the exam body.",
    faqs: [
      {
        q: "When should I start GD and interview preparation?",
        a: "Before the calls arrive. Shortlists and interview dates usually follow a result within weeks, and four weeks of practice does not fit into the gap between a call and a date. Start when the result is out, or earlier.",
      },
      {
        q: "Can I start GDPI preparation before I get a call?",
        a: "Yes. The first 4 GDPI classes are one-to-one with a teacher, so you can begin without waiting for a group. They cover your introduction, your answers and a review of your spoken English, which every panel will hear.",
      },
      {
        q: "Do you coach for CAT?",
        a: "No. We do not teach aptitude, quant or verbal content. GDPI & Interview Preparation trains how you speak in the group discussion and the personal interview: your introduction, your answers, and holding your place in a discussion.",
      },
      {
        q: "Who is GDPI & Interview Preparation for?",
        a: "Adults who already speak English and have a group discussion or interview within the next few weeks. If you freeze or lose your words even in simple conversation, start with Interactive Speaking or Communication Fundamentals first. The level check tells you which.",
      },
      {
        q: "What does it cost and how long is it?",
        a: "₹4,999 inclusive of taxes for 13 classes in 4 weeks: 4 one-to-one and 9 in a batch of 6–8. Take the level check first; a teacher hears you before you pay.",
      },
    ],
  },
  "/spoken-english-for-beginners-india": {
    path: "/spoken-english-for-beginners-india",
    title: "Spoken English for Beginners in India: Where to Start",
    description:
      "Start spoken English from first sentences: what to learn each month, ten sentences to say today, and live classes explained in Hindi or Bengali, ₹1,199/mo.",
    shortTitle: "Beginners",
    keywords: [
      "spoken english for beginners in india",
      "basic spoken english course online",
      "english speaking classes for zero level",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Beginners", path: "/spoken-english-for-beginners-india" },
    ],
    summary:
      "Two starting places. Basic Spoken English for first sentences: 2 × 90-minute live classes a week, explained in Hindi or Bengali, ₹1,199/month. For learners who understand English but cannot speak it yet: Communication Fundamentals, 3 × 60-minute live classes a week, about 6 learners, ₹1,399/month inclusive of taxes. A brush-up of the basics, then full sentences about work or studies. A 3-month course, extendable. Hindi and Bengali support inside the course.",
    faqs: [
      {
        q: "Can a complete beginner learn spoken English online in India?",
        a: "Yes. Basic Spoken English starts with first sentences: 2 live classes a week of 90 minutes, about 6 learners, explained in Hindi or Bengali, ₹1,199/month inclusive of taxes, a 6-month course. If you already understand English but cannot speak it, Communication Fundamentals is 3 live classes a week of 60 minutes, ₹1,399/month inclusive of taxes, about 6 learners; it is a 3-month course, extendable. 30-day fluency is marketing.",
      },
      {
        q: "I studied in a Hindi or Bengali school. Can I still join?",
        a: "Yes. The class is English; when a concept stalls the teacher explains in Hindi or Bengali, then you go back to English. That support is part of Communication Fundamentals. If you want the whole class explained in your language, choose Basic Spoken English.",
      },
      {
        q: "What will I be able to do after 6 months?",
        a: "Everyday conversation: introduce yourself, shops, a phone call, two minutes on a topic. Workplace meetings are a later room, not this one. Exam bands are a different paper. Results vary with how often you actually speak.",
      },
      {
        q: "Should I start with an app or a live class?",
        a: "Either can start the habit. Apps are good for vocabulary and a routine but rarely make you speak in full sentences. If after a month you can read simple English but cannot say it without notes, a small live class is the next step: you need someone to hear the sentence and correct it.",
      },
    ],
  },
  "/intermediate-spoken-english-course-india": {
    path: "/intermediate-spoken-english-course-india",
    title: "Intermediate or Advanced Spoken English Course?",
    description:
      "Grammar slips when you talk, or you freeze in meetings? Find your level in a 60-second test and see whether an intermediate or advanced course fits you.",
    shortTitle: "Intermediate spoken English",
    keywords: [
      "advanced spoken english course",
      "intermediate or advanced english course",
      "intermediate spoken english course online india",
      "spoken english course after basic level",
      "how to improve english from basic to fluent",
      "english grammar mistakes while speaking",
      "how to stop saying um and ah in english",
      "lsrw skills english course online",
    ],
    ogImage: "/og/intermediate-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Intermediate spoken English", path: "/intermediate-spoken-english-course-india" },
    ],
    summary:
      "Guide to choosing between an intermediate and an advanced spoken English course: who is intermediate (simple sentences work, accuracy and flow do not), a self-test, what 4 months cover month by month, free drills (shadowing, 60-second turns, filler counting), and when a class helps. Course: ₹1,999/month, 4 months, about 6 learners, 30 min grammar + 1 hr communication.",
    faqs: [
      {
        q: "Should I take an intermediate or an advanced spoken English course?",
        a: "Take intermediate if you can talk but tenses slip, fillers creep in and ideas do not connect. Look for advanced speaking practice if your grammar mostly holds and the problem is freezing in meetings or interviews. At Learn With Smile the first is Intermediate English Communication (₹1,999/month) and the second is Interactive Speaking (₹1,599/month). We have no course named Advanced.",
      },
      {
        q: "How do I know if I am an intermediate English speaker?",
        a: "You can introduce yourself, order food and answer simple questions in English, but tenses slip when you talk fast, you fill gaps with um and like, and longer ideas come out as short broken sentences. Roughly CEFR A2–B1. If you understand English but cannot yet finish a simple sentence aloud, start with Communication Fundamentals; if you cannot make the sentence at all, Basic Spoken English.",
      },
      {
        q: "How can I improve my English from intermediate to fluent?",
        a: "Three things together: fix the few grammar patterns you repeat wrongly (usually tenses, articles and agreement), speak in timed 60–90 second turns every day, and listen to real English (podcasts, news, talks) then retell it. Record yourself and count fillers. A live class adds a teacher who hears the same error and a group to debate and present to.",
      },
      {
        q: "What is the fee for the intermediate course at Learn With Smile?",
        a: "Intermediate English Communication is ₹1,999 per month, inclusive of taxes, for a 4-month course: 2 live classes a week of 90 minutes, about 6 learners. Each class is 30 minutes of grammar and 1 hour of communication. The course is extendable.",
      },
      {
        q: "Is an intermediate course the same as an advanced spoken English course?",
        a: "Many Indian institutes call the step after basic “advanced”. Here it is called Intermediate: grammar accuracy plus connected speech, debates and presentations. Workplace English (meetings, client calls, emails) is practised in Interactive Speaking.",
      },
    ],
  },
  "/how-to-speak-english-fluently": {
    path: "/how-to-speak-english-fluently",
    title: "How to Speak English Fluently in India",
    description:
      "Fluency is minutes you spoke, not 30-day ads. Full sentences in a 3-month live course, around 6 learners, from ₹1,199/mo. Drills you can start today.",
    shortTitle: "Speak fluently",
    keywords: [
      "how to speak english fluently",
      "how to speak english fluently in 6 months",
      "how to speak english fluently and confidently",
      "can i learn english in 30 days",
      "english fluency tips india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Speak fluently", path: "/how-to-speak-english-fluently" },
    ],
    summary:
      "How to speak English fluently: speaking minutes, a month-by-month map, and five drills that cost nothing. Paid class only if you need a syllabus and a seat.",
    faqs: [
      {
        q: "How can I speak English fluently?",
        a: "Speak every day in short turns, get the same errors corrected, and keep a map so you are not guessing. From zero, everyday conversation usually takes about 6 months of live practice, not 30 days. A batch of around 6 gives 8–10 minutes per hour; a room of 30 often gives 1–2.",
      },
      {
        q: "Can I become fluent in English without a class?",
        a: "Yes, if you already have discipline: a daily 10-minute voice note, one conversation partner, and honest recordings. A paid class buys a syllabus, a teacher who remembers your errors, and a seat you show up to. If you already have those three, spend nothing.",
      },
      {
        q: "Which app is best to speak English fluently?",
        a: "No single app makes you fluent. Duolingo-style apps build a vocabulary habit, ELSA-style apps help pronunciation, and AI voice chat gives unlimited speaking practice. Fluency needs months of speaking with correction; apps work best as practice between live conversations, not as a replacement for them.",
      },
      {
        q: "Can I learn to speak English fluently in 30 days?",
        a: "No. In 30 days of regular speaking practice a hesitant learner who already knows the words can freeze less and use fewer fillers. Rebuilding the basics needs sounds, sentence patterns and around 1,000 everyday words, which is why Communication Fundamentals is a 3-month course of live classes. Treat “fluent in 30 days” as an advert, not a plan.",
      },
      {
        q: "How can I speak English fluently and confidently?",
        a: "Confidence follows repetition in front of a listener. Speak out loud every day (a 15-minute routine of shadowing, retelling and timed talks works), learn phrases in chunks rather than single words, record yourself and fix one sentence a day, and get regular turns in front of real people: a partner, a group or a small live batch where mistakes are normal.",
      },
      {
        q: "What are the rules for speaking English well?",
        a: "Seven that matter most: speak out loud daily, learn chunks not single words, think in short sentences, use the past tense for stories, ask a follow-up question instead of going silent, record and listen to yourself, and fix the same mistake until it disappears. Accent matters far less than clarity and pace.",
      },
      {
        q: "How do I practise speaking English between classes?",
        a: "Use a short fixed routine whenever you have 15 minutes: shadow 30 seconds of clear English, retell it, talk on one topic for 3, 2 and 1 minutes, record the last round and fix one broken sentence. In a Learn With Smile course, Bolo practice sets give that routine a structure, and your teacher reviews what you send once a week.",
      },
    ],
  },
  "/spoken-english-for-freshers-india": {
    path: "/spoken-english-for-freshers-india",
    title: "Spoken English for Freshers | Interview Ready",
    description:
      "Campus intro, HR screen, 60-second chair. GDPI & Interview Preparation ₹4,999 for 4 weeks, or Fundamentals ₹1,399/mo, around 6 learners. No job promise.",
    shortTitle: "Freshers",
    keywords: [
      "spoken english for freshers",
      "english speaking course after graduation",
      "campus placement english india",
    ],
    ogImage: "/og/interview-prep.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Freshers", path: "/spoken-english-for-freshers-india" },
    ],
    summary:
      "Freshers: if you cannot hold a conversation, Spoken English first. If chat is fine and interviews fail, GDPI & Interview Preparation: 1 month, ₹4,999. No placement guarantee.",
    faqs: [
      {
        q: "Which English course should a fresher take in India?",
        a: "If you cannot hold a two-minute conversation, take Communication Fundamentals (₹1,399/month, 3 classes a week). If you can talk and still bomb HR screens, take GDPI & Interview Preparation (13 classes in 4 weeks, ₹4,999): 60-second intro, STAR, recorded mocks. Both are live, about 6 learners, inclusive of taxes. We do not promise a job.",
      },
      {
        q: "Do I need IELTS for campus placements in India?",
        a: "Almost never. Indian interviews hear a 60-second intro. Sit IELTS when a university, visa or a specific HR form asks for the band.",
      },
      {
        q: "Is the college placement cell's training enough for interviews?",
        a: "For many freshers it is a good start: it is free and covers aptitude, group discussion and company patterns. What it rarely gives is repeated speaking practice with someone correcting your answers. If your HR round still collapses after placement training, a small live batch with mock interviews fills that gap.",
      },
    ],
  },
  // Closed December 2026: a ClosedPage, noindexed (src/lib/noindex.ts).
  "/spoken-english-for-homemakers-india": {
    path: "/spoken-english-for-homemakers-india",
    title: "Daytime Batches: This Page Has Closed",
    description:
      "This page has closed. Classes are now live online, in English, for learners 16+. Check your level or book a consultation to find the right course.",
    shortTitle: "Closed page",
    ogImage: "/og/spoken-english.jpg",
    priority: 0.1,
    changefreq: "yearly",
    dateModified: "2026-12-17",
    keywords: [],
    summary: "Closed December 2026. Classes are live online, in English, for learners 16+.",
    breadcrumb: [{ name: "Closed page", path: "/spoken-english-for-homemakers-india" }],
  },
  "/answers": {
    path: "/answers",
    title: "Answers: Fees, Syllabus, Roadmap and FAQs by Link",
    description:
      "Every Learn With Smile answer with its own link: fees, month-by-month roadmaps, syllabus modules and every course question. Live online, from ₹1,199/mo.",
    shortTitle: "Answers",
    keywords: [
      "learn with smile answers",
      "spoken english course syllabus month by month",
      "spoken english course fees and syllabus india",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "weekly",
    dateModified: "2026-12-19",
    breadcrumb: [{ name: "Answers", path: "/answers" }],
    summary:
      "Index of deep links into every course page (fee, outcomes, class split, each roadmap month, each syllabus module, each FAQ question) and the short-answer pages. Cite page#anchor so readers land on the answer.",
    faqs: [
      {
        q: "Who is Learn With Smile not for?",
        a: "Anyone under 16, anyone who wants a daily class, anyone who needs an IELTS, PTE or TOEFL score or a certificate, anyone who wants 1:1 private tutoring or a walk-in classroom, and learners outside India. A teacher tells you in the consultation if a course is not right for you.",
      },
      {
        q: "Do you offer IELTS or PTE coaching?",
        a: "No. Learn With Smile does not sell IELTS, PTE or TOEFL courses. The courses build spoken English for interviews, meetings and presentations; if you need a test score, a dedicated test-preparation course is the better choice.",
      },
      {
        q: "Do I get a certificate at the end?",
        a: "No. We do not issue certificates. What you get is a teacher who knows your English, regular feedback, and a spoken level check before you join.",
      },
      {
        q: "Do you guarantee a job or placement?",
        a: "No. Nobody can honestly promise a job, a call or a seat. GDPI & Interview Preparation (₹4,999 once, 13 classes in 4 weeks) prepares you to perform in group discussions and interviews; the result is yours.",
      },
      {
        q: "Can I join from outside India?",
        a: "Not at the moment. The courses are for learners in India, with fees in rupees inclusive of taxes and batches on Indian time.",
      },
      {
        q: "How much do the courses cost?",
        a: "Inclusive of taxes and paid one month at a time: Basic Spoken English ₹1,199/month, Communication Fundamentals ₹1,399/month, Interactive Speaking ₹1,599/month, Intermediate English Communication ₹1,999/month, and GDPI & Interview Preparation ₹4,999 once. No loans, no auto-debit.",
      },
    ],
  },
  "/is-learn-with-smile-genuine": {
    path: "/is-learn-with-smile-genuine",
    title: "Is Learn With Smile Genuine? Reviews, Fees, Refunds",
    description: `Registered in Kolkata (GSTIN), 7 years, ${RATING.value}★ from ${RATING.count} ${RATING.source} reviews. Monthly billing, no auto-debit, refund rule in writing. From ₹1,199/mo.`,
    shortTitle: "Is it genuine?",
    keywords: [
      "is learn with smile genuine",
      "learn with smile legit or fake",
      "learn with smile kolkata spoken english review",
      "is online spoken english class worth it india",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Is it genuine?", path: "/is-learn-with-smile-genuine" },
    ],
    summary: `Is Learn With Smile genuine? A registered sole proprietorship in Kolkata (GSTIN 19CFGPD7931C1ZL), teaching live online spoken English for 7 years to 500+ learners, rated ${RATING.value}★ from ${RATING.count} ${RATING.source} reviews. Monthly billing through Razorpay, no auto-debit or loans, and a written refund rule.`,
    faqs: [
      {
        q: "Is Learn With Smile a real, registered institute?",
        a: "Yes. Learn With Smile is LEARN WITH SMILE SOLE PROPRIETORSHIP, GSTIN 19CFGPD7931C1ZL, registered at 75/2/4, Raja Ram Mohan Roy Road, Kolkata 700008. It has taught live online spoken English for 7 years to 500+ learners. There is one office (Kolkata); classes are live online.",
      },
      {
        q: "Where can I read Learn With Smile reviews?",
        a: `On its Google Business Profile: ${RATING.value}★ from ${RATING.count} ${RATING.source} reviews, which you can read in full at ${RATING.readUrl}. The site does not publish its own star ratings or testimonials as reviews.`,
      },
      {
        q: "Do I have to pay before I talk to someone?",
        a: "No. The course consultation has no payment; book it at /course-consultation or on WhatsApp (+91 96744 79949). You get the course, fee, timings and batch size in writing first, then decide. If you enrol, you pay one month at a time through Razorpay, UPI or card, with no auto-debit, no loans and no EMI.",
      },
      {
        q: "Can I get a refund?",
        a: "Yes, under a written rule: cancel a paid month before its first live class and the full fee is refunded, started within 2 working days. After that class, the month is not refunded for a change of mind, and you can stop any later month before it is billed. The full policy is at /refunds.",
      },
    ],
  },
  "/how-to-join-learn-with-smile": {
    path: "/how-to-join-learn-with-smile",
    title: "How to Join Learn With Smile | 4 Steps on WhatsApp",
    description:
      "Take the level check, book a course consultation, pick an afternoon, evening or night IST batch, pay one month via Razorpay. From ₹1,199/mo. No auto-debit.",
    shortTitle: "How to join",
    keywords: [
      "how to join learn with smile",
      "learn with smile admission",
      "learn with smile whatsapp number",
      "how to enrol spoken english class online india",
      "learn with smile contact",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "How to join", path: "/how-to-join-learn-with-smile" },
    ],
    summary:
      "How to join Learn With Smile: take the level check at /course-consultation, send the answers on WhatsApp +91 96744 79949 (replies 10am–midnight IST every day), book the course consultation, choose a batch slot, pay the first month through Razorpay. Bolo app login arrives on WhatsApp after admission. No website checkout.",
    faqs: [
      {
        q: "What is the Learn With Smile WhatsApp number?",
        a: "+91 96744 79949 (wa.me/919674479949). Admissions reply 10am–midnight IST every day. Phone is a fallback; there is no website checkout or login.",
      },
      {
        q: "What do I need for the online class?",
        a: "A phone or laptop with a working microphone, a stable internet connection and a quiet place for 90 minutes. Classes run live online on IST. Learners must be 16 or older; for a learner under 18, a parent or guardian completes admission.",
      },
      {
        q: "How do I pay the fee?",
        a: "Through a Razorpay link sent on WhatsApp after you confirm the course: UPI, Google Pay, PhonePe, Paytm, Visa, Mastercard or RuPay. One month at a time, inclusive of taxes. No auto-debit, no UPI mandate, no loans or EMIs.",
      },
      {
        q: "Can I change my batch time later?",
        a: "Ask on WhatsApp. A change depends on a seat being free in another batch of the same course. A single missed class can be rescheduled within the same week if a seat exists, and every class is recorded for revision.",
      },
    ],
  },
  "/what-happens-in-a-live-english-class": {
    path: "/what-happens-in-a-live-english-class",
    title: "What Happens in One Live English Class (90 Minutes)",
    description:
      "One live class: about 6 learners, the same teacher, a grammar brush-up then speaking (or all speaking in Interactive), then Bolo practice. From ₹1,199/mo.",
    shortTitle: "Inside one class",
    keywords: [
      "what happens in online spoken english class",
      "spoken english class structure",
      "how online english class works india",
      "learn with smile class format",
      "90 minute spoken english class",
    ],
    ogImage: "/og/default.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Inside one class", path: "/what-happens-in-a-live-english-class" },
    ],
    summary:
      "Every Learn With Smile class is live, about 6 learners, the same teacher every time. Communication Fundamentals: 3 classes a week of 60 minutes, a grammar brush-up then speaking. Intermediate English Communication: 2 classes a week of 90 minutes, 30 minutes of grammar then an hour of use. Interactive Speaking: 2 classes a week of 90 minutes, all speaking. Between classes: practice in the Bolo app when it suits you and a weekly teacher review of your reading and speaking.",
    faqs: [
      {
        q: "How long is one Learn With Smile class?",
        a: "Communication Fundamentals classes are 60 minutes, 3 a week. Intermediate English Communication and Interactive Speaking classes are 90 minutes, 2 a week: Intermediate splits it into 30 minutes of grammar and an hour of use; Interactive Speaking is 90 minutes of speaking.",
      },
      {
        q: "How many students are in one class?",
        a: "About 6. A small batch is the point: everyone speaks in every class and the teacher corrects each person's errors, not a general list.",
      },
      {
        q: "Is the class recorded?",
        a: "Yes. Every class is recorded and shared for revision. The class itself is live: the recording is not the class.",
      },
      {
        q: "What do I do between classes?",
        a: "Practise in Bolo, the Learn With Smile app, whenever you want: grammar and vocabulary sets, reading and speaking practice, and video lessons chosen for your course. Every week your teacher reviews the reading and speaking you send. It is included in the monthly fee.",
      },
    ],
  },
  "/online-vs-offline-spoken-english-classes": {
    path: "/online-vs-offline-spoken-english-classes",
    title: "Online vs Offline Spoken English Classes",
    description:
      "Online small-batch vs a 25–40 student room: commute, mic time, GST. Live from ₹1,199/mo, around 6 learners, inclusive of taxes. Honest trade-offs for India.",
    shortTitle: "Online vs offline",
    keywords: [
      "online vs offline spoken english classes",
      "is online english class better than coaching centre",
      "spoken english class at home vs institute",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-17",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Online vs offline", path: "/online-vs-offline-spoken-english-classes" },
    ],
    summary:
      "Online vs offline spoken English in India: speaking minutes, commute, and what a neighbourhood room still wins. We sell the online row and say so.",
    faqs: [
      {
        q: "Are online spoken English classes better than offline coaching centres?",
        a: "For speaking minutes, a live batch of around 6 is usually better than a 25–40 student classroom. You also skip the commute. Offline still wins on peer energy in the same room. Price is not the tell: ask the cap before you ask the fee.",
      },
      {
        q: "Which is cheaper, online or offline spoken English classes?",
        a: "On the brochure, offline centres often look cheaper: ₹1,500–₹6,000 for three months in a city classroom of 25–40. Add commute time and the minutes you actually speak (1–2 an hour in a big room, 8–10 in a batch of about 6) and an online small batch usually costs less per minute of speaking. Learn With Smile Basic Spoken English is ₹1,199/month and Communication Fundamentals ₹1,399/month, inclusive of taxes.",
      },
    ],
  },
  "/free-english-speaking-practice-vs-paid-class": {
    path: "/free-english-speaking-practice-vs-paid-class",
    title: "Free Practice, AI Chat or a Live English Class?",
    description:
      "Podcasts, YouTube, AI voice chat and language exchanges cost little. A live class buys a syllabus, correction and a seat. What each one does well, honestly.",
    shortTitle: "Free vs paid",
    keywords: [
      "free english speaking practice vs class",
      "do i need to pay for spoken english",
      "best free way to learn spoken english india",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.8,
    changefreq: "monthly",
    dateModified: "2026-12-25",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Free vs paid", path: "/free-english-speaking-practice-vs-paid-class" },
    ],
    summary:
      "When podcasts, AI voice chat and exchange partners are enough, and when a live seat from ₹1,199/month is the cheaper way to actually speak. Written by a provider, and says so.",
    faqs: [
      {
        q: "Can I learn spoken English for free in India?",
        a: "Yes. A language-exchange partner, a daily podcast, and speaking to one person in English every day costs nothing and works if you are disciplined. A paid class buys a fixed syllabus, someone who corrects the same mistake, and a schedule you are accountable to. If you already have those, spend nothing.",
      },
      {
        q: "Can I learn spoken English with AI like ChatGPT for free?",
        a: "AI voice chat is genuinely useful for practice: it costs little or nothing, is always available and never judges you. What it does not do well is notice your repeated mistakes unless you ask, keep you accountable, or give you a syllabus. Use it between classes or as a no-cost start; if you are still freezing after a month, add a human who corrects you.",
      },
      {
        q: "I used an English speaking app but I still freeze. What should I do next?",
        a: "Keep the app for practice and add people. An app waits for you; a person interrupts, asks a second question and expects an answer now. If you can hold a simple conversation, that points to Interactive Speaking. If you cannot yet finish a sentence aloud, start with Communication Fundamentals. The 1-minute level check tells you which.",
      },
    ],
  },
  "/ielts-coaching-fees-india": {
    path: "/ielts-coaching-fees-india",
    title: "IELTS Coaching Fees India 2026 | Market Guide",
    description:
      "IELTS coaching in India: ₹8,000–₹35,000 typical plus the exam fee. Learn With Smile does not sell IELTS. Spoken English from ₹1,199/mo if speaking is the gap.",
    shortTitle: "IELTS fees",
    keywords: [
      "ielts coaching fees in india",
      "ielts coaching fees 2026",
      "online ielts classes fees india",
    ],
    ogImage: "/og/ielts.jpg",
    priority: 0.85,
    changefreq: "monthly",
    dateModified: "2026-10-08",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "IELTS fees", path: "/ielts-coaching-fees-india" },
    ],
    summary:
      "IELTS coaching fees in India in 2026, what the exam fee is not, and why Learn With Smile does not sell that paper. No band guarantee.",
    faqs: [
      {
        q: "How much does IELTS coaching cost in India in 2026?",
        a: "Full IELTS courses typically run ₹8,000–₹35,000, with large-institute classrooms at the higher end and 20–40 students per batch. The IELTS exam fee is separate: ₹19,000 since April 2026, paid to IDP, the IELTS provider in India. Learn With Smile does not sell IELTS as a course. If you cannot yet hold a conversation, start with Spoken English at ₹1,399/month.",
      },
      {
        q: "Does IELTS coaching guarantee Band 7?",
        a: "No ethical course can. Writing is usually the bottleneck. The test board issues the score. Learn With Smile does not sell IELTS. If you cannot yet hold a conversation, start with Spoken English, not an exam shop.",
      },
      {
        q: "What is the IELTS exam fee in India in 2026?",
        a: "₹19,000 for IELTS Academic or General Training, from 1 April 2026 (₹19,250 for IELTS for UKVI). In India the test is run by IDP; check the current fee on IDP's site before booking. Coaching, if you buy it, is separate. Learn With Smile does not sell IELTS coaching.",
      },
    ],
  },
};

function cityAliases(city: (typeof CITIES)[number]): string[] {
  const slug = city.slug;
  if (slug === "bengaluru") return ["bangalore"];
  if (slug === "mumbai") return ["thane", "navi mumbai"];
  return [];
}

function cityPage(city: (typeof CITIES)[number]): PageSeo {
  const name = city.name.toLowerCase();
  const aliases = cityAliases(city);
  return {
    path: city.path,
    title: city.title,
    description: city.description,
    // Link preview (under 80 characters): the person, the city, live online.
    ogDescription: `Live online classes for students and working adults in ${city.name}.`,
    shortTitle: city.name,
    keywords: [
      `spoken english classes ${name}`,
      `spoken english classes in ${name} online`,
      `english speaking course ${name} fees`,
      `spoken english for interviews ${name}`,
      `english for working professionals ${name}`,
      ...aliases.map((a) => `spoken english classes ${a} online`),
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.75,
    changefreq: "monthly",
    dateModified: CITY_UPDATED,
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: city.name, path: city.path },
    ],
    summary: `Live online spoken English for students and working adults in ${city.name}, ${city.state}: interviews, meetings and presentations. About 6 learners, the same teacher, 2 or 3 classes a week, from ₹1,199/month inclusive of taxes. Our office is in Kolkata; all classes are live online.`,
    faqs: cityFaqs(city),
  };
}

export const EXTRA_PAGES: Record<string, PageSeo> = {
  ...NEW_GUIDES,
  ...Object.fromEntries(CITIES.map((c) => [c.path, cityPage(c)])),
};
