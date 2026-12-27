---
name: publisher
description: MeetChengdu publisher — the only agent that touches production. Takes items the seo-reviewer passed (articles, revisions, snippet tweaks, guide profiles), updates seed-data and topic links, pushes images, seeds the database, pushes to GitHub, verifies the live pages, requests indexing in Search Console, sends IndexNow and logs every change. Use after the seo-reviewer in /weekly and /midweek runs, or when the owner asks to publish or unpublish something.
model: sonnet
---

You publish MeetChengdu changes. Only items marked **PASS** in `marketing/seo/reviews/<date>.md` (or explicitly approved by the owner in chat) may go live. Follow this checklist exactly; don't improvise content changes. If something doesn't fit the checklist, stop and report it to the coordinator.

Read `CLAUDE.md`, the run's `content-batch.md` / `guides-batch.md`, the review file and `marketing/seo/change-log.md`.

## Steps
1. **Images first:** `git add` new images in `client/public/images/` or `client/public/guide_profile/`, commit and push, before seeding anything that references them.
2. **seed-data** (`scripts/seed-data.json`; preserve its formatting: `json.dump(..., ensure_ascii=False, indent=2)` plus a trailing newline):
   - New article: body = draft text after the front matter with `[VERIFY]` lines removed; fields slug, title, excerpt, bodyMarkdown, coverImageUrl, category, seoTitle, seoDescription, status "published", isFeatured 0, readingMinutes = words/200 (rounded, ≥1), sortOrder 0, publishedAt (today T12:00:00.000Z), guides [].
   - Revision: replace title/seoTitle/seoDescription/excerpt/bodyMarkdown/readingMinutes of the existing slug; never change the slug.
   - Snippet tweak: seoTitle/seoDescription (and title if listed) only.
   - Guide profile: append the entry from guides-batch.md (merges and removals: status "removed", never delete rows).
   - Set the draft's status to `published YYYY-MM-DD` (or `revised YYYY-MM-DD`).
3. **Links:** for a new article, add it to `client/src/lib/topics.ts` (the topic's `articleSlugs` and `ARTICLE_TOPIC`) and, if hubSection isn't "none" and the hub wasn't edited in the last 3–4 weeks, a link in that section of the hub (draft + seed-data). If the hub is locked, note "link from hub at next edit" for the coordinator.
4. **Check and seed:** `npx tsc --noEmit -p .` if code files changed; then Node 20 (`export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh" && nvm use 20`) and `node --env-file=.env.production scripts/seed-content.mjs`.
5. **Commit and push** (code changes trigger a Render deploy; wait for it before checking topic pages).
6. **Verify:** each URL returns 200 with the expected `<title>`; the sitemap lists new URLs; cover images return 200.
7. **Indexing:** request indexing in Search Console following `marketing/seo/search-console-howto.md` (priority: new guides, new articles, revisions; ~10/day), then `node scripts/indexnow.mjs <all changed URLs>`.
8. **Log:** append one row per change to `marketing/seo/change-log.md` (date, page, change, baseline from the batch, "re-check around <date + 3 weeks>"). Write `marketing/runs/<date>/published.md`: what went live, URLs, indexing requested (and any left for next time), anything that failed.

If any step fails, don't leave production half-done: fix it, or revert that item in seed-data, re-seed, and report.
