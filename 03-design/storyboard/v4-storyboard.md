# Storyboard v4: igloo.inc behavior, the build video's exact look
2026-09-27 · Draft for the owner's review · Replaces v3 (v1–v3 kept in the same folder) · Goes with 01-brief/creative-brief/v4-creative-brief.md
**Change from v3:** the owner decided the look matches the build video exactly, landmark designs included. So:
- **Home** is the build video's own opening view of the hills and village (stills/0005), with its stone clock tower as the hover object. The v3 idea of putting the lighthouse on Home is dropped: the build video has no such shot.
- **The loader lighthouse** is styled on the tall lantern tower of the build video's sea castle.
- **The project chunks** recreate the build video's places as they appear in it.
- **More build places** drift in the background.

Left column: igloo.inc's exact behavior with timestamps from 02-references/sites/igloo_breakdown.md. Right column: ours. `[ ]` marks content to be entered later.

## The loop
**Loader → Intro → Home → Projects (one at a time) → Ring portal → Links → back Home**, endlessly. Scrolling up from Home wraps to Links. Length is about igloo.inc's: one screen for Home, one per project, one for the links.

---

## 0 · Loader: the lighthouse builds itself (owner's choice)
| igloo.inc (3.25–5.25 s) | Ours |
|---|---|
| Flat pale blue-grey screen, a tiny centered progress line and counter, nothing else. | The same flat screen in the build video's pale warm haze, and the same tiny progress line and counter. Above them, **a white-stone lighthouse builds itself block by block, bottom to top**, styled on the lantern tower of the build video's sea castle (stills/0425). Each block appears first as a thin white wireframe outline, then fills solid. How tall the tower stands is how much has loaded. The lantern room on top is the last piece. |

- It builds for at least about 2.5 seconds, so it never flashes past on a fast connection.
- If loading stalls, it keeps building slowly, and a timeout moves on with lighter assets (Section 7).
- The tower is generated in code and weighs almost nothing, so the loader appears in under a second.
- It's silent; sound stays off until the visitor turns it on.

## 1 · Intro: the light shines, and we come home (plays by itself, about 5 s)
| igloo.inc (5.5–11.7 s) | Ours |
|---|---|
| A bright flash blooms at the top of the object, which appears solid with a glowing base. | **The lamp ignites.** A warm flare blooms in the lantern room, the beam sweeps once around, and its light floods the screen. |
| Snowy ground grows outward from the object into a floating island, then the full landscape. | As the glare fades, **Home builds outward in square chunks from the village's stone clock tower**: gardens and red roofs first, then bushy trees, then rolling hills, then hazy ridges and sky. |
| The camera swoops from above down to the hero angle. | The camera swoops down to the Home framing of stills/0005. |
| The bricks' seams glow; the bricks separate outward, then settle. | The clock tower's stone blocks separate outward with warm glowing seams, then settle. |
| UI text un-scrambles in: top-right, then top-left, then bottom-left. | Same order, same scramble. |

## 2 · Home: the build video's opening view
| igloo.inc (1–15 s, 40–42 s) | Ours |
|---|---|
| An igloo on snowy mountains, soft fog, cold grey. | **Stills/0005 as the build video shows it:** rolling wooded hills of rounded bushy canopies, the red-roofed timber-and-plaster village, its stone clock tower at the center, cone-shaped hills fading into haze, and the sun bright top-right behind broken cloud. |
| The camera drifts slowly. | Same. |
| **Hover:** bricks under the cursor lift and their seams glow; the igloo breathes now and then. | **Hover:** the clock tower's stone blocks under the cursor lift and their seams glow sun-gold. The tower breathes now and then. A soft stone tick per block. |
| Top-left: logo, "// Copyright © 2026", company line. | Top-left: `[NAME]` wordmark, "// © 2026", "`[NAME]`. All rights reserved." |
| Top-right: "////// Manifesto" and a short paragraph. | Top-right: "////// About" and `[one short paragraph]`. |
| Bottom-left: "Scroll down to discover." and "Sound: Off". | Bottom-left: "Scroll to explore." and "Sound: Off". |
| **Scroll down:** push toward the igloo, then a rainbow-fringe glitch, displacement and fog. | **Scroll down:** push in over the rooftops toward the clock tower (the "zoom into the village"), then the same glitch. We come out **above the clouds** (stills/0044). |
| **Scroll up:** the camera tilts to the sky and the mascot drops in (to Links). | **Scroll up:** the camera tilts to the sky and glowing motes drop from the clouds into the cave (to Links). |

