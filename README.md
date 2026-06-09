# React Portfolio Theme — way4tech.com replica

A **Websites Portal theme** that replicates the [way4tech.com](https://way4tech.com) design system in React. Odoo purple brand (`#714B67`) + teal accent (`#00A09D`) + Inter font, dark hero sections, gradient CTAs.

This is a working, modular React/Next.js project. Each section is a real React component (JSX) with its own CSS. Run it like any Next.js app for local dev. The portal imports the built sections as editable drag-drop blocks.

## Sections

15 reusable, fully-editable sections under `Way4Tech` category in the portal palette:

| Slug | Component | What it is |
|---|---|---|
| `w4-header` | `Way4Header` | Sticky navigation with logo, nav links, CTA, mobile burger |
| `w4-page-header` | `Way4PageHeader` | Inner-page header (dark/gradient/light variants) |
| `w4-hero` | `Way4Hero` | Dark-purple homepage hero with stats grid + trust strip |
| `w4-highlights` | `Way4Highlights` | 3 icon-cards row of differentiators |
| `w4-services` | `Way4Services` | Services grid (9 cards) |
| `w4-modules` | `Way4Modules` | Dense 4-col Odoo modules grid (12 cards) |
| `w4-solutions` | `Way4Solutions` | Industry solutions on purple gradient (9 cards) |
| `w4-products` | `Way4Products` | Production-ready Odoo modules listing (6 cards) |
| `w4-case-studies` | `Way4CaseStudies` | Deployments grid with metric pills (6 cards) |
| `w4-integrations` | `Way4Integrations` | Integrations grid (12 logo+name cards) |
| `w4-why-us` | `Way4WhyUs` | Dark "why us" section, left intro + right card grid |
| `w4-faq` | `Way4Faq` | FAQ accordion with intro column |
| `w4-cta` | `Way4Cta` | Gradient CTA banner with 2 actions |
| **`w4-contact-form`** | `Way4ContactForm` | **Dynamic contact form — see below** |
| `w4-footer` | `Way4Footer` | Brand + 4 link columns + contact strip + copyright |

## The dynamic Contact Form

`Way4ContactForm` (slug `w4-contact-form`) is the centerpiece. **Everything about where and how the form posts is editable** from the visual builder — no code changes needed.

Props (all editable via section meta):

| Prop | What it does |
|---|---|
| `endpoint` | URL to POST to. Default: `https://portal.way4tech.com/wp/api/lead`. Set to ANY URL — your own CRM, Webhook, Zapier, Slack incoming webhook, custom backend, whatever. |
| `method` | HTTP method (`POST`/`PUT`/`GET`). |
| `headers_json` | JSON string of headers, e.g. `{"Content-Type":"application/json","X-Api-Key":"sk_..."}`. |
| `payload_template` | JSON template with `{{field}}` placeholders. Empty = send raw form data. Non-empty = remap/hardcode fields. Example: `{"lead":{"contact_name":"{{name}}","email":"{{email}}","description":"{{message}}"}}` |
| `source_tag` | Goes into the payload as `_source`. Useful as Odoo lead source. |
| `team_id` / `user_id` | Passed through to payload. Optional. |
| `success_message` / `error_message` | What the user sees after submit. |
| Sidebar | `sidebar_email`, `sidebar_alt_email`, `sidebar_phone`, `sidebar_whatsapp`, `sidebar_locations` (comma-separated). |
| `service_options_json` | Services dropdown options as a JSON array of strings. |

How it works at runtime (`Way4ContactForm.js`):
1. Reads `data-w4-form-config` JSON attribute on the section root.
2. Listens for form submit.
3. Builds payload: substitutes `{{field}}` in `payload_template` if non-empty, otherwise sends raw form data as JSON. Also adds context fields `_source`, `_url`, `_ts`.
4. Fires `fetch(endpoint, { method, headers, body })` with the configured everything.
5. Pre-fills hidden inputs from URL query: `?service=…`, `?product=…`, `?utm_source=…`, etc.

To point the form at, say, a Slack incoming webhook instead of Odoo:
- `endpoint` = `https://hooks.slack.com/services/...`
- `headers_json` = `{"Content-Type":"application/json"}`
- `payload_template` = `{"text":"New lead: {{name}} <{{email}}> — {{message}}"}`

That's it. No JS edits.

## Design tokens

CSS variables exposed via the portal renderer from `theme.json`:
- `--primary` `#714B67` (Odoo purple)
- `--primary-dark` `#5C3D54`
- `--primary-light` `#875A7B`
- `--accent` `#00A09D` (teal)
- `--ink-900` `#1a1230` (dark text / dark sections)
- `--ink-950` `#110a20` (deepest)
- `--gradient-primary` `linear-gradient(135deg, #875A7B 0%, #5C3D54 100%)`
- `--gradient-accent` `linear-gradient(135deg, #00A09D 0%, #714B67 100%)`
- `--font-body` / `--font-display`: Inter

## Adding new sections

```bash
# 1. Create the component
# components/sections/MyThing.jsx — React component + meta export
# components/sections/MyThing.css — optional styles
# components/sections/MyThing.js  — optional vanilla IIFE for runtime interactivity

# 2. Build
npm run build:sections
# emits sections/<slug>.{html,css,js,json}

# 3. Commit + push
git add -A
git commit -m "Add MyThing"
git push origin main

# 4. Re-fetch the theme on the portal:
# Websites Portal → Themes → React Portfolio Theme → "Fetch from GitHub"
```

## Local dev

```bash
npm install
npm run dev
# open http://localhost:3000 — Next.js routes render the sections so you can iterate visually
```

## Authoring conventions

- Pattern is identical to `tools-theme`: `.jsx` declares the section + `meta` export; sibling `.js` handles runtime; sibling `.css` for styles.
- Props default to way4tech.com's actual content so the section drops in usable. Override anything in the portal's visual builder.
- Use the shared CSS tokens (`--primary`, `--ink-900`, `--gradient-primary`, etc.) so the section adapts when the theme palette changes.
- `dangerouslySetInnerHTML` is used only for FAQ lede where the user might want to embed a `<a>` — sanitize at portal level if needed.

## License

Author: **Waqas Riasat**. Internal use for way4tech.com replication.
