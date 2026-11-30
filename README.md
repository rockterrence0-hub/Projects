# basalta.ca

Static site for Basalta (Terrence Rock, Ajax, Ontario). No build step.

```
index.html          home page (all styles inline in <style>, colour tokens on :root)
favicon.svg         hexagon mark
fonts/              self-hosted Fraunces + Inter variable fonts (OFL, licences included)
privacy/index.html  privacy policy (linked from SMS flows, keep live)
sms-terms/index.html SMS terms (linked from SMS flows, keep live)
```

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

A deploy **replaces the whole live site** with this folder. As of 2026-11-30 the live site
had only `/`, `/privacy/` and `/sms-terms/`, all included here. If you have added pages
since, copy them in first. Use a Netlify deploy preview before publishing to production.

The live site is on Netlify. Either drag this folder onto the site's **Deploys** page,
or connect this GitHub repo/branch in **Site configuration → Build & deploy** with
no build command and publish directory `/`.
