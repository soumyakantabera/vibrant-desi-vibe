"""Every internal href on every built page points to a built page or file.

Usage: python3 -I scripts/check-internal-links.py [dist]
Catches links to routes that do not exist (e.g. "/level-test"), which the
answer-anchor check does not cover because it reads only the AI files.
"""
import glob
import os
import re
import sys

D = sys.argv[1] if len(sys.argv) > 1 else "dist"
pages = {"/"} | {
    "/" + os.path.relpath(os.path.dirname(p), D)
    for p in glob.glob(f"{D}/**/index.html", recursive=True)
    if os.path.dirname(p) != D
}
broken = {}
for p in pages:
    f = f"{D}/index.html" if p == "/" else f"{D}{p}/index.html"
    for h in set(re.findall(r'href="(/[^"#?]*)', open(f, encoding="utf-8").read())):
        h = h.rstrip("/") or "/"
        if h in pages or os.path.exists(D + h) or os.path.exists(D + h + ".html"):
            continue
        broken.setdefault(h, []).append(p)
for h, ps in sorted(broken.items()):
    print(f"BROKEN {h} on {len(ps)} page(s), e.g. {', '.join(sorted(ps)[:3])}")
print(f"pages checked: {len(pages)}  broken targets: {len(broken)}")
sys.exit(1 if broken else 0)
