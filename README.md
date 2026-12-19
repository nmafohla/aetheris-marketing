# Aetheris marketing page

The public page for Aetheris School OS at [schools.hakili.online](https://schools.hakili.online). It explains the product to heads and school boards and links to the live demo at [school.hakili.online](https://school.hakili.online). The app itself lives in a separate repository.

Aetheris is a demonstration by Hakili Tech (Pvt) Ltd. The page must not claim live fee collection, payment-processor partnerships, prices or results that have not been approved.

## Architecture

A static site with no build step and no framework.

| Path           | What it is                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------- |
| `index.html`   | The page                                                                                      |
| `404.html`     | Not-found page                                                                                |
| `css/base.css` | Fonts, colour tokens, type, buttons, header, footer                                           |
| `css/page.css` | Section layouts and motion                                                                    |
| `main.js`      | Mobile menu, header shadow on scroll, Head/Bursar/Parent tabs, reveal on scroll, contact form |
| `img/`         | Screenshots captured from the live demo (Demo School, sample data)                            |
| `fonts/`       | Self-hosted Newsreader and Instrument Sans, SIL Open Font License                             |
| `e2e/`         | Playwright and axe browser tests                                                              |

The contact form does not send anything. It opens a pre-filled email draft to `marketing@hakili.co.zw` in the visitor's mail app.

## Prerequisites

- Node.js 20 or later, for the tests only
- Any static file server, for example `python3 -m http.server`

## Environment variables

The site reads none. The tests read one:

| Variable   | Used by    | Value                                                                            |
| ---------- | ---------- | -------------------------------------------------------------------------------- |
| `BASE_URL` | Playwright | The address of a served copy of this folder, for example `http://127.0.0.1:8133` |

## Local setup

```bash
python3 -m http.server 8133 --bind 127.0.0.1
```

Open http://127.0.0.1:8133. Serve from the repository root, because asset paths start with `/`.

## Tests

```bash
npm install
npx playwright install chromium
BASE_URL=http://127.0.0.1:8133 npm run test:e2e
npm run format:check
```

See [e2e/README.md](e2e/README.md) for what the browser tests cover.

## Deploys

Vercel project `aetheris-marketing`, connected to this GitHub repository. Every pushed branch gets a preview URL. Merging to `main` deploys production to `schools.hakili.online`. There is no build command; Vercel serves the repository root as static files.
