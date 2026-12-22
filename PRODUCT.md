# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary (confirmed): a non-technical site owner who runs digital or comms at a charity, museum or membership body. They answer to a board or insurer, and the developer who built their Craft CMS site may have moved on. Their job: find out whether the site is safe and get someone dependable to look after it.

Also served, per the existing page: Craft Commerce shops, public bodies, and agencies that build in Craft (white-label rates on request).

## Product Purpose
MODE Care audits, hardens and maintains Craft CMS websites. Success for the landing page (confirmed): the visitor books the free 15-minute call. The £595 audit is the secondary action and is sold on the call.

## Positioning
Security-led care from the person who does the work. Hardening (accounts, configuration, server, backups) as well as updates, starting with a fixed-price audit.

## Operating Context
- Audit: eight areas (Craft and plugins, configuration, users and access, server and hosting, edge protection, backups, signs of compromise, monitoring), each rated red, amber or green, with fixes in priority order. Plain-English report in 5 working days plus a 30-minute walkthrough.
- Sequence: audit, harden, care.
- The monthly report is meant to be shared with a board or insurer.

## Capabilities and Constraints
- Security Audit £595 one-off; the fee comes off the first three months of care.
- Essentials £149/month, Secure £299/month (most popular), Secure Plus £599/month.
- Critical patches: within 72 hours, within 24 hours, same day, by plan.
- Craft 3/4 upgrades and emergency clean-ups are quoted separately.
- Replies within one working day. NDA signed before looking at anything.
- Craft 4 security fixes ended 30 April 2026; Craft 3 two years earlier.
- Static Astro site for Cloudflare Pages. A strict CSP in `public/_headers` allows only same-origin assets, no inline styles or scripts, and requests to HubSpot's EU form endpoint.
- Enquiries from both forms go to one HubSpot form (We Are Mode account, EU-hosted).
- Backup contact, shown on the page: simon@wearemode.co (set in `src/content.ts`).
- Undecided: privacy notice, how calls are scheduled, production domain.

## Brand Commitments
- Name: MODE Care, a service of We Are Mode Ltd, London (wearemode.co).
- Logo: the Window (four panes on a sill, the bottom-right one red) beside the name. Master files: `design/logos/window-*.svg`.
- Voice: plain English, direct, first person where Simon speaks.
- Must state that Craft CMS is a trademark of Pixel & Tonic and that MODE Care is not affiliated.

## Evidence on Hand
- Simon Davies, founder: 18 years as a developer, 10 freelance; has cleaned up compromised Craft sites; has hardened production servers behind Cloudflare and load balancers; built the ticketing system for Birmingham Museums Trust.
- Promised by the user, not yet supplied: client names or quotes, a redacted audit report. Mark their places clearly; never fabricate them.
- Sample audit summary: illustrative, always labelled as an example.

## Product Principles
- Lead with the free call; keep the paid audit easy to find.
- Explain risk in words a trustee would understand, without scaremongering.
- Show what the client receives.
- State prices and response times openly.
- Never claim proof that has not been supplied.
