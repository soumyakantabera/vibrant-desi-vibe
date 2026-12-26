#!/usr/bin/env python3
"""
1,000-query search smoke test (first written November 2026, rules updated December 2026).

Generates 1,000 realistic India searches — state x city x locality x need,
plus course, medium, fee, app and comparison questions — decides which page
on learnwithsmile.app should answer each one, and checks the *built* site
(dist/) the way a search engine or AI assistant would:

  1. page    the landing page was prerendered (dist/<path>.html)
  2. entity  the page text names what was searched (city, need, language), or
             the city or state when the search lands on the all-India page
  3. meta    the page has a <title>, meta description, canonical and JSON-LD
  4. faq     the page carries FAQPage JSON-LD (direct answers AIs quote)
  5. search  the page is in sitemap.xml and is not noindex
  6. llms    llms.txt / llms-full*.txt mention the URL (AI crawlers)
  7. fee     when the query is about price, the page states the India fee
  8. action  the page has a WhatsApp CTA (the conversion we want)
  9. hidden  a page kept out of search on purpose (src/lib/noindex.ts) still
             opens, says noindex, and is in no sitemap or AI file

Google cannot show a hidden page, so a search for a hidden state or city lands
on the all-India page. The report counts how many searches that is, and how
many landing pages name the place that was typed.

Fees and the hidden list come from src/lib, so a price change needs no edit here.
This checks the built pages. It does not say where a page ranks.

Usage:
  bun scripts/export-regional.ts > regional.json
  python3 -I scripts/smoke-search-1000.py dist regional.json report-dir
Exits 1 if any search fails.
"""
import csv
import html
import json
import os
import re
import sys
from itertools import cycle

DIST, REGIONAL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SITE = "https://www.learnwithsmile.app"
data = json.load(open(REGIONAL, encoding="utf8"))
STATES, NEEDS = data["states"], data["needs"]
NEED_BY_KEY = {n["key"]: n for n in NEEDS}
HIDDEN = set(data["hidden"])
FEES = data["fees"]
BASIC, FUNDAMENTALS = FEES["spoken-english"], FEES["communication-fundamentals"]
INTERMEDIATE, INTERACTIVE = FEES["intermediate-english"], FEES["interactive-speaking"]
GDPI = FEES["gdpi-preparation"]
ALL_INDIA = "/best-online-spoken-english-classes-india"

_page_cache: dict[str, str | None] = {}


def page(path: str) -> str | None:
    if path not in _page_cache:
        f = os.path.join(DIST, "index.html" if path == "/" else path.strip("/") + ".html")
        _page_cache[path] = open(f, encoding="utf8").read() if os.path.exists(f) else None
    return _page_cache[path]


def text_of(h: str) -> str:
    h = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", h)
    return html.unescape(re.sub(r"<[^>]+>", " ", h)).lower()


SITEMAP = open(os.path.join(DIST, "sitemap.xml"), encoding="utf8").read()
LLMS = AI_FILES = ""
for f in sorted(os.listdir(DIST)):
    if (f.startswith("llms") and f.endswith((".txt", ".json"))) or f in ("anchors.json", "facts.json"):
        body = open(os.path.join(DIST, f), encoding="utf8").read()
        AI_FILES += body
        if f.endswith(".txt") and f != "llms-anchors.txt":
            LLMS += body


def names(path: str, body: str) -> bool:
    """True if the file holds this exact page address, not a longer one."""
    return re.search(re.escape(SITE + path) + r"(?![a-z0-9/-])", body) is not None


def noindexed(h: str) -> bool:
    return re.search(r'<meta[^>]*name="robots"[^>]*noindex', h) is not None


_hidden_cache: dict[str, bool] = {}


def hidden_ok(path: str) -> bool:
    """A hidden page opens, says noindex, and no sitemap or AI file lists it."""
    if path not in _hidden_cache:
        h = page(path)
        _hidden_cache[path] = (
            h is not None and noindexed(h) and not names(path, SITEMAP) and not names(path, AI_FILES)
        )
    return _hidden_cache[path]

# ------------------------------------------------------------ query set
queries: list[dict] = []


