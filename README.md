# azhyshchev.de

Source of [azhyshchev.de](https://azhyshchev.de), the portfolio of Mikhail Azhyshchev, AI-Enabled Automation Engineer based in Munich. The site is bilingual (English and German).

## What this repository is

The static website only: plain HTML, CSS and vanilla JavaScript. No framework and no build step. GitHub Pages publishes the `main` branch and serves it on the custom domain defined in `CNAME`.

The backend services behind the site are not part of this repository. They run on Google Cloud Run (europe-west3) and live in separate private repositories:

- AI Sales Consultant: the chat widget in `js/chat-widget.js` talks to a Cloud Run service.
- AI Readiness Checker: the page is in `ai-checker/`, the API runs on Cloud Run.

## Structure

```
.
├── index.html, mobile.css, index.md   landing page, shared styles, markdown version for AI agents
├── articles/  projects/  experience/  skills/  cv/  certifications/  contact/
├── de/                                German counterparts (hreflang pairs)
├── ai-checker/                        AI Readiness Checker page (UI only)
├── js/                                chat widget, cookie consent, navigation, WebMCP
├── fonts/                             self-hosted fonts
├── impressum/  datenschutz/  agb/     legal pages
├── .well-known/                       agent-card.json, agent.json
├── llms.txt  robots.txt  sitemap.xml  feed.xml
└── tests/                             WebMCP test
```

## Conventions

- English pages have German counterparts under `/de/`. Both carry canonical and `hreflang` links, and all URLs are listed in `sitemap.xml`.
- Pages use absolute asset paths (`/mobile.css`, `/js/nav.js`).
- Google Analytics 4 loads only after cookie consent (`js/cookie-consent.js`).
- AI visibility: `llms.txt`, `index.md`, schema.org JSON-LD and `.well-known/agent-card.json`.

## Run and test locally

```
python -m http.server 8000     # open http://localhost:8000
node tests/test_webmcp.js
```

## Deploy

Push to `main`. GitHub Pages publishes the site automatically.

## License

No license file yet. Until one is added, all rights are reserved by the author.
