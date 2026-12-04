# The Winter Fix Guide: production notes

## Batch 1 (for review)

| Page | File | Type | Status |
|---|---|---|---|
| 01 | output/p01.png | Front cover | Draft for review |
| 07 | output/p07.png | Fix 01, photographic step sequence | Draft for review |
| 18 | output/p18.png | Fix 10, illustrated repair map | Draft for review |
| 24 | output/p24.png | Illustrated decision map | Draft for review |

Each page is rendered at 2400 x 3600 px (2:3 portrait), flat and straight-on.

## Image assets

| Asset | Source | Used on |
|---|---|---|
| assets/photos/p07-frozen-windshield.jpg | AI-generated photo (Canva) | p07 hero, cover CARS & GARAGES |
| assets/photos/p07-scraper-gloved-hand.jpg | AI-generated photo (Canva) | p07 step 2, cover inset |
| assets/illustrations/*.svg | Hand-built vector illustrations | p07 steps 1, 3, 4; p18; p24; cover panels |

Visual system decision: every image except the two photos above is drawn by Claude
as vector illustration (gradients, lighting, soft shadows, light grain). No external
image generator is used from here on. The two photos stay on p07 and on the cover.

## Safety guidance checked against

- CDC, carbon monoxide basics: never run a vehicle in a garage attached to a house, even with the door open.
- American Red Cross (frozen pipes guidance as republished by local agencies): keep the faucet open,
  apply heat with a hot towel, hair dryer, or space heater, never an open flame; call a licensed
  plumber if the frozen section can't be found, reached, or thawed; check other faucets.
- Heat pump manufacturers' troubleshooting pages (Carrier, Trane, Lennox, Bryant): some frost is normal
  and defrost cycles clear it; heavy ice or a buried unit needs clearing; persistent ice means a pro.

The full source list belongs on page 40. No URLs or citations are printed on these pages yet.

## Rebuild

```
node build/render.js            # all pages
node build/render.js p07 p18    # selected pages
```
