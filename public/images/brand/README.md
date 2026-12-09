# Brand mark assets

## Live (wired in site chrome)

| File | Use |
|---|---|
| `logo-circle.png` | Primary 256×256 circle (header / UI) — white disc + **BRANDED / hat bar** text |
| `logo-circle@2x.png` | 512×512 retina companion |
| `logo-circle-on-cream.png` | Optional cream-backed circle for busy photo backgrounds |
| `logo-circle-transparent.png` | Hero lockup: **no white disc**; **white** faces + BRANDED / hat bar in tagline mix `#d6a994` |
| `logo-circle-transparent@2x.png` | Retina companion for transparent hero lockup |
| `logo-circle-transparent-hires.png` | Pre-resize recomposed mark (optional) |
| `logo-circle-transparent-terracotta-ink.png` (+ `@2x`, `-hires`) | Alt: faces + type both `#d6a994` |
| `logo-circle-on-cream-soft.png` (+ `@2x`) | Soft cream disc fallback |

Favicons live in `public/`: `favicon.ico`, `favicon-32.png`, `favicon-16.png`, `favicon.png` (32), `apple-touch-icon.png` (cream 180).

Homepage hero:
- **Desktop (sm+):** `logo-circle-transparent.png` (+ `@2x`) — white faces + `#d6a994` type at Ann’s source face:type ratio.
- **Mobile:** `logo-wordmark-transparent.png` (+ `@2x`) — raster extract of BRANDED / hat bar only (no drawing), same `#d6a994`, transparent bg; CSS scales up into freed vertical space.

**Extract notes:** dual-channel un-premultiply → solid RGB + coverage alpha; then recompose for hierarchy/spacing/color.

## Canonical women-only circle marks (not wired yet)

Two faces/hats-only circle variants. Later sub-variants derive from these only.

| File | Notes |
|---|---|
| `women-only-circle-full.png` (+ `@2x`) | **full** — women-only, no brim clip (former E) |
| `women-only-circle-full-on-cream.png` (+ `@2x`) | Cream disc `#FAF6EF` of full |
| `women-only-circle-overflow.png` (+ `@2x`) | **overflow** — equal small brim clip both sides (former D″) |
| `women-only-circle-overflow-on-cream.png` (+ `@2x`) | Cream disc of overflow |


## Transparent stroke sub-variants (from full / overflow)

No white disc. Same ink geometry as the circle masters; color via alpha.

| File | Notes |
|---|---|
| `women-only-full-dark.png` (+ `@2x`) | full, dark strokes `#121212`, transparent bg |
| `women-only-full-white.png` (+ `@2x`) | full, white strokes, transparent bg |
| `women-only-overflow-dark.png` (+ `@2x`) | overflow, dark strokes, transparent bg |
| `women-only-overflow-white.png` (+ `@2x`) | overflow, white strokes, transparent bg |

## Extraction masters (optional)

| File | Notes |
|---|---|
| `women-only-transparent.png` / `-512` / `-256` / `-hires` | Line art only, no disc |
| `women-only-mark.svg` / `women-only-mark-tight.svg` | Traced SVG from cleaned bitmap |

Desktop floating chip and other chrome still use `logo-circle.png` (white disc). Women-only stroke variants below remain available for alternate lockups.
