import type { ArticleBody } from "@/content/blog/blocks";
import { FROM_FEE, LINEUP } from "@/lib/fees";

/**
 * "Your city" section of /best-online-spoken-english-classes-india.
 *
 * One page names every place we teach online. Cities with a page of their own
 * (src/content/cities) are linked from their row. Each row must say something particular to that city's
 * work or languages: a row that would fit any city does not belong here.
 *
 * Which courses we offer where was set by the owner on 26 December 2026:
 * Kolkata, North, Central, West and the North-East get all courses; the South gets
 * Interactive Speaking and Intermediate only, because no teacher explains in a
 * South Indian language. Rows describe situations, never learner numbers.
 */
const basic = LINEUP["spoken-english"];
const fundamentals = LINEUP["communication-fundamentals"];
const intermediate = LINEUP["intermediate-english"];
const interactive = LINEUP["interactive-speaking"];

const HEAD = ["City", "Where English gets stuck"];

export const INDIA_REGIONS: ArticleBody = [
  { t: "h2", text: "Spoken English classes by city: the local problem and the course that fits" },
  {
    t: "p",
    text: `Our office is in Kolkata and every class is live online, so the teacher, the batch of about 6 and the fee (from ${FROM_FEE.monthly}) are the same in every city. What changes is the language you think in and the English your work asks for. Pick your city, or the one nearest to you:`,
  },
  {
    t: "ul",
    items: [
      "[Kolkata, Howrah, Durgapur and Siliguri](/best-online-spoken-english-classes-india#kolkata-howrah-durgapur-and-siliguri-all-courses-with-help-in-bengali)",
      "[Delhi, Noida, Lucknow, Jaipur and Chandigarh](/best-online-spoken-english-classes-india#delhi-noida-lucknow-jaipur-and-chandigarh-all-courses-with-help-in-hin)",
      "[Patna, Ranchi, Jamshedpur and Bhubaneswar](/best-online-spoken-english-classes-india#patna-ranchi-jamshedpur-and-bhubaneswar-all-courses)",
      "[Indore, Bhopal, Jabalpur and Raipur](/best-online-spoken-english-classes-india#indore-bhopal-jabalpur-and-raipur-all-courses-with-help-in-hindi)",
      "[Guwahati, Silchar, Agartala and Shillong](/best-online-spoken-english-classes-india#guwahati-silchar-agartala-and-shillong-all-courses)",
      "[Bengaluru, Hyderabad, Chennai and Kochi](/best-online-spoken-english-classes-india#bengaluru-hyderabad-chennai-and-kochi-interactive-speaking-and-interme)",
      "[Mumbai, Pune, Ahmedabad and Surat](/best-online-spoken-english-classes-india#mumbai-pune-ahmedabad-and-surat-all-courses)",
    ],
  },

  { t: "h3", text: "Kolkata, Howrah, Durgapur and Siliguri: all courses, with help in Bengali" },
  {
    t: "p",
    lang: "bn-IN",
    text: `**বাংলায় ভাবেন, ইংরেজিতে আটকে যান?** Basic Spoken English-এ বাঙালিদের আলাদা ব্যাচ আছে। টিচার বাংলায় বোঝান, আপনি ইংরেজিতে বলেন। ব্যাচে প্রায় ৬ জন, তাই প্রতিটি ক্লাসে আপনার বলার সময় থাকে। ফি মাসে ${basic.display}। পুরোটা বাংলায় পড়ুন: [বাংলায় স্পোকেন ইংলিশ গাইড](/spoken-english-in-bengali)।`,
  },
  {
    t: "p",
    text: "Many people here read English well and still build the sentence in Bengali first. The verb then lands at the end, and he and she get mixed up. See the [Bengali to English course](/course-spoken-english-bengali) and the [Kolkata page](/spoken-english-classes-kolkata).",
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "Kolkata and Howrah",
        "Sector V interviews, bank counters and client calls: you know the answer, but Bengali comes first",
      ],
      [
        "Durgapur and Asansol",
        "Plant and engineering work runs in Bengali and Hindi, then the campus or promotion interview is in English",
      ],
      [
        "Siliguri",
        "Tourism, tea and transport bring visitors and buyers from outside, so short, clear spoken English matters daily",
      ],
    ],
  },

  {
    t: "h3",
    text: "Delhi, Noida, Lucknow, Jaipur and Chandigarh: all courses, with help in Hindi",
  },
  {
    t: "p",
    text: `School English was mostly reading and writing, so the rule is known and the sentence still will not come out. If a full sentence is hard, start with the [Hindi to English course](/course-spoken-english-hindi) (${basic.monthly}). If you know some English, take [Communication Fundamentals](/course-communication-fundamentals) (${fundamentals.monthly}). If you freeze at work, take [Interactive Speaking](/course-interactive-speaking) (${interactive.monthly}). This covers Delhi NCR, Uttar Pradesh, Rajasthan, Punjab, Haryana, Uttarakhand, Himachal Pradesh and Jammu.`,
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "[Delhi](/spoken-english-classes-delhi-ncr), Gurugram and Faridabad",
        "Office calls move fast between Hindi and English, and shifts rule out a fixed early-evening class",
      ],
      [
        "Noida, Greater Noida and Ghaziabad",
        "Voice-process and IT hiring tests spoken English in the first round, often together with Hindi",
      ],
      [
        "[Lucknow](/spoken-english-classes-lucknow)",
        "Polished, polite Hindi and Urdu, but English feels like a performance and not a conversation",
      ],
      [
        "Kanpur, Agra and Meerut",
        "Leather, footwear and sports-goods sellers need to talk price, quality and delivery with outside buyers",
      ],
      [
        "Varanasi and Prayagraj",
        "Students prepare for written exams for years, then face an interview panel with little speaking practice",
      ],
      [
        "[Jaipur](/spoken-english-classes-jaipur), Udaipur and Jodhpur",
        "Hotels, handicrafts and guides use learnt lines, and get stuck when a guest asks something new",
      ],
      [
        "Kota, Ajmer and Bikaner",
        "Study is about marks, so introductions and admission interviews are left until the last week",
      ],
      [
        "[Chandigarh](/spoken-english-classes-chandigarh), Mohali and Panchkula",
        "IT and service interviews want clear, steady answers in English, after a day in Punjabi and Hindi",
      ],
      [
        "Ludhiana, Jalandhar and Amritsar",
        "Export, family business and plans to go abroad call for real conversation, not only an exam score",
      ],
      [
        "Dehradun, Shimla and Jammu",
        "School and hospitality towns, where many understand English well but rarely get to answer in it",
      ],
    ],
  },

  { t: "h3", text: "Patna, Ranchi, Jamshedpur and Bhubaneswar: all courses" },
  {
    t: "p",
    text: "Many people from Bihar and Jharkhand study or work in Delhi, Pune or Bengaluru, where English is the shared language at the office. Hindi speakers can start in the Hindi batch. We do not explain in Odia: learners from Odisha need to be comfortable in Hindi, Bengali or simple English.",
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "[Patna](/spoken-english-classes-patna) and Gaya",
        "Strong written preparation for bank and government exams, then silence when the interviewer asks a follow-up",
      ],
      [
        "Muzaffarpur, Bhagalpur, Darbhanga and Purnia",
        "Few people nearby to practise with, and Maithili, Bhojpuri or Hindi all day outside class",
      ],
      [
        "[Ranchi](/spoken-english-classes-ranchi) and Hazaribagh",
        "College and campus rounds ask for a spoken introduction that was never practised aloud",
      ],
      [
        "Jamshedpur, Dhanbad and Bokaro",
        "Steel and mining engineers know the work, but reports and reviews with head office are in English",
      ],
      [
        "[Bhubaneswar](/spoken-english-classes-bhubaneswar) and Cuttack",
        "IT and college placements test speaking, while most practice so far was written",
      ],
    ],
  },

  { t: "h3", text: "Indore, Bhopal, Jabalpur and Raipur: all courses, with help in Hindi" },
  {
    t: "p",
    text: "In Madhya Pradesh and Chhattisgarh, English is often taught in Hindi for written exams, with little speaking. You can write the rule and still not say the sentence. Speaking in every class is the part that is missing.",
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "[Indore](/spoken-english-classes-indore)",
        "IT and business jobs want client-ready English, but the day runs in Hindi",
      ],
      [
        "[Bhopal](/spoken-english-classes-bhopal) and Ujjain",
        "State-exam and college students know grammar terms, and hesitate in an interview",
      ],
      [
        "Gwalior and Jabalpur",
        "Grammar for exams is easy to find; a small group to speak with is not",
      ],
      [
        "Raipur, Bhilai and Bilaspur",
        "Steel, power and public-sector careers reach a point where presentations and reviews need spoken English",
      ],
    ],
  },

  { t: "h3", text: "Guwahati, Silchar, Agartala and Shillong: all courses" },
  {
    t: "p",
    text: "Needs differ from state to state here. In Meghalaya, Mizoram and Nagaland English is already used in school and offices, so [Interactive Speaking](/course-interactive-speaking) usually fits better than a basics course. In Tripura and the Barak Valley the Bengali batch works well. In Assam, Manipur, Arunachal Pradesh and Sikkim, choose by level. We do not explain in Assamese, Meitei or other local languages.",
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "[Guwahati](/spoken-english-classes-guwahati)",
        "Bank, government and support-centre interviews in English, after a day in Assamese or Hindi",
      ],
      [
        "Dibrugarh, Jorhat and Tezpur",
        "Tea, oil and university towns with little live speaking practice close to home",
      ],
      [
        "Silchar and [Agartala](/spoken-english-classes-agartala)",
        "Bengali speakers who translate word by word, and can have it explained in Bengali",
      ],
      [
        "Shillong, Aizawl and Kohima",
        "Comfortable everyday English; interviews and formal presentations are the harder part",
      ],
      [
        "Imphal, Itanagar and Gangtok",
        "Moving to a metro for study or work means speaking up among strangers from the first week",
      ],
    ],
  },

  {
    t: "h3",
    text: "Bengaluru, Hyderabad, Chennai and Kochi: Interactive Speaking and Intermediate",
  },
  {
    t: "p",
    text: `We do not teach in Tamil, Telugu, Kannada or Malayalam. So in Karnataka, Telangana, Andhra Pradesh, Tamil Nadu and Kerala we offer the two courses that run in English. Take [Interactive Speaking](/course-interactive-speaking) (${interactive.monthly}) if your grammar is mostly fine and you freeze when you speak. Take [Intermediate English Communication](/course-intermediate-english) (${intermediate.monthly}) if you get by, but the same mistakes show in emails and meetings. Both need about B1 level. If you need the basics explained in your own language, a local teacher is the better choice.`,
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "[Bengaluru](/spoken-english-classes-bengaluru)",
        "Engineers read and write English all day, then go quiet in standups, demos and client calls",
      ],
      [
        "[Hyderabad](/spoken-english-classes-hyderabad) and Secunderabad",
        "Technology and pharma teams must explain a problem clearly to reviewers and clients abroad",
      ],
      [
        "[Chennai](/spoken-english-classes-chennai)",
        "Good written English from college, but fast calls on the OMR corridor leave no time to compose a reply",
      ],
      [
        "[Coimbatore](/spoken-english-classes-coimbatore), Salem and Hosur",
        "Engineering and textile firms deal with outside buyers, and technical people have to do the talking",
      ],
      [
        "Madurai and Tiruchirappalli",
        "Engineering students clear the written test and lose confidence in the group discussion",
      ],
      [
        "[Kochi](/spoken-english-classes-kochi), Thiruvananthapuram and Kozhikode",
        "IT, health care and jobs abroad need natural follow-up questions, not prepared answers",
      ],
      [
        "Mysuru, Mangaluru, Hubballi and Belagavi",
        "Graduates moving to Bengaluru meet English as the office language in week one",
      ],
      [
        "[Visakhapatnam](/spoken-english-classes-visakhapatnam), Vijayawada, Warangal and Karimnagar",
        "Strong technical marks, and few chances to speak English aloud before the campus drive",
      ],
    ],
  },

  { t: "h3", text: "Mumbai, Pune, Ahmedabad and Surat: all courses" },
  {
    t: "p",
    text: "In Maharashtra, Gujarat and Goa, teachers explain in Hindi when you are stuck, not in Marathi, Gujarati or Konkani. If Hindi is comfortable for you, every course is open.",
  },
  {
    t: "table",
    head: HEAD,
    rows: [
      [
        "[Mumbai](/spoken-english-classes-mumbai), Thane and Navi Mumbai",
        "Bank, media and support work is quick: the customer does not wait while you translate in your head",
      ],
      [
        "[Pune](/spoken-english-classes-pune)",
        "Marathi-medium graduates know the answer in an IT interview and freeze while saying it",
      ],
      [
        "[Nagpur](/spoken-english-classes-nagpur), Nashik and Chh. Sambhajinagar",
        "Plant and office jobs are done in Marathi and Hindi until an audit or a head-office call",
      ],
      [
        "Kolhapur and Solapur",
        "Students leave for Pune or Mumbai and meet spoken English for the first time at placement",
      ],
      [
        "[Ahmedabad](/spoken-english-classes-ahmedabad) and Gandhinagar",
        "GIFT City and finance roles expect English, while business is done in Gujarati and Hindi",
      ],
      [
        "[Surat](/spoken-english-classes-surat), Vadodara and Rajkot",
        "Textile, diamond and engineering sellers know the product but hand the English call to someone else",
      ],
      [
        "Panaji and Margao",
        "Hotel and tourism teams handle greetings easily; complaints and changes are harder",
      ],
    ],
  },

  {
    t: "p",
    text: "Your city is not here? The classes are the same online. These are common situations, not a judgement of anyone in a city: a teacher hears you speak before you pay and tells you which course fits.",
  },
];
