# Meta Molecule Pop-up: ConvertFlow Build Sheet (Pick 3 Cards)

Status: draft · needs approval (prizes, codes, SMS consent wording)

Fluid can't log into ConvertFlow, so this is the exact setup to click in. Design: the welcome pop-up review link (Pick 3 Cards, v3).

## Campaign setup

- **Type:** Modal pop-up, 4 steps, with a card-flip game on step 1
- **Name:** Meta Molecule | Welcome Pop-up | Pick 3 Cards
- **Show on:** every page except /cart, /checkout, /my-account, /coas
- **Show after:** the researcher verification gate is passed
- **Timing:**
  - Desktop: after 8 seconds or exit intent, whichever is first
  - Mobile: after 10 seconds or 40% scroll, as a full-width bottom sheet
- **Don't show to:**
  - Existing subscribers and customers
  - Anyone who closed it in the last 7 days

## Prizes

The visitor flips 3 of 6 cards. Every visitor wins the same prize (decided by Gloria, Dec 3, 2026).

- **Winner (always):** 10% off first order · code WELCOME10
- **Other two flipped cards:** "So close / not this one"
- Single use, first order only

## Step 1: The game

- **Headline:** Pick 3 cards. Find your 10% off
- **Sub:** Six sealed lot cards. Flip any 3. One of them hides 10% off your first order.
- **Cards:** 6 notched "LOT 01–06" tickets, teal→blue gradient
- **Button:** Flip My 3 Cards
- **Fine print:** One code per researcher. First order only.
- **Research line:** For laboratory research only, not human or veterinary use.

## Step 2: Reveal + email

- **Headline:** You won 10% off
- **Reveal:** the 3 flipped cards, the 10% card large and glowing, labelled "Winning card"; the other two "So close"
- **Sub:** Where should we send your code?
- **Field:** Email (required)
- **Question:** What do you want to order? → Vials / Blends & bundles / Bulk
  - Saves `popup_interest` = "Single-compound vials" / "Blends & bundles" / "Lab or bulk supply"
- **Button:** Send My 10% Code
- **Research line:** For laboratory research only, not human or veterinary use.
- **The code is never shown in the pop-up.** It only goes by email.

## Step 3: SMS (hold until SMS is set up in Customer.io)

- **Headline:** Get a text before same-day shipping closes and when new lots land
- **Field:** Phone (US, optional)
- **Button:** Yes, Text Me
- **Secondary link:** No thanks, email is fine
- **Consent:** By submitting you agree to receive recurring automated marketing texts. Consent is not a condition of purchase. Msg & data rates may apply. Reply STOP to cancel.

## Step 4: Check your inbox

- **Headline:** Check your inbox
- **Sub:** Your 10% code is on its way to the email you entered.
- **Button:** Open My Inbox → link to their email provider (Gmail, Outlook, Yahoo) from the domain they entered; otherwise close the pop-up
- **Small line:** Not there in a minute? Check spam or promotions.

## Customer.io connection

- **On step 2 submit:**
  - Identify the person by email
  - Set `popup_interest`
  - Send event `newsletter_signup`
- **On step 3 submit:** set `phone` and `sms_consent` = true (with timestamp)
- **Welcome flow:** Email #1 already sends WELCOME10, no new versions needed

## Before it goes live

- WELCOME10 created in WooCommerce
- Client approves the pop-up and SMS consent wording
- Customer.io Welcome automation published and started
