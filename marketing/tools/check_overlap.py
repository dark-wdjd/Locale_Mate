#!/usr/bin/env python3
"""Pre-publish overlap check for a new article draft (SEO safety rule, 2026-12-24).

Usage: python3 marketing/tools/check_overlap.py marketing/content/drafts/<slug>.md

Compares the draft's title, seoTitle and targetQuery with every published article
(scripts/seed-data.json) and every other draft's targetQuery. Prints the closest
matches. Any score >= 0.5 means the draft probably targets the same search as an
existing page: merge it into that page as a revision instead of publishing a new one.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
STOP = set("a an the and or of to in on for from by with your you how what is are best guide chengdu 2026 2027 26 27 tips vs".split())

def words(text):
    return {w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP and len(w) > 1}

def front_matter(path):
    m = re.match(r"---\n(.*?)\n---", path.read_text(), re.S)
    fm = {}
    for line in (m.group(1) if m else "").split("\n"):
        k, _, v = line.partition(":")
        fm[k.strip()] = v.strip().strip('"')
    return fm

def score(a, b):
    return len(a & b) / max(1, min(len(a), len(b)))

draft = Path(sys.argv[1]).resolve()
fm = front_matter(draft)
mine = words(" ".join([fm.get("title", ""), fm.get("seoTitle", ""), fm.get("targetQuery", "")]))
others = []
for a in json.loads((ROOT / "scripts/seed-data.json").read_text())["articles"]:
    if a["slug"] == fm.get("slug") or a.get("status") != "published":
        continue
    others.append((a["slug"], words(" ".join([a["title"], a.get("seoTitle") or ""]))))
for p in (ROOT / "marketing/content/drafts").glob("*.md"):
    if p.resolve() == draft:
        continue
    o = front_matter(p)
    others.append((p.stem + " (draft targetQuery)", words(o.get("targetQuery", ""))))
ranked = sorted(((score(mine, w), s, sorted(mine & w)) for s, w in others if w), reverse=True)[:5]
for sc, slug, common in ranked:
    flag = "  <-- OVERLAP: revise that page instead" if sc >= 0.5 else ""
    print(f"{sc:.2f}  {slug}  shared: {', '.join(common)}{flag}")
