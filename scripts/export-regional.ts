/**
 * Writes the regional.json input for scripts/smoke-search-1000.py.
 *
 *   bun scripts/export-regional.ts > regional.json
 *   python3 -I scripts/smoke-search-1000.py dist regional.json smoke-report
 */
import { CITIES, cityFromFee } from "../src/lib/cities";
import { CITY_PATHS } from "../src/lib/city-paths";
import { LINEUP } from "../src/lib/fees";
import { NEEDS } from "../src/lib/needs";
import { NOINDEX_PATHS } from "../src/lib/noindex";
import { STATES } from "../src/lib/states";

const needs = Object.entries(NEEDS).map(([key, n]) => ({ ...n, key }));
process.stdout.write(
  JSON.stringify({
    states: STATES,
    needs,
    fees: Object.fromEntries(Object.entries(LINEUP).map(([slug, c]) => [slug, c.display])),
    hidden: [...NOINDEX_PATHS],
    cityPages: CITY_PATHS,
    cityFees: Object.fromEntries(CITIES.map((c) => [c.path, cityFromFee(c).replace("/month", "")])),
  }),
);
