/**
 * Basic Spoken English (reopened 23 December 2026).
 *
 * ₹1,199/month, 36 sessions in 3 months: 3 live classes a week of 70 minutes, taught through Hindi or
 * Bengali: the teacher explains in the learner's language, the speaking is in
 * English. /course-spoken-english-hindi and -bengali are the
 * pages for one language each (src/lib/basic-language-courses.ts).
 *
 * The native-language blocks are short on purpose: the page stays
 * English-primary (en-IN) and the Course JSON-LD lists the teaching languages.
 */
import type { CourseData, NativeSection } from "@/components/CoursePage";
import { LINEUP } from "@/lib/fees";
import { IMG } from "@/lib/images";

const B = LINEUP["spoken-english"];

const HINDI: NativeSection = {
  lang: "hi",
  anchor: "hindi",
  linkLabel: "In Hindi (हिंदी में)",
  label: "हिंदी में पढ़ें",
  heading: "हिंदी से इंग्लिश: बेसिक स्पोकन इंग्लिश",
  intro: `जो बात समझ न आए, टीचर उसे हिंदी में समझाते हैं। फिर आप वही बात इंग्लिश में बोलते हैं। सिर्फ़ हिंदी बोलने वालों का, करीब 6 लोगों का लाइव बैच, 3 महीने में 36 क्लास: हफ़्ते में 3 दिन, हर क्लास 70 मिनट। फीस ${B.display} प्रति माह, टैक्स सहित।`,
  points: [
    "3 महीने में 36 लाइव क्लास: हफ़्ते में 3, हर क्लास 70 मिनट",
    "करीब 6 लोगों का छोटा बैच: हर क्लास में आप बोलते हैं",
    "हर हफ़्ते टीचर आपकी रिकॉर्डिंग सुनकर सुधार बताते हैं",
    `${B.display} प्रति माह, टैक्स और Bolo ऐप सहित`,
  ],
  faqs: [
    {
      q: "क्या टीचर हिंदी में समझाएंगे?",
      a: "हाँ। जो बात समझ न आए, वह हिंदी में समझाई जाती है, लेकिन बोलना इंग्लिश में ही होता है। धीरे-धीरे हिंदी कम और इंग्लिश ज़्यादा होती जाती है।",
    },
    {
      q: "मुझे इंग्लिश बोलनी नहीं आती। क्या मैं जॉइन कर सकता/सकती हूँ?",
      a: "हाँ। यह कोर्स शुरू से शुरू होता है। भारत में 16 साल या उससे ऊपर का कोई भी जॉइन कर सकता है।",
    },
  ],
  cta: "WhatsApp पर पूछें",
  waMessage:
    "Namaste, mujhe Basic Spoken English course (Hindi se English) ke baare mein jaanna hai. Please batch aur fees bataiye.",
};

const BENGALI: NativeSection = {
  lang: "bn",
  anchor: "bengali",
  linkLabel: "In Bengali (বাংলায়)",
  label: "বাংলায় পড়ুন",
  heading: "বাংলা থেকে ইংরেজি: বেসিক স্পোকেন ইংলিশ",
  intro: `যেটা বুঝতে অসুবিধা হয়, টিচার সেটা বাংলায় বুঝিয়ে দেন। তারপর আপনি সেই কথাটাই ইংরেজিতে বলেন। শুধু বাংলাভাষীদের, প্রায় 6 জনের লাইভ ব্যাচ, 3 মাসে 36টা ক্লাস: সপ্তাহে 3 দিন, প্রতিটা 70 মিনিট। ফি ${B.display} প্রতি মাসে, ট্যাক্স সহ।`,
  points: [
    "3 মাসে 36টা লাইভ ক্লাস: সপ্তাহে 3টে, প্রতিটা 70 মিনিট",
    "প্রায় 6 জনের ছোট ব্যাচ: প্রতিটা ক্লাসে আপনি কথা বলেন",
    "প্রতি সপ্তাহে টিচার আপনার রেকর্ডিং শুনে ভুলগুলো বলে দেন",
    `${B.display} প্রতি মাসে, ট্যাক্স আর Bolo অ্যাপ সহ`,
  ],
  faqs: [
    {
      q: "টিচার কি বাংলায় বোঝাবেন?",
      a: "হ্যাঁ। যেটা বুঝতে অসুবিধা হয়, সেটা বাংলায় বুঝিয়ে দেওয়া হয়, কিন্তু বলা হয় ইংরেজিতেই। আস্তে আস্তে বাংলা কমে আর ইংরেজি বাড়ে।",
    },
    {
      q: "আমি ইংরেজি বলতে পারি না। আমি কি জয়েন করতে পারি?",
      a: "হ্যাঁ। এই কোর্স একদম শুরু থেকে। ভারতে 16 বছর বা তার বেশি বয়সী যে কেউ জয়েন করতে পারেন।",
    },
  ],
  cta: "WhatsApp-এ জিজ্ঞাসা করুন",
  waMessage:
    "Nomoskar, ami Basic Spoken English course (Bangla theke English) somporke jante chai. Please batch ar fees janan.",
};

