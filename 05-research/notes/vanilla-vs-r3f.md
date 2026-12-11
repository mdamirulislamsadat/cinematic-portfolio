# Vanilla Three.js vs React Three Fiber, and build tooling
2026-09-27 · Section 8 step 4, surface research

## Summary
Recommendation: vanilla Three.js, with plain HTML/CSS for the UI on top, built with Vite. Node is only a build tool on the dev machine. The deployed site is static files with no server.

## Findings
- R3F is the same Three.js underneath, and its runtime overhead is small. The choice is mostly about ergonomics and how the codebase fits. ([creativedevjobs](https://www.creativedevjobs.com/blog/react-three-fiber-vs-threejs), [PkgPulse](https://www.pkgpulse.com/guides/threejs-vs-react-three-fiber-vs-babylonjs-3d-webgl-2026), [threejsresources](https://threejsresources.com/react-three-fiber))
- R3F's own docs say the render loop has to be driven by direct changes to objects in `useFrame`, not by React state. They also say to avoid mounting and unmounting objects (it forces shaders to recompile) and to reuse objects. In other words, animation-heavy scenes end up written imperatively inside React anyway. ([R3F: performance pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls))
- igloo.inc was built with vanilla Three.js, Svelte for the UI, GSAP and Vite, and its team calls that low-level approach "essential for us, when performance and creative freedom are top priorities." ([Awwwards case study](https://www.awwwards.com/igloo-inc-case-study.html))

## Why vanilla for this project
- The site is one continuous render loop: a scroll-scrubbed camera, quality tiers adjusted live, recovery from a lost WebGL context, and scenes loaded and freed as you scroll. All of that is easier to control directly.
- The UI is small (overlays, info cards, Quick view, a sound toggle), and plain HTML/CSS handles it without a framework.
- The owner handed the choice over ("whatever is the most suited and easily workable") and hasn't mentioned React experience. Fewer dependencies means less for a solo owner to maintain.
- The cost: no drei helpers. The three.js addons and pmndrs `postprocessing` get used directly instead.

## Tooling: is Node needed?
- The deployed site is static: HTML, CSS, JS, textures and models. Nothing runs on a server, and Vercel's free tier serves it as static files.
- Node is needed only on the dev machine, for Vite (a local dev server with instant reload, plus bundling and minifying for release) and for Playwright. Node v24 and npm are already installed on this machine.
- A no-build alternative (plain ES modules with import maps and three.js files copied into the repo) works, but loses minification, hot reload and easy Draco/KTX2 tooling. It isn't worth it.
- Python 3.14 is installed and stays available for optional offline world-generation scripts (Section 5).
