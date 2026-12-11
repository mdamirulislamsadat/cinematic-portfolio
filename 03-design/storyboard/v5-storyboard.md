# Storyboard v5: one continuous world around the lighthouse
2026-09-27 · Draft for the owner's review · Replaces v4 (v1–v4 kept in the same folder) · Goes with 01-brief/creative-brief/v5-creative-brief.md
**Change from v4:** the owner loved v3's opening and asked for igloo.inc's perfect continuity. So:
- **v3's opening is kept:** the lighthouse builds itself, lights up, the world grows from its base, and Home is that lighthouse on its headland.
- **Everything after it happens in that same world.** There are no floating chunks and no separate scenes. The projects are five places in the world, visited along one camera path. The magical cave is under the lighthouse, and the links are inside its lantern room.
- **The build video gives the look and design language.** Its places are composed into one world, not copied shot by shot.

Left column: igloo.inc's exact behavior with timestamps from 02-references/sites/igloo_breakdown.md. Right column: ours. `[ ]` marks content to be entered later.

## The world at a glance (from above)
```
                       snow mountain
                [04  CASTLE-CITY on its spur]
                            |
                     [03  THE LAKE]
                            |
               [02  THE GORGE OF STATUES]
                            |   the river
              [01  THE VILLAGE in the valley]
                            |
 ~ ~ ~ sea ~ ~ [05  THE HARBOR] ~ ~ ~ bay ~ ~ ~ [HEADLAND + LIGHTHOUSE]
                                                 (sea cave beneath it)
```
**One visit is one day.** Morning at Home, sunset at the castle-city, dusk at the harbor, night in the cave and the lantern room, then dawn back at Home. The light moves forward when you scroll forward and backward when you scroll back.

## The loop
Loader → Intro → **Home** → 01 village → 02 gorge → 03 lake → 04 castle-city → 05 harbor → **sea cave** (the portal) → **lantern room** (the links) → dawn → **Home**, endlessly. Scrolling up from Home climbs the tower straight to the lantern room. There are no cuts. The only flashes are the click and close bursts, as in igloo.inc.

---

## 0 · Loader: the lighthouse builds itself (kept from v3)
| igloo.inc (3.25–5.25 s) | Ours |
|---|---|
| Flat pale blue-grey screen, a tiny centered progress line and counter, nothing else. | On the plain hazy-sky screen, with the same tiny progress line and counter, **a stone lighthouse builds itself block by block from the bottom up.** Each block appears first as a thin white outline, then turns solid. The taller it gets, the more has loaded, and the lamp at the top goes on last. |

- It builds for at least about 2.5 seconds.
- If loading stalls, it keeps building slowly, and a timeout moves on (Section 7).
- The tower is generated in code, so the loader appears in under a second.
- It's silent.

## 1 · Intro: the light shines, and we come home (kept from v3, about 5 s)
| igloo.inc (5.5–11.7 s) | Ours |
|---|---|
| A bright flash blooms at the top of the object. | **The lamp ignites**, its beam sweeps once around, and warm light floods the screen. |
| Snowy ground grows outward from the object, then the full landscape. | As the glare fades, **the world spreads outward from the lighthouse's base**: green headland, hills, trees, the red-roofed village, the sea, and hazy ridges. Also growing here, so every later place is already in view: the river winding inland past the gorge to the lake, and the castle-city catching the light on the far mountain. |
| The camera swoops from above down to the hero angle. | The camera swoops down. |
| The bricks' seams glow; the bricks separate outward, then settle. | The lighthouse's blocks spread apart with glowing seams and settle. |
| UI text un-scrambles in. | The text appears, with the same scramble in the same order. |

