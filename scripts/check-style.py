#!/usr/bin/env python3
"""Style check: no new one-off colours, corners, shadows, text sizes or gradients.

The rules are in CLAUDE.md under "Shared style rules". This reads src/ only, so it
needs no build.

  python3 -I scripts/check-style.py            fail on anything new
  python3 -I scripts/check-style.py -v         also list every known exception
  python3 -I scripts/check-style.py --update   rewrite the list of exceptions

Older one-offs are listed in scripts/style-allow.txt as "count | file | rule | value".
A file may hold that many and no more. After tidying some, run --update to lower the
count. Do not run it to let a new one-off in.
"""

import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALLOW = ROOT / "scripts" / "style-allow.txt"

# Not checked: library parts, official logos, the server error page (it loads no
# stylesheet), and drawings, which keep their own shapes and colours.
SKIP = (
    "src/components/ui/",
    "src/components/mascots/",
    "src/components/snapshots/",
    "src/components/ClassAvatar.tsx",
    "src/components/BrandIcon.tsx",
    "src/components/Logo.tsx",
    "src/lib/error-page.ts",
    "src/components/bolo/BoloPhone.tsx",
    "src/components/bolo/LiveClassView.tsx",
    "src/styles/mascots.css",
    "src/styles/snapshots.css",
    "src/routeTree.gen.ts",
)

FIX = {
    "colour": "use a theme colour name, such as bg-tile-saffron, text-ink or var(--brand)",
    "corner": "use rounded-xl, rounded-2xl or rounded-full (CSS: var(--corner-small), var(--corner-card))",
    "shadow": "use shadow-md or shadow-xl (CSS: var(--lift-card), var(--lift-raised))",
    "text size": "use text-xs, text-sm, text-base or text-lg",
    "small text": "nothing a visitor reads is under 12px: use text-xs",
    "gradient": "use one solid theme colour",
    "section background": "use bg-white, bg-paper, bg-brand-soft or bg-brand-deep",
}

HEX = r"#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])"
COLOUR_FN = r"(?:rgba?|hsla?|oklch|oklab)\([^)]*\)"
PALETTE = (
    r"(?:bg|text|border|ring|fill|stroke|from|via|to|divide|outline|decoration|accent)-"
    r"(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|"
    r"fuchsia|pink|rose|slate|gray|zinc|neutral|stone)-\d{2,3}(?!\d)"
)
SIDE = r"(?:-(?:[trblse]|tl|tr|bl|br|ss|se|es|ee))?"

TSX = [
    ("colour", re.compile(r"(?<!href=\")(?<!to=\")" + HEX)),
    ("colour", re.compile(r"(?<![\w-])" + PALETTE)),
    ("corner", re.compile(r"(?<![\w-])rounded" + SIDE + r"(?:-(?:\[[^\]]+\]|xs|md|lg|3xl|4xl)(?![\w-])|(?=[\s\"'`]))")),
    ("shadow", re.compile(r"(?<![\w-])shadow(?:-(?:\[[^\]]+\]|2xs|xs|sm|lg|2xl)(?![\w-])|(?=[\s\"'`]))")),
    ("gradient", re.compile(r"(?<![\w-])bg-(?:gradient|linear|radial|conic)(?:-[\w\[\]/%().,-]+)?")),
    ("gradient", re.compile(r"(?:linear|radial|conic)-gradient\(")),
    ("corner", re.compile(r"\bborderRadius:\s*[^,}\n]+")),
    ("shadow", re.compile(r"\bboxShadow:\s*[^}\n]+")),
]
TSX_COLOUR_FN = re.compile(COLOUR_FN)
TEXT_SIZE = re.compile(r"(?<![\w-])text-\[(?:length:)?(\d*\.?\d+)(px|rem|em)\]")
CLASSES = re.compile(r"\"([^\"\n]*)\"|`([^`]*)`|'([^'\n]*)'")
SECTION_BG = {"bg-white", "bg-paper", "bg-brand-soft", "bg-brand-deep"}

CSS_DECL = re.compile(r"(?<![\w-])([\w-]+)\s*:\s*([^;{}]+)(?=[;}])")
OK_RADIUS = re.compile(r"^(?:0|50%|100%|999px|9999px|inherit|var\(--(?:corner|radius)[\w-]*\))$")
OK_SHADOW = re.compile(r"^(?:none|inherit|var\(--(?:lift|shadow)[\w-]*\))$")


def blank(match: re.Match) -> str:
    """Drop a comment but keep its line breaks, so line numbers stay right."""
    return re.sub(r"[^\n]", " ", match[0])


def squash(value: str) -> str:
    return re.sub(r"\s+", " ", value).strip().replace("|", "/")


