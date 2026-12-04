# panacheeza — client memory

Read before any work for this client. Append (dated) after every change. Rules here outrank general skills where they conflict, except Fluid's SOP fundamentals.

## Preferences (standing rules)
<!-- - 2026-01-01 · design · "…" (source: who/where) → rule -->

## Design log (every change, newest last)
<!-- - 2026-01-01 · <email> v2 · asked: … · changed: … · file: designs/<email>/ -->

## Facts & decisions
<!-- - 2026-01-01 · verified/decided: … (source) -->

- 2026-11-26 · onboarding done: brand book v1 (draft), research/onboarding-doc.md, strategy/2026-11-26-month-1-plan.md (Dec 2026), strategy/flow-plan.md. Guidelines doc stored in client library.
- 2026-11-26 · verified: dairy-free parmesan-style, 5 ingredients (organic cashews, nutritional yeast, garlic powder, Himalayan pink salt, vinegar powder), vegan/soy-free/GF, contains cashews, shelf-stable 18 mo unopened (FAQ). Founder Janessa Steenberg; contact Ryan Steenberg (ryan@panacheeza.com). Replenishable CPG. (site, brief)
- 2026-11-26 · max discount 15%. Lead with Original; Truffle + Hot & Spicy as upsells. Client wants to grow subscribe & save. Main blocker: awareness/trial. (brief)
- 2026-11-26 · data: 90d $59,482 / 1,653 orders / AOV $35.98; median order $29.99; repeat 20.4%; median 2nd order 106 days (p25 61); 64% reorder same product. Top first orders: Original shaker, 1 lb bag, Tasting Trio. (Klaviyo order events)
- 2026-11-26 · Klaviyo 60d: Welcome $2,255 ($0.67 RPR), Abandoned Checkout $0.88 RPR, Post Purchase $0.07 RPR (biggest gap), Winback no revenue. Free-bag offer beat $40→$20 credit ~3x per recipient. Quick recipes > long recipes. Engaged audience ~8.5k (60% opens), full list ~15k (33%). Existing codes: WELCOME10, WELCOME15, MYSTERY, BUNDLE15, CHEEZA10.
- 2026-11-26 · master-sheet segments not found in Klaviyo; build once drafts are allowed. Reporting sync failed; Shopify not connected.
- 2026-11-26 · proposed sender persona: Sofia from Panacheeza (founder notes from Janessa). Not approved yet.
- 2026-11-27 · Meelad approved "FC | Free Shaker With Any Bulk Bundle" + Approve & build. Fixed the build blockers: added SUBJECT/PREVIEW (pick) lines to the copy, fixed the README copy path, and wrapped the SVG wave dividers in divs because the slicer can't handle bare SVGs. Klaviyo push refused: Klaviyo is read-only for Fluid (klaviyo_write = none), so an admin has to allow drafts before it's built.
- 2026-11-27 · built Dec 10 "FC | Free Shaker With Any Bulk Bundle" (copy/2026-12-10-free-shaker-bulk-bundle.md, designs/2026-12-10-free-shaker-bulk-bundle/), QC passed, published for review (Meelad asked in Slack). Offer still a proposal; "one free shaker per order" must match Shopify setup. Logo is a script stand-in. Layout: red offer card over holiday counter scene → notepad list → receipt → steps → free flavors → bundles → review + deadline.
- 2026-11-27 · Meelad asked for the updated onboarding: added §7 (design style + pop-up style choices, lean Balanced / Plinko or Pick 3) to the onboarding doc, Alia pop-up styles + prize ladder (≤15%) to the flow plan, rewrote the month-1 plan in calendar format and published all three. Style test (3 welcome styles) and pop-up style page not generated yet: /fluid style-options and /fluid popups.
- 2026-11-30 · weekly report Nov 23–29: email $2,359 / 56 orders / 6 sends (47% of $4,993 store). Thanksgiving recipe send $706; S&S resend with new subject "More Flavor, 20% Less" $503 vs $26 original. (strategy/reports/2026-11-23-to-2026-11-29.md)
- 2026-12-01 · Meelad asked for the onboarding as just the onboarding doc + campaign calendar (no flow plan in the handover). Republished both; Dec calendar still needs client approval.
- 2026-12-01 · Meelad asked again for only the onboarding doc + month 1 plan; shared the doc link and the month 1 plan as a calendar page.
- 2026-12-01 · Meelad asked for "Holiday Gift With Purchase" + "Reviews From People Who Gave Up Dairy". Gift email was already built and approved (Dec 10), so I re-shared that link. Built the Dec 15 reviews email (copy/2026-12-15-reviews-gave-up-dairy.md, designs/2026-12-15-reviews-gave-up-dairy/), QC passed after 2 rounds: QC wants the hero to say what Panacheeza is, every button on the Original, and short review quotes only. Layout: dark pasta hero → 4 photo + floating review cards → red 5-ingredients block.
- 2026-12-01 · found: 1 lb bag label lists "Raw Cashews" and "Apple Cider Vinegar", not organic cashews / vinegar powder as on the site. Reviews email says "cashews… vinegar" until this is confirmed.
- 2026-12-01 · Meelad asked again to build the gift-with-purchase email in Klaviyo. Push refused: Klaviyo is still read-only, so an admin has to allow drafts.
- 2026-12-01 · third push attempt for the gift-with-purchase email, still refused (Klaviyo read-only).
- 2026-12-01 · Meelad's comments on the Dec 15 reviews email: headline → "Gave Up Dairy? Don't Give Up the Parmesan."; review photos put in padded rounded boxes showing the whole image (cards below, not over them), applied to all 4. Republished, QC passed. Rule: photos go in padded frames that show the whole image, with nothing covering them.
- 2026-12-01 · fourth push attempt for the gift-with-purchase email, still refused (Klaviyo read-only, no admin change yet).
- 2026-12-01 · Meelad approved + Approve & build on Dec 15 reviews email. Created FC | Engaged 90 (YtqfkR) and FC | Placed Order 14d (TxT8Kf) segments in Klaviyo, then pushed the draft campaign "FC | "Best Dairy Free Cheese Ever"" (Engaged 90, excl. Placed Order 14d). Klaviyo drafts now work.
- 2026-12-01 · pushed the gift-with-purchase email to Klaviyo as draft "FC | Free Shaker With Any Bulk Bundle": Newsletter, excluding FC | Placed Order 7d (WDyBJd, built today), B2B Contacts and FS Outreach. Note: in Klaviyo the hero FREE sticker links to the 3 lb bundle, not the Truffle page. The offer is still a Shopify setup item (auto-applied free shaker, one per order).
- 2026-12-01 · Meelad asked for the December campaign strategy: wrote strategy/2026-12-01-december-campaign-strategy.md (Dec 2–31, 13 emails + 5 SMS, evidence Sep–Nov + 4 angles: Dairy-Free Gift, Refill the Shaker, Quick Holiday Uses, Proof and Story). Moved Save Your Shaker to Dec 2, added Dec 31 subscribe & save send (from the "More Flavor, 20% Less" resend win). Published as a calendar; needs client approval.
- 2026-12-03 · Meelad: New Year sale 15% off sitewide Tue Dec 29 – Sat Jan 2. Removed Janessa's Spoonful (Dec 5), Reviews email (Dec 15; its Klaviyo draft must not be scheduled) and 5 Ingredients (Dec 29). Added Dec 29 launch (email + SMS, full list), Dec 30 reminder, Dec 31 best-sellers reminder (Original shaker, 1 lb bag, Tasting Trio). Proposed code NEWYEAR15 (not created yet). RESTOCK10 now ends Mon Dec 28; Dec 31 subscribe & save send moved to January. Calendar republished, needs client approval.
- 2026-12-03 · win shared: Cyber Monday "Last Chance to Subscribe & Save" $883 / 22 orders, top campaign of last 14 days (~2x the $433 avg of 8 sends, Nov 19–Dec 3, data synced Dec 2). Next: use the subscribe & save "last chance" angle in the January S&S send.
- 2026-12-03 · Meelad clicked Approve & build on the Dec 3 calendar send "Crispy Parmesan Brussels Sprouts". Built copy (copy/2026-12-03-crispy-parmesan-brussels-sprouts.md) and design (designs/2026-12-03-crispy-parmesan-brussels-sprouts/), QC passed on round 4, published for review, Design link added to the calendar. QC made me cut the brief's Truffle upsell (pulls clicks off the Original) and put the dish name in the headline ("Crispy Parmesan Brussels Sprouts in 15 Minutes"; "The side everyone asks about" stays as the subject). Rule: recipe emails name the dish in the headline and keep every element on the one product. Layout: dark skillet hero with rounded bottom → outlined checklist card → curved cream steps panel → red review close. Not in Klaviyo yet; sends as "Panacheeza" until Sofia is approved.
- 2026-12-04 · Meelad's comments on "FC | 15-Minute Holiday Side": "Brussel" (no S) everywhere, oven 400°F, his steps (bowl mix with oil/salt/pepper → once blended add Panacheeza → bake center of oven 25–30 min until golden and crisp), lemon removed, pepper added, cream behind the red close block's corners. Headline/preview changed from "15 Minutes" to "4 Easy Steps / 5 minutes of prep" to match the bake time. QC made the top button "Get Panacheeza Original · $13.99". Republished, QC passed. Rule: Meelad spells it "Brussel sprouts"; use his recipe wording as written.
- 2026-12-04 · Meelad approved + Approve & build on "FC | 15-Minute Holiday Side". Pushed to Klaviyo as draft campaign "FC | 15-Minute Holiday Side" to FC | Engaged 90 (YtqfkR), no excludes. The first push didn't match the copy file's audience line, so I passed it explicitly. The planned Thu Dec 3 send date has passed, so it needs a new date.
- 2026-11-26 · brand book fonts (Playfair Display / Lato / script accent) and colours are proposed from packaging; confirm from their Drive assets.

## Open questions
- Okay to start December with the BFCM plan ending Nov 30? Which BFCM offer runs through Cyber Monday (15% sitewide on site vs $40→$20 credit in Klaviyo)?
- Subscribe & save: discount % and which products?
- Christmas ship-by date.
- Approve Dec 10 gift-with-purchase (free shaker with 3 lb bundle) or 15% instead; RESTOCK10.
- Approve offer ladder + new codes (BROWSE10, NEXT10, COMEBACK15); mystery teaser without "up to 30%".
- Approve "Sofia from Panacheeza".
- Okendo review export (CSV) to finish the customer-words bank.
- Shelf life wording: "over a year" (brief) vs 18 months (FAQ); "vinegar powder" vs "apple cider vinegar".
- Logo files and fonts from the Drive assets folder.
- 3 lb Hot & Spicy bundle uses a Truffle URL handle; are Pantry Basics / Family Meal Maker / Signature Pantry Bundle live?

## Assets
<!-- - brand/assets/<file> — what it is, how it was made -->

Email platform: Klaviyo
Website: https://www.panacheeza.com
