# Performance Budget
Targets plus measured numbers at every milestone. Targets not yet confirmed with the owner.

Phase 0 — initialized 2026-09-27

## Targets
Not confirmed yet (proposed defaults are listed in the project rules; they get written here once the owner confirms them at step 8).

## Measurements

### 2026-09-27 · Look-dev v1 (03-design/look-dev/v1-home.html), Home
Machine: the owner's laptop, Windows 11. Chrome renders on the AMD Radeon 610M integrated GPU (ANGLE D3D11), not the RTX 5070. Viewport 1440×900, DPR 1. Headless Chrome via Playwright, caching disabled.

| Measure | Light tier (auto-picked on this laptop) | Full tier (forced with `?q=high`) |
|---|---|---|
| First frame (loader visible) | ~250 ms after navigation | ~240 ms |
| Download, compressed | 338 KB in 12 requests (three.js from jsDelivr; every texture generated in code) | same |
| World generation (during the loader) | ~1.2 s | ~1.3 s |
| Home: draw calls / triangles | 195 / 1.54 M | 195 / 1.54 M |
| Home: frame rate | 45–53 fps | 17–22 fps |
| Phone-size viewport (390×844, same GPU) | 147 fps | — |

What the tiers change: the light tier renders at DPR 1, drops MSAA for a single-pass edge smoothing, and uses PCF instead of PCF-soft shadows. Measured cost on this GPU: MSAA ×4 alone took the frame rate from 40 to 17.

### 2026-09-27 · Look-dev v2 (03-design/look-dev/v2-home.html), Home + village stop
Same machine and method as v1 (Radeon 610M, 1440×900, light tier auto-picked).

| Measure | Value |
|---|---|
| First frame (loader visible) | ~250 ms |
| Page open → Home (loader + opening), real run | 7.7 s including the three.js download (was about 12 s in v1) |
| Download, compressed | 354 KB in 12 requests |
| World generation | ~1.3 s |
| Home: draw calls / triangles | 196 / 1.62 M |
| Home: frame rate, light tier | 37–42 fps (first v2 pass was 26 fps before leaf cards and grass were thinned near the camera only) |
| Phone-size viewport (390×844, same GPU) | 121 fps |

### 2026-09-27 · Look-dev v3 (03-design/look-dev/v3-loop.html), the full loop
Same machine (Radeon 610M, light tier, 1440×900). Normal mode, not test mode. Shadows re-render only when the light or view region changes; none during these measurements.

| Where | fps |
|---|---|
| Home | 44 (was 33 before chunk LOD); 46 during the real-input run |
| 01 village | 47–48 |
| 02 gorge | 48 |
| 03 lake | 57 |
| 04 castle-city | 58 |
| 05 sea castle | 53 |
| Links (lantern room) | 42 (was 28 before skipping the far world inside the room) |

| Measure | Value |
|---|---|
| Page open → Home, real run | 8.2–8.4 s including the three.js download |
| World generation | ~2.3 s (512×512 blocks, 8 structures) |
| Download, compressed | ~410 KB |
| Main-pass triangles at Home, before LOD | ~2.75 M |
| Shadows' share of frame cost | ~20–25 % (fps with shadows off: Home 41 → with LOD higher) |

### 2026-09-27 · Look-dev v4 (03-design/look-dev/v4-world.html), the full loop with the detailed look
Same machine (Radeon 610M, light tier, 1440×900). Normal mode, not test mode. No shadow re-renders during the measurements.

| Where | fps |
|---|---|
| Home | 39–40 (v3: 44) |
| 01 village | 44 (v3: 47–48) |
| 02 gorge | 41 (v3: 48) |
| 03 lake | 48 (v3: 57) |
| 04 castle-city | 53 (v3: 58) |
| 05 sea castle | 51 (v3: 53) |
| Links (lantern room) | 40 (v3: 42) |

| Measure | Value |
|---|---|
| Page open → Home, real run | 8.4 s including the three.js download |
| World generation | ~2.6 s |
| Main pass at Home | 280 draw calls, 1.60 M triangles |
| Frame rate at Home with each feature switched off | sun rays 40 → 41; plants 38 → 38 (nearly free); shadows 38 → 47; bloom no change |
| Sun-ray pass | the first version (half resolution, its own full-resolution composite) cost 3–6 fps; now it's quarter resolution and added in the final grade pass: 1–2 fps |

Not measured yet:
- a real phone GPU (the phone-size number above is the laptop GPU)
- the RTX 5070, since Chrome picks the integrated GPU
- throttled mobile connections
- the full opening sequence's frame rate, which was only checked by screenshots.
