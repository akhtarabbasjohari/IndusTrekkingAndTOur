# SEO completion batch — local implementation and external evidence

## What this batch changes
- Reuse fixed keyword metadata; retire only five exact observed legacy static-page titles (home, about, destinations, FAQ, journal), including matching legacy social titles. All other custom titles, descriptions, social metadata, canonicals and publication flags remain authoritative. No Supabase writes. A CMS editor can still set a new distinct title.
- Enrich existing mapped adventure fallback descriptions using the existing catalogue's geographic fields; no new geographic, near-me or itinerary pages. Existing regional explorer cards resolve to published canonical destinations or the existing category if unavailable. Snow Lake remains deferred.
- Produce a candidate keyword CSV for 43 scoped destinations and 18 fixed pages. This is an editorial map, not an assertion that every fixture is live. Reconcile with the runtime JSON's actual sitemap inventory. Search demand, organic ranking difficulty and ranking columns remain blank until evidence is supplied.
- Run a combined local HTML metadata, canonical, indexing eligibility, duplicate, itinerary anchor, linked route, redirect and potential orphan audit. Link discovery is limited to rendered HTML anchors from current sitemap pages; it does not exercise all interactive browser states or check external sites. Local X-Robots-Tag/robots restrictions are intentional. Length and H1 counts are editorial review notes, not Google ranking rules. No requests to private APIs. Reports are written to the OS temporary folder `indus-seo-completion` (override with `INDUS_SEO_REPORT_DIR`).
- Check Google configuration readiness without printing credentials or connecting to Google. The website already includes consent-aware GA4 tracking. Existing admin-side Google integrations are outside this website archive; do not duplicate them. Ownership verification, actual reporting, analytics event delivery and production crawling remain external tasks.

## Public competitor content evidence (December 2026 research sample)
These are observed public pages, not measured Google rank positions, traffic estimates or verified commercial arrangements for Indus. Use the content themes only, never copy itinerary promises.
- K2 Base Camp / Baltoro / Concordia: https://k2adventure.com.pk/k2-base-camp-trek-karakoram/ includes a detailed route and itinerary; https://www.realadventurepakistan.com/k2-base-camp-trek-itinerary/ focuses on daily stages.
- Hunza and Skardu / northern Pakistan: https://www.adventuretouristik.com/public/news/northern-pakistan-travel-guide-itinerary-hunza-skardu describes regional route planning; https://www.thetrekkerspakistan.com/blog/hunza-and-skardu-8-day-itinerary targets combined-trip itinerary intent.
- Nangma Valley / Khaplu / Baltistan: https://www.karakoramexpeditions.com/treks/nangma-valley uses itinerary and named geographic context; https://www.exploria.pk/tour/nangma-valley-trek/ describes northern Pakistan trekking and route stages.

## External keyword and Google validation (no paid subscriptions required)
1. Use the generated CSV in Google Keyword Planner (account access required), selecting location and language per market. Record date range and average monthly searches, or leave unavailable. Advertiser competition is NOT organic ranking difficulty. Organic ranking difficulty is a third-party estimate, not a Google metric; do not invent a score. Record observed search-result URLs and search locale/date in the CSV separately from estimates. Avoid automated Google result scraping.
2. After domain ownership verification and launch, Search Console Performance > Search results > Web: export Queries, Pages and Countries; compare 28-day periods, with an itinerary query filter (`(?i)itinerary|day.by.day|trekking route|trek duration`). Use actual impressions, clicks and average position to prioritize updates. Search Console does not report all queries and average position is not a guaranteed rank. Review query-to-page overlap before creating any new pages.
3. Use the existing admin integration and GA4 property, confirm consent and successful enquiry events using the actual live site and Google DebugView/Realtime. Do not use local traffic as production conversion evidence. Verify property ownership and Google API permissions before reporting. Do not upload credentials into source files or console output.
4. After deployment only: verify preferred HTTPS origin, production approval, robots, sitemap, canonical links and URL Inspection. Submit sitemap in the verified property. Do not enable crawling from this local batch. Check the existing CMS editorial overrides in the final report; titles outside the known legacy defaults are intentionally preserved. Review company details and legal drafts through the admin before publication.

Official references:
- https://developers.google.com/search/docs/appearance/title-link
- https://developers.google.com/search/docs/appearance/snippet
- https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- https://developers.google.com/search/docs/essentials/spam-policies
- https://support.google.com/google-ads/answer/3022575
- https://support.google.com/webmasters/answer/10268906
