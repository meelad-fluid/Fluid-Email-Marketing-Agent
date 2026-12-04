# Solvéa — Onboarding Doc
_Prepared 2026-12-04 · Sources: onboarding answers (brand guidelines doc), trysolvea.com, Klaviyo audit (last 60 days), Klaviyo Shopify order events (last 90 days / 365 days), on-site reviews, competitor pages, category reviews_

**The short version:** Solvéa is a one-product business that email barely touches yet.
- NAD+ Serum is essentially every order (19,927 of ~20,100 first orders, last 90 days)
- 65% of first-time buyers order again, at exactly day 26 (the refill subscription)
- Email earned about $22,300 in 60 days, roughly 2% of store revenue
- Only 2 campaigns in 60 days, both Black Friday, both at "up to 70% off"
- The job: protect the inbox, keep subscribers past week 4, and add Glow Strips as the second product

---

## 1. What has worked (Klaviyo)

**Basics** (Klaviyo, last 60 days)
- Lists: Email List, Text Messaging List, Preview List (all created Oct 21, 2026)
- Pop-ups: "FC | Pop-UP Form Mobile" and "FC | Pop-UP Form Desktop", both live
  - Submit rate and offer: not in the audit (needs a look in Klaviyo)
- Campaign opens: 20.0% average vs 35% benchmark
- Campaign clicks: 0.39% average vs 0.5% benchmark
- Sends per week: 0.2 (2 emails, 0 SMS in 60 days)
- SMS: a Text Messaging List exists, but no SMS has ever been sent from flows or campaigns

**Live flows, last 60 days** (Klaviyo)

| Flow | Revenue | Recipients | RPR | Note |
|---|---|---|---|---|
| FC \| Welcome | $5,193 | 44,348 | $0.12 | Email only, no split, no SMS |
| FC \| Abandoned Checkout | $3,246 | 13,534 | $0.24 | Best RPR in the account |
| FC \| Post Purchase | $2,504 | 33,772 | $0.07 | Recipients suggest it fires on refill orders too |
| FC \| Abandoned Cart | $925 | 7,878 | $0.12 | Added-to-cart trigger, runs next to Checkout |
| FC \| Browse Abandonment | $650 | 15,644 | $0.04 | Weakest flow |
| FC \| Winback | $0 | — | — | Live, earned nothing in 60 days |

- **Missing core flows:** Site Abandonment, any SMS step, a Sunset flow

**Campaigns, last 60 days** (Klaviyo)
- **Best:** "Better Skin. Bigger Savings." (Nov 28)
  - Black Friday, up to 70% off
  - 33,511 recipients · 17.3% open · 0.31% click
  - $9,096 · $0.28 RPR · 169 orders
  - Unsubscribes 0.89%, about 4x a healthy rate
- **Worst:** "Black Friday is Here" (Nov 27)
  - Up to 70% off, 11,152 recipients
  - 22.7% open · 0.47% click · $719 · $0.07 RPR
- **What they share:** both are discount-led, both are the only campaigns sent, so there is no value-email baseline yet

**Takeaways**
- Email is an afterthought next to ads: ~$22,300 in 60 days against roughly $1M in store orders over the same span
- Low opens plus a 0.89% unsubscribe rate say the list is cold and paid-traffic heavy: send to engaged segments first and add a Sunset flow
- Abandoned Checkout is the best flow, but it runs on codes up to 60% off (RECOVER40, RECOVER60), above the 20% max
- Post Purchase earns $0.07 per person: it isn't doing the coaching job that keeps subscribers past week 4
- The account has never sent a value email: start the habit now with education, proof and routine

## 1b. What sells (Klaviyo Shopify order events)
_Shopify isn't connected, so these come from Klaviyo's Placed Order events._

**Volume** (last 90 days)
- 36,853 orders · $1,562,590 · AOV $42.40
- Order value spread: P25 $27.94 · median $37.94 · P75 $47.94 · P90 $67.94
- No orders over $160, no wholesale-sized orders

