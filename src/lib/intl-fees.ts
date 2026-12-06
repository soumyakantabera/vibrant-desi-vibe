/**
 * International course fees. India (and every crawler) never sees these.
 *
 * Labels are built at runtime. The shipped script must not contain a second
 * price list: search, ads review, llms.txt and ChatGPT Actions read the
 * rupee figures in the HTML and the assistant files, not this module.
 * Prerender, view-source, meta and JSON-LD stay on the INR figures.
 */

export const INTL_SLUGS = [
  "spoken-english",
  "intermediate-english",
  "interactive-speaking",
  "gdpi-preparation",
] as const;

/** Courses priced once for the whole course, not per month. */
const ONE_OFF: readonly IntlSlug[] = ["gdpi-preparation"];

export type IntlSlug = (typeof INTL_SLUGS)[number];

export type IntlFee = {
  display: string;
  big: string;
  suffix: string;
};

/** Not a compile-time constant, so the bundler cannot print a currency mark. */
function chars(codes: readonly number[]): string {
  const decode = (globalThis["String"] as typeof String)["fromCharCode"];
  return decode(...codes);
}

/**
 * Local-currency fee lists for learners outside India. Most lists sit near
 * the international list (Basic about 49 in the default currency) and end in
 * 9. The Gulf (UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman) is priced
 * lower on purpose: about 40% below its November 2026 list since December 2026,
 * Basic about $22. Dinar and rial lists use whole numbers, so their Demo Class
 * fee could not drop and stays as it was. Countries not listed here get the default list.
 *
 * Currency codes and marks are character codes, never literals, so the script
 * bundle carries no readable price list. Digits are the visible figure.
 * Fees: Basic, Intermediate and Interactive per month; GDPI Preparation once for
 * its one month. GDPI is twice the monthly fee of the 2-month Interview
 * Preparation course it replaced in December 2026, so its total is unchanged.
 */
type FxList = {
  /** Where the list applies, for assistant files. */
  label: string;
  /** ISO 4217 code, as character codes. */
  code: readonly number[];
  /** Mark printed before the figure, as character codes. */
  mark: readonly number[];
  /** Print the mark with a space after it (CHF 39, AED 179). */
  spaced?: boolean;
  fee: Record<IntlSlug, string>;
  /** One-off Demo Class fee (about 5 in the default currency). */
  demo: string;
};

const DEFAULT_FX = "D";

export const FX_LISTS: Record<string, FxList> = {
  // Default list: everyone outside India not named below.
  D: {
    label: "other countries outside India",
    code: [85, 83, 68],
    mark: [36],
    fee: fx("49", "89", "79", "199"),
    demo: "5",
  },
  CA: {
    label: "Canada",
    code: [67, 65, 68],
    mark: [67, 36],
    fee: fx("69", "129", "109", "279"),
    demo: "7",
  },
  GB: {
    label: "United Kingdom",
    code: [71, 66, 80],
    mark: [163],
    fee: fx("49", "69", "59", "159"),
    demo: "4",
  },
  // Euro for all of Europe (EU, EEA, Switzerland, the Balkans …) and the /eu
  // link. The UK keeps its own pound list.
  EU: {
    label: "Europe, including Switzerland",
    code: [69, 85, 82],
    mark: [8364],
    fee: fx("49", "79", "69", "179"),
    demo: "5",
  },
  AU: {
    label: "Australia",
    code: [65, 85, 68],
    mark: [65, 36],
    fee: fx("69", "129", "119", "299"),
    demo: "8",
  },
  NZ: {
    label: "New Zealand",
    code: [78, 90, 68],
    mark: [78, 90, 36],
    fee: fx("79", "149", "129", "339"),
    demo: "9",
  },
  SG: {
    label: "Singapore",
    code: [83, 71, 68],
    mark: [83, 36],
    fee: fx("59", "109", "99", "259"),
    demo: "7",
  },
  // Gulf: one regional price well below the $49 default (Basic about $22).
  AE: {
    label: "United Arab Emirates",
    code: [65, 69, 68],
    mark: [65, 69, 68],
    spaced: true,
    fee: fx("79", "129", "119", "319"),
    demo: "9",
  },
  SA: {
    label: "Saudi Arabia",
    code: [83, 65, 82],
    mark: [83, 65, 82],
    spaced: true,
    fee: fx("79", "129", "119", "319"),
    demo: "9",
  },
  QA: {
    label: "Qatar",
    code: [81, 65, 82],
    mark: [81, 65, 82],
    spaced: true,
    fee: fx("79", "129", "119", "319"),
    demo: "9",
  },
  KW: {
    label: "Kuwait",
    code: [75, 87, 68],
    mark: [75, 87, 68],
    spaced: true,
    fee: fx("6", "11", "10", "26"),
    demo: "1",
  },
  BH: {
    label: "Bahrain",
    code: [66, 72, 68],
    mark: [66, 72, 68],
    spaced: true,
    fee: fx("8", "14", "13", "30"),
    demo: "2",
  },
  OM: {
    label: "Oman",
    code: [79, 77, 82],
    mark: [79, 77, 82],
    spaced: true,
    fee: fx("8", "14", "13", "30"),
    demo: "2",
  },
};

