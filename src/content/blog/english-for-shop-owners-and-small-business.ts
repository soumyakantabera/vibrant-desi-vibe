import type { ArticleBody } from "./blocks";

/** /blog/english-for-shop-owners-and-small-business (24 December 2026). */
export const body: ArticleBody = [
  {
    t: "p",
    text: "A customer walks in and speaks English. You know the stock, the price and the quality. You say “Yes, madam” and call your nephew over. If that happens often, start with the talk your shop has every day. There is less of it than you think.",
  },
  { t: "h2", text: "Six moments, one line each" },
  {
    t: "table",
    caption: "Change the product and the price to yours.",
    head: ["Moment", "Say"],
    rows: [
      ["Greeting", "“Good morning. What are you looking for?”"],
      ["Understanding", "“Is it for daily use or for a gift?”"],
      ["Showing", "“This one is pure cotton. You can wash it at home.”"],
      ["Price", "“It’s ₹650. Two for ₹1,200.”"],
      ["Complaint", "“I’m sorry about that. Do you have the bill? I’ll check it now.”"],
      ["Closing", "“Would you like to pay by cash or UPI?”"],
    ],
  },
  { t: "h2", text: "Explain a product in three facts" },
  {
    t: "clock",
    title: "One product, said simply",
    parts: [
      { seconds: 4, label: "What it is", line: "“This is a steel tiffin box.”" },
      {
        seconds: 6,
        label: "Why it is useful",
        line: "“It keeps food warm for about four hours, and it doesn’t leak.”",
      },
      {
        seconds: 5,
        label: "Price and a question",
        line: "“It’s ₹850. Would you like the smaller size?”",
      },
    ],
    say: "End with a question. Then it is the customer’s turn to talk.",
  },
  { t: "h2", text: "Say numbers so nobody mishears" },
  {
    t: "p",
    text: "Fifteen and fifty sound close, and so do thirteen and thirty. Stress the end of fif-TEEN and the start of FIF-ty. For a price, say it twice: “Six fifty. Six hundred and fifty rupees.” On the phone, repeat the order number digit by digit.",
  },
  { t: "h2", text: "When a customer is unhappy" },
  {
    t: "example",
    label: "A torn seam",
    lines: [
      "I’m sorry about this. May I see it?",
      "You’re right, the stitching has come out.",
      "I can exchange it now, or repair it by Thursday. Which would you prefer?",
    ],
  },
  {
    t: "p",
    text: "Give two choices you can really offer. If you need time, say when you will call.",
  },
  { t: "h2", text: "Practise with your own stock" },
  {
    t: "ol",
    items: [
      "Choose the ten items you sell most.",
      "For each one, say what it is, why it is useful and the price.",
      "Ask someone at home to be a customer who says, “It’s too expensive.”",
      "Record one conversation and listen for prices that are not clear.",
    ],
  },
  { t: "h2", text: "Going further than ready lines" },
  {
    t: "p",
    text: "Ready lines run out when the customer asks something new. For that you need to build sentences yourself. [Basic Spoken English](/course-spoken-english) includes shopping, prices, requests and phone calls, with explanations in Hindi or Bengali. If you deal with companies or clients on calls, read [English for client calls](/english-for-client-calls-india).",
  },
  { t: "cta", course: "/course-spoken-english" },
];