def q(text: str, target: str, entity: str, kind: str, fee: str | None = None, city: str | None = None):
    # `city` is what the all-India page must name when the target page is hidden.
    place = (city or entity).split(" & ")[0]
    queries.append({"query": text, "target": target, "entity": entity, "kind": kind, "fee": fee, "city": place})


MED_PATH = {
    "hindi": "/course-spoken-english-hindi",
    "english": "/course-spoken-english",
}

# Cities that already have their own page: city queries belong there, and the
# state page links to it (state ↔ city cross-links, no competing pages).
CITY_PAGE = {
    "Mumbai": "/spoken-english-classes-mumbai",
    "Delhi": "/spoken-english-classes-delhi-ncr",
    "Bengaluru": "/spoken-english-classes-bengaluru",
    "Hyderabad": "/spoken-english-classes-hyderabad",
    "Pune": "/spoken-english-classes-pune",
    "Chennai": "/spoken-english-classes-chennai",
    "Ahmedabad": "/spoken-english-classes-ahmedabad",
    "Patna": "/spoken-english-classes-patna",
    "Jaipur": "/spoken-english-classes-jaipur",
    "Lucknow": "/spoken-english-classes-lucknow",
}

for st in STATES:
    sp, name = st["path"], st["name"]
    # state-level intents
    for t in [
        f"spoken english classes in {name}",
        f"online spoken english course {name}",
        f"best english speaking class {name}",
        f"spoken english classes near me {name}",
        f"english speaking course {name} fees",
        f"live english class {name} small batch",
        f"spoken english with daily practice app {name}",
    ]:
        q(t, sp, name, "state", BASIC if "fees" in t else None)
    # city-level
    for city in st["cities"]:
        for t in [
            f"spoken english classes in {city}",
            f"english speaking course {city} online",
            f"spoken english class {city} fees",
        ]:
            q(t, CITY_PAGE.get(city, sp), city, "city", BASIC if "fees" in t else None)
    # locality-level ("near me" offline searchers)
    for loc in st["localities"]:
        for area in loc["areas"]:
            q(f"spoken english classes near {area} {loc['city']}", sp, area, "locality", city=loc["city"])
            q(f"english speaking institute {area}", sp, area, "locality", city=loc["city"])
    # needs, localised
    for h in st["hubs"]:
        n = NEED_BY_KEY[h["need"]]
        city = st["cities"][0]
        q(f"{n['label'].lower()} english {city}", sp, city, "need-local")
        q(f"{n['label'].lower()} english preparation", n["path"], n["label"].split(" ")[0], "need")
    # medium
    if st["medium"] == "hindi":
        lang = st["medium"].capitalize()
        q(f"{lang} medium spoken english class {name}", sp, lang, "medium-local", city=name)
        q(f"{lang} to english speaking course online", MED_PATH[st["medium"]], lang, "medium", BASIC)