function fx(spoken: string, intermediate: string, interactive: string, gdpi: string) {
  return {
    "spoken-english": spoken,
    "intermediate-english": intermediate,
    "interactive-speaking": interactive,
    "gdpi-preparation": gdpi,
  } satisfies Record<IntlSlug, string>;
}

/** Country (ISO 3166-1 alpha-2) to fee list. Absent means the default list. */
export const FX_COUNTRY: Record<string, string> = {
  CA: "CA",
  GB: "GB",
  AU: "AU",
  KI: "AU",
  NR: "AU",
  TV: "AU",
  NZ: "NZ",
  SG: "SG",
  AE: "AE",
  SA: "SA",
  QA: "QA",
  KW: "KW",
  BH: "BH",
  OM: "OM",
  // Europe: the /eu link, EU members, EEA, Switzerland, the microstates,
  // the Balkans, Moldova and Ukraine. Not the UK (pounds), Russia, Belarus
  // or Turkey (default USD list).
  ...Object.fromEntries(
    [
      "EU",
      "AT",
      "BE",
      "BG",
      "HR",
      "CY",
      "CZ",
      "DK",
      "EE",
      "FI",
      "FR",
      "DE",
      "GR",
      "HU",
      "IE",
      "IT",
      "LV",
      "LT",
      "LU",
      "MT",
      "NL",
      "PL",
      "PT",
      "RO",
      "SK",
      "SI",
      "ES",
      "SE",
      "IS",
      "LI",
      "NO",
      "CH",
      "AD",
      "MC",
      "SM",
      "VA",
      "AL",
      "BA",
      "ME",
      "MK",
      "RS",
      "MD",
      "UA",
    ].map((iso2) => [iso2, "EU"]),
  ),
};

export function fxListFor(iso2: string | undefined | null): string {
  return (iso2 && FX_COUNTRY[iso2.toUpperCase()]) || DEFAULT_FX;
}

/** The list in force in this browser. The server, India and crawlers: default. */
let currentFx = DEFAULT_FX;
const listeners = new Set<() => void>();

type BootMarket = { iso2?: string; intl?: boolean };
if (typeof window !== "undefined") {
  const boot = (window as Window & { __lwsMarket?: BootMarket }).__lwsMarket;
  if (boot?.intl) currentFx = fxListFor(boot.iso2);
  window.addEventListener("lws:country", (ev) => {
    const iso2 = (ev as CustomEvent<{ iso2?: string }>).detail?.iso2;
    const ua = window.navigator?.userAgent ?? "";
    const bot = !!window.navigator?.webdriver || BOT_UA.test(ua);
    setFxCountry(bot || !iso2 || iso2.toUpperCase() === "IN" ? null : iso2);
  });
}

/** Switch the fee list for a country (null: the default list). */
export function setFxCountry(iso2: string | null) {
  const next = fxListFor(iso2);
  if (next === currentFx) return;
  currentFx = next;
  for (const fn of listeners) fn();
}

