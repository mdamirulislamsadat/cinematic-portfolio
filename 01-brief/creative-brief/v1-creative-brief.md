# Creative Brief v1
2026-09-27 · Draft for the owner's review · Supersedes nothing (first version)

## The idea in one sentence
A scroll-driven flight into a hand-built block world: from a dawn view of the whole land, down into a hill village, through a crystal cave, up to a white-stone citadel at golden hour, along a river gorge guarded by giant statues, and out to a lighthouse on the night sea. Each place holds one part of the owner's story.

## Goals
1. **A first impression people remember.** The first five seconds should make a visitor stop and scroll.
2. **Content that's fast to reach.** About, projects, journey and contact are all reachable in about two minutes of scrolling, or instantly through Quick view.
3. **The site proves the craft.** The portfolio is itself the strongest portfolio piece.
4. **Runs well on weak phones.** Performance is part of the look.

## Audience
General audiences (owner's answer, 2026-09-27). Two needs get extra care:
- People in a hurry get Quick view, a plain fast page with all the content.
- Phone visitors get touch-friendly interactions and a lighter quality tier.

## Tone
Epic but warm. Calm confidence and a sense of wonder, never loud. Chunky blocks shot like a film: long golden light, haze in the valleys, slow drone moves.

## Four pillars
1. **Blocks, filmed like a movie.** Crisp pixel textures under cinematic light. That contrast is the identity.
2. **Every place holds part of the story.** The world is the navigation: the village is About, the cave is Skills, the citadel is Projects, the gorge is the Journey, the sea is Contact.
3. **The world responds to you.** Wherever it makes sense, hover makes blocks lift and glow, and clicking opens the story behind them. This follows igloo.inc's behavior with our own look.
4. **Fast is part of the look.** Each scene loads just ahead of you, and the cave's darkness hides the heaviest load.

## Scope for v1
**In:**
- A loader where a watchtower builds itself block by block
- Six scenes: Realm at Dawn (hero), Hill Village (About), Crystal Forge cave (Skills), Tiered Citadel (Projects), Guardians' Gorge (Journey), Lighthouse Keep (Contact)
- Hover and click interactions per scene, and full-screen project panels
- Opt-in sound: an ambient bed per scene plus interactive sounds
- Quick view, a 404 page set in the world, and every Section 7 resilience item
- Placeholder content until the owner sends the real thing

**Cut for v1 (candidates for later):**
- Free exploration or a walk mode
- Characters and animals (except birds as simple particles)
- The lantern forest and the waterfall valley from the build video
- WebGPU, multiple languages, a blog, a CMS

## How the references are used
- **igloo.inc** for behavior and pacing: scroll-driven camera, blocks reacting to hover, one project at a time, a detail panel that returns you to the same spot, particles re-forming into link icons, and the sound rules. See 02-references/sites/igloo_breakdown.md.
- **The build video** for world and mood: layered hazy ridges, golden-hour light, believable landforms, drone camera moves, and the place archetypes. See 02-references/video-frames/build_breakdown.md.
- **Section 2 IP rules apply throughout.** All place names are our own. There are no Tolkien places or film designs, and no Minecraft textures, characters or UI.

## Honest risks
- **Look vs. phones.** The build video runs heavy shader packs on gaming PCs. We'll get the same mood with haze, bloom, baked shadows and good color. Phones get a lighter tier, and exact parity on a phone isn't realistic.
- **Building six places is a lot of modeling.** The plan: terrain generated in code, and structures (houses, walls, towers, statues) generated from rules in code, with hand touch-ups only where a hero shot needs them.
- **Length.** Six scenes are twice igloo.inc's three sections. Tight pacing, the progress indicator and Quick view keep it from dragging.

## Open questions for the owner
1. The one thing a visitor should do at the end: email you, open GitHub, or download the CV?
2. Are the working place names OK? (Realm at Dawn, Hill Village, Crystal Forge, Tiered Citadel, Guardians' Gorge, Lighthouse Keep)
3. Time of day moves dawn → morning → golden hour → dusk → night as you scroll. Keep it?
4. The loader ends with "Enter with sound" / "Enter without sound". Fine?
5. A photo of you in the village scene, a voxel avatar, or neither?
