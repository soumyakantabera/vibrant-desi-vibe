import type { ArticleBody } from "./blocks";

/** /blog/hr-round-questions-and-answers-in-english (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "Lists of HR answers are usually too long to say. The ones below take a few seconds each. Swap in something true about you, because the next question will be about that detail.",
  },
  { t: "h2", text: "The shape of every answer" },
  {
    t: "p",
    text: "**Answer first, then one example, then stop.** Two or three sentences. The silence after you stop feels long to you and normal to them.",
  },
  {
    t: "clock",
    title: "A strength answer, timed",
    parts: [
      { seconds: 4, label: "The answer", line: "“I finish things on time.”" },
      {
        seconds: 12,
        label: "One example",
        line: "“In our final-year project I made the plan, and we submitted two days early.”",
      },
      {
        seconds: 4,
        label: "The link to this job",
        line: "“I’d like to do that with your support team.”",
      },
    ],
    say: "Then stop. The next question is theirs to ask.",
  },
  { t: "h2", text: "Ten questions, and what each one is asking" },
  {
    t: "table",
    caption: "Change the example to something true about you.",
    head: ["Question", "What they want to know", "A line to adapt"],
    rows: [
      [
        "Tell me about yourself",
        "Can you be brief and relevant?",
        "“I’m a final-year commerce student. This year I ran the accounts for our college fest.”",
      ],
      [
        "What is your strength?",
        "Do you have proof?",
        "“I finish things on time. In our project I made the plan, and we submitted two days early.”",
      ],
      [
        "What is your weakness?",
        "Are you honest, and doing something about it?",
        "“I used to agree to everything. Now I ask for the deadline before I say yes.”",
      ],
      [
        "Why this company?",
        "Did you look us up?",
        "“Your trainees work with a client team in the first year. That is what I want to learn.”",
      ],
      [
        "Where do you see yourself in five years?",
        "Will you stay and grow?",
        "“Good at this job first, then training new people in it.”",
      ],
      [
        "Can you relocate or work shifts?",
        "Will you accept and then refuse?",
        "“Yes, I can relocate. For night shifts, I would like to know how they rotate.”",
      ],
      [
        "Tell me about a difficulty",
        "What do you do under pressure?",
        "“Two teammates left before the deadline. I divided the work again and we finished a smaller version.”",
      ],
      [
        "Why is there a gap?",
        "Is there a plain reason?",
        "“I was caring for my father for six months. He is well now, and I am ready to work.”",
      ],
      [
        "What salary do you expect?",
        "Are you in our range?",
        "“I’m comfortable with your standard package for this role.”",
      ],
      [
        "Do you have any questions?",
        "Are you interested?",
        "“What does the first month of training look like?”",
      ],
    ],
  },
  { t: "h2", text: "Phrases that make you sound memorised" },
  {
    t: "table",
    caption: "Say the plain version.",
    head: ["Memorised", "Plain"],
    rows: [
      ["“Myself Rahul.”", "“I’m Rahul.”"],
      [
        "“I am a hardworking, dedicated and punctual person.”",
        "One true example of any one of them",
      ],
      ["“My weakness is that I am a perfectionist.”", "A real weakness and what you do about it"],
      ["“I belong from Patna.”", "“I’m from Patna.”"],
      ["“I did my graduation in 2026 passed out.”", "“I graduated in 2026.”"],
    ],
  },
  { t: "h2", text: "How to practise" },
  {
    t: "ol",
    items: [
      "Write three words for each answer, not full sentences.",
      "Say the answer aloud from the three words. Record it.",
      "Ask a friend to pick questions at random and add “Why?” after each answer.",
      "Listen for speed. If the first sentence is a blur, slow down there.",
    ],
  },
  { t: "h2", text: "If the English is the problem" },
  {
    t: "p",
    text: "If you can answer in your own language but not in English, more HR questions will not help yet. Build the sentences first with [Communication Fundamentals](/course-communication-fundamentals) (₹1,399/month). If you speak in full sentences and your drive is within weeks, [GDPI & Interview Preparation](/course-gdpi-preparation) practises HR, group and panel rounds with recorded mocks. For the group round, read [how to speak in a group discussion](/blog/how-to-speak-in-a-group-discussion).",
  },
  { t: "cta", course: "/course-gdpi-preparation" },
];
