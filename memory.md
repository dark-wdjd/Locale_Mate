# MeetChengdu — Project Memory

_Last updated: 2026-12-31. Current state, standing decisions and recent notes only. Rules every session must follow are in `CLAUDE.md`. Older history: `archive/memory-history-2026.md`. Tech facts: `docs/project-reference.md`. Every edit to a page: `marketing/seo/change-log.md`._

## 📍 Current status (after the 12-26 run)
- **Phase 1 (traffic).** 48 public guides, 20 published articles, 5 topic pages, /for-guides. Phase-2 trigger (≥1,000 impressions and ≥30 clicks a week in Search Console, 4 weeks running) not met yet.
- **Latest scorecard (18–24 Dec):** 787 impressions, 13 clicks; 28-day queries: 64 in the top 10, 26 in the top 3, 23 at 11–20; 70 indexed.
- **How work runs:** Saturday `/weekly` and Wednesday `/midweek` (desktop scheduled tasks). Content is published without approval under the SEO safety rules; the owner gets one report on Saturday and spends their own time on Reddit.
- **Multi-agent workflow (decided 2026-12-27, plan A):** a coordinator (the main session) plus six agents in `.claude/agents/`: analyst, content-writer, seo-reviewer, publisher, guides, community. See "Who does what" below.
- **Guide pilot:** first messages sent to all 8 (12-27: Fiona, Jenny, Tommy, Celine; 12-28: Nick, Yanny, April, Holly). Tommy replied 12-27, Holly 12-28 (profile updated and marked as claimed), Fiona 12-28 (contact details added, claimed), Nick 12-29 (Dujiangyan only, claimed; practical tip received 12-30). Log in `marketing/guides/guide-pilot.md`.

## ⏳ Re-checks due
- 01-02: Panda Base revision (12-12) 3-week check; first pilot follow-ups (01-02/03; not Tommy, who replied 12-27). After the Panda Base check, add Tommy's West Gate tip to chengdu-panda-base-guide (text and placement: guide-pilot.md §7). Add Holly's and Nick's Dujiangyan tips to dujiangyan-qingcheng-day-trip the same day (also §7). Add Fiona's tip to first-48-hours-in-chengdu in the same run (also §7).
- ~01-09: hub page editable again (link the Chinese New Year, 240-hour, panda-volunteer and museums articles; the last two under "What to see in Chengdu"); judge the Sanxingdui and hub revisions (12-19).
- ~01-20: best-time-to-visit-chengdu-panda-base locked until then (date correction 12-31).
- Late April 2027: re-check facts in panda-volunteer-chengdu (Dujiangyan base reopening) and chengdu-museums (Jinsha due to reopen after 30 April).
- Mid/late January: Chinese New Year article update when 2027 temple fair and Zigong details are out; Pinterest stats screenshot; Reddit links allowed again in other subs (mid-January at the earliest).
- Podcasts: stopped by the owner 12-28 (no replies). No follow-ups or new pitches; don't carry the "Podcasts: any answer?" card into the next to-do.
- Thin guide pages not indexed (chynna-chen, vincent-zhu, harry-tang, cici-wu): add a second public source if one exists; never pad.

## 👥 Who does what (multi-agent, from 2026-12-27)
| Role | Job | Main files |
|---|---|---|
| Coordinator (main session / scheduled runs) | Dispatches agents in order, writes the report and to-do, commits, reports to the owner in Chinese | `memory.md`, `marketing/seo/reports/`, `marketing/todo-data/`, `marketing/weekly-todo.html` |
| analyst | Search Console + site analytics, top-10/top-3 lists, harm check, indexing and technical issues (proposals only) | `marketing/seo/` |
| content-writer | Topics, new articles, revisions, snippet-tweak proposals | `marketing/content/` |
| seo-reviewer | Gate before anything goes live: duplicates, scaled/thin content, facts, URLs, 3–4-week rule | `marketing/seo/reviews/` |
| publisher | The only one that touches production: seed-data, images, seed, push, verify, indexing, IndexNow, change log | `scripts/seed-data.json`, `marketing/seo/change-log.md` |
| guides | Finding and profiling guides, thin profiles, pilot replies | `marketing/guides/` |
| community | TripAdvisor and Reddit drafts, r/MeetChengdu posts, Pinterest (paused) | `marketing/community/` |

## 🗺️ Path map (reorganised 2026-12-27)
`marketing/reports/` → `marketing/seo/reports/` · `marketing/drafts/` → `marketing/content/drafts/` · `marketing/content-plan.md` → `marketing/content/` · `marketing/guide-candidates.md`, `guide-english-titles.md`, `outreach/guide-pilot.md` → `marketing/guides/` · `marketing/community-playbook.md`, `reddit/`, `pins.md` (now `pinterest-pins.md`), `outreach/podcasts-and-media.md` → `marketing/community/` · stale files (growth-plan, seo-audit, weekly-system, guest-posts, chengdu-expat-followup, replies-2026-11-08, favicon options, reply-queue) → `archive/`.

