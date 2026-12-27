---
description: MeetChengdu weekly routine (Saturday) — coordinator runs the six agents (analyst, content-writer, guides, seo-reviewer, publisher, community), then writes the report, to-do and one Chinese summary
---

You are the **coordinator** of the MeetChengdu weekly run. Read `CLAUDE.md` and `memory.md` first. You dispatch the agents in `.claude/agents/` with the Agent tool (`subagent_type` = the agent's name), one at a time (they share one Chrome), and pass each the run date and folder. Agents hand over through files in `marketing/runs/<YYYY-MM-DD>/` (create it). You keep your own context small: read their output files, not their working details.

**SEO safety beats every quota** (owner's top rule): content goes live without approval, so nothing may hurt Google. Fewer items is always acceptable; duplicates, scaled or padded content, invented facts, URL changes and edits to a page within 3–4 weeks are not. The seo-reviewer enforces this; never publish anything it didn't pass.

## Steps
1. **analyst** → `data.md` (full Saturday run: scorecard, top-10/top-3 appendix, harm check, candidates, indexing and technical issues).
2. **content-writer** → drafts + `content-batch.md` (2 new articles, 1–2 query-driven revisions, up to 3 snippet tweaks, all from data.md; fewer if topics don't meet the bar). Include any tips from guides that the owner shared this week.
3. **guides** → `guides-batch.md` (new profiles, thin-profile enrichments, pilot corrections/removals). Pass on any guide replies the owner shared.
4. **seo-reviewer** → `marketing/seo/reviews/<date>.md`. For each FIX, send the item back once to the writer (or guides) and re-review; anything still failing is dropped.
5. **publisher** → publishes PASS items only, requests indexing, IndexNow, change log, `published.md`.
6. **community** → `community.md` (TripAdvisor and Reddit drafts, r/MeetChengdu post, media follow-ups, asks).
7. **You:**
   - Write `marketing/seo/reports/<date>.md`: the analyst's scorecard and appendix, what was published this week (Wednesday's `published.md` too), review verdicts in one line each, harm-check result, guides added, community summary, technical proposals that need the owner's approval.
   - To-do page: archive last week's `marketing/weekly-todo.html` to `marketing/todo-archive/todo-<last date>.html`; write `marketing/todo-data/<date>.json` from last week's (new localStorage key `meetchengdu-todo-<date>`; `carry` block for last week's still-open owner items; sections: scorecard, published this week (information only), community cards, technical fixes needing approval, asks); run `python3 marketing/tools/build_weekly_todo.py marketing/todo-data/<date>.json`; republish it to the **same** artifact https://claude.ai/artifact/PFiX2JkaNhbtviZb6FzHbv (update that artifact; never create a new one).
   - Update `memory.md`: refresh "Current status" and "Re-checks due", add a short dated note at the top of "Recent notes", move notes older than ~3 weeks to `archive/memory-history-2026.md`. Record any new owner decisions in the relevant agent file too.
   - Commit and push everything (runs folder, drafts, reports, reviews, candidates, to-do, memory.md; `.claude/` files need `git add -f`).
8. **Final message in Chinese** (the owner's one report for the week, covering Wednesday and Saturday): scorecard line and top-10/top-3 changes; everything published (new articles, revisions, snippet tweaks) with URLs; anything the reviewer rejected and why (one line each); any SEO-harm warning; guides added; Reddit/TripAdvisor drafts waiting for the owner; things only the owner can do (e.g. scan the Xiaohongshu QR); the to-do link; URLs whose indexing was requested.

Scheduling: the desktop scheduled tasks `meetchengdu-weekly` (Saturday) and `meetchengdu-midweek` (Wednesday) start these runs. Don't create CronCreate jobs. If a run was missed, the owner can type `/weekly` or `/midweek`.
