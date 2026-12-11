# Reliable screenshots of WebGL scenes with Playwright
2026-09-27 · Section 8 step 4, surface research

## Summary
Use Playwright (Node) with Chromium on this Windows machine. In test builds the page exposes a hook that jumps to exact scroll checkpoints, and each screenshot waits for rendered frames.

## Findings
- WebGL canvases can come out blank in Playwright's WebKit screenshots: WebKit uses a software paint path and may skip the canvas after a resize. Chromium and Firefox capture it correctly. ([Playwright #586](https://github.com/microsoft/playwright/issues/586), [#17904](https://github.com/microsoft/playwright/issues/17904), [#42885](https://github.com/microsoft/playwright/issues/42885))
- Headless Chromium may fall back to software rendering. On Linux, launching with `--use-angle=gl` enabled GPU acceleration (8 fps went to 60 fps), confirmed on `chrome://gpu`. Docker needs the NVIDIA Container Toolkit. ([createIT, 2023, updated 2025](https://www.createit.com/blog/headless-chrome-testing-webgl-using-playwright/))
- Hardware acceleration in the new headless mode needs extra flags on Linux, and headless WebKit has none. ([Promaton: testing 3D apps with Playwright on GPU](https://blog.promaton.com/testing-3d-applications-with-playwright-on-gpu-1e9cfc8b54a9); page returned 403 this session, finding taken from its search excerpt)
- `preserveDrawingBuffer: true` is needed when reading the canvas contents directly, for example with `toDataURL`. ([Userback help](https://support.userback.io/en/articles/5233475-troubleshoot-screenshots-not-capturing-on-webgl-or-3d-canvas))

## Plan for this machine (verify at look-dev)
- Hardware: Windows 11, NVIDIA RTX 5070 Laptop GPU plus an AMD Radeon 610M integrated GPU, Node 24.
- Open `chrome://gpu` under Playwright's Chromium first. If headless drops to software rendering, run headed (a real browser window). A real window on the desktop uses the real GPU.
- Test hook, dev/test builds only: `window.__setProgress(p)` jumps scroll and camera to an exact point and resolves after a few rendered frames. Particles use a fixed time step so screenshots repeat exactly.
- Checkpoints: the start and hero shot of each scene, plus mid-transition, at 1440×900 (desktop) and 390×844 (phone).
- Collect console errors on every load. Zero errors is a release gate (Section 7).
- FPS: measure headed on both GPUs. The Radeon 610M is a good stand-in for the "mid-range laptop integrated GPU" target. Windows Settings → System → Display → Graphics can pin a browser to the power-saving GPU.
- Phone emulation checks layout only, not a real phone's GPU performance. Test on a real phone as well.
