# Serotonin Connect2Close · Community Outreach Kit

Franchisee kit for community outreach: partner and business outreach materials, scripts, leave-behinds and follow-up, filled in with each center's details.

Live site: https://serotonin-connect-2-close.netlify.app · Netlify site `serotonin-connect-2-close` (ID `877ee597-168c-4772-91fb-8758309d60d1`)

## Status of this repo
Assembled Dec 23, 2026, from the live production deploy (`6b05cd87a54d26ac5df1371a`). The only change: Windermere's main number was corrected to (407) 347-0101, deployed as `6b2c798b9af8466e9d31373a`. The app has always been deployed straight to Netlify without Git.

- It's a **static site**: no Netlify Functions, no build step and no database. `site/` is published exactly as-is.
- `site/_ds/…` is the Serotonin Centers design system bundle (tokens, fonts, styles) exported from Claude Design. Its `hex-emboss-light*.png` pattern tokens point at files that aren't deployed. They also 404 in production and the app doesn't appear to use them.

## Files
| Path | What it is |
|---|---|
| `site/index.html` | The whole app: markup, styles and logic |
| `site/outreach-kit-data.js` | Content: centers (phones incl. WhatConverts print numbers, addresses, socials) and outreach copy |
| `site/support.js` | Runtime helper from the Claude Design export |
| `site/assets/` | Logos, QR placeholder, and the photo library: `photos-thumb/` and `photos-jpg/`, 129 photos each. File names are built in code from the lists in `_libBase()` in `index.html`, so add new photos there too. |
| `site/_ds/` | Design system tokens, fonts and styles |

## Run locally
```bash
cd site && python3 -m http.server 8080   # open http://localhost:8080
```

## Deploy
`npx netlify deploy --dir site --prod --site 877ee597-168c-4772-91fb-8758309d60d1`. Or link this repo in Netlify with publish directory `site` and no build command.
