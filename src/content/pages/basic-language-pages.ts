import { sessionFaq } from "@/lib/session-faq";
import { examFaq } from "@/lib/monthly-exam";
import type { PageSeo } from "@/lib/seo";

/**
 * Search text and FAQs of the two Basic Spoken English course pages, one per
 * teaching language (their content is src/lib/basic-language-courses.ts):
 * /course-spoken-english-hindi and /course-spoken-english-bengali. Same course,
 * fee and teacher as /course-spoken-english; what differs is where speakers of
 * each language get stuck, so the two pages share facts and not examples.
 * English-primary: the guides written in Hindi and Bengali are
 * /spoken-english-in-hindi and /spoken-english-in-bengali.
 */
export const BASIC_HINDI_PATH = "/course-spoken-english-hindi";
export const BASIC_BENGALI_PATH = "/course-spoken-english-bengali";

export const BASIC_LANGUAGE_SEO: Record<string, PageSeo> = {
  [BASIC_HINDI_PATH]: {
    path: BASIC_HINDI_PATH,
    title: "Basic Spoken English: Hindi to English Live Course",
    description:
      "Learn to speak English from Hindi, in a separate Hindi batch of about 6. The teacher explains in Hindi. 36 live sessions in 3 months, ₹1,199 a month.",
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
    dateModified: "2026-12-27",
    breadcrumb: [
      { name: "English & Career Courses", path: "/english-career" },
      { name: "Basic Spoken English", path: "/course-spoken-english" },
      { name: "Hindi to English", path: BASIC_HINDI_PATH },
    ],
    summary:
      "Basic Spoken English for Hindi speakers in India, 16+: a separate Hindi batch of about 6 learners, where the teacher explains in Hindi and the learner speaks in English. 3 live online classes a week of 70 minutes, ₹1,199/month inclusive of taxes, a 3-month course of 36 live sessions paid monthly. Covers what trips Hindi speakers: word order, “mujhe … hai”, kal, v and w. The teacher takes an exam at the end of every month. Same course and fee as /course-spoken-english.",
    faqs: [
      sessionFaq("spoken-english", "Basic Spoken English: Hindi to English"),
      {
        q: "Is the whole class in Hindi?",
        a: "No. The teacher explains new grammar and difficult words in Hindi, and you speak in English. About 50 of the 70 minutes are for speaking. The amount of Hindi goes down as the months pass.",
      },
      examFaq("Basic Spoken English: Hindi to English"),
      {
        q: "Are Hindi and Bengali speakers in the same batch?",
        a: "No. Hindi speakers and Bengali speakers have separate batches of about 6 learners. In the Hindi batch, every explanation is in Hindi.",
      },
      {
        q: "What does the Hindi to English course cost?",
        a: "₹1,199 a month, inclusive of taxes, for 3 live classes a week of 70 minutes, 36 sessions in the 3-month course. You pay one month at a time. The fee is the same whether the teacher explains in Hindi or Bengali.",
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
        a: "Mostly you speak. You read short English sentences and may note down new words in whichever script helps you.",
      },
    ],
  },
  [BASIC_BENGALI_PATH]: {
    path: BASIC_BENGALI_PATH,
    title: "Basic Spoken English: Bengali to English Live Course",
    description:
      "A separate batch for Bengali speakers starting to speak English. Ask in Bengali, answer in English. 36 live sessions in 3 months, ₹1,199 a month.",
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
    dateModified: "2026-12-27",
    breadcrumb: [
      { name: "English & Career Courses", path: "/english-career" },
      { name: "Basic Spoken English", path: "/course-spoken-english" },
      { name: "Bengali to English", path: BASIC_BENGALI_PATH },
    ],
    summary:
      "Basic Spoken English for Bengali speakers in India, 16+: a separate Bengali batch of about 6 learners, with grammar and new words explained in Bengali and all speaking in English. Live online three times a week for 70 minutes, ₹1,199/month inclusive of taxes, 36 live sessions in 3 months, paid monthly. Covers what trips Bengali speakers: the missing am/is/are, he and she, eat and drink, plurals, v and z. The teacher takes an exam at the end of every month. Same course and fee as /course-spoken-english.",
    faqs: [
      sessionFaq("spoken-english", "Basic Spoken English: Bengali to English"),
      {
        q: "Will the teacher speak Bengali in class?",
        a: "Yes, to explain. When a rule or a word is not clear, the teacher explains it in Bengali and you then say the sentence in English. You hear more English as the course goes on.",
      },
      examFaq("Basic Spoken English: Bengali to English"),
      {
        q: "Is there a separate batch for Bengali speakers?",
        a: "Yes. The Bengali batch is separate from the Hindi batch, with about 6 learners. You will not sit through explanations in a language you do not use.",
      },
      {
        q: "How much is the Bengali to English course?",
        a: "₹1,199 a month with taxes included. That covers 3 live classes a week of 70 minutes (36 sessions in the 3-month course), practice materials, the Bolo app and a weekly teacher review. There is no auto-debit.",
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