**Best sellers** (last 90 days, by revenue)
- NAD+ Serum · 43,424 orders · $1,698,753 · 19,927 first orders
- Copper Peptide Serum · 49 orders · $3,162 · 38 first orders
- Solvéa NAD+ EGF Serum (second listing) · 62 orders · $2,414
- NAD+ EGF Firming Multi Balm · 40 orders · $1,609
- PDRN Neck Cream · 41 orders · $1,587
- Deoxyribose Scalp Serum · 21 orders · $1,339 · 12 first orders
- Liposomal Glutathione Glow Strips · no orders in the data (see conflicts)

**Best first-order product:** NAD+ Serum, 19,927 of ~20,100 first orders

**Repeat** (first-time buyers from 60+ days ago)
- 7,483 of 11,488 came back: 65% repeat rate
- 99.8% reordered the same product
- Days to 2nd order: 26 at P25, median and P75
- This is the 26-day refill subscription, not people choosing to come back

**Paths** (first product → next)
- NAD+ Serum → NAD+ Serum · 12,163
- NAD+ Serum → Time Reverse Cream · 6
- NAD+ Serum → PDRN Neck Cream · 5
- NAD+ Serum → Copper Peptide Serum · 4
- Cross-sell is almost zero: nobody has been shown a second product yet

**Discount codes used** (last 90 days)
- RECOVER10 · 355 orders · $18,460
- RECOVER20 · 237 orders · $9,062
- RECOVER40 · 185 orders · $4,104
- RECOVER60 · 139 orders · $1,850
- The 10% code earned 10x the 60% code: deeper discounts didn't buy more orders

**Cohorts to email** (sizes from the order data)
- One-time buyers 30–60 days ago · 2,448
- One-time buyers 60–120 days ago · 3,505
- Due to reorder · 2,843
- Lapsed repeat buyers · 2,993
- VIPs (top 10%, $148+ spent) · 2,561
- Bought NAD+ never Glow Strips · nearly every customer

**What this means for email**
- Retention is the subscription: every email to customers should help them stay past the 2nd and 3rd refill
- Glow Strips is the obvious second product, and nobody has heard about it from us
- The 10% recovery code outperforms the deep ones, which supports keeping offers at or under 20%

## 1c. Store analytics
_Shopify isn't connected, so there's no traffic, conversion or funnel data yet._

## 2. The brand

**What they sell** (priority order from the brief, prices from the site, Dec 4)
- **NAD+ EGF Firming Serum** (hero; listed as "NAD+ Serum")
  - $19.99 one-time (compare at $39.99)
  - $14.99 per refill on subscription, every 26 days
  - NAD+, EGF peptide, low-molecular collagen, 8-peptide complex
  - Face and neck, morning and night, 3–4 drops
- **Liposomal Glutathione Glow Strips** (dietary supplement)
  - Buy 1 Get 1 Free $29.99 · 2+2 $59.99 · 3+3 $89.99
  - Subscription from $19.99 every 26 days
  - 30 lemon strips per pack, melt on the tongue, no water
  - Needs the FDA disclaimer on any benefit claim
- **Deoxyribose Scalp Serum** · $27.99 (compare at $39.99)
- **Copper Peptide Serum** · $27.99 (compare at $39.99)
- Everything else on the site is not promoted in email (brief)

**Mission, in their words** (brief)
- "To make advanced, ingredient-led skincare accessible to everyone — honest formulas, transparent actives, and real value"
- "So every woman can feel confident in her skin at every age"

**Why it's different, in one sentence**
- The ingredients everyone is researching, named on the label, for face and neck, at about $10 a bottle, with a 90-day guarantee even on an empty bottle

**Proof bank**
- 4.6/5 from 803 reviews on the NAD+ Serum page (site)
- 864 reviews on the Glow Strips page, no average shown (site)
- 90-day money-back guarantee, even if the bottle comes back empty (brief)
- Fragrance-free, retinol-free, non-comedogenic, for sensitive skin (brief, site)
- Glow Strips: sugar-free, vegan, halal certified, third-party lab tested, made in the USA (site)
- Not usable until substantiated: "clinically tested," "filler-like results in 2 weeks," line-reduction percentages, "3.7x absorption" (site, see conflicts)

