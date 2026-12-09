# Brand mark assets

## Live (wired in site chrome)

| File | Use |
|---|---|
| `logo-circle.png` | Primary 256×256 transparent circle (header / UI) — **includes BRANDED / hat bar text** |
| `logo-circle@2x.png` | 512×512 retina companion |
| `logo-circle-on-cream.png` | Optional cream-backed circle for busy photo backgrounds |

Favicons live in `public/`: `favicon.ico`, `favicon-32.png`, `favicon-16.png`, `favicon.png` (32), `apple-touch-icon.png` (cream 180).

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
| `women-only-full-terracotta.png` (+ `@2x`) | full, strokes `#d6a994` (= `color-mix(in srgb, var(--brand-terracotta) 72%, var(--brand-sand) 28%)` / `.hero-brand-mark`), transparent bg |
| `women-only-overflow-dark.png` (+ `@2x`) | overflow, dark strokes, transparent bg |
| `women-only-overflow-white.png` (+ `@2x`) | overflow, white strokes, transparent bg |

## Extraction masters (optional)

| File | Notes |
|---|---|
| `women-only-transparent.png` / `-512` / `-256` / `-hires` | Line art only, no disc |
| `women-only-mark.svg` / `women-only-mark-tight.svg` | Traced SVG from cleaned bitmap |

Homepage hero lockup (this branch) uses `women-only-full-terracotta.png` (+ `@2x`) beside the title — same geometry/placement as the approved white lockup. Desktop floating chip and other chrome still use `logo-circle.png` until further picks.