# national / course / app / comparison intents
NATIONAL = [
    ("spoken english course online india", "/course-spoken-english", "spoken english", BASIC),
    ("basic spoken english course fees", "/course-spoken-english", "basic spoken english", BASIC),
    ("hindi to english speaking course", "/course-spoken-english-hindi", "hindi", BASIC),
    ("english speaking course in hindi live", "/course-spoken-english-hindi", "hindi", BASIC),
    ("हिंदी से इंग्लिश बोलना सीखें", "/course-spoken-english-hindi", "हिंदी", None),
    ("bengali to english speaking course", "/course-spoken-english-bengali", "bengali", BASIC),
    ("spoken english in bengali live class", "/course-spoken-english-bengali", "bengali", BASIC),
    ("বাংলা থেকে ইংরেজি বলা শিখুন", "/course-spoken-english-bengali", "বাংলা", None),
    ("intermediate spoken english course", "/course-intermediate-english", "intermediate", INTERMEDIATE),
    ("intermediate english conditionals practice app", "/course-intermediate-english", "bolo", None),
    ("interactive speaking course stop freezing", "/course-interactive-speaking", "freez", INTERACTIVE),
    ("interactive speaking role play practice app", "/course-interactive-speaking", "bolo", None),
    ("business english course online india", "/course-interactive-speaking", "business english", INTERACTIVE),
    ("interview preparation english course", "/course-gdpi-preparation", "interview", GDPI),
    ("english practice app with teacher review", "/bolo", "bolo", None),
    ("bolo app learn with smile", "/bolo", "bolo", None),
    ("daily english practice app streak india", "/bolo", "every day", None),
    ("cheapest live spoken english class india", "/", "small batch", BASIC),
    ("all in one spoken english course low fee", "/", "spoken english", BASIC),
    ("spoken english course with daily practice affordable", "/", "practise", BASIC),
    ("english class fees india 2026", "/english-class-fees-india", "fee", BASIC),
    ("free spoken english consultation whatsapp", "/course-consultation", "consultation", None),
    ("spoken english free demo class", "/course-consultation", "demo class", None),
    ("spoken english classes kolkata", "/spoken-english-classes-kolkata", "kolkata", BASIC),
    ("spoken english course refund policy india", "/before-you-pay-spoken-english-course", "refund", None),
    ("english speaking course emi loan", "/before-you-pay-spoken-english-course", "emi", None),
    ("english course monthly payment no auto debit", "/before-you-pay-spoken-english-course", "auto-debit", None),
    ("english app subscription auto renew cancel", "/before-you-pay-spoken-english-course", "auto-renew", None),
    ("learn with smile refund", "/refunds", "2 working days", None),
    # November 2026 high-volume informational demand (OpenRush, India)
    ("daily use english sentences with hindi", "/blog/daily-use-english-sentences-with-hindi", "hindi meaning", BASIC),
    ("500 daily use english sentences with hindi", "/blog/daily-use-english-sentences-with-hindi", "upi", None),
    ("daily use sentences hindi to english", "/blog/daily-use-english-sentences-with-hindi", "क्या", None),
    ("what is your good name correct english", "/blog/daily-use-english-sentences-with-hindi", "good name", None),
    ("daily english speaking practice", "/blog/daily-english-speaking-practice-routine", "15-minute", BASIC),
    ("english speaking practice alone at home", "/blog/daily-english-speaking-practice-routine", "alone", None),
    ("3-2-1 rule of speaking", "/blog/daily-english-speaking-practice-routine", "3-2-1", None),
    ("30 day english speaking practice plan", "/blog/daily-english-speaking-practice-routine", "30-day", None),
    ("english conversation practice for beginners", "/blog/english-conversation-practice-dialogues", "dialogue", None),
    ("english conversation for hr phone screen", "/blog/english-conversation-practice-dialogues", "hr", None),
    ("how to speak english fluently", "/how-to-speak-english-fluently", "fluent", BASIC),
    ("can i learn english in 30 days", "/how-to-speak-english-fluently", "30 days", None),
    ("english speaking test online free", "/english-speaking-level-test", "level", FUNDAMENTALS),
    ("check my english speaking level", "/english-speaking-level-test", "a1", None),
    ("english speaking test in hindi", "/english-speaking-level-test", "level", None),
    ("english bolne ka level test", "/english-speaking-level-test", "level", None),
    ("english speaking test in bengali", "/english-speaking-level-test", "level", None),
    ("ইংরেজি বলার লেভেল টেস্ট", "/english-speaking-level-test", "level", None),
    ("english spoken classes in pune", "/spoken-english-classes-pune", "hinjewadi", BASIC),
    ("marathi medium spoken english pune", "/spoken-english-classes-pune", "marathi", None),
    ("english spoken classes in chennai", "/spoken-english-classes-chennai", "omr", BASIC),
    ("spoken english classes in chennai tambaram", "/spoken-english-classes-chennai", "tambaram", None),
    ("top 10 spoken english classes in ahmedabad with fees", "/spoken-english-classes-ahmedabad", "gift city", BASIC),
    ("spoken english classes in patna", "/spoken-english-classes-patna", "boring road", BASIC),
    ("best english spoken classes in jaipur", "/spoken-english-classes-jaipur", "sitapura", BASIC),
    ("english spoken classes in lucknow", "/spoken-english-classes-lucknow", "gomti nagar", BASIC),
    ("how to improve communication skills in english", "/blog/how-to-improve-communication-skills-in-english", "communication", INTERACTIVE),
    ("how to stop saying umm while speaking english", "/blog/how-to-improve-communication-skills-in-english", "filler", None),
    ("how to improve english vocabulary for speaking", "/blog/how-to-improve-english-vocabulary-for-speaking", "chunk", BASIC),
    ("5-5-5 vocabulary method", "/blog/how-to-improve-english-vocabulary-for-speaking", "5-5-5", None),
]
for t, path, ent, fee in NATIONAL:
    q(t, path, ent, "national", fee, city=path.rsplit("-", 1)[-1] if path in HIDDEN else None)

