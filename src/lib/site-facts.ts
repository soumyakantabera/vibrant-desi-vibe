/**
 * The few site facts that shared components need: address, contact, rating,
 * coverage list. Kept free of page data on purpose. The footer and the shared
 * buttons are on every page, so anything imported here is downloaded by every
 * visitor. Titles, descriptions and structured data stay in src/lib/seo.ts,
 * which components must not import (types are fine).
 */
import { RATING } from "@/lib/rating";

export const SITE_URL = "https://www.learnwithsmile.app";

export const SITE_NAME = "Learn With Smile";

export const SITE_LOCALE = "en_IN";

/** Used by the Organization schema and by llms.txt, so "N years" is derived. */
export const FOUNDING_YEAR = 2019;

export const CONTACT = {
  phone: "+919674479949",
  phoneDisplay: "+91 96744 79949",
  whatsapp: "https://wa.me/919674479949",
  email: "info@learnwithsmile.app",
  street: "75/2/4, Raja Ram Mohan Roy Road",
  locality: "Kolkata",
  region: "West Bengal",
  postalCode: "700008",
  country: "IN",
  latitude: 22.4924,
  longitude: 88.3125,
  legalName: "LEARN WITH SMILE SOLE PROPRIETORSHIP",
  gstin: "19CFGPD7931C1ZL",
} as const;

/** Public profiles for Organization.sameAs — Google Business, not the review form. */
export const SAME_AS = ["https://g.page/r/CY5ptQJYQVPVEBM"] as const;

/**
 * Service area for coverage UI, FAQs and Organization.areaServed.
 * States first (what search and assistants fetch), then cities.
 * Howrah is not listed — Kolkata covers the West Bengal metro.
 */
export const COVERAGE_STATES = [
  "West Bengal",
  "Delhi",
  "Maharashtra",
  "Gujarat",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "Kerala",
  "Andhra Pradesh",
  "Bihar",
  "Assam",
] as const;

export const COVERAGE_CITIES = [
  "Kolkata",
  "Delhi",
  "Mumbai",
  "Pune",
  "Nagpur",
  "Ahmedabad",
  "Surat",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Coimbatore",
  "Kochi",
  "Visakhapatnam",
  "Patna",
  "Guwahati",
] as const;

/** "5.0★" — the display form used in stat tiles and stickers. */
export const RATING_DISPLAY = `${RATING.value}★`;

/** Absolute URL for a site-relative path. Canonicals must never be relative. */
export function abs(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export type Faq = { q: string; a: string };
