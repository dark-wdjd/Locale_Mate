"""Build marketing/weekly-todo.html from a weekly JSON file.

Usage: python3 marketing/tools/build_weekly_todo.py marketing/todo-data/2026-12-05.json

The JSON holds: date, title, lede, scorecard (stats + note), approvals, guides,
guide_note, tripadvisor, reddit, pins, asks, carryover. See todo-data/ for examples.
Styles live in tools/todo-head.html; the output reuses the same artifact URL.
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
e = lambda t: html.escape(str(t), quote=False)
a = lambda t: html.escape(str(t), quote=True)


def card(cid, title, prio, meta, ctx, reply=None, link=None, label="Done", check=None):
    t = f'<a href="{a(link)}" target="_blank" rel="noopener">{e(title)}</a>' if link else e(title)
    out = f'''
    <article class="card" data-id="{cid}">
      <div class="head"><div class="title">{t}</div><div class="meta"><span class="prio">{e(prio)}</span>{" · " + e(meta) if meta else ""}</div></div>
      <p class="ctx">{ctx}</p>'''
    if reply:
        out += f'\n<pre class="reply" id="r-{cid}">{e(reply)}</pre>'
    if check:
        out += f'\n      <div class="check"><strong>Check before posting:</strong> {e(check)}</div>'
    out += '\n      <div class="actions">'
    if reply:
        out += f'\n        <button class="copy" type="button" data-copy="r-{cid}">Copy</button>'
    if link:
        out += f'\n        <a class="open" href="{a(link)}" target="_blank" rel="noopener">Open</a>'
    out += f'\n        <label class="posted"><input type="checkbox" id="done-{cid}"> {e(label)}</label>\n      </div>\n    </article>'
    return out


def pin(p):
    i = p["id"]
    short = p["image"].replace("https://www.meetchengdu.com", "")
    return f'''
    <article class="card" data-id="{i}">
      <div class="head"><div class="title">{e(p["title"])}</div><div class="meta">{e(p.get("day", ""))}</div></div>
      <dl class="pinrow">
        <dt>Title</dt><dd id="{i}-t">{e(p["title"])}</dd><button class="copy small" type="button" data-copy="{i}-t">Copy</button>
        <dt>Description</dt><dd id="{i}-d" style="white-space:pre-wrap">{e(p["desc"])}</dd><button class="copy small" type="button" data-copy="{i}-d">Copy</button>
        <dt>Link</dt><dd id="{i}-l" class="mono">{e(p["link"])}</dd><button class="copy small" type="button" data-copy="{i}-l">Copy</button>
        <dt>Image</dt><dd class="mono"><a href="{a(p["image"])}" target="_blank" rel="noopener">{e(short)}</a></dd><span></span>
      </dl>
      <div class="actions"><label class="posted"><input type="checkbox" id="done-{i}"> Posted</label></div>
    </article>'''


def section(sid, chip, chip_class, heading, inner, note=""):
    n = f'\n    <p class="ctx">{note}</p>' if note else ""
    return f'''
  <section aria-labelledby="{sid}-h">
    <h2 id="{sid}-h"><span class="chip {chip_class}">{e(chip)}</span> {e(heading)}</h2>{n}{inner}
  </section>
'''


def build(data):
    head = (ROOT / "tools" / "todo-head.html").read_text()
    sc = data["scorecard"]
    stats = "".join(
        f'<div class="stat"><span>{e(s["label"])}</span><b>{e(s["value"])}</b><span>{e(s.get("sub", ""))}</span>'
        + (f'<div class="meter"><i style="width:{int(s["pct"])}%"></i></div>' if "pct" in s else "")
        + "</div>"
        for s in sc["stats"]
    )
    parts = [f'''
<div class="wrap">
  <header>
    <h1>{e(data["title"])}</h1>
    <p class="lede">{e(data["lede"])}</p>
    <div class="progress"><div class="bar" aria-hidden="true"><span id="bar"></span></div><span id="count">0 done</span></div>
  </header>
''', section("sc", "Phase 1", "site", sc["heading"], f'\n    <div class="score">{stats}</div>\n    <p class="ctx">{sc["note"]}</p>')]

    if data.get("approvals"):
        inner = "".join(card(x["id"], x["title"], x["prio"], x.get("meta", ""), x["ctx"], label="Approved") for x in data["approvals"])
        parts.append(section("ap", "For your approval", "site", 'Reply "approve" in chat (or say what to skip)', inner))

    if data.get("published"):
        rows = "".join(f'<tr><td><a href="{a(x["url"])}" target="_blank" rel="noopener">{e(x["title"])}</a></td><td>{e(x["kind"])}</td><td>{e(x["why"])}</td></tr>' for x in data["published"])
        inner = f'''
    <div class="card"><div class="tablewrap"><table class="mini"><tr><th>Page</th><th>Type</th><th>What changed</th></tr>{rows}</table></div>
    <div class="actions"><label class="posted"><input type="checkbox" id="done-pb-1"> Read</label></div></div>'''
        parts.append(section("pb", "Published", "site", "Live this week (for information)", inner, data.get("published_note", "")))

    if data.get("guides"):
        rows = "".join(f'<tr><td><a href="https://www.meetchengdu.com/guides/{a(g["slug"])}" target="_blank" rel="noopener">{e(g["name"])}</a></td><td>{e(g["why"])}</td></tr>' for g in data["guides"])
        inner = f'''
    <div class="card"><div class="tablewrap"><table class="mini"><tr><th>Profile</th><th>Why they qualify</th></tr>{rows}</table></div>
    <p class="ctx" style="margin:0">{data.get("guide_note", "")}</p>
    <div class="actions"><label class="posted"><input type="checkbox" id="done-gd-1"> Read</label></div></div>'''
        parts.append(section("gd", "Guides", "site", data.get("guides_heading", "Added this week (for information)"), inner))

    if data.get("tripadvisor"):
        inner = "".join(card(x["id"], x["title"], x["prio"], x.get("meta", ""), x["ctx"], reply=x["reply"], link=x.get("link"), label="Posted", check=x.get("check")) for x in data["tripadvisor"])
        parts.append(section("ta", "TripAdvisor", "ta", "Replies (no links)", inner, data.get("tripadvisor_note", "")))

    if data.get("reddit"):
        inner = "".join(card(x["id"], x["title"], x["prio"], x.get("meta", ""), x["ctx"], reply=x["reply"], label="Posted", check=x.get("check")) for x in data["reddit"])
        parts.append(section("rd", "Reddit", "reddit", "Replies", inner, data.get("reddit_note", "")))

    if data.get("pitches"):
        inner = "".join(card(x["id"], x["title"], x["prio"], x.get("meta", ""), x["ctx"], reply=x["reply"], link=x.get("link"), label="Sent", check=x.get("check")) for x in data["pitches"])
        parts.append(section("pt", "Media", "site", "Pitches (you send them)", inner, data.get("pitches_note", "")))

    if data.get("pins"):
        inner = '\n    <div style="display:grid;gap:14px">' + "".join(pin(p) for p in data["pins"]) + "\n    </div>"
        parts.append(section("pin", "Pinterest", "pin", f'{len(data["pins"])} pins this week (one a day)', inner))

    carry = data.get("carry")
    carry_ids = []
    if carry:
        old = (ROOT / carry["from"]).read_text()
        blocks = []
        for cid in carry["ids"]:
            m = re.search(r'\n\s*<article class="card" data-id="' + re.escape(cid) + r'">.*?</article>', old, re.S)
            if m:
                blocks.append(m.group(0))
                carry_ids.append(cid)
        parts.append(section("cw", "Last week", "site", carry.get("heading", "Still open from last week"), "".join(blocks), carry.get("note", "")))

    if data.get("carryover"):
        inner = "".join(card(x["id"], x["title"], x["prio"], x.get("meta", ""), x["ctx"]) for x in data["carryover"])
        parts.append(section("co", "Still open", "site", "Carried over from previous weeks", inner))

    if data.get("asks"):
        inner = "".join(card(x["id"], x["title"], x["prio"], x.get("meta", ""), x["ctx"], label=x.get("label", "Done")) for x in data["asks"])
        parts.append(section("ask", "From you", "reddit", "Screenshots, logins and decisions", inner))

    key = f'meetchengdu-todo-{data["date"]}'
    parts.append(f'''</div>

<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>

<script>
const toast = document.getElementById("toast");
let toastTimer;
function say(msg) {{ toast.textContent = msg; toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (toast.hidden = true), 1600); }}
document.addEventListener("click", ev => {{
  const btn = ev.target.closest("button.copy");
  if (!btn) return;
  const el = document.getElementById(btn.dataset.copy);
  const text = el.innerText;
  const fallback = () => {{ const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); say("Text selected. Press Cmd+C to copy"); }};
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => say("Copied"), fallback); else fallback();
}});
const KEY = "{key}";
let state = {{}};
try {{ state = JSON.parse(localStorage.getItem(KEY) || "{{}}"); }} catch (_) {{ state = {{}}; }}
// Items carried over from last week keep the ticks made on last week's page.
const PREV_KEY = {json.dumps(carry["key"]) if carry else "null"};
const CARRIED = {json.dumps(carry_ids)};
if (PREV_KEY) {{
  let prev = {{}};
  try {{ prev = JSON.parse(localStorage.getItem(PREV_KEY) || "{{}}"); }} catch (_) {{ prev = {{}}; }}
  CARRIED.forEach(id => {{ const k = "done-" + id; if (state[k] === undefined && prev[k]) state[k] = true; }});
}}
const boxes = [...document.querySelectorAll('label.posted input[type="checkbox"]')];
function render() {{
  let done = 0;
  boxes.forEach(b => {{ const c = b.closest(".card"); const on = !!state[b.id]; b.checked = on; c.classList.toggle("done", on); if (on) done++; }});
  document.getElementById("count").textContent = `${{done}} of ${{boxes.length}} done`;
  document.getElementById("bar").style.width = `${{(done / boxes.length) * 100}}%`;
}}
boxes.forEach(b => b.addEventListener("change", () => {{ state[b.id] = b.checked; try {{ localStorage.setItem(KEY, JSON.stringify(state)); }} catch (_) {{}} render(); }}));
render();
</script>
''')
    return head + "".join(parts) + "</body>\n</html>\n"


if __name__ == "__main__":
    data = json.loads(Path(sys.argv[1]).read_text())
    out = ROOT / "weekly-todo.html"
    page = build(data)
    out.write_text(page)
    boxes = page.count('type="checkbox"')
    print(f"wrote {out} ({boxes} checkboxes)")
