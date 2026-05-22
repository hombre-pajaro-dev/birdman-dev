# birdman.dev — Project Context

**birdman.dev** is the personal portfolio and publishing home of Gerardo Rendon (Hombre Pájaro) — software developer, musician, writer, and adventurer.

---

## Site structure

| Route | Description |
|---|---|
| `/` | Main scrolling portfolio — single page, anchor nav |
| `/writing/[slug]` | Individual essay pages |
| `/brand` | Brand identity guide — unlisted, not linked from nav |
| `/keystatic` | CMS admin (GitHub mode, deployed) |

The main page (`/`) is a **single scrolling page** with anchor sections. There is no client-side routing on the main page — all nav links are `#anchors`.

---

## Content model

Managed in Keystatic. Content lives in the repo as Markdown/MDX + YAML.

### Collections (multiple items)

| Name | Description |
|---|---|
| `writing` | Essays and field notes — MDX, individual pages at `/writing/[slug]` |
| `projects` | Software projects — cards only, no individual pages |
| `releases` | Music releases — cards only, no individual pages |
| `adventures` | Travel log entries |

### Singletons (single editable objects)

| Name | Description |
|---|---|
| `now` | Current status — coding / playing / reading / wandering |
| `goals` | Season goals with progress percentages — updated monthly |

---

## Brand

The `BRAND` token object (from `brand.jsx`) is the source of truth for the palette. Tailwind config extends these as custom tokens.

| Token | Hex | Role |
|---|---|---|
| `bg` | `#0E1320` | Root canvas |
| `surface` | `#161C2E` | Cards / panels |
| `surfaceHi` | `#1F2640` | Raised panels |
| `ink` | `#A1C0DB` | Tech Blue |
| `twilight` | `#766187` | Twilight Purple |
| `fg` | `#EDE6E0` | Primary text — warm bone |
| `fgMuted` | `#A89F9A` | Secondary text |
| `fgSubtle` | `#6E6862` | Captions / meta |
| `border` | `#2A2F44` | Dividers |
| `sunset` | `#E97D4D` | Single accent — links, CTAs |

Logo (`logo.svg`) is rendered via CSS mask — never manipulated, recolored via `background-color` on the mask container.

---

## Key terms

**The seal** — The CSS-masked bird logo. Always rendered via the `BirdSeal` component (or its Astro equivalent). Never used as a raw `<img>` with a background tile.

**The identity guide** — The `/brand` page. A brand reference document, not a public-facing page. Shared with collaborators via direct URL only.

**Now** — The four-field current-status strip (coding / playing / reading / wandering). A singleton in Keystatic, updated manually as life changes.

**Goals** — Public season goals with progress bars. Singleton in Keystatic, updated monthly.
