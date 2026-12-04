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

Photo generation stopped after 2 usable photos at full resolution:
Canva hit its credit quota, ElevenLabs has too few credits for one image,
and the Vercel AI Gateway requires a card on file. When credits are available,
these placeholders should be replaced with photos (in this priority order):

1. p07 step 1 (dashboard defrost controls) and step 4 (cleared windshield)
2. Cover PIPES panel and p18 hero (under-sink pipes, faucet trickle)
3. Cover HEATING, WINDOWS, ROOFS, ICY WALKWAYS, POWER OUTAGES, PLANTS & PETS
   (each should be the hero photo of its interior page: 25/26, 28, 29/30, 32, 36, 33/34)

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
