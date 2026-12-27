import { CourseCard, courseTotal } from "@/components/snapshots/TiltStage";
import type { FeeSlug } from "@/lib/fees";
import { MONTH_PLAN } from "@/lib/month-plan";

/**
 * One object per course, from the learner's own world. No faces, no fees (the
 * tiles beside them already show the fee). Examples are marked as examples.
 */

/* ------------------------------------------- Basic: a ruled copybook */

function Copybook() {
  return (
    <CourseCard
      total={courseTotal("spoken-english")}
      back="red"
      panel="copybook"
      label="A copybook page: one sentence, three languages"
      line="Think it in your language."
      mark="Say it in English."
      facts={[
        { icon: "grammar", tone: "sun", top: "20 min: one pattern", sub: "In Hindi or Bengali" },
        { icon: "speak", tone: "green", top: "50 min: you speak", sub: "Corrected as you go" },
      ]}
      exam
    >
      <p className="copybook-head">
        <span>Lesson 2</span>
        <span>Sentence order</span>
      </p>
      <p className="copybook-line" lang="hi">
        <span className="c-who">हम</span> <span className="c-what">चाय</span>{" "}
        <span className="c-act">पीते हैं</span>
      </p>
      <p className="copybook-line" lang="bn">
        <span className="c-who">আমরা</span> <span className="c-what">চা</span>{" "}
        <span className="c-act">খাই</span>
      </p>
      <p className="copybook-line copybook-en">
        <span className="c-who">We</span> <span className="c-act">drink</span>{" "}
        <span className="c-what">tea</span>
        <svg viewBox="0 0 40 32" className="copybook-tick" aria-hidden="true">
          <path d="M3 18 L14 28 L37 3" />
        </svg>
      </p>
      <p className="copybook-note">The action moves to the middle.</p>
      <p className="copybook-line copybook-turn">
        Your turn: We <span className="copybook-gap" aria-hidden="true" /> cricket.
        <span className="sr-only">(fill in the word)</span>
      </p>
      <ul className="copybook-key">
        <li className="c-who">who</li>
        <li className="c-act">action</li>
        <li className="c-what">what</li>
      </ul>
    </CourseCard>
  );
}

/* ------------------------ Hindi / Bengali to English: a highway board */

const ROAD = {
  hi: {
    from: "हिंदी",
    stops: ["पहला वाक्य", "वाक्य का क्रम", "लोग और चीज़ें", "अपना परिचय"],
  },
  bn: {
    from: "বাংলা",
    stops: ["প্রথম বাক্য", "বাক্যের ক্রম", "মানুষ আর জিনিস", "নিজের পরিচয়"],
  },
} as const;

export function RoadSign({ lang }: { lang: keyof typeof ROAD }) {
  const road = ROAD[lang];
  const weeks = MONTH_PLAN["spoken-english"]?.weeks ?? [];
  return (
    <CourseCard
      total={courseTotal("spoken-english")}
      back={lang === "hi" ? "saffron" : "red"}
      lean={lang === "hi" ? "right" : "left"}
      panel="road"
      label="A road board: the first month, week by week"
      line={
        <>
          Start in <span lang={lang}>{road.from}</span>.
        </>
      }
      mark="Arrive in English."
      facts={[
        { icon: "teacher", tone: "sun", top: "Your own batch", sub: "Taught in your language" },
        { icon: "speak", tone: "violet", top: "You answer", sub: "In English, every class" },
      ]}
      exam
    >
      <p className="road-top">
        <span lang={lang}>{road.from}</span>
        <svg viewBox="0 0 64 20" aria-hidden="true">
          <path d="M2 10 H58 M48 2 L59 10 L48 18" />
        </svg>
        <span>English</span>
      </p>
      <ol className="road-rows">
        {weeks.map((w, i) => (
          <li key={w.title}>
            <span className="road-name">
              <strong lang={lang}>{road.stops[i]}</strong>
              <span>{w.title}</span>
            </span>
            <span className="road-week">
              Week <b>{i + 1}</b>
            </span>
          </li>
        ))}
      </ol>
      <p className="road-exit">
        <span>By week 4 you say</span>
        <strong>“My name is Aman. I work in a shop.”</strong>
      </p>
    </CourseCard>
  );
}

/* ------------- Communication Fundamentals: from your head to out loud */

/** The course's own problem: the words are there, the sentence is not. */
function OutLoud() {
  return (
    <CourseCard
      total={courseTotal("communication-fundamentals")}
      back="sun"
      panel="aloud"
      label="Asked about family, a learner has loose words in mind: my brother, office, Pune. Out loud they become: This is my brother. His office is in Pune."
      line="The words are in your head."
      mark="Now say them out loud."
      facts={[
        {
          icon: "read",
          tone: "blue",
          top: "First, the basics again",
          sub: "I am, you are · a, an, the",
        },
        { icon: "mic", tone: "violet", top: "Then, your turn", sub: "Yourself, family, a call" },
      ]}
      exam
    >
      <p className="aloud-ask">
        <span>Teacher asks</span>
        Tell us about your family.
      </p>
      <div className="aloud-head">
        <span>In your head</span>
        <ul>
          <li>my brother…</li>
          <li>office</li>
          <li>is? in? at?</li>
          <li>Pune</li>
        </ul>
      </div>
      <div className="aloud-say">
        <span>Out loud</span>
        <p>“This is my brother. His office is in Pune.”</p>
        <div className="aloud-wave" aria-hidden="true">
          {[10, 18, 28, 16, 24, 34, 20, 12, 26, 32, 18, 28, 14, 22, 30, 16, 24, 12].map((h, k) => (
            <i key={k} style={{ height: h }} />
          ))}
        </div>
      </div>
    </CourseCard>
  );
}

