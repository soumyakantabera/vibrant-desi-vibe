import type { ArticleBody } from "@/content/blog/blocks";
import type { GuideView } from "@/content/pages/new-guides";
import { LINEUP } from "@/lib/fees";
import { IMG } from "@/lib/images";
import type { PageSeo } from "@/lib/seo";

/**
 * Basic Spoken English, one page per teaching language (24 December 2026):
 * /course-spoken-english-hindi and /course-spoken-english-bengali. Same course,
 * fee and teacher as /course-spoken-english; what differs is where speakers of
 * each language get stuck, so the two pages share facts and not examples.
 * English-primary: the guides written in Hindi and Bengali are
 * /spoken-english-in-hindi and /spoken-english-in-bengali.
 */
const B = LINEUP["spoken-english"];
const F = LINEUP["communication-fundamentals"];

export const BASIC_HINDI_PATH = "/course-spoken-english-hindi";
export const BASIC_BENGALI_PATH = "/course-spoken-english-bengali";

const hindiBody: ArticleBody = [
  { t: "h2", text: "Where Hindi speakers get stuck in English" },
  {
    t: "p",
    text: "You already know how to build a sentence. You do it in Hindi all day. The trouble starts when a Hindi sentence is moved into English one word at a time. Here are five common ones, and what to say.",
  },
  {
    t: "table",
    caption: "Hindi sentence, the word-by-word version, and the English you need.",
    head: ["In Hindi", "Word by word", "Say this", "What the teacher explains"],
    rows: [
      [
        "मैं बैंक में काम करता हूँ।",
        "I bank in work.",
        "I work in a bank.",
        "The action comes second",
      ],
      ["मुझे बुखार है।", "To me fever is.", "I have a fever.", "“मुझे … है” often becomes I have"],
      ["वह कल आया था।", "He tomorrow came.", "He came yesterday.", "कल has two English words"],
      [
        "उसने मुझे फ़ोन किया।",
        "He me phone did.",
        "He called me.",
        "One English verb for “फ़ोन किया”",
      ],
      [
        "लाइट बंद करो।",
        "Close the light.",
        "Turn off the light.",
        "बंद करो changes with the object",
      ],
    ],
  },
  { t: "h2", text: "Your first month, from Hindi to English" },
  {
    t: "table",
    caption: "An example. The teacher adjusts the topics to the batch.",
    head: ["Week", "Explained in Hindi", "You say in English"],
    rows: [
      ["1", "हूँ, है, हैं become am, is, are", "I am Aman. I am from Patna."],
      ["2", "Why the action moves to the middle; a, an, the", "I drink tea. She reads a book."],
      ["3", "मेरा, उसका; यह, वह, ये, वे", "This is my mother. That is her phone."],
      ["4", "Your own repeated slips", "My name is Aman. I work in a shop."],
    ],
  },
  { t: "h2", text: "How a 90-minute class runs" },
  {
    t: "ul",
    items: [
      "**About 30 minutes of grammar.** One pattern, explained in Hindi, with your questions in Hindi too.",
      "**About 60 minutes of speaking.** You say the sentences in English, in a batch of about 6, and the teacher corrects you as you go.",
      "**Less Hindi each month.** You hear more English as you follow more of it.",
    ],
  },
  { t: "h2", text: "Sounds that need attention" },
  {
    t: "p",
    text: "Hindi has one letter, व, where English has two sounds. So “vest” and “west” can come out the same. Many Hindi speakers also add a small “i” before school and station. You fix both by listening and repeating with a teacher.",
  },
  { t: "h2", text: "Fee and format" },
  {
    t: "table",
    head: ["What", "Basic Spoken English, explained in Hindi"],
    rows: [
      ["Fee", `${B.monthly}, inclusive of taxes, one month at a time`],
      ["Live classes", "2 a week, 90 minutes each. Not daily"],
      ["Batch", "About 6 learners, all Hindi speakers, the same teacher"],
      ["Length", "6 months, extendable"],
      ["Between classes", "The Bolo app, whenever you want, with a weekly teacher review"],
      ["Who can join", "Learners 16+ in India who understand Hindi"],
    ],
  },
  { t: "h2", text: "Who should choose something else" },
  {
    t: "ul",
    items: [
      `You read and understand simple English and only struggle to speak it: [${F.name}](${F.path}), ${F.monthly}, is taught in English.`,
      "You want a daily class, a certificate or a job promise. We offer none of these.",
      "You want to read a plan in Hindi first: open [the guide written in Hindi](/spoken-english-in-hindi).",
    ],
  },
  {
    t: "p",
    text: `The [full month-by-month syllabus](${B.path}#syllabus) and [your teacher](/educator) are on their own pages. If you are more comfortable in Bengali, see [Bengali to English](${BASIC_BENGALI_PATH}).`,
  },
  { t: "cta", course: B.path },
];