**Offers and rules** (brief)
- Main offer: Buy 1 Get 1 Free
- Max discount: 20%, and no new codes without approval
- Code format: SOLVEA10 / GLOW15 style
- Free worldwide shipping · US 5–9 business days · international 7–14
- Support: hello@trysolvea.com
- Refills ship every 26 days, cancel anytime

**Visual identity** (packaging and site; full detail in the brand book)
- Deep wine #5E1A2C and serum red #8B1A1F, gold foil accents, ivory and white
- Wide-tracked sans wordmark SOLVÉA
- Studio bottle shots on white, warm marble-counter scenes with citrus
- Buttons in Title Case ("Shop Now")
- Design inspiration named by the client: Smooche's layout

## 3. Avatars

### Avatar 1: The woman in her 40s and 50s whose neck changed before her face did
_The core buyer: 38–55, the NAD+ serum customer. Option 1 in the pop-up._

- **Who she is**
  - Women 40–60, core 38–55 (brief)
  - Finds Solvéa through a Facebook or Instagram ad (brief)
  - K-beauty curious, value-conscious without being cheap (brief)
- **Problems she's facing**
  - Skin that looks tired, duller and less firm, even after sleep (brief)
  - Deepening lines and sagging along the jawline (brief)
  - "A crepey neck that face products never reach" (brief)
  - Money spent on serums "that promised a lot and changed nothing" (brief)
- **Circumstances she's in**
  - Busy life, routine has to be short (brief)
  - Has tried retinol and found it irritating (brief)
  - Has priced injectables and walked away from the cost (brief)
- **The desire**
  - To look rested, firm and "like themselves, just better," not overdone (brief)
  - "Being told they're glowing rather than that they look tired" (brief)
  - A firmer look without needles, downtime or a $500 bill (brief)
- **What keeps her lying awake at night**
  - Looking older than she feels, and it showing in photos and on camera (brief)
  - Being fooled again by a product that does nothing (brief, reviews)
- **What she thinks of herself**
  - Smart and careful with money; wants to feel smart about her choices (brief)
- **Objections before buying**
  - "Is this a Facebook-ad scam?"
  - "Will it irritate my skin?"
  - "Can a $20 serum really do anything?"
  - "Will I get stuck in a subscription?"
- **Current situation → desire:** "My neck and jawline look older than I feel" → "I look rested and firm, like me, and I didn't need a needle"
- **Entry point:** NAD+ EGF Firming Serum, Buy 1 Get 1 Free

**Her world**

- **What she does**
  - Works, runs a household, often on camera for work calls
  - Does her skincare at the bathroom mirror, morning and night
  - Scrolls Facebook and Instagram in the evening
- **Moments** (each one photographable)
  1. Morning bathroom mirror under overhead light, tilting her chin up
  2. A video call where the laptop camera sits below her face
  3. A candid holiday photo taken from below: "Is that what my neck looks like?"
  4. Choosing a turtleneck or scarf instead of the necklace she wanted
  5. The 9 pm scroll where the serum ad shows up
  6. Reading a med-spa price list and closing the tab
  7. Pressing drops up the neck toward the jaw before bed
  8. The week-2 mirror check: "Is it working, or am I imagining it?"
  9. The refill box arriving on day 26
  10. A coworker asking if she's been on vacation
- **Calendar and rituals**
  - December party season and family photos
  - New Year reset (January routines)
  - Valentine's, Mother's Day, weddings and reunions
  - Milestone birthdays (40, 50)
  - Summer necklines, vacations
  - Twice-daily routine; a refill every 26 days
