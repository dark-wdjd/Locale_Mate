# MeetChengdu (www.meetchengdu.com)

A free English-language Chengdu travel site with a directory of English-speaking local guides, compiled from the guides' own public posts. Long-term goal: a two-sided marketplace. Phase 1 (now) is all about English search traffic.

**Start every session by reading `memory.md`** (latest state, decisions, content change log). The owner reads Chinese: talk to them in Chinese and keep all site content in English. They post everything themselves and spend their own time on Reddit.

## Routines
- `/weekly` (Saturday, `.claude/commands/weekly.md`) and `/midweek` (Wednesday, `.claude/commands/midweek.md`) run on the desktop app's scheduled tasks (`meetchengdu-weekly`, `meetchengdu-midweek`). Don't create CronCreate jobs for them.
- To-do page for the owner: https://claude.ai/artifact/PFiX2JkaNhbtviZb6FzHbv (built from `marketing/todo-data/*.json` with `marketing/tools/build_weekly_todo.py`).
- Weekly reports: `marketing/reports/`. Article sources: `marketing/drafts/`. Reddit plan: `marketing/reddit/plan.md`. Guide candidates: `marketing/guide-candidates.md`.

## Rules that matter most
- **SEO safety beats every quota.** Content goes live without approval (owner, 2026-12-24), so nothing may hurt Google: one page per search intent (`marketing/tools/check_overlap.py` before every new article), no scaled or padded content, facts sourced and dated, never change URLs, the same page edited at most once every 3–4 weeks. Details are in the "SEO safety first" section of weekly.md.
- **Forum drafts (Reddit, TripAdvisor):** short and casual, one person talking, built on the owner's real experience; never invent experiences. No links in TripAdvisor replies. Reddit: never r/Chengdu (banned), no alt accounts, no links in other subs until mid-January 2027, never crosspost our own posts. Drafts go in code blocks.
- **Guides:** only people who publicly advertise English guiding in Chengdu/Sichuan, self-published info only, at most 2 sources, no duplicates. We never message guides; the owner runs the guide pilot (`marketing/outreach/guide-pilot.md`).
- Never log in to Xiaohongshu or Qwoted; stop at captchas and security checks. Qwoted and link building are stopped; Pinterest is paused.
- Keep the owner's email and other personal details private.

## Tech
React + Vite frontend, Express + tRPC backend with server-rendered SEO (`server/_core/seo.ts`), Drizzle on TiDB Cloud, hosted on Render (free plan; UptimeRobot keeps it awake; never add a second free service). Pushing to `main` auto-deploys.
- Content source of truth: `scripts/seed-data.json` → `export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh" && nvm use 20`, then `node --env-file=.env.production scripts/seed-content.mjs`.
- After anything goes live: request indexing in Search Console (Chrome) and run `node scripts/indexnow.mjs <urls>`.
- Images live in `client/public/images` and `client/public/guide_profile`; push images before seeding content that uses them.
