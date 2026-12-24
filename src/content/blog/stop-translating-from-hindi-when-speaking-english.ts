import type { ArticleBody } from "./blocks";

/** /blog/stop-translating-from-hindi-when-speaking-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Someone asks you a question in English. You think of the answer in Hindi, change it word by word, check the grammar, and by then they are talking to someone else. If this is you, your English may be better than it sounds. The slow part is the changing.",
  },
  { t: "h2", text: "Why the pause happens" },
  {
    t: "p",
    text: "Hindi keeps the action for the end: हम कल रिपोर्ट भेजेंगे. English wants it early: We will send the report tomorrow. So you have to finish the whole Hindi sentence in your head before you can start the English one. The longer the sentence, the longer the silence.",
  },
  { t: "h2", text: "Start with who and the action" },
  {
    t: "p",
    text: "Say two words first and add the rest after. The listener already knows what you are talking about, and you have time to find the next word.",
  },
  {
    t: "table",
    caption: "Begin with the first column. Add the second when it comes.",
    head: ["Say first", "Then add", "What you were thinking"],
    rows: [
      ["I need", "a day off on Friday.", "मुझे शुक्रवार को छुट्टी चाहिए।"],
      ["She called", "me in the morning.", "उसने सुबह मुझे फ़ोन किया।"],
      ["We are waiting", "for your reply.", "हम आपके जवाब का इंतज़ार कर रहे हैं।"],
      ["I didn't understand", "the last point.", "मुझे आख़िरी बात समझ नहीं आई।"],
    ],
  },
  { t: "h2", text: "Learn the whole line" },
  {
    t: "p",
    text: "Some Hindi lines have a ready English line that looks nothing like them. Translating these will not work, so learn them whole.",
  },
  {
    t: "ul",
    items: [
      "मुझे देर हो रही है। → **I'm running late.** (“I'm getting late” is the word-by-word version.)",
      "कोई बात नहीं। → **No problem.** or **That's all right.**",
      "मेरा वो मतलब नहीं था। → **That's not what I meant.**",
      "एक मिनट रुकिए। → **Give me a minute, please.**",
    ],
  },
  { t: "h2", text: "Try it on your own day" },
  {
    t: "ol",
    items: [
      "Take one thing you will do today. Say it in English in five words or fewer.",
      "Add where or when.",
      "Say it once more without stopping.",
      "If a word is missing, use an easier one. “The thing for the door” is fine until you learn “handle”.",
    ],
  },
  { t: "h2", text: "When you need a teacher" },
  {
    t: "p",
    text: "If you can do the steps above and only need more speaking time, [Communication Fundamentals](/course-communication-fundamentals) is taught in English. If a five-word sentence is still hard, a class [explained in Hindi](/course-spoken-english-hindi) is the easier place to start. The [1-minute level check](/english-speaking-level-test) tells you which.",
  },
  { t: "cta", course: "/course-spoken-english" },
];
