#!/usr/bin/env python3
"""
City pages must not be copies of each other.

Google treats pages that differ only by the city name as doorway pages, and ours
were taken out of search for that in December 2026. For every pair of city pages
this compares the words inside <article> and the questions, with the city's own
names and the site's shared furniture removed, as runs of five words. It fails when a pair shares more than LIMIT.

It also fails when a page in src/content/cities is missing from the coverage
links, the sitemap, or is noindex.

Usage: python3 -I scripts/check-city-pages.py dist
"""
import glob
import html
import itertools
import os
import re
import sys

DIST = sys.argv[1] if len(sys.argv) > 1 else "dist"
LIMIT = 0.25
# Guides that are not about a city: wording also found here is site furniture
# (buttons, brochure, course table), the same on every page, so it does not count.
REFERENCE = ["best-online-spoken-english-classes-india", "english-for-working-professionals-india", "english-for-client-calls-india"]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
src = "".join(open(f, encoding="utf8").read() for f in glob.glob(os.path.join(root, "src/content/cities/*.ts")))
cities = re.findall(r'path: "(/spoken-english-classes-[a-z-]+)",\s*name: "([^"]+)"', src)
links = open(os.path.join(root, "src/lib/city-paths.ts"), encoding="utf8").read()
sitemap = open(os.path.join(DIST, "sitemap.xml"), encoding="utf8").read()
bad, grams = [], {}
if len(cities) < 20:
    bad.append(f"only {len(cities)} city pages found in src/content/cities")


def runs(page: str, name: str = "") -> set:
    body = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", page)
    main = re.search(r"<article[\s\S]*</article>", body)
    faqs = re.findall(r"<details[\s\S]*?</details>", body)
    text = html.unescape(re.sub(r"<[^>]+>", " ", (main[0] if main else "") + " ".join(faqs))).lower()
    if name:
        text = text.replace(name.lower(), " ")
    words = re.findall(r"[^\W_]+", text)
    return {tuple(words[i : i + 5]) for i in range(len(words) - 4)}


furniture = set()
for ref in REFERENCE:
    furniture |= runs(open(os.path.join(DIST, ref + ".html"), encoding="utf8").read())
for path, name in cities:
    page = open(os.path.join(DIST, path.strip("/") + ".html"), encoding="utf8").read()
    if f'"{path}"' not in links:
        bad.append(f"{path} is missing from src/lib/city-paths.ts")
    if f"{path}<" not in sitemap or re.search(r'name="robots"[^>]*noindex', page):
        bad.append(f"{path} is not open to search")
    grams[name] = runs(page, name) - furniture
    if len(grams[name]) < 350:
        bad.append(f"{path} has only {len(grams[name])} runs of its own wording")
pairs = sorted(
    ((len(a & b) / min(len(a), len(b)), x, y) for (x, a), (y, b) in itertools.combinations(grams.items(), 2) if a and b),
    reverse=True,
)
for share, x, y in pairs:
    if share > LIMIT:
        bad.append(f"{x} and {y} share {share:.0%} of their wording")
for b in bad:
    print("  " + b)
print(f"check-city-pages: {len(cities)} pages, closest pair {pairs[0][1]} and {pairs[0][2]} share {pairs[0][0]:.0%} (limit {LIMIT:.0%}), {len(bad)} problem(s)")
sys.exit(bool(bad))
