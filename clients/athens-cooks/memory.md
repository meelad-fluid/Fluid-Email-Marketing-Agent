# Athens Cooks — client memory

Read before any work for this client. Append (dated) after every change. Rules here outrank general skills where they conflict, except Fluid's SOP fundamentals.

## Preferences (standing rules)
<!-- - 2026-01-01 · design · "…" (source: who/where) → rule -->

## Design log (every change, newest last)
<!-- - 2026-01-01 · <email> v2 · asked: … · changed: … · file: designs/<email>/ -->

## Facts & decisions
<!-- - 2026-01-01 · verified/decided: … (source) -->

- 2026-11-26 · verified: husband-and-wife owned (Courtney, co-founder/CEO; Grady, co-founder, does knife sharpening). Est. 2022, 100 Prince Ave Ste 103, Athens GA. Store + café + classes, ships nationwide (site /pages/about, brief)
- 2026-11-26 · Max discount 10%. Strict MAP on most brands. Welcome code TENOFF (10%, "some exclusions") drove 80 orders / $10,380 in 90d. Free shipping $199+ (site)
- 2026-11-26 · Klaviyo 60d: Post Purchase best flow ($3,654, RPR $2.01). Abandoned Cart misfiring (14,595 recipients, $712). Welcome flows (3, by Cookware/Baking/Table + Bar) only 10 recipients. No Site Abandonment. Campaigns only since Nov 17. Engaged segment ~3,700, full list ~20,905. Unsub rate ~1% per send
- 2026-11-26 · Orders 90d: $129,820, 1,008 orders, AOV $128.79, median $81. First-order doorways: caramels, gift cards, knife sharpening, classes. Repeat 15.6%, median 18 days to 2nd order. Likely includes POS sales
- 2026-11-26 · Specific maker + price subjects beat checklists 3–6× on RPR (Nov campaigns)
- 2026-11-26 · Proposed sender persona: Lucy from Athens Cooks (or Courtney herself if she agrees). Founder notes from Courtney and Grady
- 2026-11-30 · weekly report Nov 23–29: email $4,155 / 32 orders / 5 sends (campaigns $3,818, flows $337), store $24,016. Top: Pink House Alchemy ($1,530), Shun $275→$175 ($1,290, 10 orders). Engaged sends ~$0.35–0.41 RPR vs <$0.02 for full-list 15.6k blast (strategy/reports/2026-11-23-to-2026-11-29.md)
- 2026-11-26 · Onboarding done: brand book v1 (draft, colours/fonts are placeholders), onboarding doc, month-1 plan (Nov 27–Dec 26), flow plan (Fix welcome/browse/cart/winback, Build site abandonment, Keep post-purchase)
- 2026-12-01 · December calendar drafted (Dec 2–31, 14 emails + 4 SMS, needs approval), strategy/2026-12-01-december-calendar.md. Angles: One Maker One Price, Gifts That Land, Athens Cooks in Person, Thank the Regulars. Asked by Meelad
- 2026-12-01 · verified: full-list sends (15.5k–20.9k) earned $0.01–0.08 RPR vs $0.15–0.41 engaged; Staub $170 off to 15,492 on Nov 30 = 14% open, $115. Only FC | Engaged 180D and VIP 2025 exist in Klaviyo; Engaged 120 / Non-Buyers / Placed Order 7d / Lapsed / VIP $358+ still to build
- 2026-12-03 · verified Dec 2025 Klaviyo: email $49,034 / 338 orders (campaigns $33,965, 9 sends; flows $15,069). Top: Stocking Stuffers back in stock Dec 18 ($10,698, 78 orders), Christmas Gifting Sale 10% sitewide Dec 10 ($7,530, 55) + teaser Dec 9 ($1,667), Georgia holiday shipping Dec 19 to 1,893 ($7,034, $3.72 RPR), Customer Top Picks Dec 22 ($2,603). Christmas Day full-list note $342. BF 2025 was 20% off + VIP early access
- 2026-12-03 · December calendar shifted +2 days (first send Fri Dec 4, last Fri Jan 1) and rebuilt around 2025's winners on the same dates; 17 emails + 5 SMS, needs approval. Asked by Meelad
- 2026-12-03 · win shared: Pink House Alchemy Thanksgiving email (Nov 23) $1,530 / 5 orders from 3,746 engaged = $0.41 RPR, ~4x the full-list BF Weekend Edit ($1,677 / 15,676 = $0.11). Next: keep single-maker sends on engaged segments in December
- 2026-12-04 · built "Gifts for the cook who has everything" (Dec 4, calendar send approved by Meelad): copy + design published for review, QC passed, not in Klaviyo yet. Changes vs brief: Thermapen ONE not on site → Thermapen NANO $135; Oliviers & Co Christmas Olive Oil is $70 so tier 1 = "Under $75". Uses MAP sale prices Shun Premier 8" $175 (was $275), Staub 7 qt $300 (was $470). Gift collection URL: /collections/wow-worthy-gifts; gift wrap from $3 (/products/gift-wrapping)
- 2026-12-04 · verified: product_images search misses many products (Staub, Smithey skillets, caramels, Oliviers); use site search + product .json for image URLs. Design files need a single root <div> (no html/head/body) or render_preview times out

## Open questions
- Brand assets Google Drive folder is private: need access for fonts, hex colours, logos, photos
- Does Klaviyo's order data include in-store POS sales? (brief's online best sellers differ from the order data)
- TENOFF exclusions (which brands)
- When Black Friday prices end, and which items
- Holiday shipping cut-off, holiday hours, Dec/Jan class dates
- Google reviews export + OK to quote by first name
- Rewards program ("Earn Rewards") details
- Approve the sender persona, 10% + free shipping welcome upgrade, caramels as the mystery gift, VIP perk
- Is the abandoned cart trigger Started Checkout or Added to Cart / POS? (14,595 recipients)

## Assets
<!-- - brand/assets/<file> — what it is, how it was made -->

Email platform: Klaviyo
Website: https://athenscooks.com
