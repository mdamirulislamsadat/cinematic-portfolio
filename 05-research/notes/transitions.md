# World-native transitions (block shatter/reassemble, GPU particles)
2026-09-27 · Section 8 step 4, surface research

## Summary
Three families of transition, each driven on the GPU by a single `progress` uniform tied to scroll:
1. **Shatter / reassemble.** Blocks are instances. Per-instance attributes store a start position (in structure A), an end position (a scatter point, or a slot in structure B) and a random delay. The vertex shader interpolates by `progress`. One draw call and no per-frame CPU work.
2. **Dissolve with a glowing edge.** A noise threshold discards fragments below `uProgress`, the band just above it glows, and particles spawn along that edge.
3. **Cave / fog wipe.** The camera flies into a dark cave or a fog bank, and the screen is almost fully dark or white for a beat.

## Findings
- Per-instance animation ratios and delays stored as `InstancedBufferAttribute` let each instance animate with a stagger or a noise-based delay. ([Instancing with three.js, part 3](https://medium.com/@pailhead011/instancing-with-three-js-part-3-a3fe15bcee3a), [Codrops: Three.js instances](https://tympanus.net/codrops/2025/07/10/three-js-instances-rendering-multiple-objects-simultaneously/))
- Exploding objects: a vertex shader moves each fragment along its direction × progress. ([Codrops: Exploding 3D objects](https://tympanus.net/codrops/2019/03/26/exploding-3d-objects-with-three-js/))
- Dissolve: Perlin noise against `uProgress` discards fragments. `uEdge` defines the glowing band, and particles from the same geometry show only in that band. ([Codrops: Dissolve effect, 2025](https://tympanus.net/codrops/2025/02/17/implementing-a-dissolve-effect-with-shaders-and-particles-in-three-js/))
- GPGPU particles simulate thousands of points on the GPU. They're heavier, so only use them if attribute-driven motion isn't enough. ([Codrops: GPGPU particles, 2024](https://tympanus.net/codrops/2024/12/19/crafting-a-dreamy-particle-effect-with-three-js-and-gpgpu/))
- For point particles, turn off `depthWrite`, use additive blending, and prefer `gl_PointSize` points over instanced quads to reduce overdraw. ([Suboor Khan: particle systems](https://www.suboorkhan.com/blogs/particle-systems-threejs-webgl-shaders))
- igloo.inc blends chromatic aberration, a digital displacement effect and frost into its scene transitions, and its links section uses particles that swirl into shapes depending on the hovered link. ([Awwwards case study](https://www.awwwards.com/igloo-inc-case-study.html), [webgpu.com](https://www.webgpu.com/showcase/igloo-inc-procedural-crystals/))

## Recommendation for this project
- Default to attribute-driven instanced blocks (family 1) for build and shatter moments: the loader, the name assembling, structures building themselves. There's no simulation, so it's cheap on phones.
- Use the owner's magical cave as the main scene-to-scene transition. While the view is dark, the next scene can finish loading and the previous one can be freed from memory, so the transition doubles as a hidden loading screen. (My design reasoning.)
- Scrub every transition by scroll, so scrolling back up reverses it.
- Keep screen effects (a brief chromatic aberration, a bloom spike) as a subtle accent, not the transition itself.