## 2 · Home (kept from v3)
| igloo.inc (1–15 s, 40–42 s) | Ours |
|---|---|
| An igloo on snowy mountains. | **The lighthouse you just watched being built stands on the hill of its green headland.** Behind it lie the bay and sea on one side, the valley village and the river inland, and the far mountain with the castle-city in the haze. It's morning. |
| The camera drifts slowly. | Same. |
| **Hover:** bricks lift, seams glow; the igloo breathes now and then. | **Hover lifts its blocks and brightens the lamp.** A soft stone tick per block. |
| Top-left: logo and legal lines. Top-right: short paragraph. Bottom-left: scroll hint and "Sound: Off". | Top-left: `[NAME]`, "// © 2026", "`[NAME]`. All rights reserved." Top-right: "////// About" and `[one short paragraph]`. Bottom-left: "Scroll to explore." and "Sound: Off". |
| **Scroll down:** push toward the igloo, then a glitch into the next space. | **Scroll down:** the camera lifts off the headland and glides inland along the river, down into the valley toward the village (the "zoom into the village"). There's no glitch, because we never leave the world. |
| **Scroll up:** the camera tilts to the sky and the mascot drops in (to Links). | **Scroll up:** the camera tilts up the tower and the sky darkens to night as it climbs, then it slips in through the lantern room's glass (to Links). |

## 3 · Projects: five places along the river, one at a time
| igloo.inc (37–1:19) | Ours |
|---|---|
| One crystal at a time drifts into the center of a foggy void. | The camera glides along the river and **eases to a stop at each place**, which sits centered while haze and depth of field soften everything else. It reads the same way: one object at a time. |
| The crystal rotates slowly. | While stopped, the camera orbits the place slowly. |
| Annotations on leader lines: code and name, a flickering live number, date and "CLICK TO EXPLORE". | Same: "REGION_0N / `[PROJECT NAME]`", "ELEV" with a flickering live number, "`[YEAR]`" and "CLICK TO EXPLORE". |
| **Hover:** the crystal turns toward the cursor, a ring appears around the cursor. | **Hover:** the camera leans toward the cursor, the place's blocks under it lift with glowing seams, and the ring cursor appears. Tick. |
| **Click:** a glitch, the crystal bursts into smoke, then a deep-navy "Summary" panel with scrambling text, "Discover" and "Visit" links, and "Close". | **Click:** a glitch, **the place bursts into blocks and dust**, then a night-blue panel: "////// Summary" `[summary]`, "/// Discover `[links]`", "/// Visit `[website]`", "[ Close ]". Swell. |
| **Close:** smoke re-forms the crystal and the labels re-scramble. | **Close:** the blocks fly back and rebuild the place, and the labels re-scramble. |
| **Scroll:** the next crystal drifts in. | **Scroll:** the camera lifts off and glides on to the next place, and the day moves on. |

| Stop | Place | Time of day | Design language from the build video |
|---|---|---|---|
| 01 | **The village in the valley**: timber-and-plaster houses, red stepped roofs, gardens, a stone clock tower, chimney smoke | Late morning | stills/0005, 0133, 0134, 0135 |
| 02 | **The gorge of statues**: two giant carved guardians flank the river between sheer cliffs, with small boats on the water | Afternoon, silver light | stills/0330, 0357 |
| 03 | **The lake** beyond the gorge: calm water, wooded shores, little sailboats, the castle-city reflected in it | Late afternoon | stills/0442 |
| 04 | **The castle-city** on the mountain spur above the lake: tiered white stone, towers and a palace spire, snow peak behind | Sunset with flare | stills/0305, 0312, 0318 |
| 05 | **The harbor** back on the coast: stone quay, boats, sea wall. Across the bay, the lighthouse lamp comes on | Dusk | stills/0425, 0442 |
With fewer projects, the camera still passes these places but doesn't stop; they stay as scenery.

