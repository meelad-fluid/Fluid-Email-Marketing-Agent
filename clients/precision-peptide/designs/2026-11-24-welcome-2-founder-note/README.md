# Welcome Email #2 — A note from Pratap (4 hours after #1)
Review link: fluid-email-marketing-agent-production.up.railway.app/r/0S3-cTf5YYKW0fI7qOpBML1O
Status: draft · needs approval · goes live when the Welcome flow is built in Customer.io
Copy: copy/welcome-flow.md (Email #2)
Subject: Why we listed the company publicly · Preview: It wasn't the easy way to do it
From: Pratap Sandhu, The Precision Peptide Company (needs Pratap's OK to send under his name)

Layout: indigo header with logo + dashed WELCOME15 strip → cream letter card ("Why we do peptides the hard way", early Use My 15% Off button, pull-quote, script signature, P.S. code reminder) → 15% off code card + button → footer on midnight
QC: passed (2026-11-30)
Style: personal letter on cream stationery floating on indigo, copper seal and handwritten signature

Notes
- Letter-style on purpose (founder note reads like a person wrote it); Customer.io can also send it as true plain text
- Greeting is "Hi there," because the design ships as images; use {{customer.first_name | default: "there"}} if it's sent as live text/plain text
