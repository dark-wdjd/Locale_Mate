# Published 2026-12-30

## Nick: "City classics" tag removed (guide's request; PASS in marketing/seo/reviews/2026-12-30.md)
- Live: https://www.meetchengdu.com/guides/nick
- Changed: `city-classics` removed from tags, lastVerifiedAt set to 2026-12-30. No text, title or URL change.
- Checked live: profile returns 200, shows "Claimed", no "City classics" tag; Nick is no longer on /guides/topic/city-tours (200, 39 profile links) and is still on /guides (200).
- Indexing: Search Console and IndexNow skipped (no text change; indexing requested 2026-12-29).
- Note: the first seed run stalled while the Mac was sleeping; it was stopped and re-run with `caffeinate`, and the second run completed (53 guides, 9 tags, 19 articles).

# Published 2026-12-31 (Wednesday content batch)

All three PASS in marketing/seo/reviews/2026-12-30.md.

## New: panda volunteering
- Live: https://www.meetchengdu.com/blog/panda-volunteer-chengdu
- Topic: pandas. Cover: /images/wolong-panda-2007.webp.

## New: Chengdu museums
- Live: https://www.meetchengdu.com/blog/chengdu-museums
- Topic: city-tours. Images: /images/chengdu-museum-exterior.webp (cover), /images/chengdu-museum-stone-rhino.webp (inline).

## Correction: panda best-time page
- Live: https://www.meetchengdu.com/blog/best-time-to-visit-chengdu-panda-base
- 2027 holiday "5 to 12" changed to "5 to 13 February"; holiday source line replaced with the State Council page. Nothing else changed. No other edit before about 2027-01-20.

## Checked live
- All three pages return 200 with the expected titles; the corrected dates show; both new URLs are in the sitemap; the three images return 200; the pandas and city-tours topic pages link to the new articles.

## Indexing
- Search Console: "Indexing requested" confirmed for all three URLs. Nothing left over.
- IndexNow: HTTP 200 for 3 URLs.

## Left to do
- Both new articles: link from hub at next edit (hub locked until about 2027-01-09; Panda Base bullet and Du Fu/Wuhou bullet under "What to see in Chengdu").

## Problems
- The first seed run stopped partway with a database read timeout (ETIMEDOUT); a full re-run completed (53 guides, 9 tags, 21 articles).
- The Mac kept dropping into maintenance sleep despite `caffeinate -i`, which slowed commands and cut off one Chrome call. `caffeinate -is` was used for the indexing step.
