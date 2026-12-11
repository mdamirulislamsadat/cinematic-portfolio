# Look-dev v2: Home + first stop
2026-09-27 · Section 8 step 6, second round · From the owner's feedback on v1 (01-brief/owner-intake.md, "Look-dev v1 feedback"). v1 is kept.

## How to open it
Double-click `v2-home.html` (it needs an internet connection, because three.js loads from jsDelivr).
- **Scroll** (wheel, trackpad, swipe, or ↓/↑): the camera glides from the lighthouse down the valley to the first project stop, the village, and back.
- **Hover** the lighthouse or the village: the blocks under the cursor lift with glowing seams, and a ring cursor appears.
- **Click** the lighthouse: its blocks jump out and settle.
- **Click** the village: it bursts into glowing blocks and the Summary panel opens. **[ Close ]** or Esc rebuilds it.
- **Sound: Off** (bottom-left) is clickable: an ambient pad and wind, a tick per block on hover, and a swell on open and close. The choice is remembered.
- **R** replays the opening.
- `?q=high` forces the full-quality tier.

## What changed from v1
| Owner feedback | Change |
|---|---|
| "nothing interactive is working" | Scroll glide to the first stop, block hover on the lighthouse and the village, click burst + Summary panel + Close rebuild, lighthouse click, a working sound toggle with generated sound, keyboard. Checked with real mouse, wheel, keyboard and clicks (tools/interact-v2.mjs): 13/13 pass. |
| "cartoonish, push toward the build video's look" | AgX filmic tone mapping with a contrast/saturation grade, a low sun in frame behind the scene (backlit, like the video's hill shot), a stronger key light and less fill, 64-px textures with fine grain, greener grass edges (fewer dirt stripes), fluffy leaf cards on nearby canopies, denser grass and flowers, brighter-edged clouds, haze only in the distance. |
| "12 seconds feel long" | 7.7 s from page open to Home, including loading three.js; about 6.5 s of loader and opening once it's cached. |

## Screenshots
`screenshots/v2/`:
- desktop checkpoints 01–12 (loader → opening → Home → hover → glide → village stop → hover → Summary panel → click burst)
- phone-size Home, village stop and panel
- `compare_v1_vs_v2_home.jpg` (before and after)
- `compare_home_vs_build-0005.jpg`, `compare_glide_vs_build-0135.jpg` (against build-video stills)

## Honest gaps
- **Trees** are closer but still not the build video's soft, fine-leaved canopies.
- **Home** is warmer and darker than v1. If it feels too dim, exposure is a one-line change.
- **Sound** is generated placeholder sound, checked to start and stop, but I can't hear it. Worth a listen.
- **Real phones** aren't tested yet, and touch swiping is written but not tested on a device.
