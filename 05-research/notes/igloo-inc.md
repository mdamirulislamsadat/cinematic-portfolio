# igloo.inc: what's publicly known about how it was built
2026-09-27 · Section 8 step 4, surface research. Technique and pacing reference only (Section 2).

## Facts
- Built by the studio Abeto, with sound by Bureaux, as the corporate landing page for Igloo Inc, the company behind Pudgy Penguins. ([three.js forum](https://discourse.threejs.org/t/landing-site-igloo-inc/67249), [webgpu.com](https://www.webgpu.com/showcase/igloo-inc-procedural-crystals/))
- Three sections. Each project sits inside a procedurally generated ice block, made with a crystal-growth algorithm in Houdini. ([Awwwards case study](https://www.awwwards.com/igloo-inc-case-study.html))
- Scrolling drives the camera. Transitions blend chromatic aberration, a digital displacement effect and frost. A real-time intro animation flows straight into the first scene. ([Awwwards](https://www.awwwards.com/igloo-inc-case-study.html))
- The whole UI is rendered in WebGL. Text glitches are shader effects, and letter scrambles swap SDF texture offsets instead of relaying out the page. ([Awwwards](https://www.awwwards.com/igloo-inc-case-study.html), [webgpu.com](https://www.webgpu.com/showcase/igloo-inc-procedural-crystals/))
- The links section is an interactive particle simulation: particles swirl into different shapes depending on which link is hovered, change color with velocity and are synced to sound. The shapes come from Houdini volume data (VDB) run through a custom compressor. ([webgpu.com](https://www.webgpu.com/showcase/igloo-inc-procedural-crystals/), [Awwwards](https://www.awwwards.com/igloo-inc-case-study.html))
- Performance was measured throughout development. They used custom geometry exporters, and loaded textures and compiled shaders during the initial load and in the background. ([Awwwards](https://www.awwwards.com/igloo-inc-case-study.html))
- Stack: Three.js, three-mesh-bvh, Svelte, GSAP, Vite and vanilla JS, with Houdini and Blender for 3D and DaVinci Resolve for sound. ([Awwwards](https://www.awwwards.com/igloo-inc-case-study.html))

## What we take (technique and pacing)
- A few sections, each a self-contained scene, with scroll driving the camera and transitions that are visual events.
- Compile shaders and upload textures during the loader (`renderer.compileAsync`), and stream everything else in the background.
- Hover reactions on 3D objects, with fast hover detection (three-mesh-bvh, or simple bounding boxes for voxel structures).
- A hover-driven particle moment on the contact/links scene, rebuilt with our own look.

## Where we deliberately differ
- The UI is HTML, not WebGL. Text drawn in WebGL is invisible to screen readers and search engines, and Section 7 requires accessibility, SEO and Quick view.
- We don't copy code, shaders, models, copy text or the exact layout (Section 2).
- The owner's screen recording (02-references/sites/) will be broken down into a section-by-section map of scroll, hover and click behavior once it arrives.
