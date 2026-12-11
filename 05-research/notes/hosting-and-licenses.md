# Hosting on Vercel Hobby, and $0 licenses
2026-09-27 · Checked for the owner's constraint: deploy on Vercel, $0 budget.

## Vercel Hobby (free)
- Included per month: 100 GB Fast Data Transfer, 1,000,000 edge requests, 100 deployments a day and 50 domains per project. ([Vercel Hobby docs, updated 2026-09-14](https://vercel.com/docs/plans/hobby))
- Going over a limit doesn't produce a bill. Usage pauses, in most cases until 30 days have passed. ([Vercel Hobby docs](https://vercel.com/docs/plans/hobby)) For a $0 project that's the right failure mode, but the site could go offline if it goes viral.
- Rough capacity (my estimate): a full visit is about 10–15 MB (a ~5 MB hero plus lazy-loaded scenes), so 100 GB covers roughly 7,000–10,000 full visits a month. Browser caching makes repeat visits cheaper.
- Hobby is for non-commercial personal use only. Vercel defines commercial as a deployment used for the financial gain of anyone involved, for example "advertising the sale of a product or service," taking payments, running ads, or being paid to build the site. Asking for donations doesn't count. ([Vercel fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)) A personal portfolio for general audiences is fine. Advertising paid freelance services on it later would count as commercial under this definition.
- Git isn't installed on this machine. Vercel normally deploys from a Git repository (such as GitHub) or its CLI. The owner handles deploys; raise this at M8.

## Licenses in the proposed stack (all $0)
| Tool | License | Checked |
|---|---|---|
| GSAP + ScrollTrigger | GSAP standard no-charge license; free including commercial use since April 2025 ([GSAP](https://gsap.com/community/standard-license/), [Webflow](https://webflow.com/updates/gsap-becomes-free)) | 2026-09-27 |
| Lenis | MIT ([GitHub](https://github.com/darkroomengineering/lenis)) | 2026-09-27 |
| three.js | MIT | re-check at install |
| Vite | MIT | re-check at install |
| pmndrs postprocessing | Zlib | re-check at install |
| Playwright | Apache-2.0 | re-check at install |
| MagicaVoxel | Freeware | re-check before use |
| Blockbench | GPL-3.0 (the tool; models made with it are ours) | re-check before use |