const bengaliBody: ArticleBody = [
  { t: "h2", text: "Where Bengali speakers get stuck in English" },
  {
    t: "p",
    text: "Bengali can leave out words that English must have. It also uses one word where English needs two. If nobody points this out, the same slips stay for years.",
  },
  {
    t: "table",
    caption: "Bengali sentence, the usual slip, and the English you need.",
    head: ["In Bengali", "The usual slip", "Say this", "What the teacher explains"],
    rows: [
      ["আমি শিক্ষক।", "I teacher.", "I am a teacher.", "Bengali needs no am, is or are here"],
      ["সে আমার বোন।", "He is my sister.", "She is my sister.", "সে can be he or she"],
      ["আমি জল খাই।", "I eat water.", "I drink water.", "খাওয়া covers both eat and drink"],
      ["পাঁচটা বই", "five book", "five books", "The number does not replace the s"],
      ["আমি যাই না।", "I go not.", "I don't go.", "না comes last; don't comes before the action"],
    ],
  },
  { t: "h2", text: "Your first month, from Bengali to English" },
  {
    t: "table",
    caption: "An example. The teacher adjusts the topics to the batch.",
    head: ["Week", "Explained in Bengali", "You say in English"],
    rows: [
      ["1", "The am, is and are that Bengali leaves out", "I am Mita. I am from Bardhaman."],
      ["2", "Who, then the action, then the rest; a, an, the", "I eat rice. He drinks tea."],
      ["3", "সে as he or she; এটা, ওটা, এগুলো, ওগুলো", "She is my sister. Those are her books."],
      ["4", "Your own repeated slips", "My name is Mita. I live with my family."],
    ],
  },
  { t: "h2", text: "What you do in each class" },
  {
    t: "ul",
    items: [
      "**Ask in Bengali.** If a rule is not clear, stop the teacher and ask. The first 30 minutes or so are for this.",
      "**Answer in English.** The next hour is short questions, small role-plays and correction, with about 6 learners in the batch.",
      "**Need less Bengali over time.** The teacher brings in more English as the batch gets used to it.",
    ],
  },
  { t: "h2", text: "Sounds that need attention" },
  {
    t: "p",
    text: "“Very” can sound like “bhery”, and “zero” like “jero”. S and sh also get mixed, so “same” and “shame” sound alike. These come up in the first weeks, because a clear sound helps people understand even a short sentence.",
  },
  { t: "h2", text: "Fee and format" },
  {
    t: "table",
    head: ["What", "Basic Spoken English, explained in Bengali"],
    rows: [
      ["Fee", `${B.monthly}, taxes included. You pay month by month`],
      ["Live classes", "2 a week of 90 minutes, online. No daily class"],
      ["Batch", "A separate Bengali batch: about 6 learners with one teacher"],
      ["Length", "A 6-month course. You can extend it"],
      [
        "Between classes",
        "Bolo, our practice app, when you feel like it. A teacher reviews once a week",
      ],
      ["Who can join", "Anyone 16 or older in India who understands Bengali"],
    ],
  },
  { t: "h2", text: "Who should choose something else" },
  {
    t: "ul",
    items: [
      `You can already make simple English sentences: look at [${F.name}](${F.path}), ${F.monthly}.`,
      "You want to sit in a classroom. We have an [office in Kolkata](/spoken-english-classes-kolkata), and every class is online.",
      "You need a certificate or an exam score. This course gives neither.",
    ],
  },
  {
    t: "p",
    text: `Prefer to read in Bengali? Here is [the guide written in Bengali](/spoken-english-in-bengali). You can also see the [full syllabus](${B.path}#syllabus) or the [Hindi to English page](${BASIC_HINDI_PATH}).`,
  },
  { t: "cta", course: B.path },
];

