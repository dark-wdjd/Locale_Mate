# MeetChengdu (ex-LocalMate China) — Project Memory

_Last updated: 2026-12-26. This file records the project state, decisions, and next steps so work can resume at any time._

## 📍 Current status (2026-12-12, after the 3rd weekly run; see the 2026-12-26 note below for the latest)
- **Phase 1 (traffic).** Live: **42 public guides** (47 rows in seed-data, 5 `removed`), **16 published articles**, 5 topic pages, /for-guides. Count only non-`removed` guides (the 11-28 and 12-05 reports overcounted by 3).
- **Scorecard (4–10 Dec):** 598 impressions (60% of the 1,000 target), 10 clicks (target 30), average position 14.2, 63 pages indexed, 5 main pages at ≤10. Own analytics: 50 guide views and 10 source clicks (5–12 Dec). The phase-2 trigger is not met yet.
- **Published 12-12 (owner approved):** `/blog/dujiangyan-qingcheng-day-trip`, `/blog/chengdu-teahouses-mahjong` and the Panda Base guide revision (`/blog/chengdu-panda-base-guide`, new title "Chengdu Panda Base Tips…"; baseline 7 days 39 impressions / 27.4 / 0 clicks; judge around 01-02, do not edit again before mid-January). Linked from the hub (Day trips; Food, tea and evenings) and topics western-sichuan / tea-culture. Google indexing requested for all 3 (8 requests used 12-12); IndexNow for 6 URLs. The [VERIFY] notes (ticket/cable-car/tea prices) were removed; the text already says "about" and points to official channels. Re-check those prices in the quarterly fact check.
- **Blocked accounts:** Qwoted shows "account temporarily disabled" (owner to contact support@qwoted.com; don't log in). Xiaohongshu asked for a QR security verification after 4 searches on 12-12 (owner to scan). Reddit: banned from r/Chengdu (12-10).
- **Re-checks due:** cost article ~12-19 (30.5 → 6.5 already); panda-season ~12-26; Panda Base revision 3 weeks after it goes live; "2026"→"2027" titles in late December; Pinterest screenshot in early January; podcast follow-ups ~12-17 if no reply.
- **Waiting on the owner:** approvals above; post ta-7/ta-8, rd-10/12/13 + rd-11b (link-free), pins x1–x5 + y1–y5, the Wei Chen podcast pitch; post the r/MeetChengdu welcome + Panda Base posts (community created 12-13); decisions (the two nicks, Susans, Shirleys, tour-company pilot, guide names in how-to-hire, own photos); Bing screenshot; Cloudflare login email; Render Starter.

## 🗓️ 2026-12-26: fifth weekly run (first one without approvals)
- Scorecard (18–24 Dec): 787 impressions, 13 clicks; 28-day queries: 64 in the top 10, 26 in the top 3, 23 at 11–20; 70 indexed; 48 public guides (+6); 10 guide views, 9 source clicks.
- Published: `/blog/chengdu-chinese-new-year`, `/blog/240-hour-visa-free-transit-chengdu`; revised chengdu-to-chongqing-day-trip and getting-around-chengdu; corrected the holiday dates in chengdu-in-winter. No snippet tweaks (candidates edited too recently).
- **getting-around-chengdu was never indexed** ("Discovered – currently not indexed", never crawled, 0 impressions since 28 Nov). Indexing requested 12-26 after the revision. **Check it on 01-02**; if still not crawled, add links to it from strong pages when they're next edited.
- Decisions made in this run: no separate Chengdu–Chongqing train article and no Tianfu airport article, because existing pages target those searches (they were revised instead). Don't plan them again.
- To do later: link the two new articles from the hub at its next edit (from ~01-09). Update the Chinese New Year article once in mid/late January when the 2027 Wuhou temple fair and Zigong dates/prices are out (that's its one edit in the window). Leshan is the next revision candidate ("chengdu to leshan train" 50.5, "how to get to leshan from chengdu" 54.5; last edited 12-05).
- Guides: tourHQ is a new, productive source (see guide-candidates.md). Xiaohongshu worked with one search in the notes feed plus 3 profile views; keep to that pace. Don't guess pronouns in guide bios.
- Indexing requested in Search Console: see the change log. IndexNow sent for 14 URLs. The to-do builder now has a `published` section.

## 📨 2026-12-27: guide pilot started
- The owner sent the first pilot message to Fiona, Jenny, Tommy and Celine on 12-27; Nick, Yanny, April and Holly follow on 12-28. Log: `marketing/outreach/guide-pilot.md` §6. One follow-up each after 5–7 days if there's no reply (first batch due ~01-02/03). Weekly runs: ask the owner for replies, apply corrections within days, credit tips by name in the right article, remove anyone who asks the same week.

## 🗂️ 2026-12-24: CLAUDE.md + desktop scheduled tasks
- Added `CLAUDE.md` (auto-loaded by every new session in this folder). The Saturday and Wednesday runs are now desktop-app scheduled tasks (`meetchengdu-weekly`, `meetchengdu-midweek`), replacing session-only CronCreate jobs. They run while the app is open and the computer awake; a run missed while the app was closed runs at next launch.

## 🚀 2026-12-24: faster SEO plan (owner decisions)
- Diagnosis (28-day query table, 180 queries): 21 queries in the top 3, 37 in 4–10, 22 in 11–20, 100 below 20. Top-10 queries have tiny volume; the big ones rank deep ("chengdu travel guide" 36.6, "chengdu" 56.6, "chengdu panda base" 37.5, "chengdu to chongqing train" 37.1, "getting around chengdu" 60.8). Best commercial signals: "chengdu local guide" 8.7 (1 click), "chengdu tour guide" 18.9, guide names (amber zhao 5.1).
- Decisions: (1) KPIs = clicks, impressions, number of queries in top 10 / top 3 / 11–20 with weekly change; average position reference only; every report lists all top-3 and top-10 queries. (2) Content twice a week: Saturday 2 new + 1–2 query-driven revisions, Wednesday 2 new (`.claude/commands/midweek.md`). (3) Snippet tweaks (seoTitle/seoDescription only) without approval, max 3 per run, same 3–4-week rule per page, reported afterwards. (4) The owner messages guides themselves for the pilot in January 2027. (5) Later the same day: **no approval needed for any content** (articles, revisions, snippet tweaks); I publish twice a week and report on Saturday. Governing rule: nothing may hurt Google SEO (see "SEO safety first" in weekly.md; `marketing/tools/check_overlap.py` before every new article). The owner focuses on Reddit; TripAdvisor, Reddit drafts and the Pinterest pause continue unchanged.
- Planned topics: Chengdu Spring Festival & lantern shows 2027 (publish by early January), Chengdu to Chongqing by train, what to do in Chengdu, the /guides "find an English guide" landing upgrade + a guide-price data article, Tianfu airport to the city, 240-hour visa-free via Chengdu.

## 🗓️ 2026-12-19: fourth weekly run
- Scorecard (11–17 Dec): 717 impressions (72% of 1,000), 16 clicks (53% of 30), avg position 10.3, 69 indexed, 44 guides (+0). Own analytics: 32 guide views, 6 source clicks. Crawl stats: 902 ms average response.
- Content now runs at 1 new + 2 revisions a week (owner, 12-18). Waiting for approval: `drafts/chengdu-to-jiuzhaigou-by-train.md` (cover jiuzhaigou-five-flower-lake.webp, pushed), Sanxingdui revision (baseline 28d 243 / 10.6 / 1 click), hub revision with 2027 title (baseline 28d 234 / 50.9 / 0). The hub's "2027" title covers the planned January year update; other pages' "2026" titles still need it in January.
- Guides: 0 added (Xiaohongshu security QR again on the 4th search; GoWithGuide/ToursByLocals exhausted). TripAdvisor: nothing open. Featured: no pitches (12-15 decision). r/MeetChengdu post 3 (AMA) drafted. Pins z1–z5. To-do v19 (key meetchengdu-todo-2026-12-19).
- Approved and published the same day: Jiuzhaigou article + Sanxingdui and hub revisions (seeded 17 article rows, indexing requested for all 3, IndexNow sent incl. /guides/topic/western-sichuan). Xiaohongshu QR re-scanned by the owner, but the 用户 tab triggered the check again immediately.
- Duplicates resolved (owner): chengdu-susan merged into susan and jason-h into jason-l (sources moved, old slugs 301 via MERGED_GUIDES in server/_core/seo.ts); the Shirleys are different people; the Xiaohongshu nick is our nick. Public guides 44 → 42.
- Pinterest paused (owner, 12-19): ~270 impressions and 4 clicks from ~20 pins, nofollow links. No new pins; one stats check mid-January. weekly.md updated; z1–z5 and y1–y5 removed from the to-do.
- UptimeRobot: owner confirmed 12-22 it is already pinging the site (first byte 0.4–0.6 s on 12-22). Keep the rule: no second free Render service.
- Pending owner: guide pilot plan review (`marketing/outreach/guide-pilot.md`).

## 🛑 2026-12-15: Qwoted and link building stopped
- Owner decision: many backlink attempts (directories, guest-post pitches, Qwoted) produced no links, so Qwoted is dropped (the account was disabled anyway; no need to contact support) and the weekly run makes no new link-building drafts until the owner asks. The two podcast pitches sent 12-07 get one follow-up (~12-17) only if the owner wants. Focus stays on content, SEO revisions, guides, Reddit/TripAdvisor answers and Pinterest.

## ⏰ 2026-12-12: weekly reminder hook
- The CronCreate schedule only lives inside one open session, so it's unreliable. There's now a SessionStart hook in `.claude/settings.json`. That file is gitignored (`.claude/*`), so the hook lives on this Mac only. It runs `scripts/weekly-reminder.py`, which reminds the owner to type `/weekly` when no report in `marketing/reports/` is dated on or after the most recent Saturday. The week starts on Saturday, so a missed run keeps reminding through Friday. A run counts as done once that week's report file exists.

## 🗓️ 2026-12-12: third weekly run
- Report `marketing/reports/2026-12-12.md`: 598 impressions / 10 clicks / position 14.2 (4–10 Dec), the best week so far. **Sanxingdui revision confirmed** (13.8 → 7.3, 3 weeks after the edit); cost article 26.3 → 6.5 a fortnight after its revision.
- Guides +4 from **GoWithGuide** (kate-h, ziva-j, michelle-x, jason-l; avatars from their GoWithGuide profile photos). GoWithGuide Chengdu is now exhausted (7 guides: 4 added, plus amy-x, cade-j and holly already listed; Holly Z. = `holly`). Xiaohongshu was logged in but showed a QR security check on the 4th search, so I stopped. Indexing requested for the 4 profiles (one accidental duplicate request for ziva-j: when a fresh inspection follows a "Request again" state, reload the overview page before typing a new URL). IndexNow notified.
- Builder `marketing/tools/build_weekly_todo.py` now supports a `pitches` section (media pitches with copy buttons). To-do artifact version 13.
- Featured: ~60 matches in 6 days, mostly irrelevant; new fit = China Travel Podcast with Wei Chen (draft in the to-do). Outreach log: `marketing/outreach/podcasts-and-media.md`.
- Qwoted account disabled by Qwoted (cause unknown; possibly the automated weekly scans). Weekly runs should not scan Qwoted again until the owner says it's restored.

## 🚫 2026-12-10: banned from r/Chengdu
- A comment answering a bar-crawl question (disclosed, one link to /blog/after-sunset-fun-in-chengdu, drafted by Claude 12-09) got the owner's Reddit account **permanently banned from r/Chengdu**. The owner sent one appeal via modmail. Rules are now in `marketing/reddit/plan.md`: no r/Chengdu at all, no alt accounts, and **no site links in other subs' comments for 4–6 weeks** (links only in r/MeetChengdu, the bio and Pinterest). Reddit drafts in the weekly run must be link-free by default.
- Other outreach 12-07: podcast pitches sent to TravelHubChina Audio and Did They Tell U That (log: `marketing/outreach/podcasts-and-media.md`).

## 🗓️ 2026-12-06: growth channels day (Bing, Featured, Qwoted, site email, Pinterest/Cloudflare review, Reddit)
Detailed notes for each item are in the 12-05 section below (Bing/IndexNow, guest posts, site email, Qwoted, Cloudflare). Summary and decisions:
- **Bing Webmaster Tools:** imported www.meetchengdu.com only (onrender URL 301s). IndexNow live: `node scripts/indexnow.mjs <urls>` / `--all` after every publish (63 URLs submitted 12-06, HTTP 202). Owner asked to be reminded in the 12-12 run to check Bing (Sitemaps, IndexNow, URL Inspection, Search Performance; `site:meetchengdu.com` on bing.com). Bing clicks show only in Bing Webmaster; Google only in Search Console; DuckDuckGo/ChatGPT referrals only in Cloudflare.
- **Featured.com:** now an AI PR search tool (old expert Q&A moved to Connectively; HARO is free at helpareporter.com). Owner set up the daily "All-in-One" workflow (email). First search: only 1 request (Transit Tomorrow, AI travel apps, unlinked mention, due 12-16 — optional, low value). Its 40-name journalist list was unfiltered; Steven Jiang/Denni Hu not pitched.
- **Guest posts:** `marketing/outreach/guest-posts.md` (GoKunming, ArdorAsia first; avoid link-selling "write for us" sites; xyzAsia etc. forbid AI content and need original photos → asked the owner whether they have own Chengdu photos — unanswered).
- **Site email:** hello@meetchengdu.com (Porkbun forwarding to the owner's Gmail; "20" = 20 free forwarding addresses, not 20 emails).
- **Qwoted:** registered with hello@ (Gmail rejected). Chrome is logged in; 7 pitch credits on 12-06. First scan found nothing suitable. Weekly routine now scans Qwoted every Saturday, saves only open China/Asia-travel requests, drafts answers; the owner sends. **If Qwoted (or Xiaohongshu) is logged out: never log in; ask the owner at the top of the to-do + final message, then rescan when they say they've logged in.**
- **Pinterest stats 12-06** (impressions/saves/clicks): hire-guide 60/1/1, first-48h 42/0/1, panda guide 26, Sanxingdui 26, travel guide 25, red pandas 19, cost 11, new pins 0–4 → total ≈217 impressions, 2 clicks. Practical "how-to/cost/itinerary" titles do best; panda pins underperform. pins.md updated (#6, #7, w1–w5 posted; x1–x5 still to post). Next Pinterest screenshot early January.
- **Cloudflare:** the owner doesn't know which email the Cloudflare account uses (not recorded anywhere); told them how to find it (search mail for "Cloudflare", Chrome password manager, Google sign-in). Record the login email (never the password) once known. **Owner decision: phase-2 metrics = Search Console (≥1,000 impr + ≥30 clicks/week × 4) + /admin/analytics guide views & source clicks (read from the DB in the weekly run); Cloudflare only a monthly side note.**
- **Reddit:** 4 replies drafted into the 12-05 to-do (rd-10 China budget 20 days/CNY 2027 = 6 Feb; rd-11 Upper House vs Six Senses, link to panda-base guide with "I run…"; rd-12 bathhouses, no venue names; rd-13 gyms for foreigners). To-do artifact now version 12.
- Still open from the owner: create r/MeetChengdu; post x1–x5 pins and rd-10..13; decisions on nick/Susans/Shirleys and the tour-company pilot; whether they have own photos for guest posts.

## 🗓️ 2026-12-05: second weekly run
- Report `marketing/reports/2026-12-05.md`: 533 impressions / 4 clicks / avg position 20.9 (27 Nov–3 Dec); 55 pages indexed; first click on the panda-season article; "chengdu local guide" click at position 8; topic pages already ranking (western Sichuan got a click). Own analytics: 16 guide-profile views since 28 Nov.
- Guides +5 (43 public) from TripAdvisor (haba, summer) and ToursByLocals (amy-x, jason-h, cade-j). On 12-05 the owner asked for avatars on every profile: added from each guide's own platform photo; guide pages now name the source platform from the URL (`client/src/lib/sources.ts`) instead of always saying Xiaohongshu. Xiaohongshu still logged out in Chrome. Companies found (Guide China Tour/"Jay") listed under "Small operators" in guide-candidates.md, not added (owner hasn't decided on a tour-companies section).
- Waiting for approval: drafts `leshan-giant-buddha-day-trip.md`, `chengdu-to-chongqing-day-trip.md`, panda-season revision (title test + winter section + removal of dead source gochinatravel.org; baseline 28 days: 366 impressions, position 6.1, 1 click).
- **chengdu-expat:** listing still not live on 12-06 (3 weeks after submitting); the owner sent the follow-up email on 12-06 (draft in `marketing/outreach/chengdu-expat-followup.md`, which also offers a guest article). Check again in the next weekly run; if they reply, help with any requested changes or the guest article.
- **Next weekly run (12-12), owner request:** add an ask to the to-do: "Check Bing Webmaster Tools" (Sitemaps status, IndexNow page, URL Inspection on 2–3 URLs, Search Performance) and to send a screenshot; add Bing impressions/clicks to the scorecard once data appears.
- **Cloudflare snapshot (12-06, last 14 days, bots excluded):** 50 visits, all on 11-28 (40) and 11-30 (10), zero on other days → heavily sampled (multiples of 10) at our volume and undercounted (ad blockers block the beacon; beacon verified present on live pages). LCP 100% Good; page load ~3.0 s (request 879 ms server, processing 1.7 s). Conclusion: until traffic grows, judge phase 2 by Search Console clicks/impressions + /admin/analytics, not Cloudflare visits.
- **Qwoted (12-06):** owner registered with hello@meetchengdu.com (free Basic plan: 2 pitches/month, 2-hour delay, daily email + real-time alerts). Use pitches only for clearly China/Asia-travel requests; owner forwards candidates. Remaining growth item: create r/MeetChengdu. Chrome is logged in to Qwoted (7 pitch credits on 12-06); first scan 12-06 found nothing suitable (panda-diplomacy request expired 11-06 and political; others US/Europe-focused).
- **Site email (12-06):** hello@meetchengdu.com forwards to the owner's Gmail via Porkbun free email forwarding (MX fwd1/fwd2.porkbun.com, SPF include:_spf.porkbun.com); website DNS unaffected (checked). Receive-only; sending as hello@ needs Gmail "Send mail as" with an app password (not set up yet). Created so the owner can register on Qwoted (rejects Gmail) and pitch guest posts.
- **Guest posts (12-06):** targets in `marketing/outreach/guest-posts.md`; next weekly run: draft pitch emails to GoKunming and ArdorAsia (pitch first). Sites that forbid AI content need the owner's own writing/photos. Featured.com is now an AI PR search tool (old expert Q&A moved to Connectively); owner also told to subscribe to free HARO emails at helpareporter.com and forward travel queries. 12-06: owner set up a Featured "All-in-One" daily email workflow (context: China/Chengdu/Sichuan travel, guides, pandas, costs, getting around). Each weekly to-do should ask the owner to forward relevant items.
- **Bing / IndexNow (12-06):** the owner imported www.meetchengdu.com into Bing Webmaster Tools from Search Console (not the old onrender URL, which 301s). IndexNow key file `client/public/2f00b40fbf4351c656a4e7721c674fbe.txt`; `node scripts/indexnow.mjs <urls>` (or `--all`) notifies Bing and other IndexNow engines; all 63 sitemap URLs submitted 12-06 (HTTP 202). Run it after every publish.
- To-do page is now generated by `marketing/tools/build_weekly_todo.py` from `marketing/todo-data/<date>.json` (styles in `marketing/tools/todo-head.html`).
- Indexing requested: /guides/{haba,summer,amy-x,jason-h,cade-j}, /guides/topic/city-tours (western-sichuan and tea-culture were already indexed).

## 🗓️ 2026-11-28: first weekly run
- Report `marketing/reports/2026-11-28.md`: 389 impressions / 2 clicks / avg position 20 (20–26 Nov). Sanxingdui 13.8 → 8.5 after the 20 Nov edit (#1 for "sanxingdui tickets").
- Guides: +4 (38 public). Xiaohongshu logged the Chrome profile out after ~10 searches; next run should pace searches (and the owner may need to log back in).
- Waiting for approval (to-do artifact): new article `drafts/getting-around-chengdu.md`, cost-article revision (baseline position 30.5), winter credit-link fix, re-request indexing for /guides/lucky, phase-2 prep (per-guide view counts + "For guides" page).
- **Owner approved all 5 items (11-28) and they shipped the same day.** Phase-2 prep: `content_events.eventType` now includes `guide_view` (migration `drizzle/0005_guide_view_event.sql`, applied by the owner with `bash scripts/migrate-production.sh`); guide detail pages record one view per load; crawlers (bot/crawl/spider/headless… user agents) are skipped for all content events; failed analytics writes never break a page. Admin → Analytics shows guide-view total plus a per-guide 30-day table (views + source clicks). Shared copy for /for-guides lives in `client/src/lib/forGuidesContent.ts` (used by the page and by seo.ts).
- To-do file is now `marketing/weekly-todo.html` (same artifact URL); old lists in `marketing/todo-archive/`.

## 🔁 2026-11-27: weekly routine and long-term goal

- **Ultimate goal (owner):** a two-sided marketplace. Phase 1 traffic (now) → 2 invite Xiaohongshu-sourced guides to claim profiles → 3 enquiries/reviews/verified badge → 4 bookings/payments (research China licensing and payments law first). Proposed phase-2 trigger: ≥1,000 impressions and ≥30 clicks a week in Search Console for 4 weeks running, with /admin/analytics guide views and source clicks as the second main metric (owner decision 2026-12-06: Cloudflare visits are sampled/undercounted at our volume, monthly side note only); the owner decides. No guide outreach until then.
- **Weekly routine:** every Saturday morning Claude runs `/weekly` (`.claude/commands/weekly.md`; playbook in Chinese: `marketing/weekly-system.md`). Report in `marketing/reports/`, ≥5 guides a week added directly within the rules (`marketing/guide-candidates.md`), 1 new article + 1 SEO revision a week (both wait for approval), TripAdvisor/Reddit drafts, 2 pins, technical SEO check, one fixed to-do artifact (https://claude.ai/artifact/PFiX2JkaNhbtviZb6FzHbv, file `marketing/weekly-todo.html`). Scheduling is in-session CronCreate (one-shot Saturday 08:57 + Wednesday 19:07 reminder, re-armed each run); if missed, type `/weekly`.
- `.gitignore` now ignores `.claude/*` except `.claude/commands/` so the command is versioned.
- Phase-1 prep to propose separately (needs approval): per-guide page-view counts and a "For guides" page.

## 📈 2026-11-12 to 11-20: three new articles, favicon, speed, first clicks

**Content change log (use this to match ranking changes in Search Console to edits):**
| Date | Page | Change |
|---|---|---|
| 2026-11-12 | /blog/english-speaking-guide-chengdu-cost | Published (guide prices; linked from hub) |
| 2026-11-15 | /blog/best-time-to-visit-chengdu-panda-base | Published (month-by-month; linked from hub and panda guide) |
| 2026-11-20 | /blog/chengdu-in-winter | Published (Nov–Feb; linked from hub "When to go" and best-time article) |
| 2026-11-20 | /blog/sanxingdui-from-chengdu | Revised, URL unchanged: at-a-glance table, discounts, audio guide, "What a day trip costs" section, title now ticket-focused. Baseline before edit: avg position 13.8 (7 days to 11-18). Re-check around 12-05 |
| 2026-11-28 | /guides/gill, /guides/alicia, /guides/amber-zhao, /guides/celine | Added (first weekly run); indexing requested |
| 2026-11-28 | /blog/getting-around-chengdu | Published (metro, DiDi, taxis, bikes, airports, stations); linked from hub "Getting around" |
| 2026-11-28 | /blog/english-speaking-guide-chengdu-cost | Revised, URL unchanged: "Charter cars, day tours and travel agencies" section + new description. Baseline: position 30.5, 26 impressions, 1 click (20–26 Nov). Re-check ~12-19 |
| 2026-11-28 | /blog/chengdu-in-winter | Fixed broken wintersweet credit link (brackets encoded) |
| 2026-11-28 | /for-guides (new) | Bilingual page for guides (free, no commission, claim/correct/remove → /claim); footer link; sitemap |
| 2026-11-28 | /guides/topic/{pandas,sanxingdui,western-sichuan,tea-culture,city-tours} (new) | Topic landing pages + automatic guide↔article links (guide "Related reading" ending with the hiring checklist; article topic-guide box; directory "Browse by topic"). New tag `sanxingdui` on gill, jenny, yanny, lin, rebirth-chengdu-guide. Hub and panda-season links moved from /guides?tag= to topic URLs. Indexing requested: pandas, sanxingdui; **still to request: western-sichuan, tea-culture, city-tours** |
| 2026-12-05 | /guides/haba, /guides/summer, /guides/amy-x, /guides/jason-h, /guides/cade-j | Added (TripAdvisor / ToursByLocals); indexing requested |
| 2026-12-05 | /blog/leshan-giant-buddha-day-trip | Published (train, tickets, stairway vs boat, queues); linked from hub "Day trips" and western-sichuan topic |
| 2026-12-05 | /blog/chengdu-to-chongqing-day-trip | Published (train, one-day route, when to stay over); linked from hub "Day trips" |
| 2026-12-05 | /blog/best-time-to-visit-chengdu-panda-base | Revised, URL unchanged: title "Best Time to See Pandas in Chengdu: Oct–Nov (Month by Month)", new description, "Visiting in winter" section, dead source (gochinatravel.org) removed. Baseline (28 days to 12-03): 366 impressions, position 6.1, 1 click (0.3% CTR). Re-check ~12-26 |
| 2026-12-12 | /guides/kate-h, /guides/ziva-j, /guides/michelle-x, /guides/jason-l | Added (GoWithGuide); indexing requested; IndexNow |
| 2026-12-12 | /blog/dujiangyan-qingcheng-day-trip | Published (Xipu trains, tickets, day plan); linked from hub "Day trips" and western-sichuan topic |
| 2026-12-12 | /blog/chengdu-teahouses-mahjong | Published (ordering tea, prices, ear cleaning, Sichuan mahjong basics); linked from hub "Food, tea and evenings" and tea-culture topic |
| 2026-12-12 | /blog/chengdu-panda-base-guide | Revised: title/SEO for tips, booking, gates, route; new short answer, booking steps, route, 2 tips; nothing removed. Baseline 39 impr / pos 27.4 / 0 clicks (7 days) |
| 2026-12-19 | /blog/chengdu-to-jiuzhaigou-by-train | Published (train to Huanglongjiuzhai, 90 km transfer, winter tickets; in western-sichuan topic; linked from hub) |
| 2026-12-19 | /blog/sanxingdui-from-chengdu | Revised, URL unchanged: SEO title "How Foreigners Book (72 RMB)", short answer, step-by-step booking, quick answers. Baseline 28d 243 impr / 10.6 / 1 click. Re-check around 01-09 |
| 2026-12-19 | /blog/chengdu-travel-guide | Revised, URL unchanged: 2027 title, at-a-glance, 3-day itinerary, where to stay, daily cost. Baseline 28d 234 impr / 50.9 / 0 clicks. Re-check around 01-09 |
| 2026-12-26 | /guides/vincent-zhu, /guides/chenjia-cao, /guides/cici-wu, /guides/harry-tang, /guides/rui-yang, /guides/chynna-chen | Added (tourHQ); indexing requested; IndexNow |
| 2026-12-26 | /blog/chengdu-chinese-new-year | Published (lantern show to 21 Feb 2027, temple fair, Zigong, closures); linked from chengdu-in-winter. One update due mid/late January |
| 2026-12-26 | /blog/240-hour-visa-free-transit-chengdu | Published (official NIA rules, allowed places, clock); linked from getting-around |
| 2026-12-26 | /blog/chengdu-to-chongqing-day-trip | Revised, URL unchanged: title "Chengdu to Chongqing by Train…", train times/fares/stations/booking section, fare corrected. Baseline 7d 43 / 6.1 / 0; 28d 200 / 12.3 / 1; "chengdu to chongqing train" 37.1. Re-check ~01-16 |
| 2026-12-26 | /blog/getting-around-chengdu | Revised, URL unchanged: airport section (TFU vs CTU, late arrivals, Line 19), new title/description. Baseline: not indexed, 0 impressions. Re-check indexing 01-02 |
| 2026-12-26 | /blog/chengdu-in-winter | Correction: 2027 holiday is 5–13 Feb; link to the Chinese New Year article. Baseline 7d 6 / 8.8 / 0 |

- **Site:** favicon added (red "MC" badge, option C from `marketing/favicon-options.html`); Google's favicon service showed it by 11-17, search results still lagging. Images converted/recompressed to WebP (hero 271 KB → 89 KB), hero and article covers get `fetchPriority="high"`; JPGs kept for og:image and existing pins.
- **Search Console (7 days to 11-18):** 332 impressions, 5 clicks, avg position 19.3. Best-time article ranks ~5 within days (99 impressions, 0 clicks so far; re-check CTR at ~300 impressions). Clicks came from guide-profile name searches (penny, libby) and the cost article; "meet chengdu" impressions are mostly the owner's own searches. 11-16 spike = one-day burst of odd machine-like queries at positions 44–131, ignore.
- **Editing rules agreed with the owner (11-20):** never change URLs; at most one edit per page every 3–4 weeks; edit 1–2 pages at a time and log them here; don't touch pages already on page 1 (best-time article, guide profiles).
- **Backlinks:** chengdu-expat.com "Add Place" listing submitted by the owner 11-15, still under review on 11-20. Next ideas: a guest article for chengdu-expat, Featured.com/HARO, Bing Webmaster Tools. No paid links or directory blasts.
- **Next content queue:** Sanxingdui is done; then the cost article revision (charter/package prices) the week of 11-23; panda-guide refocus on booking after the best-time article settles; Chengdu–Chongqing day trip; getting around; switch "2026" titles to "2027" in late December.
- **Working files:** `marketing/todo-2026-11-12.html` (to-do list artifact https://claude.ai/artifact/PFiX2JkaNhbtviZb6FzHbv), `marketing/favicon-options/`, `marketing/meetchengdu-avatar-512.png`.

## ✅ 2026-11-02 to 11-05: first full indexing round done

- Claude submitted Request indexing for **all 39 sitemap URLs** over 4 days through Claude in Chrome (about 10–11 a day; quota exceeded at #12 on 11-04). Skipped `rebirth-chengdu-guide`, already indexed with itself as canonical since the 10-31 crawl, confirming the rendering fix worked.
- Inspection findings: many pages showed as indexed before the report updated (fiona, charles, jenny, libby, nick, lucky, betty, xiao-o, penny, susan, yanny, holly, /guides, /blog, /about, home, first-48, panda). Not yet known or never crawled: tommy, lin, hanfu, laura, mala-big-bro, kacha-kacha, lynne, shirley, april, chengdu-susan, chengdu-shirley, xiaoyu, tina, melody, shanyu, tangchaoer, huage-harry, maya, tea-food, after-sunset, and the three new articles.
- **Browser tips for Search Console:** the first keystrokes into the top "Inspect any URL" box after a page load are dropped, so click and type twice. REQUEST INDEXING sits at about (1250, 315) in a 1568-wide viewport. Keep each browser batch under ~50 s (split into inspect-and-click, then wait-and-find) or it times out. Use `find` to get the **current** dialog's Dismiss ref: clicking a stale ref once re-requested a URL and wasted quota.
- From now on: request indexing only for new or changed URLs after each deploy, per the standing reminder rule.

## 🧭 2026-11-01: goal re-framed and hub page

- **Owner's goal (2026-11-01):** show up for **English** searches across the whole "Chengdu travel" topic (things to do, local guide, itinerary…), not just the brand name. Chinese-language search is out of scope. Plan: `marketing/growth-plan.md` (topic clusters plus a hub page; one article a week; links; Reddit and Pinterest as traffic channels). Render stays on the free plan for now (owner's decision).
- **Hub page live:** `/blog/chengdu-travel-guide` (sortOrder -1, featured; commit `e200f78`). It's linked from the header nav ("Travel guide"), the footer and the server-rendered nav on every page. **Add every new article to the matching hub section when publishing.**
- **Search Console access:** the owner added `xhsdraft1@gmail.com` (the account in Claude in Chrome) as a Full user, so Claude can run URL Inspection / Request indexing in-session. The daily quota (about 10) is **shared per property** with the owner; ask before using it. 2026-11-01 status: 9 indexed, 21 Discovered, 10 Duplicate (validation started), 2 Alternate.
- **Standing request (owner, 2026-11-01): after every publish/deploy, end with a "Request indexing" reminder listing the exact URLs that changed.** Claude may submit them itself via Chrome if the owner hasn't used the shared daily quota.
- Google's Indexing API is only for JobPosting/BroadcastEvent, so **don't use it**. IndexNow plus Bing Webmaster Tools import was suggested (the owner hasn't done it yet).

## 🗿 2026-11-01: Sanxingdui article published

- `/blog/sanxingdui-from-chengdu` ("Visiting Sanxingdui from Chengdu: A Simple Guide (2026)", about 1,100 words, commit `1643ba8`). Like the panda piece it is a plain visitor guide with **no named guides**, ending with one line linking to /guides. It has 5 Commons photos (Gary Todd CC0 ×4, plus a gold mask by Thoslee, CC BY-SA 4.0), credited in captions. Portrait photos were pre-cropped to 16:9.
- Facts: 72 RMB, passport booking by time slot through sxd.cn / the official mini program (Trip.com and Klook as fallbacks), 08:30–18:00 with last entry at 17:00, closed only on Chinese New Year's Eve, train Chengdu East → Guanghan North about 20 minutes, then bus 13 or a taxi of about 7 km. Re-check them periodically.
- **Also published 2026-11-01:** `/blog/how-to-hire-english-speaking-guide-chengdu` (commit `0903b35`; SEO title "How to Hire & Verify an English Guide in Chengdu"; cover is the People's Park teahouse, Daderot CC0). Unlike the panda and Sanxingdui pieces, it **names 7 guides as evidence examples** (fiona, laura, libby, betty, charles, jenny, tommy), linked via blogGuideLinks. The owner was asked whether to keep the names; their answer is still pending. Price ranges were re-verified (QuietRoutes 20 Sep 2026; HeroGuide 2026). The QR-code note is hedged ("may open in WeChat").
- Published articles: first-48-hours, tea-food-neighborhoods, after-sunset, chengdu-panda-base-guide, sanxingdui-from-chengdu, how-to-hire. **Next topic candidates** (content-plan.md): what an English guide in Chengdu costs, Leshan day trip, teahouses and mahjong, Chengdu→Jiuzhaigou by train, Dujiangyan.

## 🔤 2026-10-31: English-first guide names and titles

- **Migration 0004** added nullable `guides.englishName` and `guides.seoTitle`. The owner applied it to production with **`!bash scripts/migrate-production.sh`**; Claude Code's auto-mode blocks Claude from running production schema migrations, so the owner runs that script. Code must deploy **after** the migration.
- All 31 public guides have an English name and SEO title, taken from the approved table in `marketing/guide-english-titles.md` (e.g. "Kacha Kacha – English Guide & Photographer, Chengdu"). `<title>` uses seoTitle; the H1, cards, similar-guide links and server lists use englishName; the Xiaohongshu account name is shown under the heading and set as JSON-LD alternateName (only when it differs).
- **New guides must get englishName + seoTitle** (≤ about 52 chars before " | MeetChengdu", with claims backed by the profile).
- Local MySQL has root with an empty password, which drizzle-kit refuses, so local migrations were applied with a one-off node script.

## 📊 2026-10-31: analytics

- Added the **Cloudflare Web Analytics** beacon (cookieless, no personal data; token `940fe7040cfd4bc6bd13ac5cbccc9e4c`, public by design) in `client/index.html` (commit `775ec2c`). The owner views it in the Cloudflare dashboard → Web Analytics. It shows referrers (reddit/tripadvisor/google), paths and countries, which fills the gap left by Search Console (Google only) and the built-in `/admin/analytics` (blog views, guide-card clicks and outbound clicks only; no visitor totals or external referrers).
- Paid SEO tools (Ahrefs/Semrush) aren't needed yet. Free options: Ahrefs Webmaster Tools and the Semrush free tier.
- "Discovered – currently not indexed" (21 URLs, never crawled) is normal crawl-budget queueing for a new, link-less site. Remedies: request indexing for about 10 URLs a day, earn backlinks, and keep the server fast and stable (another reason for Render Starter).

## 🚨 2026-10-29: root cause of the "Duplicate" reports (Googlebot rendering)

- Validation of the "Duplicate, Google chose different canonical" fix failed (rebirth-chengdu-guide), with 9 more pages pending (lynne, xiao-o, mala-big-bro, lucky, yanny, shirley, holly, kacha-kacha, plus the blog post first-48-hours-in-chengdu).
- The owner's Search Console **live test of /guides/lucky** showed Google's rendered page stuck on the **loading skeleton**, with the generic title "Guide profile | MeetChengdu". **Cause:** robots.txt had `Disallow: /api/`, and Googlebot obeys robots.txt for the fetches it makes while rendering, so the `/api/trpc` data call was blocked. Every guide page rendered identically.
- **Fix (`245893a`):**
  - robots.txt adds `Allow: /api/trpc/` (the longer match wins over `Disallow: /api/`).
  - Every `/api` response sends `X-Robots-Tag: noindex`.
  - `usePageMeta(null)` and `useStructuredData(undefined)` keep the server-rendered meta and JSON-LD while data is loading.
  - **Never disallow /api/trpc again.**
- Next: the owner reruns the live test, then Request indexing and START NEW VALIDATION. If Google still renders a skeleton, the fallback plan is to embed the initial tRPC data in the server HTML and seed react-query.

## ⚠️ 2026-10-26: Render free-hour limit

- Render's free tier allows **750 instance-hours per month for the whole workspace**. With UptimeRobot keeping `localmate-chengdu` awake, that one service alone uses about 744 h in a 31-day month. An old leftover service, `localmate`, was eating hours too: 616 of 750 were used by Oct 26, and the services would have been suspended until Nov 1.
- The owner **deleted the old `localmate` service** on 2026-10-26. The live site was checked afterwards and is fine. October will be very tight (about 134 h left for about 132 h needed).
- **Recommendation pending:** upgrade `localmate-chengdu` to **Starter ($7/mo)**. That means no hour cap and no sleeping, so UptimeRobot can be retired. **Never run a second free service on this workspace** while the site relies on UptimeRobot.

## 🔍 2026-10-21 to 10-23: Search Console duplicates, journal layout, Reddit plan

- **Search Console (2026-10-21):** 10 impressions, average position 10.7; visitors from the US, Italy, Taiwan, Hong Kong and Canada; only the homepage, /guides, /blog and /about had impressions so far. The Page indexing report was still "processing".
- **"Duplicate, Google chose different canonical than user" (2026-10-23):** `/guides/rebirth-chengdu-guide` was not indexed; Google picked `/guides/hanfu-english-guide` as canonical. The owner confirmed they are **different people**. Fixes:
  - `8cf5edc`: the server-rendered homepage no longer lists every guide (it was 97% identical to /guides; now 14%).
  - `ff1a602`: server-rendered guide pages now include city, languages, tags, each source's evidence summary, similar guides and related articles. The two repeated closing sentences ("This profile is editorially compiled…" / "Ask the guide directly…") were removed from all longBios. **Don't add them back when creating new guides.**
  - **april, yanny, penny and susan re-researched on 2026-10-23** (each Xiaohongshu profile reviewed via its xhslink): English short and long bios, evidence summaries and adjusted tags. They now run 234–273 server-rendered words; the most similar pair of guide pages across the whole site is about 57% (it was 80%).
  - "Alternate page with proper canonical tag" for `/guides?tag=…` is expected.
- **Journal layout (`b90040a`):** row cards (image left, text right, about 260px tall), a 21:9 article cover, and in-article photos cropped to 16:9 with small grey captions. Streamdown's harden plugin needed `defaultOrigin` to stop blocking relative image URLs (`ccb4d6d`).
- **Panda article photos (`53041de`):** 6 Wikimedia Commons photos (CC BY / BY-SA), credited in captions, with the cover also credited on the About page.
- **Reddit:** the competitor runs r/meetlocalchengdu (about 1,000 weekly visitors after 9 months; insider-content posts work best). Our plan is in `marketing/reddit/plan.md` (r/MeetChengdu; not created yet). Reddit is blocked for Claude in Chrome and for WebFetch, so the owner has to share screenshots.

## 🐼 2026-10-18: site name and first new article

- **Site-name signals (commit `4100044`):** after searching "Meet Chengdu" put the site on page 11 (Google read it as "meet people in Chengdu"; dating sites rank first), the homepage got WebSite JSON-LD (name MeetChengdu, alternateName "Meet Chengdu" and meetchengdu.com) and a brand-first title, and the footer says "Meet Chengdu (MeetChengdu) is…" on every page. The owner should request indexing of the homepage.
- **Published `/blog/chengdu-panda-base-guide`** ("Chengdu Panda Base: A Simple Visitor's Guide (2026)", about 1,100 words). Per the owner, it's a plain introduction with **no guide promotion**. Unverified facts (CNY 55 price, on-site ticket sales, winter session times, metro station) are worded as "check the official channel"; re-check them in November. It reuses the cover image `/images/cover-first-48-hours-panda.jpg`. Source of truth: `marketing/drafts/chengdu-panda-base-guide.md` plus the `articles` array in seed-data.
- Competitor noted: **meetlocalchengdu.com** (Luna, a licensed guide; registered Jan 2026; 32 pages and about 40k words; ranks around #4 for "free walking tour Chengdu"). It covers walking, food and experiences in central Chengdu, and has almost no panda, Sanxingdui, Jiuzhaigou or Leshan guide content, which is our opening.

## 📁 2026-10-16: repo location

- The repo now lives at **`/Users/rl/claude/local_mate`**. It was moved from `~/Documents/playground/Locale_Mate`, which was deleted after the move; git history, `.env` files and `node_modules` came along unchanged. Start Claude Code sessions from this folder.

## 🏷️ 2026-10-16: brand renamed LocalMate China → **MeetChengdu**

- Owner's decision, to match the domain. Every user-facing string was changed: page titles (`… | MeetChengdu`), og:site_name, JSON-LD Organization/author, the logo (badge `MC`, wordmark "MeetChengdu", subline "English-speaking local guides" / "成都英语本地向导"), translations, admin header, article text in `scripts/seed-data.json` (re-seeded), and the marketing drafts.
- **Left as-is on purpose:** internal identifiers such as the `localmate-language` localStorage key (renaming it would reset visitors' language choice), the `localmate-*` CSS keyframes and storage keys, the `"localmate"` salt fallback, test names, the repo name `Locale_Mate`, and the Render service name `localmate-chengdu`. Historical notes in this file still say "LocalMate"; that's fine.

## 📣 2026-10-15: marketing and SEO kickoff (research and drafts only; nothing published)

- **Owner decision:** *no guide outreach until the site has real traffic*. Focus on traveler-facing marketing and SEO. Agents only research and draft; the owner posts everything personally. The owner has 2–3 hours a week and no budget, and has accounts on Reddit, TripAdvisor, Facebook and Xiaohongshu.
- Three research agents wrote into `marketing/`:
  - `seo-audit.md`: 16 prioritized on-site fixes. The top ones: real 404/410 status codes (soft 404s confirmed live), English-first guide titles (23 of 31 are Chinese handles), server-rendered blog bodies (only about 30 words are in the server HTML today), thicker guide pages, and server-side JSON-LD.
  - `content-plan.md` plus `drafts/how-to-hire-english-speaking-guide-chengdu.md` and `drafts/chengdu-panda-base-booking-gates-timing.md`: 8 long-tail topics; the Panda Base draft has a [VERIFY] note on on-site ticket sales.
  - `community-playbook.md`: TripAdvisor is the most viable channel (no self-promotion; put the site link in the profile's "About me"; link only when someone asks how to find a guide, with a disclosure). Reddit could not be fetched by the agent (403), so its rules and thread URLs are unverified. Wikivoyage bans directory links.
- **SEO batch A shipped (commits `bdc0a0a` and `fe15845`):** real 404/410 status codes (noindex; mixed-case slugs 301 to lowercase; /admin is noindex), full article bodies rendered server-side with `marked`, server-side JSON-LD (`id="ld-json"`), descriptions clipped to 155 characters, avatars switched to WebP (3.2 MB → 259 KB) with lazy loading, the hero alt text fixed, and Penny's cut-off bio fixed. **Still open (batch B, needs the owner's decision):** English-first guide titles (needs an English name per guide), possibly renaming the brand LocalMate China → MeetChengdu, thicker guide pages, interest landing pages, and the rest of `marketing/seo-audit.md`.
- Weekly routine: 1 hour of community replies, 1 hour reviewing and publishing an article every two weeks, and 30 minutes of Search Console.

## 🌐 2026-10-14: custom domain www.meetchengdu.com + server-rendered SEO

- **Canonical site URL is now https://www.meetchengdu.com** (domain bought at Porkbun). Porkbun DNS: `ALIAS @ → localmate-chengdu.onrender.com` and `CNAME www → localmate-chengdu.onrender.com`. Both are verified in Render → Custom Domains. Render itself 301s the bare domain to `www` (Render picked www as primary), so **www is canonical**. Don't set CANONICAL_HOST to the bare domain, or the two redirects will loop.
- **Render env vars added:** `SITE_URL=https://www.meetchengdu.com`, `CANONICAL_HOST=www.meetchengdu.com`. The app 301s any other host (the old onrender URL) to www.
- **Why there were zero impressions (diagnosed 2026-10-11):** every URL served the identical empty SPA shell (same title/description, empty body) on a zero-authority onrender.com subdomain with no backlinks. **Fix (commit `0553a75`):** new `server/_core/seo.ts` injects each route's own title, description, canonical, og tags and a plain-HTML summary into index.html (React replaces it on mount). robots.txt is now generated from SITE_URL (the static file was removed), sitemap uses the same SITE_URL, and the broken umami placeholder script was removed.
- **Done by the owner on 2026-10-14:** verified the Search Console URL-prefix property `https://www.meetchengdu.com` (via the existing meta tag/HTML file), submitted the sitemap, requested indexing for the key pages, ran "Change of address" from the old onrender property, pointed UptimeRobot at https://www.meetchengdu.com/robots.txt, and deleted Porkbun's default URL-forwarding rule.
- ⚠️ **Gotcha:** deleting the Porkbun URL-forward also deleted the root ALIAS record, so the bare domain stopped resolving (browsers that had cached the 301 hid this). The ALIAS was re-added and verified on Porkbun NS, 8.8.8.8 and 1.1.1.1. After any Porkbun DNS change, check with `dig +short A meetchengdu.com @8.8.8.8`.
- **Next check (around 2026-10-21 to 2026-10-28):** in Search Console → Pages, see whether the indexed count is rising; impressions should follow within 1 to 3 weeks. If many URLs show "Crawled – currently not indexed" after about 2 weeks, work on original content and backlinks.
- Note: the Chrome profile that Claude in Chrome uses is signed into a different Google account, which has no access to the Search Console property.
- Next SEO steps: backlinks (Reddit r/chengdu and r/chinatravel, TripAdvisor forum answers, guides linking to their profile) and guide outreach.

## 👥 2026-10-10 session: 13 new guides (18 → 31 public) + liability disclaimer

- **Browser-assisted discovery** (new editorial decision recorded in `docs/product-scope-and-editorial-standards.md`): Claude used Claude in Chrome in the owner's logged-in browser to search Xiaohongshu for 成都英语导游 / 成都英文导游 at a human pace, opened each candidate's profile, and checked them against the four inclusion criteria. Bulk or scheduled scraping is still prohibited, and Claude stops if a captcha or risk-control prompt appears. Tip: reading `xsec_token` from the DOM via JS is blocked by the extension, so click into profiles from search results instead (each opens in a new tab whose URL carries the token).
- **Added (commit `72f20eb`, seeded to TiDB):** `tommy`, `fiona`, `charles`, `hanfu-english-guide`, `lucky`, `libby`, `melody`, `shanyu`, `shirley` (Shirley英语), `chengdu-shirley` (成都英语导游Shirley), `laura`, `jenny`, `rebirth-chengdu-guide`. Each has 1 profile source (within the 2-source cap). Avatars were cropped from a zoom screenshot of the profile circle to 300×300.
- **Rejected:** Duncan (that post was looking *for* a guide, not offering guiding).
- ⚠️ **Weaker evidence, worth a second look:** `chengdu-shirley` (one post seeks a license-exam study partner, so licensing is unconfirmed), `melody` (bio doesn't mention guiding), and `shanyu` / `lucky` / `jenny` (very small accounts).
- ⚠️ **Two Shirleys now**, the same issue as the two Susans. Both bios say they're different accounts; the owner hasn't decided whether to keep both.
- **Liability disclaimer (commit `2ff50f1`):** new "Independent listings, not endorsements" section on the About page (EN/ZH, keys `about.disclaimer*`), a one-line `guide.disclaimer` in the guide-page sidebar, an extra sentence in the offsite dialog, and a matching FAQ JSON-LD entry. Caveat discussed with the owner: a disclaimer can't exclude liability for personal injury or for the owner's own gross negligence (PRC Civil Code art. 506), and wrong information that the site itself publishes is still the site's responsibility. Not legal advice.
- Note: Claude Code's auto-mode classifier blocked the first push of these profiles as personal-data handling; it went through after the owner explicitly approved in chat.

## 🚀 2026-09-10 session — SEO round 2 (commit `7945675`, pushed)

- **Image performance:** Yanny's oversized avatar fixed (561×589 → 300×300, 560KB → 148KB, matching the other avatars' crop standard). The 4 hero/cover JPGs in `client/public/images/` were resized to a 1600px max dimension at q82 (35–45% smaller each).
- **FAQPage JSON-LD on the About page** (`AboutPage` in `client/src/pages/PublicPages.tsx`), built from the page's existing publish / don't-publish / verify / opt-out copy. No new claims; the copy is only reformatted as Q&A in case it becomes eligible for rich results. The question strings are hard-coded English; the answers come from `t(...)`.
- **Internal linking on guide detail pages:** a "Similar Chengdu guides" section (guides sharing a tag) and a "Mentioned in the journal" sidebar card (published articles linked through the existing `blogGuideLinks` table). The new queries `getSimilarGuides` and `getRelatedArticlesForGuide` in `server/db.ts` are wired into `getGuideBySlug`. New i18n keys `guide.similarGuides` and `guide.mentionedIn` are in `client/src/lib/translations.ts`.
- No activity since then: the working tree is clean and `main` matches `origin/main` (checked 2026-10-03).

## ✅ Sitemap indexing blocker resolved (2026-09-09)

The "Could not fetch" sitemap error in Search Console (first spotted 2026-09-02) turned out to be caused by Render's free tier sleeping the app after ~15 min idle (~34s cold-start, way past Google's fetch timeout). The fix took two tries:
1. **First attempt (failed): GitHub Actions scheduled workflow** pinging every 10 min. Looked reasonable but GitHub actually only ran it every 100–340 minutes in practice — it deprioritizes frequent cron schedules under platform load. Removed after confirming via `gh run list` timestamps that it wasn't working.
2. **Working fix: UptimeRobot** (free tier, external account, pings `/robots.txt` every 5 min on a guaranteed interval). Verified via a 30-min cold-test with zero pings from this session that the site stayed warm.

After that, the owner resubmitted the sitemap in Search Console and it now shows **"Success."** Lesson for future "keep something warm/alive" needs on this project: don't rely on GitHub Actions `schedule:` cron for sub-hourly precision — use a purpose-built external pinger instead.

## ⏸️ Project paused 2026-08-30, resumed 2026-09-02 for the indexing issue above

Owner had stepped away, came back specifically to chase down the Search Console error, which is now resolved. Everything is committed and pushed.

## 🌐 LIVE IN PRODUCTION (since 2026-07-21)

- **Live URL:** https://www.meetchengdu.com (since 2026-10-14; the old https://localmate-chengdu.onrender.com 301-redirects there)  (Render free web service. Render fixes the onrender.com subdomain at creation — it can't be renamed; to change it you create a new service and delete the old one. An earlier `localmate-j1yk` service was replaced this way and should be deleted.)
- **Host:** Render (app, auto-deploys on every push to GitHub `main`) + **TiDB Cloud Serverless** (MySQL-compatible database, free tier, always-on).
- **Render env vars** (set in Render dashboard → Environment): `DATABASE_URL` (TiDB localmate DB), `DATABASE_SSL=true`, `JWT_SECRET`, `ADMIN_PASSWORD` (the owner changed it from the suggested value — the value lives only in Render), `VITE_APP_ID=localmate`, `OWNER_OPEN_ID=admin`. Build command: `pnpm install --prod=false && pnpm build`; start: `pnpm start`.
- **TiDB connection** for local admin tasks (migrate/seed/export against production) is in the git-ignored `.env.production`. DB name is `localmate` (not the default `sys`).
- **Free-tier note:** Render sleeps the app after ~15 min idle; first visit then takes ~40s to wake. Upgrade path (no rework): Render paid instance or move to Railway.
- **Updating the live site:** code changes → push to `main`, Render redeploys automatically. Content changes → edit on the live `/admin` (writes straight to TiDB, persists immediately); no git needed. To refresh the repo's `scripts/seed-data.json` backup from production, run `export-content.mjs` with `.env.production`. **Or**, as done throughout this session: edit `scripts/seed-data.json` directly, run `node --env-file=.env.production scripts/seed-content.mjs` to push straight to TiDB (idempotent upsert), then commit the JSON so the repo stays in sync.

## What this project is

**LocalMate China** — an English-language Chengdu travel content site plus a curated directory of English-speaking local guides compiled from public Xiaohongshu/Douyin evidence. No in-site payments; visitors are directed to the guide's own public channels. Originally built with Manus; repo: https://github.com/dark-wdjd/Locale_Mate

**Stack**: React 19 + Vite + Tailwind + shadcn (client) · Express + tRPC (server) · MySQL via Drizzle ORM · pnpm.

**Local dev gotcha**: this Mac's default shell doesn't have `node` on PATH. Before running any `node`/`pnpm` command, run:
```
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && nvm use 20
```
(Node 22, which `.node-version` asks for, isn't installed — only 20 and 24 are. 20 works fine.)

## Current state (all pushed to GitHub main)

### 2026-08-26–30 session — Google Search Console live, alt-text fix, growth-hack ideas (not yet built)
- **Google Search Console set up and verified** for `https://localmate-chengdu.onrender.com` (URL-prefix property), using **both** verification methods for redundancy:
  - Meta tag `google-site-verification` in `client/index.html` (commit `637d926`)
  - HTML file `client/public/googleb73a0050d089f52c.html`, served at the site root like `robots.txt` (same commit)
  - Sitemap (`sitemap.xml`) was submitted in Search Console by the owner.
  - **Status as of pause: 0 pages indexed by Google yet** (`site:localmate-chengdu.onrender.com` search returns nothing). This is normal for a brand-new site — indexing typically takes days to a few weeks — not a bug or misconfiguration. Next session should check the Search Console **Pages** report for real status, and consider using **URL Inspection → Request Indexing** on the homepage to nudge it (this was explained to the owner but not yet done).
  - Also discussed: "成都 Local Guide" / "Chengdu local guide" is a competitive commercial term already dominated by long-established sites (ToursByLocals, China Highlights, TripAdvisor, TravelChinaGuide) — realistic expectation is that ranking for broad terms will take a long time regardless of indexing; the long-tail keyword strategy (see growth-strategy artifact) is the more winnable path short-term.
- **Fixed empty `alt=""` on blog cover images** (commit `f3a58cb`) — both the article-card thumbnail and the full article-page hero image now use the post's title as alt text, in `client/src/pages/PublicPages.tsx`.
- **Growth-hack ideas discussed with the owner, none implemented yet** — worth revisiting first when resuming, since they're cheap/fast:
  1. Turn "you're featured" guide outreach into a **shareable graphic/screenshot** of their profile (not just a text message) — more likely to get reposted to their own Xiaohongshu/朋友圈.
  2. Write content riding the **already-viral "熊猫基地不排队" (skip the Panda Base queue) topic** instead of inventing a new one — several featured guides' own posts on this theme got hundreds of likes.
  3. **Real-time "comment-jacking"**: monitor Xiaohongshu posts tagged #成都英语导游 / #chengdutravel for people actively asking for a guide recommendation, and reply directly with a link — higher intent than passive content marketing.
  4. **Physical QR stickers at the Panda Base exit** (and Chunxi Road tourist info booth, foreign-friendly cafes) — highest foreigner-density real-world touchpoint, near-zero cost.
  5. Turn the **duplicate-"Susan" discovery itself into a transparency case-study blog post** ("how we verify every guide") — demonstrates the site's actual differentiator instead of just claiming it.
- Still open from before: the "is it safe to hire a private guide in China" trust-keyword field note (discussed, not written) and the guide-outreach message itself (discussed, not drafted/sent).

### 2026-08-23 session — guide directory grew from 5 to 18, plus SEO plumbing
- **13 new guide profiles** added, editorially compiled from Xiaohongshu profile links the owner supplied, each with exactly 2 sources (profile + at most 1 supporting post) — this 2-source cap is a standing instruction from the owner for all future guides, tighter than the earlier reconstructed profiles. New slugs: `maya`, `betty`, `xiao-o`, `xiaoyu`, `mala-big-bro`, `kacha-kacha`, `tina`, `nick`, `lin`, `lynne`, `holly`, `tangchaoer`, `chengdu-susan`. Avatars are cropped screenshots taken directly from each guide's Xiaohongshu profile page (saved to `client/public/guide_profile/`), inscribed-square-cropped from the circular profile photo via a small PIL script.
- **Directory now has 18 public profiles** (out of 21 rows in `seed-data.json` — 3 are `removed`: `xu-yao`, `chengdu-english-guide-susan`, `chengdu-english-guide-penny`, legacy duplicates from the original Manus-era reconstruction, kept for history).
- ⚠️ **Known open issue: two different "Susan" profiles.** `susan` (existing, avatar a white-blazer studio photo) and `chengdu-susan` (new, avatar a UN/diplomat-badge photo) have near-identical bios ("10 years' experience guiding foreign groups") but are **different Xiaohongshu account IDs** — verified genuinely different people, not a duplicate entry, but worth the owner's eyes since two similarly-named guides on one directory could confuse visitors. Could merge, rename, or relabel one.
- **One submitted profile was rejected**, not added: "英文导游Danny" is Hangzhou-based (浙江杭州) with zero Chengdu/Sichuan content — fails the site's own city-relevance standard in `docs/product-scope-and-editorial-standards.md`.
- **Basic SEO plumbing shipped** (commit `2ec41aa`):
  - `GET /sitemap.xml` (new `server/_core/sitemap.ts`) — static pages + all published guides + all published posts, loops past `listGuides`'s 100-row page cap so it won't silently truncate as the directory grows. Registered in `server/_core/index.ts` before the Vite/static catch-all so it isn't swallowed by the SPA fallback.
  - `robots.txt` now has a `Sitemap:` line.
  - Client-side schema.org JSON-LD via a new `useStructuredData` hook next to the existing `usePageMeta` hook in `client/src/pages/PublicPages.tsx`: `Person` on guide pages, `BlogPosting` on articles, `Organization` on the homepage. Explicitly cleared (`useStructuredData(null)`) on Directory/Blog-index/About/Claim pages — needed because this is a client-side-rendered SPA (wouter, no SSR) and in-app navigation was found to leave a *stale* JSON-LD block behind on pages that don't set their own; caught and fixed during testing.
  - `client/index.html` gained default `og:image` / `twitter:card` tags for non-JS link-preview bots (Slack/iMessage/Discord unfurls).
  - Verified live: `curl https://localmate-chengdu.onrender.com/sitemap.xml` and `/robots.txt` both return 200 with the expected content.
- **A competitive-analysis + growth-strategy report** was produced and published as a Claude Artifact (not part of this git repo) — covers the local-guide market landscape, a phased low-budget promotion roadmap, and a "guide flywheel" idea (tell the 21 profiled guides they're listed so they self-distribute the link). Ask the owner for the artifact link if picking this up again; it's not saved anywhere in-repo.
- Node/tooling note above (nvm) was discovered/needed throughout this session for every `pnpm`/`node` command.

### Earlier history (pre-2026-08-23)
- 2026-07-20 repo cleanup: removed all Manus-era leftovers (planning docs, todo.md, template.json, unused server modules like llm/imageGeneration/storageProxy/notification, unused client components, __manus__ debug collector, manus vite plugins). Kept: docs/product-scope-and-editorial-standards.md (editorial governance), OAuth plumbing in sdk/oauth/main.tsx (inert but load-bearing for sessions).
- Content is snapshot-driven: `scripts/export-content.mjs` dumps the live DB into `scripts/seed-data.json` (committed), and `scripts/seed-content.mjs` seeds any DB from that JSON (idempotent, verified lossless round-trip). **After editing content in admin, run the export and commit seed-data.json** so deployments match.
- `fe83fb1` — Reconstructed the final content into `scripts/seed-content.mjs`. The original production content lived only in the Manus database (now inaccessible), so it was rebuilt from facts recorded in the repo's tests and todo.md:
  - "After sunset fun in Chengdu" journal post — external-resource article linking to https://after-sunset.netlify.app, sorted last (`sortOrder: 100`), original publish date 2026-07-18.
  - Methodology journal post archived (hidden from the public journal; the About page remains).
  - Note: article bodies and some early guide bios are reconstructions, not the original wording.
- `28095a5` — `scripts/dev-admin-login.mjs`: creates a local admin user and prints a session cookie so `/admin` works without Manus OAuth.
- `04eee08` — Site photography (free-licensed, Wikimedia Commons, bundled in `client/public/images/`):
  - Homepage hero: Anshun Bridge & Jin River at dusk (Daniel Lu, CC BY-SA 4.0)
  - "First 48 Hours" cover: giant panda eating bamboo (MspreilsCN, CC BY 4.0)
  - "Tea, Food & Neighborhoods" cover: green tea in a park (McKay Savage, CC BY 2.0)
  - "After Sunset" cover: Anshun Bridge night view (Prcmise, CC BY-SA 4.0)
  - Attribution with source links is on the About page (license requirement — keep it).

Typecheck (`pnpm check`) passes as of this session's changes; the 19-test suite (`pnpm test`) was passing as of 2026-07-22 but wasn't re-run this session.

## Running locally (already set up on this Mac)

1. MySQL 9.7 runs as a Homebrew service (`brew services start mysql`), database `locale_mate`.
2. `.env` in the repo root (gitignored) holds: `DATABASE_URL=mysql://root@localhost:3306/locale_mate`, `JWT_SECRET` (any string), `VITE_APP_ID=local-dev-app`, `OWNER_OPEN_ID=local-admin`; the Manus vars (`OAUTH_SERVER_URL`, `BUILT_IN_FORGE_API_*`) are empty.
3. First-time database setup: `pnpm drizzle-kit migrate`, then `node --env-file=.env scripts/seed-content.mjs`.
4. Start: `pnpm dev` → http://localhost:3000 (remember the nvm gotcha above)
5. Admin login: open http://localhost:3000/admin and enter the `ADMIN_PASSWORD` from `.env` (currently `chengdu-admin-2026`). (The older cookie-based `scripts/dev-admin-login.mjs` helper still works too.)

GitHub pushes from this machine use the `dark-wdjd` account via the `gh` CLI (`gh auth status` to confirm).

## Remaining work (in priority order) — ⚠️ STALE (written 2026-08/10)
_Superseded by "Current status" at the top and by the weekly to-do. Items 1 and 4 are done (indexing is tracked weekly; the how-to-hire article is published). Item 3 (guide outreach) is on hold until the owner starts phase 2. Kept for history._

1. **Check Google Search Console indexing status** (new property: https://www.meetchengdu.com, set up 2026-10-14). The sitemap has shown "Success" since 2026-09-09, but nobody has checked indexed-page counts since. Also confirm that UptimeRobot is still pinging and that the new FAQ / internal-link changes look right in URL Inspection. Original note: 0 pages were indexed as of the 2026-08-30 pause; check the **Pages** report, and use **URL Inspection → Request Indexing** on the homepage if it's still empty. (Sitemap already submitted; verification already done — see 2026-08-26–30 session above.)
2. **Resolve the two-"Susan" situation** (see 2026-08-23 note above) — confirm with owner whether both are wanted, and if so consider a small copy tweak so visitors can tell them apart.
3. **Guide outreach** — tell all 31 featured guides (including the 13 added 2026-10-10) they're listed, via a short Xiaohongshu comment/DM in Chinese, inviting them to claim their profile. Consider pairing it with a shareable screenshot/graphic of their profile (growth-hack idea #1 above) rather than plain text — not yet drafted or sent.
4. **Write the trust-keyword field note** — "is it safe to hire a private guide in China" — discussed as the highest-value next content piece, not yet written.
5. **Try one of the growth-hack ideas** above (queue-skip content, comment-jacking, QR stickers, or the transparency case-study post) — pick whichever is cheapest to test first.
6. **Penny's Xiaohongshu profile URL** — still never recorded in the repo as far as this session found; the owner would need to supply it to add as her source.
7. Optional cleanup: `server/_core/storageProxy.ts` (Manus storage proxy) and related forge/LLM helpers are unused once fully off Manus.
8. Consider whether a new tag (e.g. "food-culture") is warranted for guides like Mala Big Bro whose focus is cooking/food experiences rather than sightseeing — currently shoehorned into `city-classics` + `private-tour`.

## Key architecture facts

- Session auth: locally-signed HS256 JWTs (`jose`), verified in `server/_core/sdk.ts`; user roles in the `users` table; `OWNER_OPEN_ID` gets `admin` role on upsert (`server/db.ts`).
- Admin-only tRPC procedures check `user.role === 'admin'` (`server/_core/trpc.ts`).
- Public blog list orders by `sortOrder` asc, then featured/date (`server/db.ts` `listBlogPosts`); only `published` status is shown — the methodology post is `archived`, not deleted.
- Content lives in the database; `scripts/seed-content.mjs` is idempotent (safe to re-run) and is the source of truth for re-creating it.
- `listGuides()` in `server/db.ts` hard-caps `limit` at 100 (`Math.min(input.limit ?? 24, 100)`) regardless of what's requested — anything that needs *all* guides (like the sitemap route) must loop with `offset` rather than requesting a huge limit.
- (Partly outdated since 2026-10-14/15: `server/_core/seo.ts` now injects per-route title/meta/canonical, server-side JSON-LD and full article bodies into the HTML. The rest of the app still renders client-side.) This is a fully client-side-rendered SPA (wouter router, no SSR/prerendering) — `server/_core/vite.ts` serves the same `index.html` for every route in both dev and prod via a catch-all. Per-page `<title>`/meta/JSON-LD is all injected client-side after React mounts (`usePageMeta`/`useStructuredData` hooks in `PublicPages.tsx`), which works for Google but not for crawlers that don't execute JS — a known, accepted tradeoff, not a bug.
