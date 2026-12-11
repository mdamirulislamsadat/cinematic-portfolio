# Storyboard v1
2026-09-27 · Draft for the owner's review · Goes with 01-brief/creative-brief/v1-creative-brief.md
Place names are working titles. Content is placeholder (01-brief/content/placeholders.md). Frame references point to the timestamped sheets in 02-references/.

## The journey at a glance
| # | Scene | Place | Time of day | Content | Share of scroll |
|---|---|---|---|---|---|
| 0 | Loader | The watchtower builds itself | Pre-dawn | Progress | — |
| 1 | Hero | Realm at Dawn: rolling hills, river, distant sea and citadel | Dawn | Name, role, pitch | 15% |
| 2 | About | Hill Village | Morning | Bio, photo slot | 15% |
| 3 | Skills | Crystal Forge (a cave inside the mountain) | No sky, crystal light | Skills | 12% |
| 4 | Projects | Tiered Citadel | Golden hour | 4 project slots | 25% |
| 5 | Journey | Guardians' Gorge, river opening onto a great lake | Dusk | Experience / education timeline | 18% |
| 6 | Contact | Lighthouse Keep on a sea cliff | Night | Email, GitHub, LinkedIn, CV | 15% |

Every element the owner asked for has a home: landscapes (1), villages (2), caves (3), castles (4, 6), statues (5), lakes (5), seas (6).

## Always on screen (HTML overlay, our own layout)
- Top-left: the owner's name as a small wordmark.
- Top-right: **Quick view** and the **sound toggle**.
- Right edge: a column of six small blocks, one per scene, that fill as you travel. Clicking one flies you there.
- Bottom-left: a scroll hint, shown only in the hero.
- Phones: tap does what hover does, a second tap does what click does, and projects and links get a swipeable bottom carousel.

---

## 0 · Loader: the watchtower
- **Picture:** deep pre-dawn blue. In the center, a small stone watchtower assembles block by block, and each loaded piece of the site places a block. A thin progress line and a small percentage sit below it in the pixel font.
- **Resilience:** it never hangs. If loading stalls, a timeout moves on with lighter assets.
- **Ending:** the top block lands, the tower's beacon lights, and two buttons appear: **Enter with sound** and **Enter without sound**. The click also unlocks audio, because browsers require one. Visitors who prefer reduced motion see "Open Quick view" here as well.
- **Transition out:** the camera pulls back and up from the tower into cloud. It's the same tower that stands on the hero hill, so the loader flows into the world with no cut.
- **Sound:** none until the visitor chooses.

## 1 · Hero: Realm at Dawn
- **Picture:** the camera starts inside cloud, drops through a white-out (build 0:42–0:48) and reveals the whole realm at dawn. Rolling hills fade back ridge by ridge in haze (build 0:04–0:06), a river winds to a far sea, and the citadel's mountain is a pale silhouette on the horizon. The watchtower stands on a hill in the right foreground.
- **Content:** the owner's name assembles from blocks that fly in, with role and a one-line pitch beneath in HTML.
- **Hover:** blocks of the watchtower under the cursor lift slightly and their seams glow, with a soft stone tick for each. This is our version of igloo.inc's brick hover. Hovering the name blocks makes them hop.
- **Scroll:** a long, eased drone glide forward and down over the hills. The haze layers part as the valley opens.
- **Sound:** wind, distant birds, a low warm ambient pad.
- **Transition out:** a continuous descent into the valley with no cut.

## 2 · About: Hill Village
- **Picture:** a valley village of timber-and-stone cottages with red roofs, vegetable gardens, fences and a winding path, with smoke rising from chimneys (build 0:08, 0:16–0:30, 1:34). The camera drifts toward one cottage, whose window glows warm: that's "your house".
- **Content:** a bio card appears beside the house with the short bio and the photo or avatar slot.
- **Hover:** windows light up, chimneys puff, lanterns along the path brighten. Soft wooden knock sounds.
- **Click:** your house opens the full About panel.
- **Scroll:** the camera follows the path out of the village toward the mountain, where it ends at a cave mouth.
- **Sound:** birdsong, a breeze, faint village life (a distant bell).
- **Transition out:** into the cave. The screen goes nearly dark for a beat while the citadel loads behind the scenes.

