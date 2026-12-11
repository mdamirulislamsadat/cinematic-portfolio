# Features — Scope Contract
If a feature isn't here, it doesn't get built. If it is, the site must eventually have it.
Tags: [ ] not started · [~] in progress · [x] done

Phase 0 — initialized 2026-09-27
Scope set from Storyboard v5 (03-design/storyboard/v5-storyboard.md), approved by the owner 2026-09-27. Items marked [~] have a first version in the look-dev (03-design/look-dev/v1-home.html).

## Scenes
- [~] Loader: the lighthouse builds itself block by block (wireframe outline, then solid); tiny progress line and counter
- [~] Intro: lamp ignites, beam sweeps once, light floods the screen, the world grows outward from the lighthouse's base, camera swoops down, the lighthouse's blocks separate and settle, UI un-scrambles in
- [~] Home: the lighthouse on its green headland; bay and sea, valley village, river, far mountain with the castle-city, morning light
- [~] Project stop 01: the village in the valley (late morning); featured: the clock tower
- [~] Project stop 02: the gorge of statues (afternoon); featured: the two crowned statues with lanterns
- [~] Project stop 03: the lake (late afternoon); featured: the giant lantern tree on the island with the pavilion at its foot, the castle-city beyond (look-dev v4; was the pavilion alone)
- [~] Project stop 04: the castle-city on the mountain spur (sunset); featured: the city
- [~] Project stop 05: the harbor at dusk; featured: the white sea castle on the bay shore (the lighthouse lamp comes on across the bay)
- [~] Passage: the lantern grove at dusk between the castle-city and the sea castle (look-dev v4)
- [~] Portal: the sea cave under the lighthouse, crystals, the carved seal with runes, the stairwell up to the lamp
- [~] Links: the lantern room at night
- [~] Loop: dawn back to Home; scrolling up from Home climbs the tower to the lantern room
- [~] One day per loop: light follows the scroll in both directions

## UI & Content
- [~] Always-on UI: name wordmark top-left, sound toggle bottom-left, Quick view link bottom-right, monospace text (look-dev: no Quick view yet)
- [~] Home UI: © lines top-left, "////// About" paragraph top-right, "Scroll to explore." bottom-left
- [~] Project annotations: REGION / name, ELEV live number, year, CLICK TO EXPLORE
- [~] Project Summary panel: summary, Discover links, Visit link, Close
- [~] Links carousel with ← → arrows: GitHub, LinkedIn, Email, CV (URLs to be added)
- [ ] Quick view: plain, fast HTML version of all content
- [ ] 404 page set in the world, with a way back
- [ ] Real content in place of placeholders (01-brief/content/placeholders.md)

## Interactions
- [~] Hover: an animated wave of lifting, glowing blocks follows the cursor everywhere; strongest on the featured building (look-dev v3)
- [~] Ring cursor only over the clickable featured building (look-dev v3)
- [~] Text un-scrambles when it appears (look-dev v3: Home UI, annotations, the Summary panel, the carousel)
- [~] Scroll drives one camera path through the whole loop, both directions, in proportion to the scroll: about 9 wheel notches per stop, settling onto a stop when the visitor stops next to it; keys glide stop to stop (look-dev v4; the app uses Lenis + GSAP ScrollTrigger)
- [~] Cursor parallax: the scenery follows the cursor gradually, within a few degrees, with the subject kept centred; off on touch (look-dev v4)
- [~] Click only on the featured building: it bursts into blocks, then the Summary panel; Close rebuilds it (look-dev v3, all five stops)
- [~] Click on the lighthouse: its blocks jump and settle (look-dev v3)
- [~] Link switch: motes scatter and re-form as the icon; the beam swings with each switch (look-dev v3)
- [~] Keyboard: ↓/↑ between stops, ← → between links, Enter opens, Esc closes (look-dev v3)
- [ ] Phones: tap does hover, second tap opens; swipe scrolls; the carousel swipes (look-dev v3: written, not device-tested)

## Audio
- [~] Interactive sounds on hover, click and scroll moments, modeled on igloo.inc's use of sound (look-dev v4: grass-pluck / block-place hover, block-break click, rebuild on close, chime on link switch)
- [~] Sound never autoplays: starts only after a visitor gesture, respects browser autoplay policy, remembers the mute choice (look-dev v2)
- [~] Sound toggle always visible (look-dev v2)
- [~] Ambience per place across the day (storyboard v5 sound table) (look-dev v4: a low hum, a river and daytime birdsong for the whole loop, the birds quiet at night; not yet per place)
- [~] Everything pauses when the tab is hidden (look-dev v3: sound pauses)

## Resilience/Fallbacks
- [ ] No WebGL / WebGL2 → Quick view with a short friendly note
- [ ] WebGL context lost → pause, try to restore, fall back to Quick view if restore fails
- [ ] Asset fails or times out → retry once, then degrade; the loader has its own timeout
- [~] Quality tiers detected at startup (look-dev: light/full tier from the GPU name) and adjusted live from FPS
- [ ] prefers-reduced-motion → no autonomous camera moves, gentler transitions, Quick view offered up front
- [ ] Tab hidden → pause the render loop and audio
- [ ] Resize, orientation change, touch scrolling, mobile Safari viewport quirks
- [ ] Global error handling: uncaught errors fall back to Quick view in production, logged clearly in development
- [~] Zero console errors on a clean load (look-dev v1: zero errors and zero warnings)

## Performance
- [ ] Meet the performance budget in 05-research/perf-budget.md (targets still to be confirmed by the owner)
- [ ] Each stop loads its detail one stop ahead; the dusk and night stretch hides the heaviest swaps
- [~] Far terrain at low detail (look-dev v3: a coarse backdrop beyond the world, and each chunk swaps to a coarse stand-in when the camera is far)

## Accessibility & SEO
- [ ] Keyboard navigation and visible focus
- [ ] Alt text and sufficient contrast
- [ ] Every piece of content reachable without the 3D (Quick view)
- [ ] Title, description, OG image, sitemap; real content present in the HTML
