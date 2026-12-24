import type { ArticleBody } from "./blocks";

/** /blog/how-to-speak-in-a-group-discussion (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Most people prepare for a group discussion by reading about topics. Then the topic comes, eight people talk at once, and they never find a gap. They had plenty to say. So this page is about getting in, and what to say once you are in.",
  },
  { t: "h2", text: "What your turn should sound like" },
  {
    t: "p",
    text: "Link to the last speaker, make your point, conclude, stop. It takes under 20 seconds.",
  },
  {
    t: "clock",
    title: "One GD entry: should college attendance be compulsory?",
    parts: [
      {
        seconds: 5,
        label: "Link",
        line: "“Aman said attendance builds discipline, and I agree for the first year.”",
      },
      {
        seconds: 6,
        label: "Point",
        line: "“In the final year, though, many students have internships.”",
      },
      {
        seconds: 7,
        label: "Conclusion",
        line: "“So I’d make it compulsory for two years and flexible after that.”",
      },
    ],
    say: "Stop there and listen. Your next entry needs something to link to.",
  },
  { t: "p", text: "Aim for three or four entries like this, spread across the discussion." },
  { t: "h2", text: "Lines to know before you walk in" },
  {
    t: "table",
    caption: "Learn two from each row, so the phrase comes without effort.",
    head: ["You want to", "Say"],
    rows: [
      ["Open", "“Let’s first agree on what we mean by…” · “I see two sides to this.”"],
      ["Enter", "“Adding to what Riya said…” · “Can I come in here?”"],
      ["Give a reason", "“The main reason is…” · “For example, in my college…”"],
      ["Disagree", "“I see it differently, because…” · “That’s true in cities. In small towns…”"],
      ["Bring someone in", "“We haven’t heard from Imran yet.” · “What do you think?”"],
      ["Bring the group back", "“We’re moving away from the topic. Can we return to…?”"],
      [
        "Summarise",
        "“So far we have agreed on two things.” · “Most of us feel…, but cost is still open.”",
      ],
    ],
  },
  { t: "h2", text: "Mistakes that cost people the round" },
  {
    t: "ul",
    items: [
      "**Speaking over someone.** Raise your voice slightly at the end of their sentence, not in the middle of it.",
      "**One long speech.** After 30 seconds the group stops listening and someone cuts in.",
      "**Repeating a point with new words.** Add a reason or an example, or pass.",
      "**“You are wrong.”** Disagree with the idea: “I see it differently.”",
      "**Summarising only your own points.** A summary includes the disagreement.",
    ],
  },
  { t: "h2", text: "How to practise in four sessions" },
  {
    t: "ol",
    items: [
      "**Alone:** take a topic and say one full entry in 20 seconds. Do five topics.",
      "**With one friend:** they speak, and you must enter within three seconds of their last word.",
      "**With four or more people:** ten minutes on a timer. Record it. Count your entries.",
      "**Again, with a rule:** every entry must use another person’s name or idea.",
    ],
  },
  { t: "h2", text: "When the problem is English, not the GD" },
  {
    t: "p",
    text: "If you have the point in Hindi or Bengali and cannot get it out in English in time, phrases will help a little and speaking practice will help more. [GDPI & Interview Preparation](/course-gdpi-preparation) is 13 classes in 4 weeks for people who already speak in full sentences and have a round coming up. If you have months, [Interactive Speaking](/course-interactive-speaking) has discussions and debates in every month of the course. If sentences are still hard, start with [Communication Fundamentals](/course-communication-fundamentals).",
  },
  {
    t: "p",
    text: "After the GD comes the interview: [HR round questions and answers](/blog/hr-round-questions-and-answers-in-english).",
  },
  { t: "cta", course: "/course-gdpi-preparation" },
];
