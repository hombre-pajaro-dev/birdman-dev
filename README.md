# birdman.dev

Personal portfolio for [Gerardo Rendon](https://birdman.dev) — software developer, musician, writer, adventurer.

Built with Astro + Keystatic + Vercel + Tailwind. See [`docs/adr/0001`](docs/adr/0001-astro-keystatic-vercel-tailwind.md) for why.

## Stack

| Layer | Tool |
|---|---|
| Framework | [Astro 5](https://astro.build) |
| CMS | [Keystatic](https://keystatic.com) (GitHub mode) |
| Hosting | [Vercel](https://vercel.com) |
| CSS | [Tailwind CSS v3](https://tailwindcss.com) |

## Local dev

```bash
npm install
npm run dev
```

Site: `http://localhost:4321`  
CMS admin: `http://localhost:4321/keystatic`

In dev, Keystatic runs in **local mode** — edits write directly to `src/content/` with no GitHub auth needed.

## Content

All dynamic content lives in `src/content/` and is edited via the Keystatic admin.

| Path | What |
|---|---|
| `src/content/writing/` | Essays (MDX) |
| `src/content/projects/` | Software cards (YAML) |
| `src/content/releases/` | Music releases (YAML) |
| `src/content/adventures/` | Travel log (YAML) |
| `src/content/now.yaml` | Current status (coding/playing/reading/wandering) |
| `src/content/goals.yaml` | Season goals with progress % |

## Routes

| Route | Description |
|---|---|
| `/` | Main scrolling portfolio |
| `/writing/[slug]` | Essay pages |
| `/brand` | Brand identity guide (unlisted) |
| `/keystatic` | CMS admin (GitHub mode on deployed site) |

## Deployment

1. Connect repo to Vercel
2. Add environment variables:

```
KEYSTATIC_GITHUB_CLIENT_ID=...
KEYSTATIC_GITHUB_CLIENT_SECRET=...
KEYSTATIC_SECRET=...
```

[Keystatic GitHub mode setup →](https://keystatic.com/docs/github-mode)

## Brand

Design prototype and reference files in `_design/`. Brand tokens in [`CONTEXT.md`](CONTEXT.md).

## License

Code: MIT. Content + logo: © Gerardo Rendon, all rights reserved. See [`LICENSE`](LICENSE).
