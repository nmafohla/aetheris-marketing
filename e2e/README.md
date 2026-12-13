# End-to-end tests

Browser tests for the marketing page. They read the site address from the environment. Nothing in this folder contains a secret.

```bash
BASE_URL=http://127.0.0.1:8133 npx playwright test
```

`BASE_URL` is required. Point it at this folder served as a static site, or at a deployed preview.

Install once, from this directory:

```bash
npm install
npx playwright install chromium
```
