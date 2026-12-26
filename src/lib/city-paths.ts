/** Links of the coverage strip. Apart from src/lib/cities.ts, whose page text only city pages need. */

/** Coverage-strip state chips → their page. Delhi is the Delhi NCR page. */
export const STATE_PAGE_PATHS: Record<string, string> = {
  "West Bengal": "/spoken-english-classes-kolkata",
  Delhi: "/spoken-english-classes-delhi-ncr",
  Maharashtra: "/spoken-english-classes-maharashtra",
  "Uttar Pradesh": "/spoken-english-classes-uttar-pradesh",
  Bihar: "/spoken-english-classes-bihar",
  Jharkhand: "/spoken-english-classes-jharkhand",
  "Madhya Pradesh": "/spoken-english-classes-madhya-pradesh",
  Rajasthan: "/spoken-english-classes-rajasthan",
  Gujarat: "/spoken-english-classes-gujarat",
  Karnataka: "/spoken-english-classes-karnataka",
  Telangana: "/spoken-english-classes-telangana",
  "Tamil Nadu": "/spoken-english-classes-tamil-nadu",
  Assam: "/spoken-english-classes-assam",
};

/** States with a page that are not in COVERAGE_STATES (where learners already
 *  join from) — shown as extra chips so every state page is linked. */
export const EXTRA_STATE_CHIPS = ["Uttar Pradesh", "Rajasthan", "Madhya Pradesh", "Jharkhand"];

/** Cities with a page that are not in COVERAGE_CITIES, shown as extra chips. */
export const EXTRA_CITY_CHIPS = [
  "Lucknow",
  "Jaipur",
  "Chandigarh",
  "Indore",
  "Bhopal",
  "Ranchi",
  "Bhubaneswar",
  "Agartala",
];

/** Every city page. A test in scripts/check-city-pages.py compares this with src/content/cities. */
export const CITY_PATHS: Record<string, string> = {
  Kolkata: "/spoken-english-classes-kolkata",
  Delhi: "/spoken-english-classes-delhi-ncr",
  Mumbai: "/spoken-english-classes-mumbai",
  Pune: "/spoken-english-classes-pune",
  Nagpur: "/spoken-english-classes-nagpur",
  Ahmedabad: "/spoken-english-classes-ahmedabad",
  Surat: "/spoken-english-classes-surat",
  Lucknow: "/spoken-english-classes-lucknow",
  Jaipur: "/spoken-english-classes-jaipur",
  Chandigarh: "/spoken-english-classes-chandigarh",
  Indore: "/spoken-english-classes-indore",
  Bhopal: "/spoken-english-classes-bhopal",
  Patna: "/spoken-english-classes-patna",
  Ranchi: "/spoken-english-classes-ranchi",
  Bhubaneswar: "/spoken-english-classes-bhubaneswar",
  Guwahati: "/spoken-english-classes-guwahati",
  Agartala: "/spoken-english-classes-agartala",
  Bengaluru: "/spoken-english-classes-bengaluru",
  Hyderabad: "/spoken-english-classes-hyderabad",
  Chennai: "/spoken-english-classes-chennai",
  Coimbatore: "/spoken-english-classes-coimbatore",
  Kochi: "/spoken-english-classes-kochi",
  Visakhapatnam: "/spoken-english-classes-visakhapatnam",
};

/**
 * Cities where only Interactive Speaking and Intermediate are offered, because
 * no teacher explains in the local language (owner, 26 December 2026). The fee
 * lines (work-pages.ts) and the course table (course-fit.ts) read this.
 */
export const ENGLISH_ONLY_CITY_PATHS: ReadonlySet<string> = new Set([
  CITY_PATHS.Bengaluru,
  CITY_PATHS.Hyderabad,
  CITY_PATHS.Chennai,
  CITY_PATHS.Coimbatore,
  CITY_PATHS.Kochi,
  CITY_PATHS.Visakhapatnam,
]);
