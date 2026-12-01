# Memory

## Me
Terrence Rock, sole proprietor of **Basalta** (Ajax, Ontario). Builds custom business apps on no-code platforms (Glide). Background in IT and public transit scheduling systems. Wants the site to show out-of-the-box, adaptive, innovative thinking.

## Projects
| Name | What |
|------|------|
| **basalta.ca** | Static site in `basalta-site/` (publish that folder only), on Netlify. Redesigned 2026-11-30, light-first v2 with Netlify Forms + NLaL page on 2026-12-01. Netlify now deploys from branch `claude/basalta-professional-redesign-41x79i` (base + publish dir `basalta-site`). Forms `project` and `pilot` have email alerts to hello@basalta.ca |
| **Never Lose a Lead** | Missed-call text-back for Durham/GTA trades. Has SMS terms and privacy pages that must stay live |
| **CareDirectory** | Basalta's own Ontario home care marketplace (gethomecaredirectory.com) |
| **Soulful Doulas CRM** | Client work, now a template for other doula practices |
| Uniform inventory tracker | Client work, workforce inventory |

## Terms
| Term | Meaning |
|------|---------|
| NLaL | Never Lose a Lead |
| own it / hosted | The two delivery options: client's own account, or Basalta hosts it for a monthly fee |

## Preferences
- Brand colours `#0E1215` / `#FF8A3D` / `#F4F1EC` / `#4FD1C5` / `#B8480B`. Open to change; v2 uses them light-first (stone/white bg, basalt text, ember buttons, dark for emphasis)
- Contact: Netlify form only for now (no booking link yet). Privacy policy has a "Website forms" section (added 2026-12-01): promises no mailing list, no texts from forms, delete submissions once no longer needed. Still needs from owner: starting price, screenshots, headshot, testimonials, demo app link
- Hero scene has a light bulb (ember, top-left of the spreadsheet) for the "bring me the idea" angle, added 2026-12-01; keep it. Hero also has a handwritten yellow sticky note ("call Dana re invoice (again)", Caveat font, self-hosted) paired with a "Now automatic" reminder card, added 2026-12-01; keep both. The first-draft lake photo was dropped, do not restore. Live site is the source of truth: chat sessions must read this repo before editing
- Address: 15-75 Bayly St W #3020, Ajax is a mailbox (fine as the mailing address in footer, privacy and SMS terms, but not eligible for Google Business Profile). Terry works from home; Basalta's Google Business Profile will be service-area only with the home address hidden. Never publish his home address on the site. Open items as of 2026-12-01: Google Business Profile, homepage video (with Katia), social media script (Terry), plus the "still needs from owner" list above; no social share image (og:image) yet
- Work section (2026-12-01): heading is "From spreadsheet or idea to working app." so it covers both cards (DoulaDesk replaced spreadsheets, CareDirectory began as an idea); screenshots sit in a dark framed band at the top of each card (flush to the bottom edge) so they read as app windows, distinct from the card text. two cards with real screenshots, DoulaDesk (demo data) and CareDirectory (sample listing, cropped tight so it fills the card; CareDirectory card title carries its logo `assets/work/caredirectory-logo.svg`), in `assets/work/`. Uniform inventory tracker card removed: it was built in Glide Classic and the subscription is cancelled, so do not re-add it. Share image `assets/og.png` (hexagon logo plus headline) set as og:image on home and Never Lose a Lead pages. Pricing: no public starting price (quoted per request); DoulaDesk solo-tier price not yet final; CareDirectory is $79/month for agencies; Never Lose a Lead publishes only the free 14-day pilot
- Logo mark (live 2026-12-01): solid hexagon, ember gradient outside with dark basalt core = lava hardening into basalt (hexagon = basalt column cross-section, like honeycomb). No line through it (looked like a power button)
- Branch publishes straight to basalta.ca: ask before pushing site changes
- Fonts: Fraunces (display) and Inter (body), self-hosted in `basalta-site/fonts/`
- Do not invent testimonials, stats or credentials on the site
- Take periodic memory checkpoints during sessions
- Visual cohesion review (standing, from Terry 2026-12-01): after every site change, render desktop + mobile and proactively check headings match the content under them, screenshots read as distinct from cards, sibling cards align and fill evenly, no clipping/overlap, and the look matches LinkedIn/share image. Propose or fix without being asked; copy changes need his OK
- Cohesion pass live 2026-12-01: About kicker uses ember-deep, DoulaDesk card has an "Ask about DoulaDesk" link (swap for demo link when one exists), Client portals card has a "Replaces email attachments and chasing clients for updates" line so all four build cards match
- About section (live 2026-12-01): copy column widened (grid 1.22fr/1fr) so the "Built by someone…" heading is 4 lines on desktop and the right-hand notes stay one line each
- Hero layering (2026-12-01): sticky note sits behind the phone (z-index sticky 1, phone 2); "Now automatic" card stays on top
- CareDirectory card label (live 2026-12-01): "Built and run by Basalta" (was "Basalta’s own product", which implied DoulaDesk was not Basalta’s)
