# Stack Decision
Layer → choice → one-line why. Full reasoning lives in DECISIONS_LOG.md.

Phase 0 — initialized 2026-09-27

| Layer | Choice | Why |
|---|---|---|
| Hosting | Vercel (Hobby, free tier) | Owner requirement: Vercel, $0 budget (2026-09-27) |
| Build | Vite | Instant dev reload, minified static output; Node only on the dev machine |
| 3D | Vanilla Three.js | Direct control of one continuous render loop, tiers, context loss; igloo.inc uses the same approach |
| Renderer | WebGLRenderer (WebGL2) | Runs everywhere; plain GLSL for custom voxel and particle shaders; WebGPU still patchy on Android/Firefox |
| Scroll & timeline | GSAP + ScrollTrigger, Lenis | Free (GSAP standard license, Lenis MIT); one shared ticker for scroll, camera and render |
| Camera | CatmullRomCurve3 per scene, scroll-scrubbed | Arc-length paths, eased; pure `cameraAt(progress)` for testable checkpoints |
| Voxels | Chunked culled meshes with baked per-vertex AO; InstancedMesh for moving blocks | Small draw counts; greedy meshing only if measurements demand it |
| Post-processing | pmndrs `postprocessing` | Mature WebGL effects (bloom, DOF, tone mapping, vignette, grain) |
| UI | Plain HTML/CSS overlay | Accessibility, SEO and Quick view; no framework needed |
| Audio | Web Audio API | Generated sounds plus CC0 samples; opt-in; no extra library |
| Verification | Playwright (Chromium), Lighthouse | Scroll-checkpoint screenshots, console-error gate |

## Rejected
- React Three Fiber — adds React for a small UI; the render loop would be written imperatively anyway (05-research/notes/vanilla-vs-r3f.md)
- WebGPURenderer — no ShaderMaterial/EffectComposer support, still falls back to WebGL2 on many phones (05-research/notes/webgl2-vs-webgpu.md)
- Howler — Web Audio covers what's needed
- No-build (import maps only) — loses minification and hot reload
