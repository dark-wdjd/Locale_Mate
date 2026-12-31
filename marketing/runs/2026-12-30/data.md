# Data 2026-12-30 (Wednesday, light run)

Source: Search Console, web search, 28 days (chart range 2-29 Dec 2026; "last update 2.5 hours ago" when read). Totals: 59 clicks, 3.16K impressions, CTR 1.9%, average position 9.8. Query table: 164 rows. Pages report last update 27 Dec. Read-only; nothing changed or requested.

Most impressions have no visible query (anonymised), so query rows add up to far less than page totals. Days since edit are counted to 30 Dec (dates from change-log.md).

## Verdict for the writer
No strong snippet or revision candidate is both outside the 3-4-week window and backed by real volume. The pages with the most to gain were edited on 12-12 to 12-28.

## A. Snippet-tweak candidates (positions 1-10, few or no clicks)
Figures are impressions / clicks / CTR / position.

| Priority | Page (last edit) | Page, 28d | Queries, 28d | Current title / note |
|---|---|---|---|---|
| Flag: 25 days | /blog/best-time-to-visit-chengdu-panda-base (12-05) | 1,046 / 10 / 1.0% / 5.4 | "best time to visit chengdu panda base" 14/0/0%/6.0; "best time to see pandas in chengdu" 6/0/0%/6.0; "best time to visit panda base chengdu" 6/0/0%/7.2; "best month to visit chengdu" 4/0/0%/1.8 | "Best Time to See Pandas in Chengdu: Oct-Nov (Month by Month)". CTR was 0.3% at baseline (to 12-03), so the last change may still be working. Reviewer to judge; analyst suggests leaving it. |
| Small: 32 days | /guides/amber-zhao (added 11-28) | 16 / 0 / 0% / 3.8 | "amber zhao" 5/0/0%/4.4 (page assumed from the name) | "Amber Zhao – English Guide in Chengdu & Chongqing"; meta description is cut off with an ellipsis. Low volume, name search. |
| Borderline: no edit logged | /guides | 58 / 1 / 1.7% / 9.9 | "chengdu tour guide" 7/0/0%/21.3 on this page (position is outside 1-10) | Title "Chengdu guide directory" has neither "English-speaking" nor "tour guide". The best title-only change available. |

Not worth a change now: home (94 / 1 / 1.1% / 6.0; visible queries are mainly the brand "meet chengdu" 19/0/0%/10.0, plus "chengdu local guide" 2/0/0%/9.5); /guides/topic/city-tours (78 / 5 / 6.4% / 7.9, CTR already good); /blog/english-speaking-guide-chengdu-cost (81 / 3 / 3.7% / 8.8, fine; last edit 11-28).
Guide and topic pages with no visible queries read: /guides/xiaoyu 15/0/0%/6.1 and /guides/jenny 9/0/0%/6.3 (queries not opened), /guides/topic/pandas 11/0/0%/5.2 (queries not opened).

Excluded (edited too recently): /blog/chengdu-chinese-new-year (12-26): "chengdu new years eve" 16/0/0%/3.9, page 195 / 12 / 6.2% / 4.7. Keep this query for its planned mid/late-January update. /blog/sanxingdui-from-chengdu (12-19): "sanxingdui tickets" 10/0/0%/1.8, page 309 / 1 / 0.3% / 9.2. /blog/chengdu-to-chongqing-day-trip (12-26): page 279 / 2 / 0.7% / 11.0.

## B. Revision candidates (positions 4-20 with impressions)

| Page (last edit) | Queries (impressions / position) | Status |
|---|---|---|
| /blog/best-time-to-visit-chengdu-panda-base (12-05, 25 days) | "chengdu research base of giant panda breeding weather" 12/10.1; "when are pandas most active" 7/11.4 | Flag: 25 days. "When are pandas most active" is the clearest content angle (check what the page already says). |
| /blog/leshan-giant-buddha-day-trip (published 12-05, 25 days) | "leshan giant buddha day trip" 2/9.5; "leshan train station to giant buddha" 2/9.5; "de chengdu a leshan" 2/12.5; deeper: "chengdu to leshan" 2/44.0, "chengdu to leshan train" 2/50.5, "how to get to leshan from chengdu" 2/54.5. Page 110 / 1 / 0.9% / 19.3 | Flag: 25 days. Next revision candidate per memory.md; wait for about 01-02 or later. |
| /guides and /guides/topic/city-tours (no edit logged; topic page created 11-28, one tag removed from Nick 12-30) | "chengdu tour guide": /guides 7/21.3, city-tours 2/19.5 | Eligible. Just outside 4-20 on /guides. |
| /blog/english-speaking-guide-chengdu-cost (11-28) | "chengdu tourism best price" 4/16.8 | Eligible, too weak to act on. |

Excluded until their window opens: getting-around-chengdu (12-26): "chengdu transport" 10/17.5, "getting around chengdu" 9/18.0. chongqing day trip (12-26): "chengdu to chongqing" 15/19.7, "chengdu to chongqing high speed train" 2/10.5. chengdu-panda-base-guide (12-12): "how to navigate panda" 3/8.7. dujiangyan-qingcheng (12-12): "dujiangyan day trip from chengdu" 1/12.0.

## C. Topic gaps (positions 20-80, no page answering exactly)
No clear gap with volume.

| Queries (impressions / position) | Shows on | Note |
|---|---|---|
| "chengdu trip planner" 15/47.9; "put together an itinerary" 1/46.0; "chengdu itinerary 5 days" 1/60.0; "5 days 4 night trip" 1/39.0 | "trip planner" on travel guide; the other three on Sanxingdui | The only possible gap: a 4-5 day itinerary. Overlap risk with chengdu-travel-guide (has a 3-day itinerary since 12-19) and first-48-hours. Run check_overlap.py first; skip if it flags. |
| "chengdu visitor guide" 18/68.1; "travel to chengdu" 7/56.0; "chengdu" 8/45.9 | travel guide | Same intent as the travel guide. Not a gap. |
| "chengdu panda base" 4/37.5; "chengdu panda base guide" 3/30.3; "...breeding opening hours" 2/50.5; "west gate" 1/58.0; "south gate" 1/73.0 | panda base guide | Already targeted. Not a gap. |

Per memory.md, no separate Chengdu-Chongqing train or Tianfu airport article.

## D. Indexing
- **No new problems.** 77 indexed, 12 not indexed (Pages report, 27 Dec): 10 "Alternate page with proper canonical tag" (all /claim or /guides?tag= parameter URLs, expected) and 2 "Page with redirect" (the intentional 301s). "Discovered - currently not indexed", "Crawled - currently not indexed" and "Duplicate" are all 0. No 404 reason listed.
- getting-around-chengdu: the "Discovered - currently not indexed" problem has cleared (count 0; page has 89 impressions, 1 click, position 11.6 in 28 days). The 01-02 check can be closed.
- Live sitemap: 76 URLs. Pages checked with curl returned 200.

## Limits of this read
- Some Chrome calls timed out or disconnected and were retried.
- Page-level query rows were opened only for the main candidates. chengdu-in-winter and teahouses-mahjong returned no query rows (both excluded anyway).
- Harm check, scorecard, broken-link check and site analytics are Saturday items and were not run.