export const BASIC_COURSE: CourseData = {
  slug: "spoken-english",
  title: "Basic Spoken English",
  tagline: `Learn English from Hindi or Bengali, from the first sentence. The teacher explains in your language and you speak in English. 36 live sessions in 3 months: 3 a week, 70 minutes each, about 6 learners. ${B.monthly}, inclusive of taxes.`,
  category: "Speak Confidently",
  categoryColor: "brand",
  icon: "translate",
  heroImage: IMG.spokenEnglish,
  midImage: IMG.womanLaptop,
  footerImage: IMG.studentLaptop2,
  duration: "36 sessions · 3 a week · 70 min each",
  durationQualifier:
    "A 3-month course of 36 live sessions: 3 live classes a week of 70 minutes. Extendable if you need more time.",
  format: "Live batch · about 6 learners",
  price: B.monthly,
  liveNote:
    "✓ Live online · ✓ Explained in Hindi or Bengali · ✓ 36 sessions, 3 a week · ✓ About 6 in a batch · ✓ India only, fees in rupees",
  prerequisites:
    "No spoken English needed. For learners 16+ in India who are comfortable in Hindi or Bengali.",
  outcomes: [
    "Introduce yourself in full sentences: name, city, work or studies",
    "Turn a Hindi or Bengali sentence into English in the right word order",
    "Talk about your day, your family and your plans",
    "Handle a shop, a phone call and asking for directions",
    "Tell someone what you did yesterday",
    "Answer “tell me about yourself” without reading it",
  ],
  modules: [
    {
      title: "Build the Base",
      items: [
        "English sounds and pronunciation",
        "To be: am, is, are",
        "Sentence order: Hindi or Bengali to English",
        "Nouns, articles and pronouns",
        "This, that, these, those",
      ],
    },
    {
      title: "Daily Life English",
      items: [
        "Present simple: your routine",
        "Verbs: go, have, do",
        "Always, usually, never",
        "Prepositions: in, on, at",
        "Everyday words for home and work",
      ],
    },
    {
      title: "Real Conversations",
      items: [
        "Family, friends and home",
        "Shopping and prices",
        "Asking directions",
        "Requests: can, could",
        "Phone calls",
      ],
    },
    {
      title: "Past, Future and Opinions",
      items: [
        "What you did: the past tense",
        "What you will do: plans and promises",
        "I think, because, so, but",
        "Speaking for 60 seconds on a familiar topic",
      ],
    },
    {
      title: "Interview English",
      items: [
        "Tell me about yourself",
        "Strengths, experience and why this job",
        "A short talk to the batch, with feedback",
      ],
    },
  ],
  faqs: [
    {
      q: "Does the teacher explain in Hindi or Bengali?",
      a: "Yes. Hindi speakers and Bengali speakers have separate batches. New grammar and difficult words are explained in your language, and you then say the sentence in English. As the months go on, the class uses less Hindi or Bengali and more English.",
    },
    {
      q: "I can barely speak English. Can I join?",
      a: "Yes, this is the course for you. It starts from the first sentence. You only need to be 16 or older, in India, and comfortable in Hindi or Bengali.",
    },
    {
      q: "How often are the classes?",
      a: "3 live classes a week of 70 minutes, 36 sessions in the 3-month course, not daily, in a batch of about 6 learners with the same teacher. The days can change from week to week, and the week's schedule comes on WhatsApp. Between classes you practise with the Bolo app whenever you like.",
    },
    {
      q: "Should I take Basic Spoken English or Communication Fundamentals?",
      a: `Take Basic Spoken English (${B.monthly}, 36 sessions in 3 months) if you cannot make simple sentences yet and want explanations in Hindi or Bengali. Take Communication Fundamentals (${LINEUP["communication-fundamentals"].monthly}, 36 sessions in 3 months) if you read and understand simple English and want a class taught in English.`,
    },
    {
      q: "How long is the course?",
      a: "Basic Spoken English is a 3-month course of 36 live sessions, paid one month at a time. If you need more time, you extend it month by month. Most learners then move to Communication Fundamentals.",
    },
    {
      q: "A big online batch costs less. Why join a batch of about 6?",
      a: "If you want to listen and learn, a big batch can be enough. In a batch of about 6 you speak in every class, and the teacher knows your mistakes. If speaking is what you need, a small batch gives you more turns.",
    },
  ],
  native: [HINDI, BENGALI],
  visuals: {
    classBlocks: [
      {
        label: "Grammar",
        minutes: 20,
        detail: "One pattern, explained in Hindi or Bengali, then used in your own sentences.",
        tone: "coral",
      },
      {
        label: "Speaking",
        minutes: 50,
        detail:
          "You say the sentences in English: questions, short turns and role-plays, corrected as you speak.",
        tone: "indigo",
      },
    ],
    skills: [
      { label: "Reading", icon: "book" },
      { label: "Speaking", icon: "record_voice_over" },
      { label: "Listening", icon: "headset" },
    ],
    medium: ["Hindi to English", "Bengali to English"],
    facts: [
      "36 sessions in 3 months, extendable",
      "3 classes a week",
      "About 6 learners",
      "Separate Hindi and Bengali batches",
    ],
    roadmap: [
      {
        from: 1,
        to: 1,
        title: "Build the Base",
        goal: "From single words to full sentences about yourself.",
        tone: "coral",
        tracks: [
          {
            skill: "Grammar",
            items: [
              "To be: am, is, are",
              "Sentence order: Hindi or Bengali to English",
              "Nouns, articles and pronouns",
              "This, that, these, those",
            ],
          },
          {
            skill: "Speaking",
            items: ["English sounds and pronunciation", "Introducing yourself"],
          },
        ],
      },
      {
        from: 2,
        to: 2,
        title: "Daily Life English",
        goal: "Talk about your day, your routine and your home.",
        tone: "indigo",
        tracks: [
          {
            skill: "Grammar",
            items: [
              "Present simple tense",
              "Verbs: go, have, do",
              "Always, usually, never",
              "Prepositions: in, on, at",
            ],
          },
          {
            skill: "Speaking",
            items: ["Family, friends and home", "Shopping and prices", "Asking directions"],
          },
        ],
      },
      {
        from: 3,
        to: 3,
        title: "Real Conversations",
        goal: "Say what happened, what you will do and what you think.",
        tone: "brand",
        tracks: [
          {
            skill: "Grammar",
            items: ["Past tense: what you did", "Future: plans and promises", "Because, so, but"],
          },
          {
            skill: "Speaking",
            items: ["Phone calls", "Speaking for 60 seconds", "Interview: tell me about yourself"],
          },
        ],
      },
    ],
    roadmapNote:
      "Months are the plan for a typical batch. If you need more time, you extend month by month.",
  },
  metaDescription:
    "Learn spoken English from Hindi or Bengali, from the first sentence. Live online, 36 sessions in 3 months, 70 minutes each, about 6 learners, the same teacher.",
};
