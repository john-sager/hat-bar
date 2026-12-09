# Brand mark assets

## Current (wired in site chrome)

Circular logo from Ann’s arched BRANDED hat bar mark. **Transparent** outside the white disc — no gray square padding.

| File | Use |
|---|---|
| `logo-circle.png` | Primary 256×256 transparent circle (header / UI) |
| `logo-circle@2x.png` | 512×512 retina companion (`srcset` 2x) |
| `logo-circle-on-cream.png` | Optional cream-backed circle for busy photo backgrounds |

Favicons live in `public/`: `favicon.ico`, `favicon-32.png`, `favicon-16.png`, `favicon.png` (32), `apple-touch-icon.png` (cream 180).

## Women-only variants (review / swap candidates)

Extracted from the same source mark (crop + mask, not redrawn). Lettering removed. See Library board under `media/demos/logo-variants/` for side-by-side mocks.

| File | Notes |
|---|---|
| `women-only-circle-tight-faces-nudge-large.png` (+ `@2x`) | **John pick (refined D)** — tight faces, nudged down/right, scaled larger |
| `women-only-circle-d-refined.png` (+ `@2x`) | Alias of nudge-large (same pixels) |
| `women-only-circle-tight-faces-nudge-large-on-cream.png` (+ `@2x`) | Cream disc `#FAF6EF` of refined D |
| `women-only-circle-optical-large.png` (+ `@2x`) | Earlier optical-large candidate (centered) |
| `women-only-circle-optical-large-on-cream.png` (+ `@2x`) | Cream disc of optical-large |
| `women-only-circle-tight-faces.png` (+ `@2x`) | Original D tight crop (left brim tighter to edge) |
| `women-only-circle-balanced.png` (+ `@2x`) | Mid scale with more margin |
| `women-only-circle-empty-lower.png` (+ `@2x`) | Original art placement; empty lower where text was |
| `women-only-transparent.png` / `-512` / `-256` / `-hires` | Line art only, no disc |
| `women-only-mark.svg` / `women-only-mark-tight.svg` | Traced SVG from cleaned bitmap |

Site components still point at `logo-circle.png` until a variant is chosen.
