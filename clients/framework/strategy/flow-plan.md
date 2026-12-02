# Framework — Flow plan (core system)
Status: needs approval

**The point:** 22 emails + 7 SMS that turn site visitors into members and keep them past their first renewal. Built in Customer.io as automations.

## Live flows vs this plan
- No Customer.io access yet, so we can't see what's live. Every flow is marked **build** until the audit runs
- Once connected: anything already live gets re-marked keep, fix or build

| Flow | Emails / SMS | Status |
|---|---|---|
| Pop-up | 4 steps | build |
| Welcome | 7 emails + 2 SMS | build |
| Site abandonment | 2 emails | build |
| Browse abandonment | 3 emails + 1 SMS | build |
| Abandoned visit (cart) | 4 emails + 2 SMS | build |
| Post-purchase | 4 emails + 1 SMS | build |
| Winback | 2 emails + 1 SMS | build |

## What Framework's "cart" and "order" mean
Framework sells a prescription, not a basket. The flows map like this:
- **Site abandonment:** visited the site, never clicked GET STARTED
- **Browse abandonment:** viewed the medication section or the start page, never began the visit
- **Abandoned cart → abandoned visit:** started the online visit, didn't finish or pay
- **Placed order:** paid for the first month
- **Winback:** first order, then no renewal or a cancellation
- Needs from the client: these events sent into Customer.io (site tracking + intake events)

## Offer ladder (max 15%)
- **Pop-up + Welcome #1–#4:** 10% off the first month · WELCOME10
- **Welcome #5 + SMS:** 15% off the first month for 24 hours · WELCOME15
- **Site abandonment:** none (WELCOME10 mentioned if still valid)
- **Browse #2–#3:** 10% off the first month · TAKE10
- **Abandoned visit #3–#4:** mystery discount, "Up to 15% off" · MYSTERY (real value 15%, the cap)
- **Post-purchase:** no code; the 3-month plan as the better deal if it saves money (confirm)
- **Winback:** 15% off the month they restart · COMEBACK15
- All amounts are proposals, apply only if prescribed, first month only, codes can't be combined

## Privacy rules for every flow
- No medication, dose or intake answers in subject lines, previews or SMS
- Abandoned-visit emails never repeat anything she typed into the intake
- Post-purchase and winback go live only once Customer.io is covered by a HIPAA BAA

## Pop-up (4 steps)
1. **Teaser:** "Want 10% off your first month?" Question: *What's been the hardest part?*
   - "My weight changed in my 40s" → Avatar 1
   - "I've tried every diet" → Avatar 2
   - "I'm comparing GLP-1 prices" → Avatar 3
2. **Email:** "Where should we send it?" · 10% off your first month, plus our honest price breakdown · CONTINUE
3. **SMS (skippable):** "Want it texted to you too?" · refill tips and offers, a few texts a month · consent line
4. **Confirmation:** "You're in. Your code is WELCOME10 for 10% off your first month, if prescribed." · GET STARTED
- Answer stored as `popup_goal` on the Customer.io profile, reused in campaigns

## Welcome flow (7 emails + 2 SMS) · build
- Trigger: joins via the pop-up · Filter: no order since starting · Re-entry: once
- Branches on `popup_goal`; emails #2–#5 are the same on each branch

**Email #1 (v1): "Your weight changed. Here's why it's not you."** · immediately
- To: "My weight changed in my 40s"
- Offer: WELCOME10
- Goals: welcome · the code · the mission (honest pricing) · why midlife weight stops moving and what a GLP-1 changes · tirzepatide and semaglutide, one line each · GET STARTED

**Email #1 (v2): "You didn't fail the diets."** · immediately
- To: "I've tried every diet"
- Offer: WELCOME10
- Goals: same as v1, but the middle is food noise and "starting over Monday", and how a GLP-1 quiets it

**Email #1 (v3): "One clear price. No membership fee."** · immediately
- To: "I'm comparing GLP-1 prices"
- Offer: WELCOME10
- Goals: same as v1, but the middle is the price breakdown vs paying a membership on top

**SMS #1** · right after email #1
- "Welcome to Framework! Here's 10% off your first month: WELCOME10 (if prescribed). Start your 3-minute visit: {link} Reply STOP to opt out"

**Email #2: "A note from [founder]"** · 4 hours later · plain text
- Founder story, why one honest price, invite a reply, soft code reminder
- Needs: founder's name and 3 lines of their story

**Email #3: "What our members say"** · 1 day later · designed
- 4.7 on Trustpilot, 145 reviews
- Reviews: nervous → easy start → named support → results (with "results vary")
- Code reminder

**Email #4: "How Framework works"** · 1 day later · designed
- The easiest place to start: the 3-minute visit
- The two medications, what's included, cancel anytime in the portal

