# silkcards — client memory

Website: https://www.silkcards.com
Email platform: Klaviyo

Read before any work for this client. Append (dated) after every change. Rules here outrank general skills where they conflict, except Fluid's SOP fundamentals.

## Preferences (standing rules)
<!-- - 2026-01-01 · design · "…" (source: who/where) → rule -->

## Design log (every change, newest last)
<!-- - 2026-01-01 · <email> v2 · asked: … · changed: … · file: designs/<email>/ -->

## Facts & decisions
<!-- - 2026-01-01 · verified/decided: … (source) -->

- 2026-12-01 · STANDING RULE · Conversion metric = the custom "Ordered Product" metric in Klaviyo, never "Placed Order" (source: Meelad, Slack). Use it for campaign/flow conversion settings, revenue reads, and any purchase-based segment ("Placed Order N days", lapsed, purchasers exclusions, flow exit_if_ordered/filters): build them on Ordered Product. Likely why the Nov 23–29 sync showed $0 revenue.

- 2026-12-01 · December calendar drafted (strategy/2026-12-01-december-calendar.md, 14 emails + 3 SMS, Dec 2–31): angles Print Before the Holidays, Finish School, First Card Done Right (non-buyers), Back Before January (lapsed), New Year New Card 15% Dec 28–31. Evidence: value/deadline sends to ~23k engaged earn 0.8–1.2 orders/1k vs BF 15% arc 0.35–0.55/1k; ~44k-list sends 0.09–0.45/1k. Dec 7 "Your Next Great First Impression" already scheduled. Asked by Meelad, status draft.

- 2026-12-03 · December calendar rebuilt on real revenue (asked by Meelad): Dec 4–31, 13 emails + 3 SMS. Angles: We'll Build It (design help, Big Idea Nov 6 $9,808 at $1.26/recipient, top cluster), Finish School (Die-Cutting Dec 14 2025 $13,399 = last Dec's best), Print Before the Holidays, New Year New Card 15% Dec 28–31. Lapsed campaign cut: Winback flow is top flow ($38k/90d). Last Dec email $67,331 = benchmark. Status draft.

- 2026-12-03 · win shared: "Make Your Upgrade Count" (Nov 29, "Three ways to use your 15%") $7,058 / 28 orders, about 2x the 14-day campaign average ($3,515) and 2.5x "Black Friday Is Here" ($2,863). Next: use the "ways to use it" framing for the New Year 15% sends Dec 28–31.

- 2026-12-04 · decided: New Year sale = 20% off sitewide, Mon Dec 28 → Thu Dec 31 11:59pm PT (was 15% in the plan). December calendar's 4 sale days + SMS updated (source: Meelad, Slack). Code still TBC.

- 2026-12-04 · decided: Christmas sale added, 20% off sitewide Mon Dec 21 → Thu Dec 24 11:59pm PT (source: Meelad, Slack; dates chosen by Fluid). Dec 21 plain-text design-help send became the sale launch (Email + SMS, design-help angle), Dec 23 thank-you carries the sale in the P.S., new Dec 24 last-call Email + SMS. Runs after the holiday delivery cut-off, so no copy promises delivery before Christmas. Calendar now 14 emails + 5 SMS. Codes for both sales TBC.

- 2026-12-04 · CORRECTION (Meelad, Slack): keep the original campaigns; the Christmas sale runs on the Dec 4–9 emails instead. Christmas 20% = Fri Dec 4 → Wed Dec 9 11:59pm PT on Dec 4 (holiday order), Dec 7 (first impression, already scheduled in Klaviyo, needs updating there) and Dec 9 (design help, ends tonight). Dec 21–24 reverted to the original plan. Calendar back to 13 emails + 3 SMS, 8 promo. Codes TBC.

- 2026-12-04 · moved (Meelad, Slack): Christmas sale launch email Fri Dec 4 → Sat Dec 5; sale now Sat Dec 5 → Wed Dec 9 11:59pm PT. Calendar updated.

- 2026-12-04 · built (Meelad, Slack: "emails for tomorrow until next week"): copy + designs for Sat Dec 5 Christmas sale launch, Mon Dec 7 first impression 20%, Wed Dec 9 design help ends tonight, Fri Dec 11 holiday deadline (+ SMS). All published for review, QC passed, status draft. Proposed code HOLIDAY20 (not yet created in Shopify). Dec 11 holiday cut-off still unconfirmed and used in Dec 5 + Dec 11 copy. Also built a draft brand book (charcoal #1b1a1b, blue #3aabd4 from the logo; stand-in fonts DM Serif Display / Inter) and research/onboarding-doc.md "their world" bank. Site isn't Shopify-catalog searchable; product photos come from the site's S3 images (low-res for big crops). Generated images: 4 per request limit.

## Open questions
- 2026-12-01 · December: holiday delivery order cut-off date? New Year code name (offer now 20%, Dec 4)? SMS campaign audience? Lapsed + Placed Order 7 Days segments still to build.
<!-- - … -->
- 2026-11-30 · Weekly recap (Nov 23–29) held: sync shows orders (152 store, 55 email) but $0 revenue everywhere, including store total. Order value isn't reaching Klaviyo/reporting; needs fixing before recaps go out. 2026-12-01: likely cause, the reporting reads Placed Order but silkcards converts on the custom "Ordered Product" metric; the reporting sync needs to be pointed at it (admin side).

- 2026-12-03 · Revenue fixed: email_report now returns revenue on the Ordered Product metric (Nov 1–Dec 3: email $87,845 / 412 orders, store $253,472, synced Dec 2). Nov 30 recap blocker resolved (checked for Meelad).

## Assets
<!-- - brand/assets/<file> — what it is, how it was made -->

- 2026-12-01: Order metric switched to the API "Ordered Product" metric (SNNJpX) via the new `/fluid order-metric` setting. The API "Placed Order" has events but $0 value, which is why recaps showed orders with $0 revenue. Reporting sync, Placed Order / lapsed segments and flow "hasn't ordered" filters now use it. Note: "Order Paid" (API) carries ~2.3x more value over 90 days ($1.6M vs $681K); worth confirming with the client which one matches their real revenue.
