# Look-dev v4: the world, detailed
2026-09-27 · Section 8 step 6, fourth round · Storyboard v5 · v1–v3 kept alongside

The structure, the path, the stops and the click and hover rules are the same as v3, as you asked. This round is the look, plus your three fixes: scroll, cursor parallax and sound.

## How to open it
Double-click `v4-world.html` (it needs an internet connection, because three.js loads from jsDelivr).

| Do this | What happens |
|---|---|
| Wait about 8 s | The lighthouse builds itself, its lamp lights, and the world grows around it. You land at Home. |
| Scroll ↓ or ↑ (wheel, trackpad, swipe) | The camera moves along the path in proportion to how far you scroll. It takes about 9 mouse-wheel notches from one stop to the next, 12 through the sea cave, and 7 from the links back to Home. If you stop close to a stop, it settles onto it. |
| ↓ ↑ keys, Space, Page Down / Page Up | Glide calmly to the next or previous stop. |
| Move the mouse | The scenery follows the cursor a little. It eases in over about a second, turns at most about 3.5° left and right and 2.3° up and down around the place you're looking at, and that place stays in the middle. |
| Hover anywhere | The wave of lifting, glowing blocks follows the cursor, as before. With sound on, it makes a soft grass-pluck / block-place crunch: clear on the featured building, quiet and sparse on the land. |
| Click the featured building | It bursts into blocks and the Summary panel opens, as before. With sound on, it breaks with a crunch, and Close rebuilds it with soft thunks. Clicks anywhere else still do nothing. |
| **Sound: Off** (bottom-left) | Turns on the ambience: a very low hum, a river, and birdsong by day. The birds fall quiet at night. |
| R | Replays the opening. |

## What changed since v3

### Your three fixes
- **Scroll:** one notch no longer carries you to the next stop. Scrolling is proportional, with about 9 notches per stop, and the camera moves on a slower, smooth spring. It only settles onto a stop when you stop scrolling right next to it.
- **Cursor parallax:** the camera orbits the place you're looking at, toward the cursor. It's gradual, capped at a few degrees, and the place stays centred. It's off on touch screens.
- **Sound:** the old ambience (wind plus a pad) and the hover tick are gone. The new ambience is a low hum, a river (a soft rush with ripples) and birdsong. Hovering makes a grass-pluck / block-place crunch, clicking makes a block-break crunch, and closing makes rebuild thunks.

### The look, after the build-video stills
- **Light and air:** sun rays when the sun is in view, big puffy cumulus clouds with bright edges and a faint high cirrus layer, a warmer grade with olive greens and cool shadows, and leaves and grass that sway in the wind.
- **Trees:** round, lumpy oak canopies on real branches, pale birches along the water, spruces on high ground, autumn trees here and there, bushes, and soft leaf clusters that break up the blocky outline.
- **Ground:**
  - Grass-covered slopes, with no dirt stripes on the terraces.
  - Denser grass, ferns and flowers, and cottage gardens round the houses.
  - Paths of packed earth.
- **Rivers and the lake:**
  - No more sand strips: turf runs down to the water, gravel and dark earth sit under it, and reeds grow at the edge.
  - The water is darker and greener, and reflects the banks, trees, cliffs and buildings.
- **Rock:** warm grey, rough slabs with cracks, per-block variation, dark water streaks and moss. The zebra stripes are gone.
- **01 Village:**
  - Timber-framed cottages with stone plinths, jettied upper storeys, clay-tile roofs, brick chimneys and a lamp by each door.
  - A grander clock tower: corner buttresses, a big clock on all four sides, an open belfry with a bell, pinnacles and a tall slate spire.
  - A humpbacked stone bridge with lamps over the river.
- **02 Gorge:** the statues are now robed giants, 80 blocks tall. Each has a gown in deep vertical folds, broad shoulders, a tall pointed crown, and an arm reaching out over the river with a great lantern hanging from its hand.
- **03 Lake:** the island now holds a giant lantern tree, with about 50 lamps hanging on chains, a stair winding up the trunk to a ring platform, and a white domed pavilion at its foot. Its lamps glow warm all day. This is the featured building at stop 03.
- **04 Castle-city:** rebuilt as six half-rings of white walls climbing a mountain shoulder:
  - ribbed walls with battlements
  - pale houses on every terrace
  - towers with open belfries and small domes
  - the rock prow splitting it
  - a palace and the tall white tower with a gallery, an open lantern and a banner on top
  A jagged snowy peak rises behind it in the far distance.
- **New in the passage between the city and the sea castle:** the lantern grove. The camera sees the world from high up in the last light of sunset. Then it glides down a valley and under an avenue of giant lantern trees as dusk falls, with lamp posts along the path, and comes out over the coast to the sea castle.
- **05 Sea castle:** white stone with pilasters and string courses, belfry towers with domes, a stepped keep with a gallery, an open lantern and a banner, and a grand stair up from the bay. The dusk light is now cool and moonlit instead of pink.

### Framing
The featured buildings are bigger now, so four stop cameras moved back a little: gorge, lake, city and sea castle. Two passage keyframes were added: over the rise after the gorge, and down through the grove. The order of places, the stops and the loop are unchanged.

## Checked
- **Screenshots:** every stop and passage at desktop and phone size. See `screenshots/v4/overview_1.png`, `overview_2.png` and `overview_3.png` (desktop, in loop order), `overview_phone.png`, and the `desktop_*`, `phone_*` and `realinput_*` files.
- **Real-input test** (`tools/interact-v4.mjs`): 63 of 63 checks pass, using the real mouse wheel one notch at a time, hover, clicks and keys. It covers:
  - One notch doesn't jump a stop.
  - Every leg takes several notches.
  - Parallax eases in, stays within 3.4°, and keeps the subject centred.
  - The full loop runs in both directions.
  - At every stop, a click beside the building does nothing and a click on it opens the panel.
  - Close, the links, the keyboard and sound all work.
- **Camera clearance** (`tools/probe-v4.mjs`): along the whole loop, the camera never passes within one block of anything.
- **Console:** zero errors and zero warnings.
- **Frame rate** on your laptop's built-in Radeon 610M, light tier: Home 39–40 fps, village 44, gorge 41, lake 48, castle-city 53, sea castle 51, links 40. v3 was 44–58; the extra detail costs about 5 fps at Home. Numbers are in 05-research/perf-budget.md.
- **Sound levels:** I can't listen, so I measured them. The ambience is about −33.5 dBFS on average by day and −34 at night (the birds stop). Hover plucks peak around −15 dBFS, clearly above the ambience without being loud.

## Known limits
- **Sound:** it's all generated. It's checked for level and to start, play and stop without errors, but I can't hear it. Tell me if the hum, the river or the birds should be louder or softer, or if the pluck doesn't sound like pulling grass or placing a block.
- **Look:** it's the build video's design language made in code, with our own textures and models, not its shader pack. The houses and castles are simpler than the video's, and the passage just before the grove is a little hazy.
- **Frame rate:** Home is at 39–40 fps on the built-in graphics, lower than v3's 44.
- **Real phones:** not tested yet. The phone layout is checked by emulation.
- **Content:** all text and links are still placeholders.
