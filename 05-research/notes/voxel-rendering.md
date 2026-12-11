# Voxel rendering performance in Three.js
2026-09-27 · Section 8 step 4, surface research

## Summary
- Static terrain and buildings: don't draw one mesh, or one instance, per block. Build merged chunk geometry that contains only the faces touching air (face culling), and greedy-merge it if triangle counts demand.
- `InstancedMesh` suits blocks that move individually: the loader build, transitions, debris.
- Per-vertex ambient occlusion is cheap to bake at mesh time, and it gives much of the "shader pack" depth on blocky geometry.

## Findings
- Culling keeps only the surface. Greedy meshing then merges coplanar, same-type faces into larger rectangles. 0fps benchmarks: a simple shape went from 690 quads (naive) to 22 (greedy); a sphere from 4,770 (culled) to 2,100 (greedy); noise terrain from 2,198 (culled) to 1,670 (greedy). The author prefers greedy because chunks rarely change and render cost dominates. ([0fps: Meshing in a Minecraft game](https://0fps.net/2012/06/30/meshing-in-a-minecraft-game/))
- Per-vertex AO: `vertexAO(side1, side2, corner)` returns 0 if both sides are solid, otherwise `3 - (side1 + side2 + corner)`, which gives four levels. Flip the quad's diagonal when `a00 + a11 > a01 + a10` to avoid interpolation artifacts. With greedy meshing, only merge faces whose AO values match. ([0fps: Ambient occlusion for Minecraft-like worlds](https://0fps.net/2013/07/03/ambient-occlusion-for-minecraft-like-worlds/))
- The three.js manual has a "Voxel (Minecraft-like) Geometry" chapter on chunked geometry with only the exposed faces. The page couldn't be fetched this session (URL moved); re-read it before implementing. ([three.js manual index](https://threejs.org/manual/))
- Chunking into areas of about 32³ blocks, and only creating chunks that contain something, is the standard way to keep memory and rebuilds bounded. ([three.js forum](https://discourse.threejs.org/t/low-performance-help/48840))
- Other write-ups on meshing trade-offs: [Exile voxel pipeline](https://thenumb.at/Voxel-Meshing-in-Exile/), [Spacefarer: Voxel meshing](https://playspacefarer.com/voxel-meshing/), [Spacefarer: AO](https://playspacefarer.com/ambient-occlusion/).

## Engineering notes (my reasoning, to confirm in look-dev)
- A greedy quad spanning 5×3 blocks needs its texture repeated. A plain atlas UV can't do that, so it needs either a WebGL2 texture array or a shader that tiles with `fract()` inside the atlas tile. That's the main cost of greedy meshing here.
- Pixel textures: `magFilter = THREE.NearestFilter`, plus padding around atlas tiles so mipmaps don't bleed neighbouring tiles.
- The opening far-away shot of the whole realm is the heaviest view. Distant terrain needs coarser level-of-detail chunks, or it'll blow the phone budget.

## Recommendation for this project
- Static world: 32³ chunks, culled faces, baked per-vertex AO. Add greedy meshing only if measured triangle counts need it.
- Moving blocks: `InstancedMesh`, one draw call, with a per-instance atlas offset.
- Ship compact voxel data and build meshes in a Web Worker during load. That keeps the download small (voxel data is far smaller than vertex data) and keeps the main thread free. Compare against offline pre-baked meshes in look-dev, measured against the 5 MB / 3–4 s budget.