**Email #5: "Your offer just went up, for 24 hours"** · 1 day later · designed
- To: still no order
- Offer: WELCOME15, 15% off the first month, 24 hours
- The first direct ask, the maths, the deadline

**SMS #2** · right after email #5
- "24 hours only: your Framework offer is now 15% off your first month with WELCOME15 (if prescribed). {link} STOP to opt out"

## Site abandonment (2 emails) · build
- Trigger: visited the site · Filter: didn't click GET STARTED, no visit started, no order, not in another retargeting flow · Re-entry: 7 days

**Email #1: "Were you just checking us out?"** · 2 hours later
- No new offer (WELCOME10 if she has it)
- What Framework is in 3 lines, the 4.7 rating, "questions? call or reply"

**Email #2: "Here's how members start"** · 1 day later
- Tirzepatide and semaglutide, who each is for, one line each
- What's included at one price

## Browse abandonment (3 emails + 1 SMS) · build
- Trigger: viewed the medication section or start page · Filter: no visit started, no order, not in abandoned visit · Re-entry: 7 days

**Email #1: "Still thinking it over?"** · 2 hours later
- No offer
- Why Framework over the others: one price, no membership, clinicians, dietitian included

**Email #2: "Why members chose Framework"** · 1 day later
- Offer: TAKE10, 10% off the first month
- Reviews from people who switched providers or were nervous to start

**SMS #1** · right after email #2
- "Still deciding? Your 3-minute visit is waiting, and here's 10% off your first month: TAKE10. {link} STOP to opt out"

**Email #3: "Your 10% ends tonight"** · 1 day later
- Same code, expires at midnight

## Abandoned visit (4 emails + 2 SMS) · build
- Trigger: started the online visit · Filter: no order since starting · Re-entry: 1 day

**Email #1: "Your visit is ALMOST complete"** · 30 minutes later
- No offer · headline → one line → FINISH MY VISIT → "it picks up where you left off"

**SMS #1** · right after email #1
- "Your Framework visit is almost done. Pick up where you left off: {link} STOP to opt out"

**Email #2: "Real people, ready to help"** · 1 day later
- No offer · named support team reviews · phone number · answers the top 3 worries (safety, cost, cancelling)

**Email #3: "Grab your MYSTERY discount"** · 1 day later
- Offer: "Up to 15% off your first month" · code MYSTERY (15%) · if prescribed

**SMS #2** · right after email #3
- "We saved you a mystery discount on your first month. Reveal it at checkout with MYSTERY: {link} STOP to opt out"

**Email #4: "Last chance for your mystery discount"** · 1 day later
- Same code, expires at midnight, one button

## Post-purchase (4 emails + 1 SMS) · build
- Trigger: first order · Re-entry: once · Goal: get her through the first month and past her first renewal

**Email #1: "Thank you, {first_name}"** · 5 minutes later · plain text from the founder
- What happens next: provider review, pharmacy, shipping window
- Who to contact, and the phone number
- No offer

**SMS #1** · right after email #1
- "Welcome to Framework! Track everything in your portal: {portal link}. Questions? Text or call (888) 412-0666. STOP to opt out"

**Email #2: "Getting ready for week one"** · 1 day later · designed
- Unpacking and storage, follow your provider's instructions, protein and water, what week one can feel like, how to message the dietitian
- No dose advice beyond "your provider's plan"

**Email #3: "How's it going?"** · 10 days later · plain text from the founder
- The check-in only Framework can ask: "How's your first week or two been?"
- Ask for a Trustpilot review, invite a reply so problems get caught early

**Email #4: "Before your first renewal"** · 2 weeks later (about day 25) · designed
- When the renewal happens, how to adjust in the portal, the 3-month plan if it saves money, keeping strength while losing
- No code (confirm whether a 3-month price exists)

## Winback (2 emails + 1 SMS) · build
- Trigger: first order, then no renewal for 45 days (or a cancellation event) · Re-entry: once

**Email #1: "We miss you, {first_name}"** · 45 days after the first order
- Offer: COMEBACK15, 15% off the month she restarts
- What's new, the one-price promise, "if something went wrong, tell us"

**SMS #1** · right after email #1
- "We'd love to have you back at Framework. 15% off the month you restart: COMEBACK15 (if prescribed). {link} STOP to opt out"

**Email #2: "Your 15% ends soon"** · 5 days later
- Same code, clear end date, one button

## Customer.io build sheet (for the person setting it up)
- Each automation: trigger event or segment, the filters above, each delay, each email's review link and subject/preview
- Conversion goal on every flow: order event within 5 days
- Exit on order: welcome, site, browse and abandoned visit
- One retargeting flow at a time: abandoned visit beats browse, browse beats site
- SMS only to people with SMS consent