def scan_code(text: str):
    text = re.sub(r"/\*.*?\*/", blank, text, flags=re.S)
    text = re.sub(r"(?m)(?:^|(?<=\s))//[^\n]*", blank, text)
    for rule, pattern in TSX:
        for m in pattern.finditer(text):
            if m[0] in ("rounded", "shadow"):
                # Plain words too: count them only inside an open class string.
                line = text[text.rfind("\n", 0, m.start()) + 1 : m.start()]
                before = re.split(r"\b(?:className|cls)\b", line)
                if len(before) < 2 or not (before[-1].count('"') % 2 or before[-1].count("`") % 2):
                    continue
            yield m.start(), rule, m[0]
    for m in TSX_COLOUR_FN.finditer(text):
        # Inside shadow-[…] the shadow rule has it already.
        if not re.search(r"shadow-\[[^\]\s]*$", text[max(0, m.start() - 200) : m.start()]):
            yield m.start(), "colour", m[0]
    for m in TEXT_SIZE.finditer(text):
        px = float(m[1]) * (1 if m[2] == "px" else 16)
        yield m.start(), "small text" if px < 12 else "text size", m[0]
    for m in CLASSES.finditer(text):
        names = (m[1] or m[2] or m[3] or "").split()
        if "section" in names or "section-tight" in names:
            for name in names:
                if re.match(r"bg-[a-z]", name) and name not in SECTION_BG:
                    yield m.start(), "section background", name


def scan_css(text: str):
    text = re.sub(r"/\*.*?\*/", blank, text, flags=re.S)
    for m in CSS_DECL.finditer(text):
        name, value = m[1], squash(m[2])
        if name.startswith("--"):
            continue  # a named value: this is where colours belong
        if re.fullmatch(r"border(?:-[a-z]+)*-radius", name):
            if any(not OK_RADIUS.match(part) for part in value.replace("!important", "").split()):
                yield m.start(), "corner", value
            continue
        if name == "box-shadow":
            if not OK_SHADOW.match(value):
                yield m.start(), "shadow", value
            continue
        if name == "font-size":
            size = re.fullmatch(r"(\d*\.?\d+)(px|rem)", value)
            if size and float(size[1]) * (1 if size[2] == "px" else 16) < 12:
                yield m.start(), "small text", value
            continue
        if "gradient(" in value:
            yield m.start(), "gradient", value
            continue
        for colour in re.findall(HEX + "|" + COLOUR_FN, value):
            yield m.start(), "colour", colour


def read_allow() -> dict:
    allowed = {}
    if ALLOW.exists():
        for line in ALLOW.read_text().splitlines():
            if line.strip() and not line.startswith("#"):
                count, path, rule, value = (part.strip() for part in line.split(" | ", 3))
                allowed[(path, rule, value)] = int(count)
    return allowed


def main() -> int:
    found = defaultdict(list)
    files = 0
    for path in sorted((ROOT / "src").rglob("*")):
        rel = path.relative_to(ROOT).as_posix()
        if path.suffix not in (".tsx", ".ts", ".css") or rel.startswith(SKIP):
            continue
        files += 1
        text = path.read_text()
        for at, rule, value in (scan_css if path.suffix == ".css" else scan_code)(text):
            found[(rel, rule, squash(value))].append(text.count("\n", 0, at) + 1)

    if "--update" in sys.argv:
        rows = [f"{len(lines)} | {' | '.join(key)}" for key, lines in sorted(found.items())]
        ALLOW.write_text(
            "# Older one-off styles that scripts/check-style.py lets through.\n"
            "# count | file | rule | value. This list only gets shorter: tidy one, then run\n"
            "# python3 -I scripts/check-style.py --update\n" + "\n".join(rows) + "\n"
        )
        print(f"check-style: {len(rows)} exceptions written")
        return 0

    allowed = read_allow()
    bad = 0
    for key, lines in sorted(found.items()):
        path, rule, value = key
        limit = allowed.get(key, 0)
        if "-v" in sys.argv and limit:
            print(f"known: {path}:{lines[0]} {rule} {value} x{len(lines)}")
        if len(lines) > limit:
            bad += len(lines) - limit
            where = ", ".join(str(n) for n in lines)
            known = f" ({limit} known, now {len(lines)})" if limit else ""
            print(f"{path}: line {where}: {rule} {value}{known}\n    {FIX[rule]}")
    stale = sum(1 for key, limit in allowed.items() if len(found.get(key, ())) < limit)
    if stale:
        print(f"note: {stale} exceptions are no longer needed; run --update to shorten the list")
    print(f"check-style: {files} files, {bad} new one-off style(s)")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