## 4 · Portal: the sea cave and the stairwell ring (Projects → Links)
| igloo.inc (1:19.5–1:23.5) | Ours |
|---|---|
| Pieces fly together into a thick ring with the logo inside; the ring lights up. | From the harbor the camera skims the dark water along the cliffs to the headland and slips into **the sea cave beneath the lighthouse** (the magical cave). Crystals wake up in the walls as it passes, and light ripples off the water. At the back, a round carved seal in the floor holds `[logo]` in blocks, and its runes ignite. |
| A bright core forms and the camera dives through. | The camera tilts up. **The lighthouse's spiral stairwell rises overhead as a perfect ring of stone blocks, with the lamp blazing at the top** (the bright core). The camera flies straight up through it. |
| Looking down at a pedestal, particles pour onto it; tilt to side view as they form the mascot. | It comes out in the lantern room, looking down at the lamp's pedestal, as motes of light pour off the lamp. It tilts level as they gather into the mascot. |

## 5 · Links: the lantern room at night
| igloo.inc (16–33 s, 1:23–1:29) | Ours |
|---|---|
| Round chamber, light ring overhead, pedestal. | **The round glass lantern room at the top of the lighthouse**: the great lamp on its pedestal, iron window frames, and outside, the beam sweeping over the dark sea under the stars. |
| A particle mascot rotates slowly. | Motes of lamplight rotate slowly as `[mascot shape]`, blank for now (placeholder: the lighthouse in miniature). |
| Thin ← → arrows at mid-height; bottom carousel in brackets. | Same: `[GitHub]` `[LinkedIn]` `[Email]` `[CV]`. |
| Switching: the particles blow apart and re-form as the link's logo. | The motes scatter and re-form as that link's icon, and the beam outside swings with each switch. Whoosh and chime. |
| Clicking opens the link in a new tab. | Same (the email link opens mail; CV downloads). URLs `[to be entered later]`. |
| Scroll down: wrap to the hero. | **Scroll down:** the camera slides out through the glass onto the gallery and pulls back and down as dawn breaks over the sea, then settles on Home in the morning. |

---

## Continuity rules (for everything built later)
1. **One world**, grown in the intro and seen from Home. Nothing appears later that wasn't already out there.
2. **One day per loop.** Light follows the scroll in both directions.
3. **Blocks are the grammar.** Things build, lift, burst and rebuild from blocks: the loader, the hover, the click, the close.
4. **The lighthouse is the anchor.** It's seen from Home, lights up across the bay at dusk, holds the cave and the links, and it's where every loop begins again.

## Always on screen
- `[NAME]` wordmark top-left.
- Sound toggle bottom-left.
- A small "Quick view" link bottom-right (required by Section 7).
- Monospace UI, and every piece of text un-scrambles when it appears.
- A ring cursor over anything clickable.

## Sound across the day (behavior from igloo.inc's spectrogram)
| Moment | Sound |
|---|---|
| Before the toggle (including the loader) | Silence |
| Home, morning | Ambient music bed, sea breeze, gulls far off |
| Village | Birds, a distant bell, soft village life |
| Gorge | Wind between cliffs, rushing water, a deep stone hum as you pass the statues |
| Lake | Calm lapping, quieter music |
| Castle-city, sunset | Warm bells from the towers, the music swells a little |
| Harbor, dusk | Waves on the quay, creaking boats, the lamp lighting across the bay |
| Sea cave | Drips, echoing water, crystal shimmer |
| Lantern room, night | The lamp's hum, wind against the glass, waves far below |
| Hover | Short soft stone tick |
| Text un-scrambling | A rapid run of tiny ticks |
| Click / close | A swell with a crumble of blocks, and its reverse |
| Link switch | A whoosh, then a chime |
| Tab hidden | Everything pauses |
All sounds are generated in code or come from free CC0 packs, and each is logged in 04-assets/ASSET_REGISTRY.md.

## Phones
- Tap does what hover does, and a second tap opens.
- Swipe scrolls the loop.
- The links carousel swipes.
- A lighter quality tier: fewer trees in the distance and softer haze, but the same world and the same day.

## Performance plan
- The world grown in the intro is low-detail.
- Each place loads its full detail one stop ahead of the camera.
- The cave and the lantern room are small interiors, loaded during the harbor stop.
- The dusk and night stretch hides the heaviest swaps.
