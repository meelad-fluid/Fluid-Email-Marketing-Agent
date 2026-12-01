# Browse Abandonment Email #1 — Take another look (2 hours after the product view)
Review link: fluid-email-marketing-agent-production.up.railway.app/r/QmH3vHs0CMxdG-UiVAyk_lVW
Status: draft · needs approval · goes live when the Browse Abandonment flow is built in Customer.io
Subject: Take another look · Preview: The one you were viewing is still here, with its price
From: Precision Pep Co
Strategy: Gloria's browse abandonment brief (Slack, 2026-12-01). Item name, published price and CTA at the top; one clinician line for protocols; listing + credibility only in the icon bar/footer.

Product block (live in Customer.io, not an image): the design shows Semaglutide as the example. Builder fills it from the most recent qualifying product_viewed for the journey, same item across all 3 emails:
- Name + URL: show name, link to the item page; price only when amount + billing unit are known
- Price missing: name + link, no price line
- Name or URL missing: category page, CTA "Explore Protocols" (/protocols) or "Shop Patches" (store.precisionpep.co)
- Storefront missing: suppress the send, flag the event for QA
- Patch version: CTA "View Patch", detail line "Dissolvable microneedles, gone in 20 minutes." instead of the clinician line, patch footer (DSHEA statement)

Layout: navy logo bar → indigo overlaid product box (eyebrow, giant name, price, clinician line, View Protocol) over a full-bleed midnight plinth with the real vial standing on it → cream "Still have a question?" + View Protocol + Talk to us → navy icon bar (listed, clinicians, 503A, LegitScript) → footer
Style: moody plinth product photo with an overlaid colour box, hard blocks, icon bar close
