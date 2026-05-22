# ADR 0001 — Astro + Keystatic + Vercel + Tailwind

**Status:** Accepted  
**Date:** 2026-05-21

## Context

birdman.dev is a personal portfolio with a single scrolling main page, a blog (essays with individual URLs), and a hidden brand reference page. Content updates include new essays, monthly goal/now updates, and occasional project/release additions. The owner is a solo developer who wants to publish from anywhere (including mobile) without a local dev environment.

## Decision

**Framework:** Astro  
**CMS:** Keystatic (GitHub mode)  
**Hosting:** Vercel  
**CSS:** Tailwind CSS

## Rationale

**Astro over Next.js:** The site is 95% static content. Astro ships zero JS by default — only interactive components (mini-player, tweaks panel) opt in as React islands. Next.js would add server complexity and bundle weight with no benefit for a portfolio.

**Keystatic over Sanity/Contentful:** Content lives in the repo as MDX/YAML — no external database, no vendor lock-in, no monthly bill. GitHub mode enables the admin UI on the deployed site so posts can be written from anywhere. Git is the version history.

**Keystatic GitHub mode over local mode:** Owner travels frequently and needs to publish without a dev machine. GitHub mode commits directly to the repo via GitHub OAuth, triggering a Vercel redeploy.

**Vercel over Netlify/Cloudflare Pages:** Best-in-class Astro adapter, Keystatic GitHub mode works out of the box, generous free tier for a personal site.

**Tailwind over inline styles:** The prototype uses inline React style objects. Tailwind maps the `BRAND` token palette to a custom config (`text-sunset`, `bg-brand`, etc.), making components readable and maintainable without a CSS preprocessor.

## Consequences

- Astro adapter required (not pure static) — needed for Keystatic's server routes in GitHub mode.
- React kept as a dependency for existing `BirdSeal`, `Wordmark`, `Lockup` components used as Astro islands.
- Content schema changes require updating `keystatic.config.ts` (in repo), not a CMS dashboard.
