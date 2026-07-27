# Levvy — Landing Pages (`landing.levvy.com`)

Static landing pages served from `landing.levvy.com`. Started as competitor
comparison pages and now also hosts campaign LPs, events, webinars, lead
magnets, and any other one-off landing pages Levvy needs to ship without
touching the main marketing site.

Built as static HTML/CSS/JS — no build step, no framework. Deploys to any
static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages).

## Structure

```
levvy-landing/
├── index.html                              # 301 redirect to levvy.com
├── _redirects                              # Cloudflare/Netlify host config
├── vercel.json                             # Vercel host config
│
├── compare/                                # Competitor comparison hub
│   └── index.html                          # Lists every comparison page
│
├── financial-cents-alternative/            # Comparison pages — flat top-level
├── karbon-alternative/
├── taxdome-alternative/
├── jetpack-alternative/
├── mango-practice-alternative/
├── firm360-alternative/
├── aero-workflow-alternative/
├── ignition-alternative/
│
└── README.md
```

Future non-comparison landing pages live as flat top-level slugs alongside
the comparison pages (e.g. `holiday-promo-2026/`, `cas-buyers-guide/`,
`webinar-may-2026/`). No category folders — descriptive slugs are the
organizing convention.

## URL table

| URL | Page | Status |
|---|---|---|
| `/` | 301 → `levvy.com` | Live |
| `/compare/` | Comparison hub — "Pick your current tool" | Live |
| `/financial-cents-alternative/` | Levvy vs. Financial Cents | v1 draft — pending content verification |
| `/karbon-alternative/` | Levvy vs. Karbon | v1 draft — pending content verification |
| `/taxdome-alternative/` | Levvy vs. TaxDome | v1 draft — pending content verification |
| `/jetpack-alternative/` | Levvy vs. Jetpack Workflow | v1 draft — pending content verification |
| `/mango-practice-alternative/` | Levvy vs. Mango Practice | v1 draft — pending content verification |
| `/firm360-alternative/` | Levvy vs. Firm360 | v1 draft — pending content verification |
| `/aero-workflow-alternative/` | Levvy vs. Aero Workflow | v1 draft — pending content verification |
| `/ignition-alternative/` | Levvy + Ignition (complement, not replace) | v1 draft — pending content verification |
| `/scaling-new-heights-2026/` | Event LP — Scaling New Heights attendees, 30-day trial offer | v1 — form wired, ready for launch review |
| `/webinar-operational-excellence/` | Webinar LP — Chase Damiano + Jeanne Hardy, registration → Zoom | v1 — needs date/time, form GUID, host photos |

## Stack

- Plain HTML + CSS + a small inline `<script>`
- Poppins font via Google Fonts CDN
- Color tokens extracted from `levvy.com`'s compiled CSS
- HubSpot Meetings widget embedded inline at the final CTA on comparison pages
- Hero video and product screenshots hotlinked from Levvy's Webflow CDN
- GA4, GTM, HubSpot tracking installed on every page (gated by Finsweet
  Cookie Consent for the marketing category — see "Tracking" below)

No build step. Open any `index.html` in a browser to preview, or run a
static server from the repo root.

## Tracking

Every page loads:

- **Google Tag Manager** — `GTM-T74JXVHT` (Levvy's container)
- **Google Analytics 4** — `G-MZCTTMZRG3` (Levvy's GA property)
- **HubSpot tracking** — Portal `39794887`, gated by Finsweet consent

GA and GTM fire on page load (treated as first-party). HubSpot only loads
after the visitor accepts marketing cookies. Cookie settings link lives
in every footer for re-managing preferences.

If a new landing page is added to this repo, the tracking snippets in the
existing pages can be copied directly — no per-page configuration needed.

## Root `/` behavior

`landing.levvy.com/` is a 301 redirect to `levvy.com`. Nobody is meant to
land on the subdomain root — visitors arrive via specific campaign URLs.

Two-layer redirect:
- `_redirects` (Cloudflare Pages / Netlify) does the server-side 301
- `vercel.json` does the same on Vercel
- `/index.html` is a client-side fallback (meta refresh + JS) in case the
  host's redirect config isn't applied or you're previewing on a host
  without redirect support

## Adding a new comparison page

To add e.g. `/canopy-alternative/`:

1. **Copy an existing comparison folder:** `cp -r financial-cents-alternative canopy-alternative`
2. **Open `canopy-alternative/index.html`** and find/replace:
   - `Financial Cents` → `Canopy` (and `financial-cents-alternative` → `canopy-alternative` in any internal URLs)
   - Update `<title>`, `<meta description>`, and OG tags
   - Update the hero H1 and subhead
   - Update the **comparison table** rows for the new competitor's actual feature set — verify every "Limited" / "—" mark against their public docs
   - Update FAQ items that name the competitor (migration, AI comparison, etc.)
   - Decide if the switch-story section needs a competitor-specific narrative
3. **Add a card** to `/compare/index.html`:
   - Copy an existing `.compare-card--live` block and update the href + title + description
   - Use the parent-dir path: `href="../canopy-alternative/"`
4. **Update this README's URL table.**

## Adding a non-comparison landing page

To add e.g. `/webinar-cas-summit-2026/`:

1. **Create a top-level folder:** `mkdir webinar-cas-summit-2026`
2. **Copy a comparison page as a starting template** — they have all the
   right tracking, consent banner, and brand styling baked in
3. **Strip down to your needs** — most one-off landing pages won't need
   the comparison table, switch story, FAQ patterns; just hero + benefits +
   CTA is usually enough
4. **No card on `/compare/`** — that hub is comparison-only. Non-comparison
   pages are reached directly via the campaign URL

If you find yourself building multiple landing pages of the same type
(e.g. several webinars), consider creating a sub-index at `/webinars/`
later. For now, flat slugs scale fine.

## Editing copy on existing pages

All page copy lives inline in each `index.html`. Each section is clearly
commented (`<!-- 1. Hero -->`, `<!-- 2. Benefits bar -->`, etc.) so finding
text to change is straightforward.

The `styles.css` and `script.js` files inside `financial-cents-alternative/`
exist as editable sources but are **not loaded by the page** (CSS and JS
are inlined into `index.html` for preview compatibility). If you make a
meaningful CSS or JS change, edit the standalone file *and* re-inline the
change into `index.html`. For minor copy/style tweaks, edit `index.html`
directly.

## Pre-launch checklist (per comparison page)

1. **Verify competitor feature claims** against the competitor's current site
2. **Replace placeholder visuals** with real product screenshots if not already done
3. **Verify CTA destination** — currently `meetings.hubspot.com/ryan3115/levvy-website-demo`
4. **Tracking sanity check** — confirm GTM + GA + HubSpot all fire correctly in browser DevTools (HubSpot should NOT fire until you accept marketing cookies)
5. **Voice check.** Read aloud as if you're Jeanne Hardy. No "streamline," "leverage," "synergies," "game-changing," "unlock," or "best-in-class."

## Local preview

```sh
# From this repo root:
python3 -m http.server 8000
# then visit:
#   http://localhost:8000/compare/                            (comparison hub)
#   http://localhost:8000/financial-cents-alternative/        (FC comparison)
#   http://localhost:8000/                                    (redirects to levvy.com)
```

## Visual / responsive check

Test in browser at:

- Desktop: 1440 × 900
- Tablet:  768 × 1024
- Mobile:  375 × 812

Things to confirm on each comparison page:

- Nav stays fixed at top during scroll
- Hero CTAs and nav render correctly at all sizes
- Comparison table scrolls horizontally on mobile rather than overflowing
- Testimonial wall collapses from 2 columns to 1 on mobile
- FAQ items expand on click (and only one is open at a time)
- HubSpot meetings iframe loads in the final CTA section
- Cookie banner appears on first visit, hides after Accept/Reject

## Out of scope (current pass)

- SEO meta/schema beyond basic `<title>` and `<meta description>` — these pages are paid/outbound traffic
- A/B test variants
- Server-side rendering or any framework
- Pricing comparison tables (competitor pricing changes too often to commit to in static copy)
- Category index pages beyond `/compare/` — add when there's actual volume in a new category

## GitHub repo rename

The repo is named `levvy-comparison` on GitHub for historical reasons. Now
that it hosts more than comparisons, consider renaming to `levvy-landing`
via GitHub Settings → General → Rename repository. Existing remotes
auto-redirect after rename so the local clone keeps working.