## 3 · Projects (one at a time)
| igloo.inc (37–1:19) | Ours |
|---|---|
| Pale foggy void, dust specks, faint blurred background text. | The sea of sunlit clouds from the build video's flight (stills/0044), terrain glimpsed far below, drifting motes, and other build places drifting out of focus behind (list below). |
| One ice crystal per project drifts vertically into center, rotating slowly; a project object is frozen inside. | **One floating world-chunk per project**: a square slice of land with exposed rock strata underneath and one of the build video's places on top, as it appears in the video. It drifts vertically into center, rotating slowly. |
| Annotations on leader lines: code and name top-left, a flickering live number top-right, date and "CLICK TO EXPLORE" bottom-right. | Same three annotations: "REGION_0N / `[PROJECT NAME]`" top-left, "ELEV" with a flickering live number top-right, "`[YEAR]`" and "CLICK TO EXPLORE" with an underline bottom-right. |
| **Hover:** the crystal turns toward the cursor, lines follow, a ring appears around the cursor. | Same. The chunk's edge blocks nearest the cursor also lift slightly. Tick sound. |
| **Click:** rainbow-fringe glitch, the crystal bursts into smoke, then a deep-navy panel. | Rainbow-fringe glitch, the chunk **bursts into block debris and dust**, then a deep night-blue panel. Rising swell. |
| Panel: "Summary", text un-scrambles; "Discover" links, "Visit [website]", bracketed "Close" top-right. | Same: "////// Summary" with `[summary]` un-scrambling, "/// Discover `[links]`", "/// Visit `[website]`", "[ Close ]". |
| **Close:** the panel dissolves into smoke, the crystal re-forms, the labels re-scramble. | The panel dissolves into debris, the chunk re-assembles block by block, the labels re-scramble. |

**The five chunks, as they appear in the build video** (project order to be set later):
| Slot | Chunk | Light | Source |
|---|---|---|---|
| 01 | The walled hilltop town with its keep, fields around it | Day | stills/0132 (1:32–1:34) |
| 02 | The tiered white city built into the mountain: the rock prow, the palace spire, the snow peak behind, fields below | Sunset with flare | stills/0305, 0312, 0318 (3:04–3:18) |
| 03 | The river gorge with the two giant crowned statues and sailboats, opening onto the lake | Overcast, silver water | stills/0330, 0357, 0442 (3:26–4:46) |
| 04 | The sea castle with its tall lantern tower, the moon above | Moonlit night | stills/0425 (4:25) |
| 05 | The valley hall under cliffs and waterfalls, autumn trees, the stone bridge | Sun shafts | stills/0056, 0124 (0:50–1:26) |

**Drifting in the background, out of focus:** the aqueduct (0011), the castle under the cliffs (0014), the lantern forest (0240), the windmill (0422), the fortress wall across the pass (0449). With fewer projects, fewer chunks come to center and more of these drift behind. Every place in the video gets used.

## 4 · Ring portal (Projects → Links)
| igloo.inc (1:19.5–1:23.5) | Ours |
|---|---|
| Pieces fly together into a thick ring with the logo inside. | **Carved stone blocks** in the build video's white stone fly together into a circular gateway with `[logo / monogram]` in blocks inside. |
| The ring lights up, a bright core forms, the camera dives through. | Runes around the ring ignite, a bright core forms, the camera dives through into darkness. |
| Looking down at a pedestal, particles pour onto it; tilt to side view as they form the mascot. | Looking down at a carved stone dais in a **crystal cave**, glowing motes pour down through a hole in the cave roof; tilt to side view as they form the mascot. |

## 5 · Links (the magical cave)
| igloo.inc (16–33 s, 1:23–1:29) | Ours |
|---|---|
| Round chamber, light ring overhead, pedestal. | A round cavern of the build video's grey stone, a shaft of daylight from the hole above, a carved stone dais, crystals glowing in the walls. |
| A particle mascot rotates slowly. | A shape of glowing motes rotates slowly: `[mascot shape]`, blank for now (placeholder: the loader lighthouse in miniature). |
| Thin ← → arrows at mid-height; bottom carousel in brackets, active name centered, neighbors faded. | Same arrows and carousel: `[GitHub]` `[LinkedIn]` `[Email]` `[CV]`. |
| Switching makes particles blow apart and re-form as the link's logo. | Motes scatter and re-form as that link's icon, built from blocks. Whoosh and chime. |
| Clicking opens the link in a new tab. | Same (the email link opens mail; CV downloads). URLs `[to be entered later]`. |
| Scroll down: wrap to the hero. | Scroll down: motes rise, the camera tilts up out of the cave, glitch, Home. |

---

## Always on screen
- `[NAME]` wordmark top-left.
- Sound toggle bottom-left.
- A small "Quick view" link bottom-right (our addition, required by Section 7).
- All UI text is monospace, and every piece of text un-scrambles when it appears.
- A custom ring cursor over anything clickable.

## Sound map (from igloo.inc's spectrogram)
| Moment | Sound |
|---|---|
| Before the toggle (including the loader) | Silence |
| Toggle on | Ambient music bed, low and warm, with soft pads; wind, birds and a far-off bell at Home; an airy layer above the clouds; reverb in the cave |
| Hover on blocks or chunks | Short soft stone tick |
| Text un-scrambling | A rapid run of tiny ticks |
| Click to open a project | A swell with a crumble of debris |
| Close | A reversed swell as blocks re-assemble |
| Link switch | A whoosh, then a chime as the motes settle |
| Tab hidden | Everything pauses |
All sounds are generated in code or come from free CC0 packs, and each is logged in 04-assets/ASSET_REGISTRY.md.

## Phones
- Tap does what hover does, and a second tap opens.
- Swipe scrolls the loop.
- The links carousel swipes.
- Same scenes on a lighter quality tier.
