# Phase 7 — global English website

Retain one English version, existing `lang="en"`, canonical destination URLs, and existing schema `inLanguage: en`. No country redirects, alternate language tags, translated duplicates or new domains. Existing CMS metadata and visibility rules remain authoritative. Snow Lake remains deferred. Image SEO and performance are deferred.

## International search intent (candidate terminology, not measured demand)
- UK, Australia: trekking holidays, guided trekking trips, Karakoram trekking.
- USA, Canada: Pakistan hiking tours, adventure travel, K2 trekking itinerary.
- Germany, France, Italy, Switzerland, Austria: English-language Karakoram climbing and mountaineering queries; do not infer local-language demand.
- Other markets: explore actual queries before committing to translations or regional pages.
- Maintain the existing distinct trip keyword map; include Pakistan naturally in itinerary descriptions. No keyword stuffing or country pages.

## Existing customer journey
The existing trip enquiry form accepts USD, PKR, EUR, GBP and AED as budget preferences, not verified payment currencies. Contact and footer phone links depend on CMS configuration. Do not invent or change phone, payment methods, guide languages, prices, flights, licensing or insurance arrangements. The shared destination FAQs now direct travellers to existing visa, permit and transport resources and request written clarification of currency, logistics and inclusions. Verify actual arrangements and current official travel guidance before publishing claims. Social sharing uses the existing Open Graph resolver; do not force an artificial regional locale. Verify CMS social previews and company contact values during launch.

## Search Console reporting preparation (Phase 8 integration remains separate)
After ownership verification, open Performance > Search results > Web. Compare the last 28 days with the preceding 28 days and export Countries, Queries and Pages. Filter each priority country separately; for itinerary intent use query regex `(?i)itinerary|day.by.day|trekking route|trek duration`. Group pages by `/destinations/` and travel guides by `/travel-essentials/`. Track clicks, impressions, CTR and average position; compare organic enquiry conversions in existing GA4. Do not equate country of search with nationality or assume Search Console provides all queries. No API credentials, dashboard duplication or paid subscriptions needed. Live verification and reporting remain pending.

Official guidance:
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://support.google.com/webmasters/answer/10268906
- https://support.google.com/webmasters/answer/12919797