export const BASIC_LANGUAGE_VIEWS: Record<string, GuideView> = {
  [BASIC_HINDI_PATH]: {
    path: BASIC_HINDI_PATH,
    eyebrow: "Basic Spoken English · हिंदी से इंग्लिश",
    breadcrumb: "Hindi to English",
    h1: "Basic Spoken English",
    h1Accent: "from Hindi to English",
    standfirst: `A batch only for Hindi speakers, about 6 learners. The teacher explains in Hindi and you speak in English. 2 live classes a week, ${B.monthly}.`,
    shortAnswer: `Basic Spoken English from Hindi to English is a live online course for learners 16+ in India who cannot make full English sentences yet. The teacher explains in Hindi and you answer in English. There are 2 classes a week of 90 minutes, in a separate Hindi batch of about 6 learners, and the fee is ${B.monthly} inclusive of taxes. It is a 6-month course, paid one month at a time.`,
    image: IMG.spokenEnglish,
    alt: "Adult learner speaking in a live online English class explained in Hindi",
    waMessage:
      "Namaste, mujhe Basic Spoken English (Hindi se English) join karna hai. Mera goal: ___. Mera sheher: ___. Hafte mein 2 live class: haan / nahi.",
    ctaTitle: "Ask us in Hindi",
    ctaBody:
      "Send your goal and the times you are free. A teacher checks your level before you pay.",
    faqTitle: "Hindi to English: questions",
    body: hindiBody,
  },
  [BASIC_BENGALI_PATH]: {
    path: BASIC_BENGALI_PATH,
    eyebrow: "Basic Spoken English · বাংলা থেকে ইংরেজি",
    breadcrumb: "Bengali to English",
    h1: "Basic Spoken English",
    h1Accent: "from Bengali to English",
    standfirst: `A batch only for Bengali speakers, about 6 learners. Ask in Bengali, answer in English. 2 live classes a week, ${B.monthly}.`,
    shortAnswer: `Basic Spoken English from Bengali to English is for Bengali speakers, 16 or older and living in India, who are starting with their first English sentences. Grammar and new words are explained in Bengali, and you do the speaking in English. Classes are live online, twice a week for 90 minutes, in a separate Bengali batch of about 6 learners. The fee is ${B.monthly} inclusive of taxes for a 6-month course that you pay monthly.`,
    image: IMG.womanLaptop,
    alt: "Adult learner in a live online English class explained in Bengali",
    waMessage:
      "Nomoskar, ami Basic Spoken English (Bangla theke English) join korte chai. Amar goal: ___. Amar shohor: ___. Shoptahe 2to live class: hyan / na.",
    ctaTitle: "Ask us in Bengali",
    ctaBody:
      "Tell us what you need English for and when you are free. A teacher checks your level first.",
    faqTitle: "Bengali to English: questions",
    body: bengaliBody,
  },
};