- **Her words** (verbatim; source in brackets)
  - The problem
    - "my jawline was soft and my cheeks just looked flat and tired." (competitor review, Saeskyn)
    - "the forehead lines I'd accepted as permanent" (competitor review, Saeskyn)
    - "a crepey neck that face products never reach" (brief)
    - "spending money on serums and supplements that promised a lot and changed nothing" (brief)
    - "Fear of injectables: the cost, the needles, and the risk of looking frozen" (brief)
  - The doubt
    - "I was skeptical — nothing has ever delivered on that promise." (competitor review, Saeskyn)
    - "Not sure it's the best value for this type of serum." (Solvéa review, 3★)
    - "Expectations should fit the product." (Solvéa review, 5★)
    - "for significant volume loss you'll need more aggressive treatments." (Solvéa review, 3★)
    - "doesn't work at all" (Solvéa review, 1★, Nov 2026)
    - "I never received it." (Solvéa review, 1★, Oct 2026)
    - "I had no idea NAD+ was even an ingredient in skincare until this serum showed up in my feed." (competitor review, Saeskyn)
    - "should last 28 days - but even on my tiny face - really only lasts 2 weeks" (NAD+ serum review, LovelySkin)
    - "the bottle empties fast" (category review summary, Medicube)
  - The moment it worked
    - "The tightening effect is real." (Solvéa review, 5★)
    - "after the first month I started seeing actual changes." (Solvéa review, 5★)
    - "My husband even noticed which says a lot." (Solvéa review, 5★)
    - "my complexion looks so much more alive after about a month." (Solvéa review, 5★)
    - "I have totally changed my skin with this serum." (Solvéa review, 5★)
    - "Best serum I've tried for restoring facial volume." (Solvéa review, 5★)
    - "within two weeks something shifted. My skin looked awake." (competitor review, Saeskyn)
    - "By day 10, I was a complete believer." (competitor review, Saeskyn)
    - "I thought I needed filler. I needed this." (competitor review, Saeskyn)
    - "I noticed a difference after 2 weeks" (neck cream shopper, Yahoo)
    - "I have been using the … Neck Firming Treatment for 5-6 weeks now and I can see a difference already" (neck cream shopper, Yahoo)
    - "Fine lines look softer, and my complexion has a healthy glow." (competitor review, Meimei)
  - How it feels to use
    - "Layers well with other skincare without pilling." (Solvéa review, 5★)
    - "it does not irritate my skin at all." (Solvéa review, 5★)
    - "I have had no issues using this cream such as redness or itching or burning." (Solvéa review, 5★)
    - "don't be put off by its red color." (Solvéa review, 5★)
    - "Happy I found something that works without harshness." (Solvéa review, 5★)
    - "I'll keep using it under creams because it layers well and doesn't pill!" (Solvéa review, 3★)
    - "light as water but it absorbs and you can actually feel it working" (competitor review, Saeskyn)
    - "It's perfect for my sensitive skin too!" (competitor review, Meimei)
    - "The rich texture absorbs easily without feeling greasy." (competitor review, Meimei)
  - Value and loyalty
    - "This is now a permanent part of my routine." (Solvéa review, 5★)
    - "Not miracle-level but a solid anti-aging serum." (Solvéa review, 5★)
    - "Best $40 I've ever spent on my face." (competitor review, Saeskyn)
    - "my $200 night cream is sitting unused." (competitor review, Saeskyn)
    - "I've tried many anti-aging creams, but this one really works." (competitor review, Meimei)
    - "I'm not canceling Botox yet, but I'm seriously reconsidering." (competitor review, Saeskyn)
    - Coworkers asked if she had been on vacation (Solvéa review, 4★, paraphrased)
- **Trade and insider language**
  - Serum, actives, peptides, NAD+, EGF, PDRN, copper peptides
  - Crepey, turkey neck, tech neck, jowls, jawline, 11s, smile lines
  - Pilling, layering, AM/PM routine, under SPF
  - Filler, tox, med spa, downtime
  - K-beauty, glass skin, dupe, "the one from my feed"
- **How she actually uses it**
  - 3–4 drops after cleansing, face and neck, morning and night (site)
  - Upward strokes from collarbone to jaw (site)
  - Under moisturizer and creams, then SPF in the morning (site, reviews)
  - Keeps it as "a permanent part of my routine" (reviews)
- **Doubts and the honest answer we can give**
  - "Is it a scam?" → 90-day guarantee, even on an empty bottle; trysolvea.com is the only official site
  - "Will it irritate?" → fragrance-free, retinol-free, made for sensitive skin
  - "Does it work on deep wrinkles?" → a firmer look builds over weeks; bigger changes at 4–8 weeks
  - "Where's my order?" → US 5–9 business days, tracking emailed within 1–3 days
  - "Am I stuck in a subscription?" → refills every 26 days, stop or cancel anytime
  - "Why is it so cheap?" → no luxury markup; the same trending actives for less
