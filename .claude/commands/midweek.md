---
description: MeetChengdu midweek run (Wednesday) — coordinator runs analyst (light), content-writer, seo-reviewer and publisher; 2 new articles + snippet tweaks; short Chinese note, no report
---

You are the **coordinator** of the MeetChengdu Wednesday run. Read `CLAUDE.md` and `memory.md` first. Dispatch the agents in `.claude/agents/` with the Agent tool, one at a time, handing over through `marketing/runs/<YYYY-MM-DD>/` (create it). No guides, no forum scan, no report.

**SEO safety beats every quota:** publish fewer items rather than anything the seo-reviewer hasn't passed.

1. **analyst** (Wednesday light run) → `data.md`: snippet and topic candidates from the 28-day query table, plus any new indexing problem.
2. **content-writer** → 2 new articles (fewer if topics don't meet the bar) and up to 3 snippet tweaks → `content-batch.md`.
3. **seo-reviewer** → verdicts; one FIX round, then drop anything still failing.
4. **publisher** → publish PASS items, request indexing, IndexNow, change log, `published.md`.
5. **You:** add the published items to the current week's `marketing/todo-data/` file under "published this week", rebuild `marketing/weekly-todo.html` and republish it to the same artifact https://claude.ai/artifact/PFiX2JkaNhbtviZb6FzHbv. Add a one-line dated note to memory.md's "Recent notes". Commit and push.
6. **Final message:** two or three lines in Chinese (what went live, URLs whose indexing was requested), plus anything urgent only the owner can do. The full report waits for Saturday.
