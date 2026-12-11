# Scroll-driven spline camera (Lenis + GSAP ScrollTrigger)
2026-09-27 · Section 8 step 4, surface research

## Summary
- Lenis smooths the native page scroll. GSAP ScrollTrigger turns the scroll position into progress values. Each scene's camera rides a `CatmullRomCurve3`, and `curve.getPointAt(t)` gives the position for progress `t` (0–1).
- Everything must run off one clock. Lenis's `raf` goes into `gsap.ticker`, and ScrollTrigger updates on Lenis's scroll event. Two separate `requestAnimationFrame` loops cause 1–2 frames of lag, which reads as jitter.

## Findings
- The official integration, from the Lenis README ([Lenis](https://github.com/darkroomengineering/lenis), MIT):
  ```js
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
  ```
- With separate rAF loops, ScrollTrigger reads stale scroll values and lags 1–2 frames. The fix is to drive Lenis from `gsap.ticker` (`autoRaf: false`) and call `ScrollTrigger.refresh()` after mount. ([GSAP forum](https://gsap.com/community/forums/topic/34814-scrolltrigger-with-lenis-smooth-scroll-problem-with-the-scrollerproxy-setup/), [GSAP forum](https://gsap.com/community/forums/topic/39286-scrolltrigger-lenis-problem/))
- Lenis respects `prefers-reduced-motion` by default: smoothing turns off, programmatic scrolls jump, and it keeps running so WebGL stays in sync. This matches Section 7. ([Lenis](https://github.com/darkroomengineering/lenis))
- Lenis `syncTouch` (smoothing on touch devices) is flagged as unstable on iOS below 16. ([Lenis](https://github.com/darkroomengineering/lenis))
- `getPointAt(t)` is arc-length based, so equal scroll moves the camera an equal distance. For direction, look at a point slightly ahead on the path, or at a separate target curve. Damp progress with a lerp instead of applying raw scroll. ([three.js docs](https://threejs.org/docs/#api/en/extras/core/Curve.getPointAt), [DEPT: coding a cinematic camera path](https://www.deptagency.com/en-us/insight/coding-a-cinematic-camera-path/), [three.js forum](https://discourse.threejs.org/t/any-advice-updating-camera-position-smoothly-along-catmullromcurve3/6083))
- GSAP, including ScrollTrigger, has been free for commercial use since April 2025 (v3.13) under GSAP's standard no-charge license. It isn't open source. The only prohibited use is building no-code animation tools that compete with Webflow, which doesn't apply here. ([GSAP standard license](https://gsap.com/community/standard-license/), [Webflow announcement](https://webflow.com/updates/gsap-becomes-free))

## Recommendation for this project
- One Lenis instance and one `gsap.ticker`, with the render call on the same ticker. Scroll, camera and render then land in the same frame.
- Per scene: a position curve plus a look-at target curve, each mapped to a ScrollTrigger range on one master timeline, with a small `scrub` value for eased catch-up.
- Keep the progress-to-camera mapping a pure function (`cameraAt(progress)`), so screenshot tests can jump to exact checkpoints (see playwright-webgl-screenshots.md).
- No `syncTouch`. Phones keep native touch scrolling.