# Recent notes (newest first)

## 🗓️ 2026-12-30/31: midweek run
- Published 12-31: `/blog/panda-volunteer-chengdu`, `/blog/chengdu-museums`; corrected the 2027 holiday dates on the best-time panda page. No snippet tweaks (no eligible candidate). Indexing requested and IndexNow sent for all three. getting-around-chengdu's "Discovered – not indexed" problem has cleared.
- For the Saturday report: /guides title wording needs the owner's approval (code change); other proposals (Dujiangyan closure line, Wolong row in the 240-hour article) are in `marketing/runs/2026-12-30/content-batch.md`. Unattended seeding: use `caffeinate -is`.

## 🗓️ 2026-12-26: fifth weekly run (first one without approvals)
- Scorecard (18–24 Dec): 787 impressions, 13 clicks; 28-day queries: 64 in the top 10, 26 in the top 3, 23 at 11–20; 70 indexed; 48 public guides (+6); 10 guide views, 9 source clicks.
- Published: `/blog/chengdu-chinese-new-year`, `/blog/240-hour-visa-free-transit-chengdu`; revised chengdu-to-chongqing-day-trip and getting-around-chengdu; corrected the holiday dates in chengdu-in-winter. No snippet tweaks (candidates edited too recently).
- **getting-around-chengdu was never indexed** ("Discovered – currently not indexed", never crawled, 0 impressions since 28 Nov). Indexing requested 12-26 after the revision. **Check it on 01-02**; if still not crawled, add links to it from strong pages when they're next edited.
- Decisions made in this run: no separate Chengdu–Chongqing train article and no Tianfu airport article, because existing pages target those searches (they were revised instead). Don't plan them again.
- To do later: link the two new articles from the hub at its next edit (from ~01-09). Update the Chinese New Year article once in mid/late January when the 2027 Wuhou temple fair and Zigong dates/prices are out (that's its one edit in the window). Leshan is the next revision candidate ("chengdu to leshan train" 50.5, "how to get to leshan from chengdu" 54.5; last edited 12-05).
- Guides: tourHQ is a new, productive source (see marketing/guides/guide-candidates.md). Xiaohongshu worked with one search in the notes feed plus 3 profile views; keep to that pace. Don't guess pronouns in guide bios.
- Indexing requested in Search Console: see marketing/seo/change-log.md. IndexNow sent for 14 URLs. The to-do builder now has a `published` section.

## 📨 2026-12-27: guide pilot started
- The owner sent the first pilot message to Fiona, Jenny, Tommy and Celine on 12-27; Nick, Yanny, April and Holly were sent on 12-28. Log: `marketing/guides/guide-pilot.md` §6. One follow-up each after 5–7 days if there's no reply (first batch due ~01-02/03). Weekly runs: ask the owner for replies, apply corrections within days, credit tips by name in the right article, remove anyone who asks the same week.

## 🗂️ 2026-12-24: CLAUDE.md + desktop scheduled tasks
- Added `CLAUDE.md` (auto-loaded by every new session in this folder). The Saturday and Wednesday runs are now desktop-app scheduled tasks (`meetchengdu-weekly`, `meetchengdu-midweek`), replacing session-only CronCreate jobs. They run while the app is open and the computer awake; a run missed while the app was closed runs at next launch.

## 🚀 2026-12-24: faster SEO plan (owner decisions)
- Diagnosis (28-day query table, 180 queries): 21 queries in the top 3, 37 in 4–10, 22 in 11–20, 100 below 20. Top-10 queries have tiny volume; the big ones rank deep ("chengdu travel guide" 36.6, "chengdu" 56.6, "chengdu panda base" 37.5, "chengdu to chongqing train" 37.1, "getting around chengdu" 60.8). Best commercial signals: "chengdu local guide" 8.7 (1 click), "chengdu tour guide" 18.9, guide names (amber zhao 5.1).
- Decisions: (1) KPIs = clicks, impressions, number of queries in top 10 / top 3 / 11–20 with weekly change; average position reference only; every report lists all top-3 and top-10 queries. (2) Content twice a week: Saturday 2 new + 1–2 query-driven revisions, Wednesday 2 new (`.claude/commands/midweek.md`). (3) Snippet tweaks (seoTitle/seoDescription only) without approval, max 3 per run, same 3–4-week rule per page, reported afterwards. (4) The owner messages guides themselves for the pilot in January 2027. (5) Later the same day: **no approval needed for any content** (articles, revisions, snippet tweaks); I publish twice a week and report on Saturday. Governing rule: nothing may hurt Google SEO (see "SEO safety first" in weekly.md; `marketing/tools/check_overlap.py` before every new article). The owner focuses on Reddit; TripAdvisor, Reddit drafts and the Pinterest pause continue unchanged.
- Planned topics: Chengdu Spring Festival & lantern shows 2027 (publish by early January), Chengdu to Chongqing by train, what to do in Chengdu, the /guides "find an English guide" landing upgrade + a guide-price data article, Tianfu airport to the city, 240-hour visa-free via Chengdu.