## 3 · Skills: Crystal Forge
- **Picture:** in the dark, crystals light up one by one as the camera passes. They reveal a cavern with an underground lake reflecting the glow and an old forge with embers. Each skill is a crystal cluster or a forged piece on the wall, with its label floating beside it. (Original design; the build video has no cave.)
- **Hover:** a cluster brightens and chimes, embers rise from the forge, and the skill's label highlights with a one-line note.
- **Scroll:** through the cavern toward a growing point of light at the far end.
- **Sound:** cave reverb, water drips, a low hum, crystal chimes on hover.
- **Transition out:** the tunnel exit blooms to gold, the eyes adjust, and the citadel is revealed. Dark cave to blinding gold is the biggest "wow" beat in the site.

## 4 · Projects: Tiered Citadel
- **Picture:** from the cave exit on a ridge, the tiered white-stone citadel climbs a mountainside across a golden plain, sun low with a flare (build 3:04–3:18). There is no rock prow and no white tree: its tiers, towers and banners are our own design.
- **Content:** one tower or district per project. Scroll travels tower to tower, one project at a time. Each gets an annotation like a surveyor's map note: "01 · Project name · year · stack · click to explore".
- **Hover:** the tower's blocks lift with glowing seams and its banner unfurls, with a stone clack.
- **Click:** a full-screen project panel with name, role, stack, description, media and links, plus a Close button. The text appears letter by letter like blocks being placed, and a warm swell plays. Close returns the camera to the same tower.
- **Keyboard:** ← → to move between projects, Enter to open, Esc to close.
- **Sound:** distant bells, wind on the walls, a warm pad.
- **Transition out:** the camera slips over the citadel's outer wall and dives toward the river below.

## 5 · Journey: Guardians' Gorge
- **Picture:** the camera glides low along a river between sheer cliffs (build 3:26–4:10), with water catching the setting sun. Giant stone guardians are carved into the cliff walls, each holding a lantern. Their pose is our own; they are not the film's raised-hand kings.
- **Content:** each guardian is one milestone. As you pass, its lantern lights and the year, role or degree, and place appear.
- **Hover:** the lantern flares and stone dust drifts. **Click:** the milestone's detail expands.
- **Scroll:** the gorge opens onto a great calm lake with small sailboats (build 4:28–4:46) as dusk turns to night.
- **Sound:** river flow, wind in the gorge, a deep stone rumble when a lantern lights.
- **Transition out:** across the lake to the open sea, with stars appearing.

## 6 · Contact: Lighthouse Keep
- **Picture:** a castle with a lighthouse on a sea cliff at night, under a moon and stars (build 4:24). The beam sweeps slowly across the water.
- **Content:** fireflies over the water gather into the icon of the selected link. The links are Email, GitHub, LinkedIn and CV. This is our version of igloo.inc's particle morph.
- **Interaction:** a bottom carousel of link names with ← →. Hovering or switching a link makes the fireflies scatter and re-form as its icon, and the lighthouse beam swings toward it. Clicking opens the link in a new tab, or downloads the CV.
- **Sound:** waves, night crickets, a soft whoosh on each re-form, a chime on click.
- **Ending:** keep scrolling (or click "Back to dawn") and the camera rises into cloud and returns to the start.

---

## Other pages
- **Quick view:** a plain, fast HTML page with all the same content. It's offered up front to reduced-motion users and used automatically if WebGL fails.
- **404:** a path fading into thick fog, with a signpost reading "This path isn't on the map" and a way back.

## Sound rules (all scenes)
- Nothing plays until the visitor chooses sound. The choice is remembered, sound pauses when the tab is hidden, and the toggle is always visible.
- Ticks and knocks for hover, a swell for opening a panel, chimes for small reveals.
- Every sound is generated in code or taken from free CC0 packs, and logged in 04-assets/ASSET_REGISTRY.md. No Minecraft sounds and no film-score imitation.

## Performance plan in the story
- Only the current scene and the next one are loaded.
- The cave's darkness hides the citadel load, the biggest one.
- Birds and fireflies are cheap particles.
- The phone tier trims haze layers, shadows and particle counts, but never the story.
