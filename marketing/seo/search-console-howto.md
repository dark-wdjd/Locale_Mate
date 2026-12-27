# Search Console how-to (shared by the analyst and publisher agents)

Property `https://www.meetchengdu.com/`, opened in the owner's Chrome (Claude in Chrome tools). Start with `tabs_context_mcp`, work in a new tab, close it at the end.

## Reading tables
- Performance URL: `https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fwww.meetchengdu.com%2F&num_of_days=7&metrics=CLICKS%2CIMPRESSIONS%2CPOSITION&breakdown=query` (breakdown also `page`, `country`, `date`; `num_of_days=28` for the ranking counts; one page: `&page=!<encoded url>`; one day: `&start_date=YYYYMMDD&end_date=YYYYMMDD`).
- Wait ~4 s, then read rows with `javascript_tool`: `[...document.querySelectorAll('tr')].map(tr=>[...tr.querySelectorAll('td')].map(td=>td.innerText.trim()))`. Columns: query/page, clicks, impressions, CTR, position. The table shows every row (the pager text says how many, e.g. "1-10 of 180"; all rows are in the DOM).
- **Output filter:** results containing full URLs or `?`, `&`, `=` can be blocked. Strip `https://www.meetchengdu.com` and replace `[?&=]` with spaces before returning.
- Pages (indexing) report: `https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fwww.meetchengdu.com%2F`; click a reason row (find it by text) to list its URLs.
- Expected, not problems: "Alternate page with proper canonical tag" (parameter URLs) and "Page with redirect" for `/guides/chengdu-susan` and `/guides/jason-h` (intentional 301s from merged duplicates). Never click "Validate fix" for those.

## Requesting indexing (publisher only; about 10 a day for the whole property)
1. Load the overview `https://search.google.com/search-console?resource_id=https%3A%2F%2Fwww.meetchengdu.com%2F` (reload it before each new URL).
2. `find` "Inspect any URL combobox" → click that ref, type `x`, `cmd+a`, type the full URL, Enter, wait ~8 s, take a screenshot.
3. Click REQUEST INDEXING (about (1246,315) when the URL is not on Google, (1254,315) when it is; confirm on the screenshot first). Wait ~20 s for "Indexing requested", then Dismiss (about (974,428)).
4. Priority: new guide profiles, then new articles, then revised pages. If the quota message appears, stop and list the rest for the next run.
