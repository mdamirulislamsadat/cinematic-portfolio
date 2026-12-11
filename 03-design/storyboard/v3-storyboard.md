# Storyboard v3: igloo.inc behavior, build-video look
2026-09-27 · Draft for the owner's review · Replaces v2 (kept in the same folder) · Goes with 01-brief/creative-brief/v3-creative-brief.md
**Change from v2:** the loader is now a lighthouse building itself block by block (the owner's choice, from the v1 idea), its lamp's light leads home, and that lighthouse is the hero object. The sea-castle chunk drops its lighthouse so the tower isn't repeated.
Left column: igloo.inc's exact behavior with timestamps from 02-references/sites/igloo_breakdown.md. Right column: ours. `[ ]` marks content to be entered later.

## The loop
**Loader → Intro → Home → Projects (one at a time) → Ring portal → Links → back Home**, endlessly. Scrolling up from Home wraps to Links. Length is about igloo.inc's: one screen for Home, one per project, one for the links.

---

## 0 · Loader: the lighthouse builds itself (owner's choice)
| igloo.inc (3.25–5.25 s) | Ours |
|---|---|
| Flat pale blue-grey screen, a tiny centered progress line and counter, nothing else. | The same flat screen in the build video's pale warm haze (stills/0005), and the same tiny progress line and counter. Above them, **a stone lighthouse builds itself block by block, bottom to top.** Each block appears first as a thin white wireframe outline, then fills solid, which borrows igloo.inc's wireframe beat. How tall the tower stands is how much has loaded. The lamp at the top is the last piece. |

- It builds for at least about 2.5 seconds, so it never flashes past on a fast connection.
- If loading stalls, it keeps building slowly, and a timeout moves on with lighter assets (Section 7).
- The tower is generated in code and weighs almost nothing, so the loader appears in under a second.
- It's silent; sound stays off until the visitor turns it on.

## 1 · Intro: the light shines, and we come home (plays by itself, about 5 s)
| igloo.inc (5.5–11.7 s) | Ours |
|---|---|
| A bright flash blooms at the top of the object, which appears solid with a glowing base. | **The lamp ignites.** A warm flare blooms at the top of the lighthouse, the beam sweeps once around, and its light floods the screen. |
| Snowy ground grows outward from the object into a floating island, then the full landscape. | As the glare fades, **the world spreads outward from the lighthouse's base in square chunks**: a green headland, then rolling hills, bushy trees, the red-roofed village, the sea on one side, and ridges fading into haze. |
| The camera swoops from above down to the hero angle. | The camera swoops down to the home framing. |
| The bricks' seams glow; the bricks separate outward, then settle. | The lighthouse's stone blocks separate outward with warm glowing seams, then settle. |
| UI text un-scrambles in: top-right, then top-left, then bottom-left. | Same order, same scramble. |

## 2 · Home
| igloo.inc (1–15 s, 40–42 s) | Ours |
|---|---|
| An igloo on snowy mountains, soft fog, cold grey. | **The lighthouse just built, standing on a green headland.** Hills and the red-roofed village sit inland among bushy trees, the sea is on one side, ridges fade into haze, and the sun is bright behind broken cloud (stills/0005, 0014; tower styling after 0425). The lamp glows softly by day. |
| The camera drifts slowly. | Same. |
| **Hover:** bricks under the cursor lift and their seams glow; the igloo breathes now and then. | **Hover:** stone blocks under the cursor lift and their seams glow sun-gold, and the lamp brightens. The tower breathes now and then. A soft stone tick per block. |
| Top-left: logo, "// Copyright © 2026", company line. | Top-left: `[NAME]` wordmark, "// © 2026", "`[NAME]`. All rights reserved." |
| Top-right: "////// Manifesto" and a short paragraph. | Top-right: "////// About" and `[one short paragraph]`. |
| Bottom-left: "Scroll down to discover." and "Sound: Off". | Bottom-left: "Scroll to explore." and "Sound: Off". |
| **Scroll down:** push toward the igloo, then a rainbow-fringe glitch, displacement and fog. | **Scroll down:** push toward the lighthouse, then the same glitch. We come out **above the clouds** (stills/0044). |
| **Scroll up:** the camera tilts to the sky and the mascot drops in (to Links). | **Scroll up:** the camera tilts to the sky and glowing motes drop from the clouds into the cave (to Links). |

## 3 · Projects (one at a time)
| igloo.inc (37–1:19) | Ours |
|---|---|
| Pale foggy void, dust specks, faint blurred background text. | A sea of sunlit clouds with glimpses of terrain far below, drifting motes, faint distant chunks out of focus (stills/0044). |
| One ice crystal per project drifts vertically into center, rotating slowly; a project object is frozen inside. | **One floating world-chunk per project**: a square slice of land with exposed rock strata underneath and a miniature of one place from the build video on top. It drifts vertically into center, rotating slowly. |
| Annotations on leader lines: code and name top-left, a flickering live number top-right, date and "CLICK TO EXPLORE" bottom-right. | Same three annotations: "REGION_0N / `[PROJECT NAME]`" top-left, "ELEV" with a flickering live number top-right, "`[YEAR]`" and "CLICK TO EXPLORE" with an underline bottom-right. |
| **Hover:** the crystal turns toward the cursor, lines follow, a ring appears around the cursor. | Same. The chunk's edge blocks nearest the cursor also lift slightly. Tick sound. |
| **Click:** rainbow-fringe glitch, the crystal bursts into smoke, then a deep-navy panel. | Rainbow-fringe glitch, the chunk **bursts into block debris and dust**, then a deep night-blue panel. Rising swell. |
| Panel: "Summary", text un-scrambles; "Discover" links, "Visit [website]", bracketed "Close" top-right. | Same: "////// Summary" with `[summary]` un-scrambling, "/// Discover `[links]`", "/// Visit `[website]`", "[ Close ]". |
| **Close:** the panel dissolves into smoke, the crystal re-forms, the labels re-scramble. | The panel dissolves into debris, the chunk re-assembles block by block, the labels re-scramble. |

**The five chunks** (all the owner's elements; project order to be set later):
| Slot | Chunk | Light | Source stills |
|---|---|---|---|
| 01 | Hill village: timber-and-plaster cottages, red stepped roofs, gardens, a stone clock tower | Bright day | 0005, 0132 |
| 02 | Tiered white-stone citadel on a mountainside above fields, snow peak (our own layout, no prow) | Sunset with flare | 0305, 0312, 0318 |
| 03 | River gorge with two giant guardian statues (our own design), opening onto a lake | Overcast, silver water | 0330, 0357, 0442 |
| 04 | Sea castle on a cliff, waves below (no lighthouse; the lighthouse is Home) | Moonlit night | 0425 |
| 05 | Mountain chunk cut open to show a glowing crystal cave inside | Crystal glow | Owner's idea |
Fewer projects means fewer chunks; landscapes are Home.

## 4 · Ring portal (Projects → Links)
| igloo.inc (1:19.5–1:23.5) | Ours |
|---|---|
| Pieces fly together into a thick ring with the logo inside. | **Carved stone blocks** fly together into a circular gateway with `[logo / monogram]` in blocks inside. |
| The ring lights up, a bright core forms, the camera dives through. | Runes around the ring ignite, a bright core forms, the camera dives through into darkness. |
| Looking down at a pedestal, particles pour onto it; tilt to side view as they form the mascot. | Looking down at a stone dais in a **crystal cave**, glowing motes pour down through a hole in the cave roof; tilt to side view as they form the mascot. |

## 5 · Links (the magical cave)
| igloo.inc (16–33 s, 1:23–1:29) | Ours |
|---|---|
| Round chamber, light ring overhead, pedestal. | Round crystal cavern, a shaft of daylight from the hole above, carved stone dais, crystals glowing in the walls. |
| A particle mascot rotates slowly. | A shape of glowing motes rotates slowly: `[mascot shape]`, blank for now (placeholder: the lighthouse in miniature). |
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
| Toggle on | Ambient music bed, low and warm, with soft pads; a wind and distant-sea layer at Home, an airy layer above the clouds, reverb in the cave |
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
