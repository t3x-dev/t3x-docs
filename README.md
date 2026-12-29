# T3X Docs

Docusaurus documentation site for T3X.

## Local Development

```bash
npm ci
npm start
```

Open the URL printed by Docusaurus.

The docs dev server uses port `3001` so it can run at the same time as the
T3X core WebUI on port `3000`.

## Build

```bash
npm run build
```

The site is currently deployed at <https://docs.t3x.dev>.

Set `SIGN_UP_OPEN=true` when anyone can sign up. The header button then opens T3X instead of the
website. The website has the same switch, `VITE_SIGN_UP_OPEN`.
