import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { TiltStage, courseTotal } from "@/components/snapshots/TiltStage";
import { COURSE_COLOR, FROM_FEE, LINEUP, LINEUP_ORDER } from "@/lib/fees";
import { LEVEL_MAX, LEVEL_OPTIONS, bandFor } from "@/lib/level-test";

/** One object per page in the menu. Lists that a page already has come in as props. */

/* --------------------------------------------- All courses: metro map */

export function MetroMap() {
  return (
    <TiltStage back="blue" card="metro" label="The five courses, drawn as a metro line">
      <p className="metro-head">
        <b>English line</b>
        <span>5 stops · get on at yours</span>
      </p>
      <ol>
        {LINEUP_ORDER.map((slug) => {
          const c = LINEUP[slug];
          return (
            <li key={slug} style={{ "--line": `var(--tile-${COURSE_COLOR[slug]})` } as never}>
              <Link to={c.path}>
                <b>{c.name}</b>
                <span>{c.perWeek ? `${c.sessions} sessions · ${c.stayShort}` : c.formatShort}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="metro-foot">
        <Icon name="target" size={18} /> Not sure of your stop? A teacher hears you first.
      </p>
    </TiltStage>
  );
}

/* --------------------------------------------- Level test: OMR sheet */

const OMR = [
  { q: "Introduce yourself", pick: 0 },
  { q: "Last weekend, in the past tense", pick: 1 },
  { q: "One minute without stopping", pick: 1 },
  { q: "A question you did not expect", pick: 1 },
];

export function OmrSheet() {
  const score = OMR.reduce((sum, r) => sum + LEVEL_OPTIONS[r.pick].points, 0);
  return (
    <TiltStage
      back="blue"
      lean="left"
      card="omr"
      label="An example answer sheet from the level check"
    >
      <p className="omr-head">
        <b>Answer sheet</b>
        <span>Example</span>
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Can you…</th>
            {LEVEL_OPTIONS.map((o) => (
              <th key={o.label} scope="col">
                {o.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {OMR.map((r) => (
            <tr key={r.q}>
              <th scope="row">{r.q}</th>
              {LEVEL_OPTIONS.map((o, i) => (
                <td key={o.label}>
                  <span className={i === r.pick ? "omr-dot omr-on" : "omr-dot"}>{o.points}</span>
                  {i === r.pick && <span className="sr-only"> marked</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="omr-foot">
        <p>
          <span>Score</span>
          <b>
            {score}
            <small>/{LEVEL_MAX}</small>
          </b>
        </p>
        <p className="omr-stamp">{bandFor(score).cefr}</p>
      </div>
    </TiltStage>
  );
}

/* ------------------------------------------------ Why us: the full bill */

export function HonestBill() {
  const c = LINEUP["spoken-english"];
  const rows: [string, string][] = [
    [`${c.perWeek} live classes a week, ${c.classMinutes} min`, "included"],
    ["Same teacher, about 6 in a batch", "included"],
    ["Bolo practice app", "included"],
    ["Weekly review by your teacher", "included"],
    ["Study material", "no charge"],
    ["Taxes", "included"],
  ];
  return (
    <TiltStage
      back="sun"
      card="bill"
      total={courseTotal("spoken-english")}
      label="What one month's fee includes, as a bill"
    >
      <div className="bill-paper">
        <p className="bill-head">
          <b>Learn With Smile</b>
          <span>{c.name} · one month</span>
        </p>
        <dl>
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="bill-total">
          <span>Monthly fee</span>
          <b>{FROM_FEE.display}</b>
        </p>
        <p className="bill-foot">Billed one month at a time.</p>
        <div className="bill-bars" aria-hidden="true" />
      </div>
    </TiltStage>
  );
}

/* ------------------------------------------------- Guides: a bookshelf */

const SPINE = ["b-red", "b-sun", "b-blue", "b-green", "b-violet", "b-teal"];

export function Bookshelf({ books }: { books: { id: string; title: string; count: number }[] }) {
  const row = (from: number) => (
    <ul className="shelf-row">
      {books.slice(from, from + 3).map((b, i) => (
        <li key={b.id} className={SPINE[(from + i) % SPINE.length]}>
          <a href={`#${b.id}`}>
            <b>{b.title}</b>
            <span>{b.count} guides</span>
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <TiltStage back="saffron" card="shelf" label="Guides by topic, as books on a shelf">
      <p className="shelf-head">Pull one out</p>
      {row(0)}
      {row(3)}
    </TiltStage>
  );
}

/* ----------------------------------------------- Stories: rail tickets */

const TRIPS = [
  { from: "Back office", to: "BI Analyst", who: "Aditya", city: "Pune", c: "t-sun" },
  {
    from: "Typing in the chat",
    to: "Taking the call",
    who: "Neha",
    city: "Ahmedabad",
    c: "t-green",
  },
  {
    from: "Arguing in Telugu",
    to: "Briefing in both",
    who: "Kavya",
    city: "Hyderabad",
    c: "t-red",
  },
];

export function RailTickets() {
  return (
    <TiltStage
      back="violet"
      lean="left"
      card="tickets"
      label="Three learners' journeys, as rail tickets"
    >
      {TRIPS.map((t) => (
        <div key={t.who} className={`ticket ${t.c}`}>
          <p className="ticket-trip">
            <span>
              <small>From</small>
              <b>{t.from}</b>
            </span>
            <Icon name="arrow-right" size={20} />
            <span>
              <small>To</small>
              <b>{t.to}</b>
            </span>
          </p>
          <p className="ticket-stub">
            <b>{t.who}</b>
            <span>{t.city}</span>
          </p>
        </div>
      ))}
    </TiltStage>
  );
}

/* ----------------------------------------- Educator: blackboard timetable */

export function Blackboard({ rows }: { rows: { course: string; teachers: string }[] }) {
  return (
    <TiltStage back="sun" card="board" label="Who teaches which course, on a blackboard">
      <p className="board-head">Who teaches what</p>
      <dl>
        {rows.map((r) => (
          <div key={r.course}>
            <dt>{r.course}</dt>
            <dd>{r.teachers}</dd>
          </div>
        ))}
      </dl>
      <p className="board-foot">Same teacher, first class to last.</p>
      <div className="board-ledge" aria-hidden="true">
        <i />
        <i />
        <i />
        <b />
      </div>
    </TiltStage>
  );
}

/* ----------------------------------------------- Blog: the front page */

export function FrontPage({
  posts,
  total,
}: {
  posts: { slug: string; title: string; excerpt: string; readingTime: number }[];
  total: number;
}) {
  const [lead, ...rest] = posts;
  if (!lead) return null;
  return (
    <TiltStage back="sun" card="news" label="Front page: three guides to start with">
      <p className="news-mast">Learn With Smile</p>
      <p className="news-date">
        <span>{total} articles</span>
        <span>Written by our teachers</span>
      </p>
      <Link to="/blog/$slug" params={{ slug: lead.slug }} className="news-lead">
        <b>{lead.title}</b>
        <span>{lead.excerpt}</span>
      </Link>
      <div className="news-cols">
        {rest.slice(0, 2).map((p) => (
          <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }}>
            <b>{p.title}</b>
            <span>{p.readingTime} min read</span>
          </Link>
        ))}
      </div>
    </TiltStage>
  );
}

/* ------------------------------------ Consultation: prescription pad */

export function PrescriptionPad() {
  const c = LINEUP["communication-fundamentals"];
  return (
    <TiltStage
      back="red"
      lean="left"
      card="pad"
      total={courseTotal("communication-fundamentals")}
      label="An example of what the teacher tells you"
    >
      <p className="pad-head">
        <b>Your English, checked</b>
        <span>Example</span>
      </p>
      <dl>
        <div>
          <dt>Heard</dt>
          <dd>One minute about your work</dd>
        </div>
        <div>
          <dt>Level</dt>
          <dd>
            <mark>around A2</mark>
          </dd>
        </div>
        <div>
          <dt>Gap</dt>
          <dd>You translate, then lose the sentence halfway</dd>
        </div>
        <div>
          <dt>Take</dt>
          <dd>
            {c.name}, {c.perWeek} times a week
          </dd>
        </div>
      </dl>
      <div className="pad-foot">
        <p>Course, batch and fee on WhatsApp the same day</p>
        <svg viewBox="0 0 120 44" aria-hidden="true">
          <path d="M4 30 C14 4 24 4 22 24 S34 38 40 18 46 34 54 24 60 14 64 26 74 30 80 18 88 30 116 20" />
        </svg>
      </div>
    </TiltStage>
  );
}

/* --------------------------------------------- Demo Class: admit one */

const DEMO_TOTAL = [
  { big: "1", small: "live class", more: "before you join" },
  { big: "70", small: "minutes", more: "start to end" },
] as const;

export function AdmitOne() {
  return (
    <TiltStage
      back="red"
      card="admit"
      total={DEMO_TOTAL}
      label="A ticket for one seat in a live class"
    >
      <div className="admit-main">
        <p className="admit-kicker">Live class · one seat</p>
        <p className="admit-big">
          Admit
          <br />
          one
        </p>
        <dl>
          <div>
            <dt>Where</dt>
            <dd>Online, live</dd>
          </div>
          <div>
            <dt>Batch</dt>
            <dd>About 6</dd>
          </div>
          <div>
            <dt>Runs</dt>
            <dd>70 min</dd>
          </div>
        </dl>
      </div>
      <p className="admit-stub">
        <b>Keep this half</b>
        <span>Join within 48 hours and it comes off your fee.</span>
      </p>
    </TiltStage>
  );
}