- **Who she buys for**
  - Herself, almost always (order data: 99.8% reorder the same product)
  - Not sourced yet: buying for a sister, mother or friend with the free bottle (test with BOGO gifting copy, add when reviews confirm)

### Avatar 2: The 30-something who's tired of hearing she looks tired
_28–45, radiance and an easy routine. Option 2 in the pop-up._

- **Who she is**
  - Women 28–45 who want radiance and a simple routine (brief)
  - Same Facebook and Instagram discovery, a little younger (brief)
- **Problems she's facing**
  - Dull, tired, uneven-looking skin; makeup sits badly (brief)
  - "Hating pills and complicated supplement routines" (brief)
  - Big capsules she forgets to take (brief)
- **Circumstances she's in**
  - Busy mornings, often on the go (brief)
  - Wants one product that covers several concerns (brief)
- **The desire**
  - Glowing in photos and up close (brief)
  - A routine she'll actually keep (brief)
- **What keeps her lying awake at night**
  - Not applicable for this brand: nothing here keeps her up. What drives the purchase is convenience and wanting to look fresh with less effort.
- **Objections before buying**
  - "Do glutathione strips really do anything?"
  - "How long before I see a glow?" (site: 3–6 months of consistent use)
  - "Another subscription?"
- **Current situation → desire:** "I look tired and I can't keep up with pills" → "I glow, and it takes ten seconds"
- **Entry point:** Glow Strips (Buy 1 Get 1 Free), or the NAD+ serum

**Her world**

- **What she does**
  - Works, commutes, juggles kids or a social calendar
  - Wants beauty that fits in a pocket
- **Moments**
  1. Getting ready in 10 minutes and the concealer won't sit right
  2. "You look tired" from a coworker on a Monday
  3. A drawer of half-finished supplement bottles
  4. Popping a strip at the kitchen counter, no water glass
  5. The strip pouch in her handbag at the school gate
  6. Selfie light on a night out
  7. Holiday party prep in December
  8. A friend asking "what are you using?"
- **Calendar and rituals**
  - Party season, vacations, weddings
  - New Year routines
  - Same time every day for the strips (site)
- **Her words** (verbatim)
  - "I love that there is no pill to swallow. It dissolves in seconds and tastes like lemon." (Solvéa Glow Strips review)
  - "No water needed and no sugar." (Solvéa Glow Strips review)
  - "it does not upset my stomach the way capsules did." (Solvéa Glow Strips review)
  - "these are now a permanent part of my routine." (Solvéa Glow Strips review)
  - "my skin has more of a glow than usual. I'm not sure about the whitening effects though." (glutathione film review, Hwahae)
  - "the film format is less effective than the marketing claims" (glutathione film reviewer, Hwahae)
  - "Gives a natural glow after using 15 days." (glutathione tablet review, Nykaa)
  - "I wake up with refreshed, radiant skin every day." (competitor review, Meimei)
  - "Being told they're glowing rather than that they look tired" (brief)
  - "Routines that are too long, too irritating (retinol), or too easy to forget, like big capsules" (brief)
- **Trade language**
  - Glow, glass skin, radiance, "beauty from within," glutathione, liposomal, oral strips, no-pill
- **How she uses it**
  - One or two strips a day on the roof of the mouth, same time each day (site)
  - Pouch in her bag (brief)
- **Doubts and the honest answer**
  - "Does it work?" → antioxidant support for radiant-looking skin†, best with consistent daily use; FDA disclaimer always
  - "Is it safe?" → sugar-free, vegan, third-party lab tested, made in the USA (site)
  - "Not another subscription" → stop or cancel anytime
- **Who she buys for:** herself (not yet sourced otherwise)

### Avatar 3 (thin): The scalp-serum buyer
- 12 first orders in 90 days (order data). There's no evidence yet on who she is.
- Needs client input: who buys the Deoxyribose Scalp Serum and why
- Option 3 in the pop-up ("Fuller-looking hair") will collect this
- Copy rule until then: fuller-looking, healthier-looking scalp only; never regrowth or follicle claims (brief)

