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

/** Cities without their own page link to the state page that names them. */
export const CITY_STATE_PATHS: Record<string, string> = {
  Nagpur: "/spoken-english-classes-maharashtra",
  Surat: "/spoken-english-classes-gujarat",
  Coimbatore: "/spoken-english-classes-tamil-nadu",
  Guwahati: "/spoken-english-classes-assam",
};

export const CITY_PATHS: Record<string, string> = {
  Kolkata: "/spoken-english-classes-kolkata",
  Delhi: "/spoken-english-classes-delhi-ncr",
  Mumbai: "/spoken-english-classes-mumbai",
  Bengaluru: "/spoken-english-classes-bengaluru",
  Hyderabad: "/spoken-english-classes-hyderabad",
  Pune: "/spoken-english-classes-pune",
  Chennai: "/spoken-english-classes-chennai",
  Ahmedabad: "/spoken-english-classes-ahmedabad",
  Patna: "/spoken-english-classes-patna",
  Jaipur: "/spoken-english-classes-jaipur",
  Lucknow: "/spoken-english-classes-lucknow",
};
