# basalta.ca

Static site for Basalta (Terrence Rock, Ajax, Ontario). No build step.

```
index.html                    home page
never-lose-a-lead/index.html  Never Lose a Lead landing page (pilot form)
doula-ledger/index.html       Doula Ledger page (demo data, 15-minute walkthrough booking button)
thanks/index.html             shown after either form is sent
assets/site.css               shared styles (colour tokens on :root)
assets/site.js                phone menu + pinned "Start a project" button
favicon.svg                   hexagon mark
fonts/                        self-hosted Fraunces + Inter (OFL, licences included)
privacy/index.html            privacy policy (linked from SMS flows, keep live)
sms-terms/index.html          SMS terms (linked from SMS flows, keep live)
```

## Forms (Netlify Forms)

Two forms: `project` (home page) and `pilot` (Never Lose a Lead page). Until Netlify
form detection is on, both forms fail, and they are the main call to action, so do this
**before** publishing to production:

1. In Netlify, open **Forms** and enable **form detection**.
2. Deploy this folder as a **deploy preview** (not production).
3. Send a test from each form on the preview and check it appears under **Forms**.
4. Under **Forms > Form notifications**, add an email notification to hello@basalta.ca
   for each form, and confirm the test arrives by email.
5. Then publish to production.

Spam is filtered by a hidden honeypot field (`bot-field`). Check Netlify's current plan
limits for monthly submissions.

## Swapping in real screenshots

Each work card on the home page has a dark `case-art` block with drawn shapes. Put an image
in `assets/work/` and replace the block's contents with `<img src="assets/work/NAME.png" alt="">`.

## Brand palette

| Token | Hex | Use |
|---|---|---|
| basalt | `#0E1215` | dark sections, primary text on ember |
| ember | `#FF8A3D` | brand accent, buttons, contact band |
| ember-deep | `#B8480B` | accent text on light backgrounds |
| mineral | `#4FD1C5` | secondary accent on dark |
| mineral-deep | `#0B7A70` | secondary accent on light |
| stone | `#F4F1EC` | light sections |

## Publishing (Netlify)

Publish **only this `basalta-site/` folder**, not the whole repo.

A deploy **replaces the whole live site** with this folder. As of 2026-11-30 the live site
had only `/`, `/privacy/` and `/sms-terms/`, all included here (plus the new
`/never-lose-a-lead/` and `/thanks/`). If you have added pages
since, copy them in first. Use a Netlify deploy preview before publishing to production.

- **Drag and drop:** drag the `basalta-site` folder onto the site's **Deploys** page.
- **From GitHub:** in **Site configuration > Build & deploy**, connect this repo and branch,
  set **Base directory** to `basalta-site`, leave the build command empty, and set the
  publish directory to `basalta-site` (or `.` relative to the base directory).
