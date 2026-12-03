/**
 * Country for fee display. There is no detection (no IP or timezone lookup)
 * and no picker on the site: every plain URL shows the India (INR) fee.
 *
 * The only way to another currency is a country link: learnwithsmile.app/gb,
 * /us, /eu, /in … (also /gb/<any-page>). The inline boot script
 * (src/lib/boot-script.ts) stores that country with source "url" in this
 * browser and strips the prefix from the address bar, so the fee stays the
 * same on reload and on later visits on that device, until another country
 * link (for example /in) is opened.
 *
 * Every crawler and AI bot keeps the INR prices already in the HTML. SEO,
 * llms.txt and schema are not switched here.
 */

export const COUNTRY_STORAGE_KEY = "lws.country.v1";
export const COUNTRY_EVENT = "lws:country";
export const DEFAULT_COUNTRY = "IN";

/**
 * ISO 3166-1 alpha-2, plus "EU" (a link-only region code: /eu shows the euro
 * list). Names come from Intl.DisplayNames.
 */
// prettier-ignore
export const COUNTRY_CODES = [
  "AF", "AL", "DZ", "AD", "AO", "AG", "AR", "AM", "AU", "AT", "AZ", "BS", "BH",
  "BD", "BB", "BY", "BE", "BZ", "BJ", "BT", "BO", "BA", "BW", "BR", "BN", "BG",
  "BF", "BI", "CV", "KH", "CM", "CA", "CF", "TD", "CL", "CN", "CO", "KM", "CG",
  "CD", "CR", "CI", "HR", "CU", "CY", "CZ", "DK", "DJ", "DM", "DO", "EC", "EG",
  "SV", "GQ", "ER", "EE", "SZ", "ET", "FJ", "FI", "FR", "GA", "GM", "GE", "DE",
  "GH", "GR", "GD", "GT", "GN", "GW", "GY", "HT", "HN", "HU", "IS", "IN", "ID",
  "IR", "IQ", "IE", "IL", "IT", "JM", "JP", "JO", "KZ", "KE", "KI", "KW", "KG",
  "LA", "LV", "LB", "LS", "LR", "LY", "LI", "LT", "LU", "MG", "MW", "MY", "MV",
  "ML", "MT", "MH", "MR", "MU", "MX", "FM", "MD", "MC", "MN", "ME", "MA", "MZ",
  "MM", "NA", "NR", "NP", "NL", "NZ", "NI", "NE", "NG", "KP", "MK", "NO", "OM",
  "PK", "PW", "PS", "PA", "PG", "PY", "PE", "PH", "PL", "PT", "QA", "RO", "RU",
  "RW", "KN", "LC", "VC", "WS", "SM", "ST", "SA", "SN", "RS", "SC", "SL", "SG",
  "SK", "SI", "SB", "SO", "ZA", "KR", "SS", "ES", "LK", "SD", "SR", "SE", "CH",
  "SY", "TW", "TJ", "TZ", "TH", "TL", "TG", "TO", "TT", "TN", "TR", "TM", "TV",
  "UG", "UA", "AE", "GB", "US", "UY", "UZ", "VU", "VA", "VE", "VN", "YE", "ZM",
  "ZW", "EU",
] as const;

export type CountryCode = (typeof COUNTRY_CODES)[number];

/** Only a country link sets the country. */
export type CountrySource = "url";

export type CountryChoice = {
  iso2: CountryCode;
  name: string;
  source: CountrySource;
};

const names = (() => {
  try {
    return new Intl.DisplayNames(["en-IN", "en"], { type: "region" });
  } catch {
    return null;
  }
})();

export function countryName(code: string): string {
  const upper = code.toUpperCase();
  return names?.of(upper) ?? upper;
}

export function isCountryCode(value: string): value is CountryCode {
  return (COUNTRY_CODES as readonly string[]).includes(value.toUpperCase());
}

export function asCountry(code: string | undefined | null): CountryCode {
  if (code && isCountryCode(code)) return code.toUpperCase() as CountryCode;
  return DEFAULT_COUNTRY;
}

function choice(iso2: CountryCode, source: CountrySource): CountryChoice {
  return { iso2, name: countryName(iso2), source };
}

export function readStoredCountry(): CountryChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { iso2?: string; source?: string };
    // Countries stored by the old IP/timezone detection or footer picker are
    // ignored: only a country link counts.
    if (parsed.source !== "url" || !parsed.iso2 || !isCountryCode(parsed.iso2)) return null;
    return choice(parsed.iso2.toUpperCase() as CountryCode, "url");
  } catch {
    return null;
  }
}

export function writeStoredCountry(next: CountryChoice) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(COUNTRY_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(COUNTRY_EVENT, { detail: next }));
    const api = (window as Window & { __lwsMarket?: { set?: (iso2: string) => void } }).__lwsMarket;
    api?.set?.(next.iso2);
  } catch {
    /* private mode */
  }
}

/** True when the stored country came from a country link and must not be re-detected. */
export function isLockedCountry(c: CountryChoice | null): boolean {
  return c?.source === "url";
}
