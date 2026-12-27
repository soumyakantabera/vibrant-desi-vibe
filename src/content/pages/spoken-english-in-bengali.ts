import type { ArticleBody } from "@/content/blog/blocks";

/** /spoken-english-in-bengali: written in Bengali for Bengali-first searchers. */
export const body: ArticleBody = [
  { t: "h2", text: "আগে সত্যিটা: কত সময় লাগে?" },
  {
    t: "p",
    text: "এখন যদি একটা পুরো বাক্যও বলতে না পারেন, তাহলে নিজের পরিচয়, দোকান, ফোন কল আর চেনা টপিকে এক মিনিট বলা পর্যন্ত পৌঁছনোর জন্য আমাদের [Basic Spoken English](/course-spoken-english-bengali) কোর্স **3 মাসের**: মোট 36টা লাইভ ক্লাস, সপ্তাহে 3টে, প্রতিটা 70 মিনিট। ইংরেজি বোঝেন কিন্তু বলতে পারেন না? [Communication Fundamentals](/course-communication-fundamentals) **3 মাসের** কোর্স। “30 দিনে ফ্লুয়েন্ট” বিজ্ঞাপন, প্ল্যান নয়। [পুরো হিসেব এখানে](/how-long-to-learn-spoken-english)।",
  },

  { t: "h2", text: "বাংলা বাক্য কীভাবে ইংরেজি হয়" },
  {
    t: "p",
    text: "বাংলায় কাজের শব্দটা (verb) শেষে বসে। ইংরেজিতে বসে মাঝখানে। বেশিরভাগ মানুষ এখানেই আটকান: মাথায় বাংলার ক্রম চলে, আর মুখ ইংরেজি শব্দ খোঁজে।",
  },
  {
    t: "wordorder",
    title: "কাজের শব্দটা কোথায় যায়?",
    legend: { who: "কে", action: "কাজ", rest: "বাকি কথা" },
    sets: [
      [
        {
          name: "বাংলা",
          lang: "bn",
          words: [
            { text: "আমি", role: "who" },
            { text: "দিল্লিতে", role: "rest" },
            { text: "থাকি", role: "action" },
          ],
        },
        {
          name: "English",
          lang: "en",
          words: [
            { text: "I", role: "who" },
            { text: "live", role: "action" },
            { text: "in Delhi", role: "rest" },
          ],
        },
      ],
      [
        {
          name: "বাংলা",
          lang: "bn",
          words: [
            { text: "আমরা", role: "who" },
            { text: "কাল রিপোর্ট", role: "rest" },
            { text: "পাঠাব", role: "action" },
          ],
        },
        {
          name: "English",
          lang: "en",
          words: [
            { text: "We", role: "who" },
            { text: "will send", role: "action" },
            { text: "the report tomorrow", role: "rest" },
          ],
        },
      ],
    ],
    say: "আগে **কে** আর **কাজ** বলুন। বাকি কথা পরে।",
  },
  {
    t: "table",
    caption: "ক্রম বদলান: কে → কাজ → কী",
    head: ["বাংলা", "শব্দে-শব্দে (ভুল)", "সঠিক ইংরেজি"],
    rows: [
      ["আমরা চা খাই।", "We tea drink.", "We drink tea."],
      ["আমি ব্যাঙ্কে কাজ করি।", "I bank in work.", "I work in a bank."],
      ["সে আমাকে ফোন করেছিল।", "He me phone did.", "He called me."],
      ["আমার ছুটি দরকার।", "My leave need.", "I need a day off."],
    ],
  },

  { t: "h2", text: "বাড়িতে 15 মিনিট: কী করবেন" },
  {
    t: "ol",
    items: [
      "**জোরে বলুন, মনে মনে নয়।** 5 মিনিট যেকোনো টপিকে: আজকের দিন, আপনার কাজ, কালকের প্ল্যান। ফোনে রেকর্ড করুন, পরের দিন শুনুন।",
      "**শব্দ নয়, পুরো বাক্য মনে রাখুন।** “Can you send me the file?” এর মতো 5টা তৈরি বাক্য। শুধু শব্দের লিস্ট মুখস্থ করে বলা আসে না।",
      "**শুনে আবার বলুন।** 1–2 মিনিটের একটা পরিষ্কার ইংরেজি ভিডিও নিন, প্রতিটা বাক্যে থামিয়ে একইভাবে বলুন।",
      "**ছোট বাক্য বলুন।** বাংলায় লম্বা বাক্য ভেবে সেটা ট্রান্সলেট করবেন না। একটা কথা, একটা ছোট বাক্য।",
    ],
  },

  { t: "h2", text: "বাঙালিদের সাধারণ ভুল" },
  {
    t: "table",
    caption: "এই ভুলগুলো হয় বাংলা থেকে সোজা ট্রান্সলেট করার জন্য।",
    head: ["সাধারণ ভুল", "সঠিক ইংরেজি", "কেন হয়"],
    rows: [
      [
        "My sister, he is a teacher.",
        "My sister is a teacher.",
        "বাংলায় “সে” ছেলে-মেয়ে দুজনের জন্যই, তাই he আর she গুলিয়ে যায়",
      ],
      ["I am agree.", "I agree.", "“আমি একমত” এর সরাসরি অনুবাদ"],
      ["We discussed about it.", "We discussed it.", "“সম্পর্কে” জোড়ার অভ্যাস"],
      [
        "I am living here since 2 years.",
        "I have been living here for 2 years.",
        "“থেকে” মানেই since ভাবা",
      ],
      [
        "Today morning I went to office.",
        "This morning I went to the office.",
        "“আজ সকালে” এর শব্দে-শব্দে অনুবাদ",
      ],
    ],
  },
  {
    t: "p",
    text: "**উচ্চারণ:** very অনেক সময় “bhery” হয়ে যায়, s আর sh গুলিয়ে যায় (same / shame), z হয়ে যায় j (zero → “jero”)। এগুলো শুনে আর বলে ঠিক হয়, বই পড়ে নয়।",
  },

  { t: "h2", text: "কখন ক্লাস দরকার?" },
  {
    t: "p",
    text: "কয়েক সপ্তাহ ওপরের অভ্যাস করার পরেও যদি বলতে গিয়ে আটকে যান, তাহলে ঘাটতি জানার নয়, **বলার সুযোগ আর ভুল শোধরানোর**। 25–40 জনের ক্লাসে এক ঘণ্টায় বড়জোর 1–2 মিনিট বলার সুযোগ মেলে; প্রায় 6 জনের ব্যাচে মোটামুটি 8–10 মিনিট। [পুরো হিসেব](/blog/speaking-minutes-in-a-60-minute-class)।",
  },
  {
    t: "table",
    caption: "ফি মাসে মাসে, ট্যাক্স সহ। কোনো লোন বা অটো-ডেবিট নেই।",
    head: ["আপনার অবস্থা", "কোর্স", "ক্লাস আর ফি"],
    rows: [
      [
        "একটা পুরো বাক্যও কঠিন; বাংলায় বুঝতে চান",
        "[Basic Spoken English](/course-spoken-english-bengali)",
        "36টা ক্লাস · সপ্তাহে 3 × 70 মিনিট · ₹1,199/মাস",
      ],
      [
        "ইংরেজি বোঝেন, কিন্তু বলতে পারেন না",
        "[Communication Fundamentals](/course-communication-fundamentals)",
        "36টা ক্লাস · সপ্তাহে 3 × 70 মিনিট · ₹1,399/মাস",
      ],
      [
        "ছোট বাক্য হয়, কিন্তু tense আর flow ভেঙে যায়",
        "[Intermediate English Communication](/course-intermediate-english)",
        "48টা ক্লাস · সপ্তাহে 3 × 70 মিনিট · ₹1,999/মাস",
      ],
      [
        "শব্দ জানেন, কিন্তু বলতে গেলে জমে যান",
        "[Interactive Speaking](/course-interactive-speaking)",
        "36টা ক্লাস · সপ্তাহে 3 × 70 মিনিট · ₹1,599/মাস",
      ],
    ],
  },
  {
    t: "p",
    text: "Basic Spoken English-এ বাঙালিদের আলাদা ব্যাচ: টিচার বাংলায় বোঝান আর আপনি ইংরেজিতে বলেন। বাকি কোর্সগুলো ইংরেজিতে; Communication Fundamentals-এ আটকে গেলে বাংলায় সাহায্য মেলে। সব ক্লাস লাইভ অনলাইন; আমাদের অফিস [কলকাতায়](/spoken-english-classes-kolkata)।",
  },

  { t: "h2", text: "আমরা যা কথা দিই না" },
  {
    t: "ul",
    items: [
      "30 দিনে ফ্লুয়েন্সি নয়।",
      "কোনো সার্টিফিকেট নয়। ইন্টারভিউতে আপনার কথা শোনা হয়, কাগজ নয়।",
      "চাকরি বা প্রোমোশনের কোনো গ্যারান্টি নয়।",
      "16 বছরের কম বয়সীদের ক্লাস নেই, আর রোজকার ক্লাসও নেই।",
    ],
  },
  { t: "cta", course: "/course-spoken-english" },
];
