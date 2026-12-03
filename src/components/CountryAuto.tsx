import { useEffect } from "react";
import {
  detectCountry,
  isLockedCountry,
  readStoredCountry,
  writeStoredCountry,
} from "@/lib/country";

/**
 * Detects the visitor's country (IP, then timezone) and stores it, so fees
 * follow the country. Renders nothing: visitors cannot change the country on
 * the site. A country link (/gb, /us, /in …) sets it instead and locks it on
 * that device; see src/lib/country.ts and src/lib/boot-script.ts.
 */
export function CountryAuto() {
  useEffect(() => {
    if (isLockedCountry(readStoredCountry())) return;
    let cancelled = false;
    void detectCountry().then((detected) => {
      if (cancelled || isLockedCountry(readStoredCountry())) return;
      writeStoredCountry(detected);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