export const BASIC_LANGUAGE_SEO: Record<string, PageSeo> = {
  [BASIC_HINDI_PATH]: {
    path: BASIC_HINDI_PATH,
    title: "Basic Spoken English: Hindi to English Live Course",
    description:
      "Learn to speak English from Hindi, in a separate Hindi batch of about 6. The teacher explains in Hindi. 2 live classes a week, ₹1,199 a month.",
    ogDescription: "Explained in Hindi. Spoken in English.",
    shortTitle: "Basic Spoken English: Hindi to English",
    keywords: [
      "hindi to english speaking course",
      "basic spoken english hindi to english",
      "spoken english course explained in hindi",
      "english speaking batch for hindi speakers",
      "hindi se english speaking course online",
      "हिंदी से इंग्लिश स्पीकिंग कोर्स",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.9,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Hindi to English", path: BASIC_HINDI_PATH },
    ],
    summary:
      "Basic Spoken English for Hindi speakers in India, 16+: a separate Hindi batch of about 6 learners, where the teacher explains in Hindi and the learner speaks in English. 2 live online classes a week of 90 minutes, ₹1,199/month inclusive of taxes, a 6-month course paid monthly. Covers what trips Hindi speakers: word order, “mujhe … hai”, kal, v and w. Same course and fee as /course-spoken-english.",
    faqs: [
      {
        q: "Is the whole class in Hindi?",
        a: "No. The teacher explains new grammar and difficult words in Hindi, and you speak in English. About 60 of the 90 minutes are for speaking. The amount of Hindi goes down as the months pass.",
      },
      {
        q: "Are Hindi and Bengali speakers in the same batch?",
        a: "No. Hindi speakers and Bengali speakers have separate batches of about 6 learners. In the Hindi batch, every explanation is in Hindi.",
      },
      {
        q: "What does the Hindi to English course cost?",
        a: "₹1,199 a month, inclusive of taxes, for 2 live classes a week of 90 minutes. You pay one month at a time. The fee is the same whether the teacher explains in Hindi or Bengali.",
      },
      {
        q: "I studied in a Hindi school. Will I be able to follow?",
        a: "Yes, if you understand Hindi and can read simple English letters and words. Tell the teacher your level in the consultation, and you will hear honestly whether this course fits before you pay.",
      },
      {
        q: "How long until I can introduce myself in English?",
        a: "A short introduction is part of the first month's plan. How comfortable it feels depends on your starting point and how often you speak in class. We do not promise fluency by a date.",
      },
      {
        q: "Do I need to write in Hindi or English?",
        a: "Mostly you speak. You read short English sentences and may note down new words in whichever script helps you. There is no written exam.",
      },
    ],
  },
  [BASIC_BENGALI_PATH]: {
    path: BASIC_BENGALI_PATH,
    title: "Basic Spoken English: Bengali to English Live Course",
    description:
      "A separate batch for Bengali speakers starting to speak English. Ask in Bengali, answer in English. Live online twice a week, ₹1,199 a month.",
    ogDescription: "Ask in Bengali. Answer in English.",
    shortTitle: "Basic Spoken English: Bengali to English",
    keywords: [
      "bengali to english speaking course",
      "basic spoken english bengali to english",
      "spoken english course explained in bengali",
      "english speaking batch for bengali speakers",
      "bangla to english spoken course online",
      "বাংলা থেকে ইংরেজি স্পোকেন কোর্স",
    ],
    ogImage: "/og/spoken-english.jpg",
    priority: 0.9,
    changefreq: "monthly",
    dateModified: "2026-12-24",
    breadcrumb: [
      { name: "Guides", path: "/guides" },
      { name: "Bengali to English", path: BASIC_BENGALI_PATH },
    ],
    summary:
      "Basic Spoken English for Bengali speakers in India, 16+: a separate Bengali batch of about 6 learners, with grammar and new words explained in Bengali and all speaking in English. Live online twice a week for 90 minutes, ₹1,199/month inclusive of taxes, 6 months, paid monthly. Covers what trips Bengali speakers: the missing am/is/are, he and she, eat and drink, plurals, v and z. Same course and fee as /course-spoken-english.",
    faqs: [
      {
        q: "Will the teacher speak Bengali in class?",
        a: "Yes, to explain. When a rule or a word is not clear, the teacher explains it in Bengali and you then say the sentence in English. You hear more English as the course goes on.",
      },
      {
        q: "Is there a separate batch for Bengali speakers?",
        a: "Yes. The Bengali batch is separate from the Hindi batch, with about 6 learners. You will not sit through explanations in a language you do not use.",
      },
      {
        q: "How much is the Bengali to English course?",
        a: "₹1,199 a month with taxes included. That covers 2 live classes a week of 90 minutes, practice materials, the Bolo app and a weekly teacher review. There is no auto-debit.",
      },
      {
        q: "Can I attend in person in Kolkata?",
        a: "No, every class is live online. We have an office in Kolkata that you can visit by appointment, but it is not a classroom.",
      },
      {
        q: "I keep mixing up he and she. Does the course cover that?",
        a: "Yes. Bengali uses সে for both, so this slip is common. He, she, his and her come in the first month, and the teacher corrects them when you speak.",
      },
      {
        q: "What do I take after this course?",
        a: "Most learners then move to Communication Fundamentals, ₹1,399 a month, which is taught in English. Your teacher tells you when you are ready, or you can extend this course month by month.",
      },
    ],
  },
};
