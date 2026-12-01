# Showroom layout and sizes

## What changed
- **Real-world sizes.** The AI-built models are all exported about 1.9 units wide, so every piece looked tiny next to the room. Each piece in `src/data/showroomPieces.js` now has a `width` (its real width in metres) and a `raw` size (as exported). The scale, floor shadow, hotspot height and camera fallback are worked out from those two numbers.
- **Four new pieces.**
  - Living room: `cream-l-shaped-sofa`, `chaise-u-sofa`, `premium-sofa`.
  - Bedroom: `premium-wardrobe`.
  - They were shrunk from 500,000 to 1,000,000 triangles and 2048 px PNG textures to 24,000 to 40,000 triangles and WebP textures (22 to 38 MB down to 0.7 to 1.2 MB each). Normals are left out of the files because the site rebuilds them when loading.
  - Their card pictures are drawn from the 3D model: `public/products/<id>.webp` in all four sizes.
- **Bigger rooms.** `src/showroom/scene.js` now has one floor plan at the top (`XA`, `XB`, `LEFT`, `RIGHT`).
  - Living room: 13.9 m wide, five sofas in two rows with an aisle.
  - Bedroom: 11 m wide, three beds along the back wall and a wardrobe on each side wall.
  - Dining and kitchen: unchanged apart from sitting next to the wider bedroom.
- Decor (rugs, windows, art, plants, lamps, lights, signs) and the walking limits follow the new floor plan.
- `public/sw.js` cache version bumped to `dirwa-v2` so returning visitors get the new models.

## Download size (built for phones)
- All 12 showroom models: about 10.8 MB in total, down from about 18 MB, and far below the 700 MB of raw files.
- Per room: bedroom about 4.1 MB, living room about 4.7 MB, dining and kitchen about 1.7 MB.
- On phones the site only downloads the first room it shows (the bedroom) and fetches the others when the visitor goes there.
- The textures in the eight earlier models were 2048 px; they are now 1024 px. That cuts phone graphics memory to a quarter, which is what stops phones from crashing or going black.
- Phones use three room lights instead of four.

## Floor plan (metres)
| Room | x | z |
| --- | --- | --- |
| Living | -20.4 to -6.5 | -4.5 to 4.5 |
| Bedroom | -5.5 to 5.5 | -4.5 to 4.5 |
| Dining and kitchen | 6.5 to 14.1 | -4.5 to 4.5 |

## Adjusting a piece
Edit its row in `src/data/showroomPieces.js`:
- `width`: real width in metres (the piece grows or shrinks to match, keeping its proportions).
- `pos: [x, z]` and `ry`: where it stands and which way it faces (0 faces the visitor).
- Keep about 1 m of clear floor between pieces. The podium under each piece adds about 0.3 m on every side.

## Things to confirm with Dirwa
- The widths are estimates. Confirm the real sizes of each piece.
- "premium-sofa" is black with red trim (not blue) and "premium-wardrobe" is cream/white (not brown): these are the real colours in the files received.
- The three new sofas and the new wardrobe have no price yet. Add `price` to their rows.
- The shrunk models show a few tiny pinholes if you zoom in very close. They are not visible at room distance.
