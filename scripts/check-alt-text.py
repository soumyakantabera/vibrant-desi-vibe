"""Alt text check (mandatory rule, CLAUDE.md). Run after a build:

    python3 -I scripts/check-alt-text.py dist

Every built page must describe its pictures in words:
  1. <img> has alt text that says what is shown: not empty, not a file name,
     not a vague word, at most 160 characters. Only an image inside
     aria-hidden="true" or role="presentation" may go without.
  2. An <svg> is either aria-hidden (an icon beside its own text) or
     role="img" with an aria-label.
  3. Anything with role="img" has a label.
  4. A <figure> has a figcaption, an aria-label, or a labelled picture inside.
"""
import collections, glob, os, re, sys
from html.parser import HTMLParser

VOID = set("area base br col embed hr img input link meta source track wbr".split())
VAGUE = re.compile(r"^(image|photo|picture|icon|logo|banner|hero|img|graphic)s?\d*$|\.(jpe?g|png|webp|svg)$", re.I)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.bad = [], []

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        label = bool(a.get("aria-label", "").strip() or a.get("aria-labelledby", "").strip())
        hidden = a.get("aria-hidden") == "true" or a.get("role") == "presentation"
        off = hidden or any(e["hidden"] for e in self.stack)
        where = (a.get("src", "").split("/")[-1] or a.get("class", ""))[:60]
        named = False
        if tag == "img":
            alt = a.get("alt", "").strip()
            named = bool(alt)
            if not off and not alt:
                self.bad.append(f"img without alt text: {where}")
            elif alt and VAGUE.search(alt):
                self.bad.append(f'img alt says nothing: "{alt}"')
            elif len(alt) > 160:
                self.bad.append(f"img alt over 160 characters: {alt[:50]}…")
        elif a.get("role") == "img":
            named = label
            if not off and not label:
                self.bad.append(f"role=img without aria-label: <{tag}> {where}")
        elif tag == "svg" and not off:
            self.bad.append(f"svg neither aria-hidden nor role=img: {where}")
        if tag == "figcaption" or named:
            for e in self.stack:
                e["named"] = True
        if tag not in VOID:
            self.stack.append({"tag": tag, "hidden": hidden, "named": label, "where": where})

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]["tag"] == tag:
                e = self.stack[i]
                if tag == "figure" and not e["named"] and not any(x["hidden"] for x in self.stack[: i + 1]):
                    self.bad.append(f"figure without a caption or label: {e['where']}")
                del self.stack[i:]
                return


dist = sys.argv[1] if len(sys.argv) > 1 else "dist"
found, pages = collections.defaultdict(list), 0
for path in glob.glob(os.path.join(dist, "**/*.html"), recursive=True):
    page = Page()
    with open(path, encoding="utf8") as f:
        page.feed(f.read())
    pages += 1
    for b in page.bad:
        found[b].append(os.path.relpath(path, dist))
for b, where in sorted(found.items(), key=lambda x: -len(x[1])):
    print(f"::error::{b} ({len(where)} on {where[0]} and others)" if len(where) > 1 else f"::error::{b} ({where[0]})")
if not pages:
    sys.exit(f"check-alt-text: no pages in {dist}")
print(f"check-alt-text: {pages} pages, {len(found)} problem(s)")
sys.exit(1 if found else 0)