**Thin spots in this research**
- Solvéa's own review export would replace most competitor lines: please share it
- The Glow Strips page shows the same reviewer names as the serum page (Christin B., Janice M., Hannah W., Brooke B., Elisa F.), so we won't quote names from it until confirmed

## 4. Voice

**Sender persona (proposed):** Claire from Solvéa
- A warm, slightly French first name that matches the accent in Solvéa
- Sends campaigns and flows
- Founder plain-text emails need a real founder name (open question)

**How the brand talks** (brief, site)
- Confident: "Built for Results. Backed by Science."
- Punchy in threes: "Powerful science. Proven results. Pure innovation."
- Empowering: "We believe beautiful skin is not a luxury."
- Like a friend who did the research: name the active, then say how skin looks and feels
- Warm and premium, never loud, salesy or overly medical

**Words to use**
- Visibly firmer-looking · the look of lines · plumper-looking · radiant-looking
- Face and neck · named actives · real value · 90-day guarantee

**Words to avoid**
- DNA repair · stimulates collagen · regrowth · follicles
- Clinically proven · pharmaceutical-grade · Botox in a bottle
- Any percentage, study or review count the client hasn't substantiated

**Required lines**
- Glow Strips: "†These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease."
- Every email: CAN-SPAM footer with address and unsubscribe

## 5. Website interrogation: conflicts and open questions

| Brief says | Site says | Where | Question |
|---|---|---|---|
| Hero is "NAD+ EGF Firming Serum" | "NAD+ Serum"; 7 listings of it | Catalog | Which name and which URL do emails use? |
| BOGO ≈ $10 a bottle | BOGO button links to the CC Tinted Serum | NAD+ page | Can you fix the link, and what's the BOGO page? |
| Support is hello@trysolvea.com | support@trysolvea.com | NAD+ page | Which address goes in emails? |
| Max discount 20% | "Up to 70% off," RECOVER40/60 codes | Home, flows | Retire the 40% and 60% codes? |
| Cosmetic claims only | "Clinically tested, filler-like results in 2 weeks," line % stats | NAD+ page | Is there a study we can cite, or do we avoid these? |
| Trending actives | "Barrier science, not beauty trends," dermatologist-developed, pharmaceutical-grade, for eczema/rosacea/psoriasis | Our Story | Which story is current? |
| Glow Strips is product #2 | No Glow Strips orders in the order data, 864 reviews on page | Orders, PDP | Is it newly launched, or sold under another name? |
| Glow Strips claims | "3.7x greater absorption" | Glow Strips page | Is this substantiated? |
| Only 4 products promoted | Time Reverse Cream, PDRN Neck Cream on the home page | Home | OK to skip these entirely in email? |
| Free worldwide shipping | $4.95 Shipping Protection add-on; free shipping not stated on PDP | Cart, PDP | Is shipping free on every order? |
| No founder named | No founder on the site | Our Story | Who signs founder emails? |
| — | Same reviewer names on serum and strips pages | PDPs | Are these reviews verified? |

## 6. Competitors
- **Saeskyn Korean NAD+ Growth Factor Serum**
  - $39.95 "50% off," pitched as an "at-home alternative to Botox," 60-day guarantee
  - Solvéa: half the price per bottle with BOGO, 90 days, no needle promises
- **Meimei EGF NAD Firming Serum**
  - $45, "Firm, Radiant, Glass Skin," 30-day guarantee
  - Solvéa: lower price, triple the guarantee, face-and-neck focus
- **Vitro EGF NAD Firming Serum**
  - "#1 Anti-Aging Serum," heavy stats, up to 75% off, 30-day guarantee, 4-week refills
  - Solvéa: honest timelines instead of stats, 90-day guarantee
- **The category's best-known version** (Medicube NAD EGF, ~$20) sets the price people expect
- **Where Solvéa wins:** price per bottle, the 90-day empty-bottle guarantee, named actives, face and neck

_Sources: brief · trysolvea.com (home, /products/nad-serum, /products/liposomal-glutathione-glow-strips, /pages/our-story) · Klaviyo audit and orders, pulled 2026-12-04 · saeskyn.com, officialmeimei.com, tryvitro.com · LovelySkin, Hwahae, Nykaa, Yahoo shopper roundups, getsupplementreviews.com_
