# Creative Brief v2
2026-09-27 · Draft for the owner's review · Replaces v1 (kept in the same folder)

## What changed from v1, and why
The owner's direction (01-brief/owner-intake.md, 2026-09-27): **behave exactly like igloo.inc, look exactly like the build video, keep the visit short and impactful**, and leave any detail blank to fill later. v1's six-scene journey is replaced by igloo.inc's own structure: three sections in an endless loop.

## The idea in one sentence
igloo.inc's exact interaction flow (loader, intro, hero, one-at-a-time projects, a portal, a links finale, then round again), rebuilt inside the build video's world: a stone keep on hazy green hills, floating chunks of that world above the clouds, and a glowing crystal cave where the links live.

## Goals
1. **Short and impactful.** The whole loop fits in under two minutes, like igloo.inc.
2. **Behavior identical to igloo.inc** (every scroll, hover and click step in 03-design/storyboard/v2-storyboard.md).
3. **The build video's look**: its light, haze, color, landforms, foliage and kinds of places.
4. **Runs well on phones.** The section structure helps: every scene is small and loads on its own.

## Audience
General audiences (owner's answer).

## How the references are used
- **igloo.inc:** behavior, flow, pacing, UI placement, text effects and sound rules, matched step by step (02-references/sites/igloo_breakdown.md).
- **The build video:** the look (02-references/video-frames/build_breakdown.md and stills/).

## One boundary
We match the look, not the assets:
- **Textures are our own**, made in the same rich, grainy, strata-like style.
- **The citadel, statues and sea castle are our own designs** in the same style. They are not the recognizable Tolkien landmarks (Minas Tirith's prow, the Argonath's pose), and use no Minecraft textures or characters.
- **igloo.inc's code, models, wording and ice look aren't copied**, only its behavior.

To lift this rule, the owner has to amend it explicitly.

## Answers found in the references (the v1 open questions)
| v1 question | Answer from the videos |
|---|---|
| What should a visitor do at the end? | Pick a link in the links finale (igloo.inc ends on its links). Links: GitHub, LinkedIn, Email, CV, with URLs to be added later. |
| Place names? | None shown. igloo.inc labels objects with a code and a name only. |
| Time of day? | The hero is the build video's bright hazy daylight. Each project chunk keeps the light of its source shot (day village, sunset citadel, overcast gorge, moonlit sea castle, glowing cave). |
| "Enter with sound" buttons? | No. igloo.inc starts silent with a "Sound: Off" toggle bottom-left. |
| Photo or avatar? | None. igloo.inc's only character is the particle mascot in the links finale, and ours is left blank for later. |

## Left blank on purpose (to be entered later)
Name/logo, the about paragraph, each project's name, date, summary and links, the four link URLs, the CV file, the mascot shape. Placeholders show until then (01-brief/content/placeholders.md).

## Additions igloo.inc doesn't have (invisible unless needed)
- A small Quick view link.
- Keyboard control.
- Reduced-motion handling.
- WebGL and asset fallbacks, and a 404 page.

## Scope for v1 of the site
**In:**
- Loader, intro, hero, projects (5 slots), the ring portal, the links finale, and the endless loop
- Sound, Quick view and the Section 7 items

**Out:**
- Any section igloo.inc doesn't have: skills and timeline live in the CV link
- Characters, animals, free exploration, WebGPU

## Honest risk
The build video runs heavy shaders on gaming PCs. We get very close on a laptop. On phones we keep the same composition and colors with lighter foliage, fewer haze layers and baked shadows.
