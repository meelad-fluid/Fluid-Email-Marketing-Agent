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

The visitor flips 3 of 6 cards. Their best card is their offer.

- **15% off first order:** code WIN15
- **10% off first order:** code WELCOME10
- **Free U.S. shipping on first order:** code SHIPFREE
- All single use, first order only, never stackable with each other
- Set the odds in the game so most people land 10% or 15%

## Step 1: The game

- **Headline:** Pick 3 cards. Win up to 15% off
- **Sub:** Six sealed lot cards. Flip any 3. Your best card is your offer.
- **Cards:** 6 notched "LOT 01–06" tickets, teal→blue gradient
- **Button:** Flip My 3 Cards
- **Fine print:** One prize per researcher. First order only.
- **Research line:** For laboratory research only, not human or veterinary use.

## Step 2: Reveal + email

- **Headline:** You won [prize]
- **Reveal:** the 3 flipped cards, best one large and glowing, labelled "Your best card"
- **Sub:** Where should we send your code?
- **Field:** Email (required)
- **Question:** What do you want to order? → Vials / Blends & bundles / Bulk
  - Saves `popup_interest` = "Single-compound vials" / "Blends & bundles" / "Lab or bulk supply"
- **Button:** Send My [prize] Code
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
- **Sub:** Your [prize] code is on its way to the email you entered.
- **Button:** Open My Inbox → link to their email provider (Gmail, Outlook, Yahoo) from the domain they entered; otherwise close the pop-up
- **Small line:** Not there in a minute? Check spam or promotions.

## Customer.io connection

- **On step 2 submit:**
  - Identify the person by email
  - Set `popup_interest` and `popup_prize` (15, 10 or free_shipping)
  - Send event `newsletter_signup`
- **On step 3 submit:** set `phone` and `sms_consent` = true (with timestamp)
- **Welcome flow:** Email #1 must send the code that matches `popup_prize` (needs 15% and free-shipping versions next to today's WELCOME10 version)

## Before it goes live

- WIN15, WELCOME10 and SHIPFREE created in WooCommerce
- Welcome #1 versions for each prize
- Client approves prizes and SMS consent wording
- Customer.io Welcome automation published and started
