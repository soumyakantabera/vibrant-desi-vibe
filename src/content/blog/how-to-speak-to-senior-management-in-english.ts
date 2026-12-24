import type { ArticleBody } from "./blocks";

/** /blog/how-to-speak-to-senior-management-in-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "**To speak to senior management in English, give the status in your first sentence, then the risk, then what you need. Stop at about 45 seconds and let them ask.**",
  },
  {
    t: "p",
    text: "You speak every day with your team and it goes well. Then a director joins the call, asks “So where are we on this?”, and you start from the beginning of the project. Four minutes later they stop you. The English was fine. The order was wrong for that listener.",
  },
  { t: "h2", text: "Start with the answer" },
  {
    t: "p",
    text: "Your team needs the full story because they have to do the work. A senior person usually wants to know three things: are we on track, what is the risk, and do you need something from me. Give them in that order.",
  },
  {
    t: "table",
    caption: "The same update for two listeners.",
    head: ["To your team", "To a senior leader"],
    rows: [
      [
        "“The vendor API changed on Monday, so we rewrote the login part, and then testing found two more issues…”",
        "“We are one week late. The new date is 14 February.”",
      ],
      [
        "“I spoke to Ravi and he will check with the vendor.”",
        "“The risk is the vendor. We get their answer on Friday.”",
      ],
      [
        "“If someone can help with testing, it will be good.”",
        "“I need one tester for two weeks. Can you approve that today?”",
      ],
    ],
  },
  { t: "h2", text: "A 45-second update" },
  {
    t: "clock",
    title: "What to say, and for how long",
    parts: [
      {
        seconds: 10,
        label: "Status",
        line: "“We are on track for March.” Or “We are one week late.”",
      },
      {
        seconds: 15,
        label: "Reason",
        line: "One cause, in words a person outside your team understands.",
      },
      { seconds: 10, label: "Risk", line: "What could still go wrong, and when you will know." },
      {
        seconds: 10,
        label: "Ask",
        line: "A decision, a person or a date. If you need nothing, say so.",
      },
    ],
    say: "Then stop talking. They will ask for the part they care about.",
  },
  { t: "h2", text: "Explain technical work without technical words" },
  {
    t: "ul",
    items: [
      "Say what it does for the user or the company. “We moved to a new database” becomes “Reports now open in 5 seconds. They took a minute before.”",
      "Give a number with its meaning: “Error rate is 2%, so about 20 customers a day call us.”",
      "Say the full form of an abbreviation once.",
      "Keep the details ready for questions. Do not put them in the first answer.",
    ],
  },
  { t: "h2", text: "When they interrupt you" },
  {
    t: "p",
    text: "Senior people interrupt because they are short of time. It is rarely about your English. Answer the question they asked, then ask if you should go on.",
  },
  {
    t: "example",
    label: "Lines to keep ready",
    lines: [
      "“Short answer: yes, by Thursday. Shall I explain how?”",
      "“I don’t have that number here. I’ll send it by 4 today.”",
      "“That’s a fair point. The reason we chose this was cost.”",
      "“May I finish one thing? It affects the date.”",
      "“Let me check I understood. You want the cost for both options?”",
    ],
  },
  { t: "h2", text: "Disagreeing with someone senior" },
  {
    t: "p",
    text: "Agree with the aim, then give the fact. “I also want this out in March. With the current team, testing alone takes three weeks. Can we release the first part in March and the rest in April?” You have said no to the date and given them something to choose.",
  },
  { t: "h2", text: "Practise before the next review" },
  {
    t: "ol",
    items: [
      "Write your status in one sentence. If it needs two, you are explaining too early.",
      "Record the 45-second update on your phone.",
      "Ask a friend outside your field to listen and tell you what they understood.",
      "Have them interrupt you twice the second time.",
    ],
  },
  {
    t: "p",
    text: "For a longer talk with slides, see [explaining your work in 3 minutes](/english-for-presentations-india). For everyday meetings, see [phrases for office meetings](/blog/english-for-office-meetings).",
  },
  { t: "h2", text: "Which kind of help do you need?" },
  {
    t: "ul",
    items: [
      "**You prepare well and freeze when a director interrupts:** [Interactive Speaking](/course-interactive-speaking), ₹1,599/month.",
      "**You stay calm but long answers come out with grammar mistakes:** [Intermediate English Communication](/course-intermediate-english), ₹1,999/month.",
      "**You only need the structure:** use the 45-second update above for your next two reviews first.",
    ],
  },
  { t: "cta", course: "/course-interactive-speaking" },
];