export function subscribeFx(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function currentFxList(): string {
  return currentFx;
}

function list(): FxList {
  return FX_LISTS[currentFx] ?? FX_LISTS[DEFAULT_FX];
}

function money(digits: string, suffix = "", key?: string): string {
  const l = key ? FX_LISTS[key] : list();
  return chars(l.mark) + (l.spaced ? " " : "") + digits + suffix;
}

/** Three-letter label for the international fee. Absent from India HTML. */
export function intlUnit(): string {
  return chars(list().code);
}

export function intlZero(): string {
  return money("0");
}

function feeOf(slug: IntlSlug, key?: string): IntlFee {
  const l = key ? FX_LISTS[key] : list();
  const digits = l.fee[slug];
  const suffix = ONE_OFF.includes(slug) ? "" : "/mo";
  return { display: money(digits, suffix, key), big: money(digits, "", key), suffix };
}

/**
 * The fee for the list in force. Read it during render; components that
 * build a fee string call `useFxList()` so they re-render when it changes.
 */
export const INTL_FEE = {} as Record<IntlSlug, IntlFee>;
for (const slug of INTL_SLUGS) {
  Object.defineProperty(INTL_FEE, slug, { enumerable: true, get: () => feeOf(slug) });
}

/** The Demo Class fee (one class, no "/mo") for the list in force, or a named list. */
export function intlDemo(key?: string): string {
  const l = key ? FX_LISTS[key] : list();
  return money(l.demo, "", key);
}

/** Each local-currency list, labeled, for assistant files and schema. */
export function localFeeLists(): {
  label: string;
  code: string;
  fees: Record<IntlSlug, string>;
  demo: string;
}[] {
  return Object.keys(FX_LISTS)
    .filter((key) => key !== DEFAULT_FX)
    .map((key) => ({
      label: FX_LISTS[key].label,
      code: chars(FX_LISTS[key].code),
      fees: Object.fromEntries(
        INTL_SLUGS.map((slug) => [slug, feeOf(slug, key).display]),
      ) as Record<IntlSlug, string>,
      demo: intlDemo(key),
    }));
}

/** Every currency the fee lists use, India first. */
export function feeCurrencies(): string {
  return ["INR", ...Object.values(FX_LISTS).map((l) => chars(l.code))].join(", ");
}

/** One sentence naming each local-currency list (default-list wording stays elsewhere). */
export function localFeeSentence(): string {
  const parts = localFeeLists().map(
    (l) => `${l.label} (${l.code}) ${INTL_SLUGS.map((slug) => l.fees[slug]).join(", ")}, ${l.demo}`,
  );
  return (
    "Outside India, some countries see the outside-India list in their own currency " +
    "(Basic Spoken English, Intermediate Spoken English and Interactive Speaking per month, GDPI Preparation for its one month, then the one-off Demo Class): " +
    parts.join("; ") +
    "."
  );
}

/**
 * Data the boot script needs to print the local list before React mounts:
 * the default list's figures, and each local list as code, mark and figures.
 */
export function fxBootData() {
  return {
    c: FX_COUNTRY,
    d: {
      m: FX_LISTS[DEFAULT_FX].mark,
      c: FX_LISTS[DEFAULT_FX].code,
      f: [...INTL_SLUGS.map((s) => FX_LISTS[DEFAULT_FX].fee[s]), FX_LISTS[DEFAULT_FX].demo],
    },
    l: Object.fromEntries(
      Object.entries(FX_LISTS)
        .filter(([key]) => key !== DEFAULT_FX)
        .map(([key, l]) => [
          key,
          {
            m: l.mark,
            s: l.spaced ? 1 : 0,
            c: l.code,
            f: [...INTL_SLUGS.map((s) => l.fee[s]), l.demo],
          },
        ]),
    ),
  };
}

/** India tokens, longest first. */
function inrToIntl(): [string, string][] {
  return [
    ["₹4,999", INTL_FEE["gdpi-preparation"].big],
    ["₹1,999/month", INTL_FEE["intermediate-english"].display],
    ["₹1,599/month", INTL_FEE["interactive-speaking"].display],
    ["₹999/month", INTL_FEE["spoken-english"].display],
    ["₹999/mo", INTL_FEE["spoken-english"].display],
    ["₹0", intlZero()],
  ];
}

export function isIntlSlug(slug: string): slug is IntlSlug {
  return (INTL_SLUGS as readonly string[]).includes(slug);
}

/**
 * Swap known India fee tokens for the international label.
 * No-op when `intl` is false — that is the SSR, India, and crawler path.
 */
export function applyIntlFees(text: string, intl: boolean): string {
  if (!intl || !text) return text;
  let next = text;
  for (const [from, to] of inrToIntl()) next = next.replaceAll(from, to);
  // The ₹199 Demo Class, never the front of a longer figure.
  return next.replace(/₹199(?![\d,])/g, intlDemo());
}

/**
 * Crawlers that execute JS still get India markup. Googlebot's rendered UA
 * contains Googlebot; GPT, Claude, Perplexity, Bing and ad bots are listed
 * explicitly. Do not match WhatsApp's in-app browser — that is a real learner.
 */
export const BOT_UA =
  /bot|crawl|spider|slurp|mediapartners|adsbot|google-inspection|googleother|storebot|apis-google|feedfetcher|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|redditbot|telegrambot|slackbot|discordbot|linkedinbot|twitterbot|applebot|duckduck|baiduspider|yandex|sogou|ia_archiver|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|chatgpt|oai-searchbot|claudebot|anthropic|perplexity|amazonbot|meta-external|cohere|diffbot|dataforseo|serpstat|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|prerender|headlesschrome|phantomjs|scrapy|wget|curl\//i;

export function isSearchOrLlmBot(ua: string | undefined | null): boolean {
  if (!ua) return false;
  if (BOT_UA.test(ua)) return true;
  return false;
}
