"""
Content smoke test (26 Nov 2026): one scenario per visitor or crawler path.

Reads the built site the way a visitor, Google or an AI assistant would and
fails if a page loses its WhatsApp button, the course-fit check or the teacher
line; if stale prices or retired wording come back; or if the files AI
assistants read (llms.json, openapi.json, chatgpt-actions.md) drift.

Usage: python3 -I scripts/smoke-content.py dist
"""
import glob, html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "dist"))
SITE = "https://www.learnwithsmile.app"

STALE = [
    "₹1,499/", "₹1,499 ", "8,800", "₹8k–₹15k", "$10/hour", "~$10",
    "I have a question about your spoken", "not a call centre", "five facts",
    "Set your goal", "Send my five facts", "I'm ready, message a teacher",
    "for spoken English. Please send me the booking link",
    # "Basic Spoken English" joins this list once steps 6-10 rewrite the prose.
    "$49/mo", "now worldwide",
]

def read(rel):
    p = os.path.join(DIST, rel)
    return open(p, encoding="utf8").read() if os.path.exists(p) else None

def page(path):
    return read(path.strip("/") + ".html") if path != "/" else read("index.html")

def ld(htm):
    out = []
    for m in re.finditer(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', htm, re.S):
        out.append(json.loads(html.unescape(m.group(1)) if "&quot;" in m.group(1) else m.group(1)))
    return out

def walk(o):
    if isinstance(o, dict):
        yield o
        for v in o.values(): yield from walk(v)
    elif isinstance(o, list):
        for v in o: yield from walk(v)

sitemap = read("sitemap.xml")
results = []

def scenario(name, checks):
    fails = [msg for ok, msg in checks if not ok]
    results.append((name, fails))

def common(path, htm, need_fit=True):
    c = []
    c.append((htm is not None, "page not built"))
    if htm is None: return c
    t = re.search(r"<title[^>]*>(.*?)</title>", htm, re.S)
    c.append((t and 10 <= len(html.unescape(t.group(1))) <= 70, f"title length {len(t.group(1)) if t else 0}"))
    d = re.search(r'<meta[^>]*name="description" content="([^"]*)"', htm)
    dl = len(html.unescape(d.group(1))) if d else 0
    c.append((110 <= dl <= 160, f"description length {dl}"))
    c.append((f'rel="canonical" href="{SITE}{path if path != "/" else "/"}' in htm or 'rel="canonical"' in htm, "no canonical"))
    try:
        blocks = ld(htm); c.append((len(blocks) > 0, "no JSON-LD"))
    except Exception as e:
        blocks = []; c.append((False, f"JSON-LD parse error {e}"))
    for s in STALE:
        c.append((s not in htm, f"stale text: {s!r}"))
    hrefs = [html.unescape(h) for h in re.findall(r'href="(https://wa\.me/[^"]+)"', htm)]
    c.append((len(hrefs) > 0, "no WhatsApp link"))
    # Since 29 Nov 2026 prefills are neutral: no link may claim commitment for the learner.
    c.append((not any(re.search(r"serious|I'm%20in|I%27m%20in|can%20do%20two%20live", h) for h in hrefs), "a WhatsApp prefill claims commitment for the learner"))
    c.append(("ask on whatsapp" in htm.lower(), "no 'Ask on WhatsApp' label"))
    if need_fit:
        c.append(('id="course-fit-check"' in htm, "no fit check"))
        c.append(("a teacher reviews it in writing within 24 hours" in htm, "no voice-note line"))
        c.append(('id="article-end-title"' in htm, "article end box missing"))
    if 'content="noindex, follow"' in htm:
        # Noindexed pages (src/lib/noindex.ts) stay out of the sitemap on purpose.
        c.append((f"<loc>{SITE}{path}</loc>" not in sitemap, "noindexed page still in sitemap"))
    else:
        c.append((f"<loc>{SITE}{path}</loc>" in sitemap or path == "/", "not in sitemap"))
    return c, blocks

# --- 20 blog posts
posts = sorted(os.path.basename(p)[:-5] for p in glob.glob(os.path.join(DIST, "blog", "*.html")) if not p.endswith("/index.html"))
NEW = {"is-a-spoken-english-course-worth-it", "english-fluency-course-which-level",
       "online-english-tutor-vs-group-class", "self-paced-english-course-vs-live-class",
       "public-speaking-course-or-spoken-english-course"}
for slug in posts:
    path = f"/blog/{slug}"; htm = page(path)
    c, blocks = common(path, htm)
    bp = [b for blk in blocks for b in walk(blk) if b.get("@type") == "BlogPosting"]
    c.append((bp and bp[0].get("about"), "BlogPosting has no about"))
    c.append((bp and bp[0].get("dateModified", "") >= "2026-11-26", "dateModified not refreshed"))
    c.append((read(f"blog/{slug}.md") is not None, "no .md twin"))
    if slug in {"is-a-spoken-english-course-worth-it", "english-fluency-course-which-level", "self-paced-english-course-vs-live-class"}:
        c.append((bp and bp[0].get("citation"), "no citation"))
        c.append((">Sources<" in htm, "sources not shown"))
    if slug in NEW:
        art = re.search(r"<article.*?</article>", htm, re.S)
        body = re.sub(r"<[^>]+>", " ", art.group(0) if art else "")
        c.append((art is not None, "no <article>"))
        c.append((body.count("—") == 0, "em dash in new post body"))
    scenario(f"Reader finishes {path} and wants to message", c)

# --- guide pages (shared GuidePage template)
guide_paths = []
for f in sorted(glob.glob(os.path.join(ROOT, "src/routes/*.tsx"))):
    src = open(f, encoding="utf8").read()
    if re.search(r"GuidePage|ConfiguredGuide|CityGuide|RegionalPages", src):
        m = re.search(r'createFileRoute\("([^"]+)"\)', src)
        if m: guide_paths.append(m.group(1))
for path in guide_paths:
    htm = page(path)
    c, blocks = common(path, htm)
    faq = any(b.get("@type") == "FAQPage" for blk in blocks for b in walk(blk))
    c.append((faq, "no FAQPage JSON-LD"))
    mods = [b.get("dateModified") for blk in blocks for b in walk(blk) if b.get("dateModified")]
    c.append((any(m >= "2026-11-26" for m in mods), "dateModified not refreshed"))
    scenario(f"Visitor on guide {path}", c)

# --- course pages
for slug in ["spoken-english", "communication-fundamentals", "intermediate-english", "interactive-speaking"]:
    path = f"/course-{slug}"; htm = page(path)
    c, blocks = common(path, htm, need_fit=False)
    hrefs = [html.unescape(h) for h in re.findall(r'href="(https://wa\.me/[^"]+)"', htm or "")]
    c.append((any("course%20consultation" in h for h in hrefs), "no course-consultation prefill"))
    c.append(("live classes a week" in (htm or ""), "no fee-and-commitment line under the buttons"))
    c.append(("a teacher reviews it in writing within 24 hours" in (htm or ""), "no voice-note line in hero"))
    c.append((any(b.get("@type") == "Course" for blk in blocks for b in walk(blk)), "no Course JSON-LD"))
    scenario(f"Prospect on course page {path}", c)

# --- system scenarios
home = page("/")
prices = [b.get("price") for blk in ld(home) for b in walk(blk) if "price" in b]
scenario("Google reads homepage offer prices", [(1199 in prices or "1199" in map(str, prices), "1199 missing"), (1399 in prices or "1399" in map(str, prices), "1399 missing"), (1499 not in prices and "1499" not in map(str, prices), f"stale 1499 in OfferCatalog {prices}"), (999 not in prices and "999" not in map(str, prices), f"retired 999 in OfferCatalog {prices}")])
scenario("Homepage hero shows the voice-note line", [("a teacher reviews it in writing within 24 hours" in home, "missing")])
fc = page("/course-consultation")
scenario("Consultation page embeds the self-check", [("data-level-test" in fc and 'href="#level-test"' in fc, "no self-check"), ("serious" not in fc and "not a call centre" not in fc, "old wording")])
fr = read("free-consultation.html") or ""
scenario("Old /free-consultation lands on the consultation page", [('http-equiv="refresh"' in fr and "/course-consultation" in fr, "no redirect"), ("/free-consultation<" not in sitemap, "old URL in sitemap")])
# Basic Spoken English has a page for each teaching language (24 Dec 2026).
for lang, name in [("hindi", "Hindi"), ("bengali", "Bengali")]:
    lp = page(f"/course-spoken-english-{lang}")
    scenario(f"Basic Spoken English has a {name} to English page", [
        (f"{name} to English" in lp, "name missing"),
        ("₹1,199" in lp, "fee missing"),
        (f"separate {name} batch" in lp.lower().replace(name.lower(), name), "separate batch missing"),
        ('http-equiv="refresh"' not in lp, "still a redirect"),
        (f"<loc>{SITE}/course-spoken-english-{lang}</loc>" in sitemap, "not in sitemap"),
        (any(b.get("@id", "").endswith(f"-{lang}#course") for blk in ld(lp) for b in walk(blk)), "no Course JSON-LD"),
    ])
for old_path, target in [
    ("course-spoken-english-marathi", "/course-communication-fundamentals?via=marathi"),
]:
    stub = read(f"{old_path}.html") or ""
    new_path = re.split(r"[?#]", target)[0]
    scenario(f"Old /{old_path} lands on {new_path}", [
        ('http-equiv="refresh"' in stub, "no redirect page"),
        (target.replace("&", "&amp;") in stub, f"does not point at {target}"),
        (f'rel="canonical" href="https://www.learnwithsmile.app{new_path}"' in stub, f"no canonical to {new_path}"),
        (f"/{old_path}<" not in sitemap, "old URL still in the sitemap"),
    ])
bi = page("/blog")
strip = bi.split("Choosing a course? Start here", 1)
scenario("/blog leads with the 5 decision guides", [(len(strip) == 2, "strip missing")] + [(s in strip[-1][:20000], f"{s} not in strip") for s in NEW])
gh = page("/guides")
scenario("/guides lists the 5 decision guides", [(f"/blog/{s}" in gh, f"{s} missing") for s in NEW])
scenario("/blog meta targets course decisions", [("Choose the Right Course" in bi, "title not updated")])
lj = json.loads(read("llms.json"))
scenario("llms.json has course_fit_check", [("course_fit_check" in lj, "missing"), (len(lj.get("course_fit_check", {}).get("rooms", [])) == 4, "rooms != 4")])
qa = [a for a in lj["answers"] if "worth it" in a["question"]]
scenario("llms.json readiness answer has a WhatsApp link", [(qa and "wa.me" in qa[0]["answer"], "no wa.me")])
scenario("llms.json prefills are neutral and tagged as AI", [("serious" not in json.dumps(lj), "claims commitment"), ("Found%20via%20an%20AI%20assistant" in json.dumps(lj), "no AI source tag")])
lt = read("llms.txt")
scenario("llms.txt is the fact block plus course facts", [
    ("From ₹1,199/month · 2 or 3 live classes a week" in lt, "facts line missing"),
    ("## Not for" in lt, "not-for section missing"),
    ("## How to start" in lt and "/course-consultation#level-test" in lt, "start link missing"),
    (all(f"{SITE}/course-{s}" in lt for s in ["spoken-english", "communication-fundamentals", "intermediate-english", "interactive-speaking", "gdpi-preparation"]), "a course link is missing"),
    ("₹999" not in lt and "free consultation" not in lt.lower(), "old offer wording"),
])
oa = json.loads(read("openapi.json"))
scenario("ChatGPT Action has getReadinessCheck", [(oa["info"]["version"] == "1.9.0", "version"), ("getReadinessCheck" in json.dumps(oa), "missing op")])
ga = read("chatgpt-actions.md")
scenario("GPT instructions fit the 8,000-char limit", [(len(ga) <= 8000, f"{len(ga)} chars")])
scenario("GPT instructions mention readiness", [("getReadinessCheck" in ga, "missing")])
scenario("Sitemap lists the 5 new guides", [(f"{SITE}/blog/{s}" in sitemap, s) for s in NEW])
rb = read("robots.txt")
scenario("ChatGPT and Copilot crawlers allowed", [("User-agent: OAI-SearchBot\nAllow: /" in rb, "OAI"), ("User-agent: Bingbot\nAllow: /" in rb, "Bing")])
scenario("Readiness guide has a Markdown twin for AI", [(read("blog/is-a-spoken-english-course-worth-it.md") is not None, "missing")])
scenario("No stale competitor prices anywhere in llms-full", [(all(s not in (read("llms-full.txt") or "") for s in ["8,800", "₹8k–₹15k", "$10/hour"]), "stale")])

# --- GDPI Preparation: the golden course, on every channel, without touching the monthly rooms
GDPI = "/course-gdpi-preparation"
gp = page(GDPI)
c, blocks = common(GDPI, gp, need_fit=False)
courses_ld = [b for blk in blocks for b in walk(blk) if b.get("@type") == "Course"]
gdpi_prices = [str(b.get("price")) for blk in blocks for b in walk(blk) if "price" in b]
c.append((bool(courses_ld), "no Course JSON-LD"))
c.append(("4999" in gdpi_prices, f"Course offer is not 4999: {gdpi_prices}"))
c.append((any(b.get("@type") == "FAQPage" for blk in blocks for b in walk(blk)), "no FAQPage JSON-LD"))
c.append((read("course-gdpi-preparation.md") is not None, "no .md twin"))
c.append(("no admission fee" in (gp or "").lower(), "no-admission-fee line missing"))
scenario(f"Prospect on golden course page {GDPI}", c)
gdpi_qs = [q.get("name", "") for blk in blocks for b in walk(blk) if b.get("@type") == "FAQPage" for q in b.get("mainEntity", [])]
price_qs = ["How much does an interview preparation course cost in India?", "Do GDPI course prices include GST?"]
scenario("GDPI price guide: questions visible and in FAQPage JSON-LD", [
    *[(q in gdpi_qs, f"not in FAQPage: {q}") for q in price_qs],
    *[(q in (gp or ""), f"not visible: {q}") for q in price_qs],
    (len(gdpi_qs) == len(set(gdpi_qs)), "a question appears twice in FAQPage"),
    ('id="price-guide"' in (gp or ""), "price guide block missing"),
    (all(f'href="{g}"' in (gp or "") for g in ["/english-for-bank-po-interview", "/english-class-fees-india"]), "guide links missing"),
])
scenario("Homepage shows the golden course", [
    ("data-golden-course" in home, "golden card missing"),
    (f'href="{GDPI}"' in home, "no link to the GDPI page"),
    ("Golden course" in home, "no golden badge"),
])
hub = page("/english-career")
hub_lists = [b for blk in ld(hub) for b in walk(blk) if b.get("@type") == "ItemList"]
scenario("Course hub shows the golden course and lists it for Google", [
    ("data-golden-course" in hub, "golden card missing"),
    (any(f"{SITE}{GDPI}" in json.dumps(l) for l in hub_lists), "GDPI not in the hub ItemList"),
])
for path in ["/english-for-government-job-interview",
             "/english-for-bank-po-interview", "/english-for-campus-placements-india"]:
    h = page(path) or ""
    scenario(f"Interview-intent page {path} points to the golden course", [
        ("data-golden-course" in h and f'href="{GDPI}"' in h, "golden strip missing"),
    ])
# The 2-month Interview Preparation course was retired December 2026.
old = os.path.join(DIST, "course-interview-preparation.html")
old_h = open(old, encoding="utf-8").read() if os.path.exists(old) else ""
scenario("Old Interview Preparation link lands on the GDPI course", [
    ('http-equiv="refresh"' in old_h and "url=/course-gdpi-preparation" in old_h, "no redirect page"),
    ('rel="canonical" href="https://www.learnwithsmile.app/course-gdpi-preparation"' in old_h, "no canonical to GDPI"),
    ("course-interview-preparation" not in (page("/sitemap.xml") or open(os.path.join(DIST, "sitemap.xml"), encoding="utf-8").read()), "old URL still in the sitemap"),
    ("Interview Preparation" in (page(GDPI) or ""), "GDPI page does not name interview preparation"),
    ("I have a private-company job interview" in (page(GDPI) or ""), "no FAQ for job-interview visitors"),
])
for slug in ["spoken-english", "communication-fundamentals", "intermediate-english", "interactive-speaking"]:
    h = page(f"/course-{slug}") or ""
    prices = [str(b.get("price")) for blk in ld(h) for b in walk(blk) if "price" in b]
    scenario(f"Monthly course /course-{slug} is untouched by GDPI", [
        ("data-golden-course" not in h, "golden strip leaked onto a monthly course"),
        ("4999" not in prices, "GDPI fee leaked into this course's offers"),
    ])
scenario("Every page can reach the golden course (nav/footer)", [(f'href="{GDPI}"' in page(x) or "", x) for x in ["/", "/about-us", "/blog"]])
scenario("Sitemap lists the golden course", [(f"<loc>{SITE}{GDPI}</loc>" in sitemap, "missing")])
gc = lj.get("golden_course", {})
scenario("llms.json carries the golden course separately", [
    (gc.get("fee_inr") == 4999, f"fee {gc.get('fee_inr')}"),
    (gc.get("url") == f"{SITE}{GDPI}", "url"),
    (gc.get("classes", {}).get("total") == 13, "classes"),
    ("wa.me" in gc.get("whatsapp_link", ""), "no WhatsApp link"),
    # 4 monthly rooms since Basic Spoken English came back (Dec 2026).
    (len(lj.get("courses", [])) == 4, f"monthly courses changed: {len(lj.get('courses', []))}"),
    (any(GDPI in a["source"] for a in lj["answers"]), "no GDPI quick answer"),
])
scenario("llms.txt names the GDPI course", [
    ("GDPI & Interview Preparation" in lt, "name missing"),
    (f"{SITE}{GDPI}" in lt, "URL missing"),
    ("Never invent a fifth programme" not in lt, "still denies a fifth programme"),
])
scenario("llms-full.txt carries the GDPI page text", [(f"{SITE}{GDPI}" in (read("llms-full.txt") or ""), "missing")])
scenario("GPT instructions name the GDPI course", [("GDPI & Interview Preparation" in ga, "missing"), (GDPI in ga, "no URL")])

total = len(results); passed = sum(1 for _, f in results if not f)
for name, fails in results:
    if fails: print("FAIL", name, "→", "; ".join(fails[:4]))
print(f"\n{passed}/{total} scenarios passed")
sys.exit(0 if passed == total else 1)
