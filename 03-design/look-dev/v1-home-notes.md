# Look-dev v1: Home
2026-09-27 · Section 8 step 6 · Storyboard v5, sections 0–2 (loader, intro, Home)

## How to open it
Double-click `v1-home.html`. It opens in the browser and plays the full opening. It needs an internet connection, because three.js loads from jsDelivr.
- **R** replays the opening.
- Hover over the lighthouse to lift its blocks.
- `?q=high` forces the full-quality tier, and `?q=low` the light tier. The page picks one itself from your graphics chip.

## What it proves
- **The look:** textures, light, haze, bloom and color grade in the build video's style. Every texture and model is generated in code and is our own.
- **The loader:** the lighthouse builds itself block by block, each block a wireframe outline first; the tiny progress line and counter sit below.
- **The intro:** the lamp ignites, the beam sweeps, the light floods the screen, the world grows outward from the lighthouse's base, the camera swoops down (the one eased camera move), the blocks separate with glowing seams and settle, and the UI un-scrambles.
- **Home:** the lighthouse on its cliff headland, the bay, the winding river, the red-roofed village with its clock tower, the forests, and the far mountain with the castle-city. Hovering lifts the blocks under the cursor with glowing seams and brightens the lamp, igloo.inc-style.

## Screenshots
`screenshots/v1/`:
- desktop checkpoints 01–07
- the light tier's Home, for comparison
- phone-size loader, Home and hover
- side-by-side comparisons: `compare_home_vs_build-0005.jpg`, `compare_swoop_vs_build-0135.jpg`

Retake them with `tools/shoot.mjs`, and measure with `tools/measure.mjs`. Both need Playwright installed; usage is at the top of each file.

## Honest gaps against the build video
- **Foliage** is the biggest gap. The build video's trees are soft, fluffy clusters of fine leaves; ours are clean leaf blocks. Closing it means extra leaf cards sticking out of the canopies and finer leaf textures.
- **The sky** is a little greyer and flatter than the build video's bright cumulus with sun glare.
- **The far mountain and hills** are coarse blocks under haze. Fine at this distance, but visibly blockier than the build video's rock detail.
- **Numbers** are in 05-research/perf-budget.md. The full tier is too heavy for this laptop's built-in graphics; the light tier runs at 45–53 fps.