# variants until we reach exactly 1,000 (rotating phrasings over all states)
variants = cycle(
    [
        ("{city} spoken english classes online fees", "fee"),
        ("learn english speaking from home {city}", None),
        ("english speaking class for working professionals {city}", None),
        ("spoken english for job interview {city}", None),
        ("english course with live teacher {city}", None),
        ("small batch spoken english {city}", None),
    ]
)
st_cycle = cycle([(st, c) for st in STATES for c in st["cities"]])
while len(queries) < 1000:
    (st, city), (tpl, fee) = next(st_cycle), next(variants)
    q(tpl.format(city=city), CITY_PAGE.get(city, st["path"]), city, "variant", BASIC if fee else None)
queries = queries[:1000]

# ------------------------------------------------------------ checks
rows, fails = [], {}
for item in queries:
    asked, place = item["target"], item["entity"].lower()
    is_hidden = asked in HIDDEN
    # Blog posts we stopped offering have no other landing page: only rule 9 applies.
    dropped = is_hidden and asked.startswith("/blog/")
    land = asked if not is_hidden or dropped else ALL_INDIA
    item["landing"] = land
    h = page(land)
    named = bool(h) and (item["city"].lower() if is_hidden else place) in text_of(h)
    item["named"] = "yes" if named else "no"
    item["shown"] = "dropped" if dropped else ("all-india page" if is_hidden else "own page")
    res = {"page": h is not None, "hidden": hidden_ok(asked) if is_hidden else True}
    if dropped:
        for k in ("entity", "meta", "faq", "search", "llms", "fee", "action"):
            res[k] = True
    elif h:
        t = text_of(h)
        # A hidden place must be named on the all-India page: the city for a locality.
        res["entity"] = item["city"].lower() in t if is_hidden else named
        res["meta"] = all(
            x in h for x in ("<title", 'name="description"', 'rel="canonical"', "application/ld+json")
        )
        res["faq"] = '"FAQPage"' in h
        res["search"] = (land == "/" or names(land, SITEMAP)) and not noindexed(h)
        res["llms"] = land == "/" or names(land, LLMS)
        res["fee"] = (item["fee"] in t) if item["fee"] else True
        res["action"] = "wa.me" in h or "api.whatsapp.com" in h
    else:
        for k in ("entity", "meta", "faq", "search", "llms", "fee", "action"):
            res[k] = False
    ok = all(res.values())
    if not ok:
        for k, v in res.items():
            if not v:
                fails.setdefault(k, []).append(item)
    rows.append({**item, **{k: "ok" if v else "FAIL" for k, v in res.items()}, "pass": "PASS" if ok else "FAIL"})

os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "smoke-search-1000.csv"), "w", newline="", encoding="utf8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)

passed = sum(r["pass"] == "PASS" for r in rows)
kinds: dict[str, list[int]] = {}
for r in rows:
    kinds.setdefault(r["kind"], [0, 0])
    kinds[r["kind"]][0] += r["pass"] == "PASS"
    kinds[r["kind"]][1] += 1
print(f"queries: {len(rows)}  passed: {passed}  failed: {len(rows) - passed}")
for k, (p, n) in sorted(kinds.items()):
    print(f"  {k:<14} {p}/{n}")
for k, items in fails.items():
    print(f"  check '{k}' failed {len(items)}x, e.g. {items[0]['query']!r} -> {items[0]['landing']}")

print("where the searches land:")
for shown in ("own page", "all-india page", "dropped"):
    print(f"  {shown:<15} {sum(r['shown'] == shown for r in rows)}")
local_rows = [r for r in rows if r["kind"] not in ("national", "need", "medium")]
print(f"  place typed is named on the landing page: {sum(r['named'] == 'yes' for r in local_rows)}/{len(local_rows)}")
sys.exit(passed != len(rows))
