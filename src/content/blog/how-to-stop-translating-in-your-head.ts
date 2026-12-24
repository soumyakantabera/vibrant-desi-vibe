import type { ArticleBody } from "./blocks";

/** /blog/how-to-stop-translating-in-your-head (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Someone asks, “Why are you late?” In your head: “बस देर से आई” or “বাস দেরিতে এসেছে”. Now you look for bus, then late, then came, then the order. By the time the sentence is ready, the other person has moved on. You knew every word. Putting them in a new order took the time.",
  },
  { t: "h2", text: "The word-order trap" },
  {
    t: "p",
    text: "Hindi and Bengali put the action at the end. English puts it right after the person. If you plan the full sentence in your language, every English sentence has to be taken apart and put back together.",
  },
  {
    t: "wordorder",
    title: "Watch the action word move",
    legend: { who: "Who", action: "Action", rest: "Everything else" },
    sets: [
      [
        {
          name: "Hindi",
          lang: "hi",
          words: [
            { text: "मैं", role: "who" },
            { text: "दिल्ली में", role: "rest" },
            { text: "रहता हूँ", role: "action" },
          ],
        },
        {
          name: "Bengali",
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
          name: "Hindi",
          lang: "hi",
          words: [
            { text: "हम", role: "who" },
            { text: "कल रिपोर्ट", role: "rest" },
            { text: "भेजेंगे", role: "action" },
          ],
        },
        {
          name: "Bengali",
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
    say: "Say **who** and the **action** first. The rest can come late.",
  },
  { t: "h2", text: "Drill 1: who + action, then stop" },
  {
    t: "p",
    text: "Say only the first two pieces of the sentence: “I need…”, “She called…”, “We finished…”. Do ten in a row. Then add one more piece: “I need the file.” Most translated sentences go wrong at the action, so practise that part on its own.",
  },
  { t: "h2", text: "Drill 2: learn the phrase, not the words" },
  {
    t: "p",
    text: "Some phrases break when you translate them word by word. Learn them as one block.",
  },
  {
    t: "table",
    caption: "Blocks to learn whole.",
    head: ["Word-for-word", "What English says"],
    rows: [
      ["I am having two brothers", "I have two brothers"],
      ["Open the light", "Turn on the light"],
      ["I have a doubt", "I have a question"],
      ["Say me the reason", "Tell me the reason"],
      ["My head is paining", "I have a headache"],
      ["What is your good name?", "What is your name?"],
    ],
  },
  { t: "h2", text: "Drill 3: narrate small things" },
  {
    t: "p",
    text: "While you make tea or walk to the bus, say what is happening in short sentences: “I am locking the door. It is raining. I forgot my umbrella.” There is nothing to translate, because you are describing what you see.",
  },
  { t: "h2", text: "Drill 4: answer before you plan" },
  {
    t: "p",
    text: "Ask a friend to give you simple questions and allow yourself two seconds to begin. Start with the easiest true thing: “Yes, I do.” “Not yet.” “I think so, because…”. An imperfect start keeps the conversation alive. You can fix the grammar in the next sentence.",
  },
  { t: "h2", text: "Where your own language still helps" },
  {
    t: "p",
    text: "A rule is often quicker to understand in Hindi or Bengali. After that, say it in English several times. That is how [Basic Spoken English](/course-spoken-english) runs: 30 minutes on one pattern, 60 minutes of you using it. If you already build simple sentences and only need to say them faster, [Communication Fundamentals](/course-communication-fundamentals) or [Interactive Speaking](/course-interactive-speaking) fits better.",
  },
  {
    t: "p",
    text: "More patterns and mistakes in your language: [Spoken English in Hindi](/spoken-english-in-hindi) and [Spoken English in Bengali](/spoken-english-in-bengali).",
  },
  { t: "cta", course: "/course-spoken-english" },
];
