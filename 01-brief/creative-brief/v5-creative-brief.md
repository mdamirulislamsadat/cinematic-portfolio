# Creative Brief v5
2026-09-27 · Draft for the owner's review · Replaces v4 (v1–v4 kept in the same folder)

## What changed, and why
- **v2:** behave exactly like igloo.inc, take the look from the build video, keep the visit short and impactful, and leave unknown details blank.
- **v3:** the lighthouse loader and Home, which the owner loved.
- **v4:** read "exact look" too literally, copying the video's places as separate set pieces.
- **v5** (owner's correction): **the build video gives the look and design language, not copy-pasted shots, and continuity comes first, like igloo.inc.** v3's opening is kept, and the whole site becomes one continuous world around the lighthouse.

## The idea in one sentence
A lighthouse builds itself, lights up, and grows a world around it. Scrolling spends one day in that world, from morning at the lighthouse, up the river through a village, a gorge of statues, a lake and a castle-city at sunset, to the harbor at dusk, into the sea cave under the lighthouse, and up its stairwell to the lantern room at night, where the links are. Then dawn brings you back to where you started.

## Goals
1. **Perfect continuity.** One world and one camera path, with no cuts. Everything ties back to the lighthouse.
2. **Behavior identical to igloo.inc** (every scroll, hover and click step in 03-design/storyboard/v5-storyboard.md), plus the owner's lighthouse loader.
3. **The build video's look**: its light, haze, color, textures, foliage and landforms, with its kinds of places.
4. **Short and impactful.** About eight screens of scrolling per loop, like igloo.inc.
5. **Runs well on phones.** Low-detail world, full detail loaded one stop ahead.

## Audience
General audiences (owner's answer).

## How the references are used
- **igloo.inc:** behavior, flow, pacing, UI placement, text effects and sound rules (02-references/sites/igloo_breakdown.md). Its continuity is the model: everything grows out of one object.
- **The build video:** look and design language (02-references/video-frames/build_breakdown.md and stills/). Its landmarks may be followed closely but are composed into our one world.

## Answers found in the references
| Question | Answer |
|---|---|
| What should a visitor do at the end? | Pick a link in the lantern room (igloo.inc ends on its links). GitHub, LinkedIn, Email, CV, with URLs to be added later. |
| Place names? | None shown. Projects are labeled with a code and name, as igloo.inc does. |
| Time of day? | One full day per loop: morning Home, sunset castle-city, dusk harbor, night cave and lantern room, dawn back Home. |
| Sound? | Off until the "Sound: Off" toggle is used, as in igloo.inc. |
| Photo or avatar? | None. The only character is the light-mote mascot in the lantern room, blank for now. |
| Loader? | The lighthouse builds itself, lights up, and grows the world (owner's choice). |

## Left blank on purpose (to be entered later)
Name/logo, the about paragraph, each project's name, year, summary and links, the four link URLs, the CV file, the mascot shape. Placeholders show until then (01-brief/content/placeholders.md).

## Additions igloo.inc doesn't have (invisible unless needed)
- A small Quick view link.
- Keyboard control.
- Reduced-motion handling.
- WebGL and asset fallbacks, and a 404 page.

## Scope for v1 of the site
**In:**
- The lighthouse loader, the intro, Home, five project stops, the sea cave portal, the lantern-room links, and the endless loop through one day
- Sound, Quick view and the Section 7 items

**Out:**
- Sections igloo.inc doesn't have: skills and timeline live in the CV link
- Characters, animals, free exploration, WebGPU

## Honest risk
- **One continuous world is more to render than igloo.inc's isolated objects.** It stays affordable because the world is compact, far terrain is low-detail, and each place loads its detail one stop ahead.
- **Phones:** same world and same day, with lighter foliage and haze.
