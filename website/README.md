# DOFT Website

This directory contains the public-facing website for DOFT — Delayed
Oscillator Field Theory.

The website combines the research overview, the Study 06 figures and the
Study 07 arrival test. Public references lead to material readers can open.
For private records, explain the scope of access and link to the access note.

## Editorial principles

- Lead with the physical question rather than the project history.
- Distinguish measurements, causal results, model-dependent interpretations,
  falsifications, and open conjectures.
- Treat negative results and retractions as part of the research record.
- Keep study code and data in their source repositories.
- Do not import or execute anything from `legacy/`.
- Use English throughout the public site.

The Spanish Study 06 HTML supplied as a design and content reference remains a
local-only file named `draft.html`. It is intentionally ignored by Git.

## Local development

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

The local server normally starts at <http://localhost:3000>.

## Verification

```bash
npm run lint
npm test
```

`npm test` builds the site and verifies its server-rendered HTML. No hosting
credentials or live deployment are required.

## Main files

- `app/page.tsx` — website content and semantic structure
- `app/research-navigation.tsx` — shared research header and study footer links
- `app/dynamics/page.tsx` — Study 06 figures and in-depth evidence discussion
- `app/arrival-map-test/page.tsx` — layout and editorial guidance for Study 07
- `app/globals.css` — visual system and responsive layout
- `app/layout.tsx` — metadata and document shell
- `public/doft-social-card.jpg` — generated editorial social-preview image
- `public/figures/` — English re-renderings of the versioned Study 06 charts
- `scripts/generate_dynamics_figures.py` — reproducible figure generator

## Public routes

| Route | Purpose |
| --- | --- |
| `/` | Global DOFT overview |
| `/dynamics/` | Study 06 dynamics, figures, notation, and evidence limits |
| `/arrival-map-test/` | Study 07 arrival predictions, detector checks and data |
| `/doft-lab/` | Collaboration information and sign-in for the private Lab |

## GitHub Pages

The deployment workflow is
`.github/workflows/deploy-website-pages.yml`. It builds the static website from
`website/` and publishes `website/out/`.

The production URL is:

<https://doft.space/>

The static build is configured for the root of that domain. It intentionally
does not add the repository name as a URL prefix.

In the GitHub repository settings, select **Settings → Pages → Source: GitHub
Actions**, set the custom domain to `doft.space`, and enable HTTPS after GitHub
finishes provisioning the certificate. GitHub ignores `CNAME` files when Pages
is published with a custom Actions workflow, so no such file is required here.

## Evidence dates

The five Study 06 figures use revision `5e2889b`, reviewed on 24 July 2026.
Study 06 closed on 29 July. Keep the link to the public plotting script
pinned to the revision used to draw the figures.

The Study 07 report, figures and tables come from a notebook export.
Keep `content.generated.ts` and its assets together. When a new version
arrives, check the editorial note against that version’s public table and
review the page date separately from the test date.
