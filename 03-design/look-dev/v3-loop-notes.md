# Look-dev v3: the full loop
2026-09-27 · Section 8 step 6, third round · Storyboard v5 · v1 and v2 kept alongside

## How to open it
Double-click `v3-loop.html` (it needs an internet connection, because three.js loads from jsDelivr).

| Do this | What happens |
|---|---|
| Wait about 8 s | The lighthouse builds itself, its lamp lights, and the world grows around it. You land at Home. |
| Scroll ↓ (wheel, trackpad, swipe, ↓, Space) | Glide forward to the next stop. More scrolling chains on to the stops after. |
| Scroll ↑ from Home | Climb the lighthouse straight to the lantern room (the links). Scroll ↑ anywhere else goes back a stop. |
| Hover anywhere | A wave of lifting, glowing blocks follows the cursor over the land. It's strongest on the featured building, and the ring cursor appears there. |
| Click the featured building | Home: the lighthouse's blocks jump. Project stops: the building bursts into blocks and the Summary panel opens; **[ Close ]** or Esc rebuilds it. Clicks anywhere else do nothing. |
| At the lantern room: ← → (keys, arrows or carousel) | The lamplight motes scatter and re-form into the next link's icon. Clicking the name opens the link; the URLs are still to be added. |
| **Sound: Off** (bottom-left) | Turns on the generated ambience, hover ticks, and glide, burst and link sounds. Remembered for next time. |
| R | Replays the opening. |

## The loop (one visit = one day)
| Stop | Place | Light | Featured building |
|---|---|---|---|
| Home | Lighthouse on its headland; the bay, the valley and the mountain beyond | Morning | The lighthouse (click: blocks jump) |
| 01 | Village in the valley | Late morning | The clock tower |
| 02 | Gorge: two giant crowned statues with lanterns flanking the river | Silver afternoon | The statues |
| 03 | Lake: island pavilion, with the castle-city beyond | Late afternoon | The pavilion |
| 04 | Tiered white castle-city with its rock prow and spire | Sunset | The city |
| 05 | White sea castle on the bay shore by the harbor; the lighthouse lamp comes on across the bay | Dusk | The sea castle |
| (passage) | Sea cave under the lighthouse: crystals wake up, the carved seal's runes ignite, up the stairwell to the lamp | Night | — |
| Links | The lantern room: lamplight motes form each link's icon, beams sweep the night sea | Night | The motes |
| (passage) | Out through the glass, dawn, back down to Home | Dawn | — |

## Checked
- **Screenshots:** every stop and every passage (`screenshots/v3/overview_1.png`, `overview_2.png` and the desktop_* files), plus phone size (phone_*).
- **Real-input test** (`tools/interact-v3.mjs`): 53 of 53 checks pass using the real mouse wheel, hover, clicks and keys. It covers:
  - the full loop in both directions
  - scroll ↑ from Home to the lighthouse top
  - at every stop, a click beside the building does nothing and a click on it opens the panel
  - Close, the links, the keyboard and sound
- **Console:** zero errors and zero warnings.
- **Frame rate** on the owner's laptop, using its built-in Radeon 610M on the light tier: 44–58 fps at the stops, 46–47 fps at Home and the village during the real-input run. Numbers are in 05-research/perf-budget.md.

## Known limits
- **Look:** the look is the build video's design language made in code (our own textures and models), not its exact shader pack. Trees and water are the furthest from it.
- **Sound:** generated placeholder sound. It's checked to start and stop, but I can't listen to it.
- **Real phones:** not yet tested. Phone layout is checked by emulation, and touch swipe is written but untested on a device.
- **Content:** all text and links are placeholders until the owner supplies them.