/* ------------------------------------ Intermediate: a corrected email */

function Fix({ was, now }: { was: string; now: string }) {
  return (
    <span className="mail-fix">
      <del>{was}</del> <ins>{now}</ins>
    </span>
  );
}

function MarkedEmail() {
  return (
    <CourseCard
      total={courseTotal("intermediate-english")}
      back="violet"
      lean="left"
      panel="mail"
      label="An example work email, corrected by a teacher"
      line="Four small slips."
      mark="Fixed before you hit send."
      facts={[
        { icon: "pen", tone: "sun", top: "20 min of grammar", sub: "In your own sentences" },
        { icon: "messages", tone: "blue", top: "50 min of use", sub: "Discuss, listen, write" },
      ]}
      exam
    >
      <p className="mail-bar">
        <span>Draft</span>
        <span>4 fixes</span>
      </p>
      <dl className="mail-head">
        <div>
          <dt>To</dt>
          <dd>Accounts team</dd>
        </div>
        <div>
          <dt>Subject</dt>
          <dd>March report</dd>
        </div>
      </dl>
      <div className="mail-body">
        <p>Hi all,</p>
        <p>
          I <Fix was="have sent" now="sent" /> the report yesterday. The client{" "}
          <Fix was="want" now="wants" /> one change on page 3.
        </p>
        <p>
          Please <Fix was="revert back" now="reply" /> by 4 pm, so we can{" "}
          <Fix was="discuss about it" now="discuss it" /> today.
        </p>
      </div>
      <p className="mail-note">
        <b>Teacher’s note</b> “Yesterday” is finished time, so: I sent.
      </p>
    </CourseCard>
  );
}

/* --------------------------------- Interactive Speaking: a stopwatch */

function Stopwatch() {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <CourseCard
      total={courseTotal("interactive-speaking")}
      back="blue"
      panel="watch"
      label="A one-minute speaking round, with a surprise question"
      line="Sixty seconds."
      mark="No time to freeze."
      facts={[
        { icon: "bolt", tone: "sun", top: "No grammar lesson", sub: "70 minutes of speaking" },
        { icon: "wave", tone: "violet", top: "Pauses, tracked", sub: "Fillers too, week by week" },
      ]}
      exam
    >
      <div className="watch-row">
        <svg viewBox="0 0 200 224" className="watch-dial" aria-hidden="true">
          <rect x="86" y="2" width="28" height="16" rx="5" className="w-ink" />
          <rect x="93" y="14" width="14" height="14" className="w-ink" />
          <rect
            x="164"
            y="34"
            width="16"
            height="22"
            rx="5"
            className="w-red"
            transform="rotate(42 172 45)"
          />
          <circle cx="100" cy="124" r="96" className="w-ink" />
          <circle cx="100" cy="124" r="84" className="w-face" />
          <path d="M100 124 V46 A78 78 0 1 1 25.8 148.1 Z" className="w-spent" />
          {ticks.map((i) => (
            <line
              key={i}
              x1="100"
              x2="100"
              y1="46"
              y2={i % 5 ? 51 : 57}
              className={i % 5 ? "w-tick" : "w-tick5"}
              transform={`rotate(${i * 6} 100 124)`}
            />
          ))}
          <line x1="100" y1="138" x2="100" y2="54" className="w-hand" />
          <circle cx="100" cy="124" r="8" className="w-red" />
        </svg>
        <p className="watch-say">
          <b>1:00</b>
          <span>Your turn. No script.</span>
        </p>
      </div>
      <div className="watch-deck">
        <p className="watch-card">
          <span>Client call</span>
          “The date has moved again. Why should we wait?”
        </p>
      </div>
    </CourseCard>
  );
}

const BY_COURSE: Record<FeeSlug, () => React.JSX.Element> = {
  "spoken-english": Copybook,
  "communication-fundamentals": OutLoud,
  "intermediate-english": MarkedEmail,
  "interactive-speaking": Stopwatch,
};

export function CourseSnapshot({ slug }: { slug: FeeSlug }) {
  const Art = BY_COURSE[slug];
  return <Art />;
}

/* ------------------------------------- Business English: a desk planner */

const DAY = [
  { at: "10:00", what: "Stand-up", say: "The build is done. Testing ends today.", c: "p-green" },
  { at: "12:30", what: "Client call", say: "Let me repeat the number: four fifty.", c: "p-sun" },
  { at: "3:00", what: "Review", say: "We are two days late. Here is the plan.", c: "p-red" },
  { at: "5:15", what: "Email", say: "Could you confirm by Friday noon?", c: "p-blue" },
];

export function DeskPlanner() {
  return (
    <CourseCard
      back="violet"
      panel="planner"
      label="An example work day, with a line for each meeting"
      line="One workday."
      mark="Four lines ready."
      facts={[
        { icon: "headset", tone: "green", top: "Meetings and calls", sub: "Interactive Speaking" },
        { icon: "mail", tone: "blue", top: "Emails and tone", sub: "Intermediate English" },
      ]}
    >
      <div className="planner-rings" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <i key={i} />
        ))}
      </div>
      <p className="planner-head">
        <b>Monday</b>
        <span>in English</span>
      </p>
      <ol>
        {DAY.map((d) => (
          <li key={d.at}>
            <time>{d.at}</time>
            <p className={d.c}>
              <b>{d.what}</b>
              <span>“{d.say}”</span>
            </p>
          </li>
        ))}
      </ol>
    </CourseCard>
  );
}
