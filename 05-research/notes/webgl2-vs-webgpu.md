# WebGL2 vs WebGPU with fallback (as of 2026-09-27)
Section 8 step 4, surface research

## Summary
Recommendation: `WebGLRenderer` (WebGL2) for v1, and revisit WebGPU after launch.

## Findings
- three.js `WebGPURenderer` has been production-ready since r171 (September 2025) and falls back to WebGL2 on its own, logging "WebGPU is not available, running under WebGL2 backend". Check which backend is active with `renderer.backend.isWebGPUBackend`. ([Utsubo migration guide, 2026-09-24](https://www.utsubo.com/blog/webgpu-threejs-migration-guide), [Utsubo: what's new 2026](https://www.utsubo.com/blog/threejs-2026-what-changed))
- Browser support, from the gpuweb implementation status page updated 2026-08-13 ([gpuweb wiki](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)):
  - Chrome/Edge desktop: shipped since 113.
  - Chrome Android: 121+ on ARM/Qualcomm/Intel with Android 12+; Imagination 139+; Samsung Xclipse estimated 154; others still in development.
  - Chrome Linux: rolling out by GPU.
  - Firefox: Windows 141+, Apple Silicon macOS 145/147, Intel Mac nightly only, Linux and Android still in development.
  - Safari 26: macOS, iOS, iPadOS, visionOS.
- `WebGPURenderer` does not support `ShaderMaterial`, `RawShaderMaterial` or `onBeforeCompile` on either backend, so custom shaders must be rewritten in TSL. `EffectComposer`, pmndrs `postprocessing` and `@react-three/postprocessing` don't run on it. Post-processing moves to `RenderPipeline` (called `PostProcessing` before r183). ([Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide), [Three.js Roadmap: post-processing 2026](https://threejsroadmap.com/blog/the-complete-guide-to-threejs-post-processing-in-2026))
- Developers report scenes that run slower on `WebGPURenderer` than on `WebGLRenderer`, so profile before switching for speed. ([Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide))

## Why WebGL2 for this project
- This project needs custom shaders: the voxel material with AO and the texture atlas, instanced block transitions, and particles. On `WebGLRenderer` those are plain GLSL, which has the most examples.
- Many Android GPUs, plus Firefox on Android and Linux, would still run the WebGL2 fallback, so WebGPU would mean testing two backends for little gain.
- Nothing in the concept needs compute shaders at this scale.
- The upgrade path is porting the custom GLSL to TSL later, so keep custom shaders few and small.
