# Buddha Core V2 — refinement checks

2026-12-05. Scope: original face edge cleanup, more articulated panel motion and preserved V1. All older Shandao projects remain untouched.

## Changes and observed evidence

- The original JPEG is byte-identical: SHA-256 `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`. The shader removes partially white matte pixels and subtracts white contamination from partially covered edges. Central face/eye pixels remain protected; no generative redrawing or CG substitution.
- Native in-app browser inspections at the normal726×913 viewport and390×844 showed the same expression/curls/ears with a darker, cleaner outline. V1's obvious pale fringe around the chin and ears is reduced. This is visual comparison, not a claim of perfect segmentation at every subpixel scale.
- Per-sheet phase offsets now create independent traveling turns, while slight shared hinge motion and expansion preserve stack separation. Whole-world sway was removed. Cube quarter-turns provide a changing central orientation. A full cycle is5.6seconds.
- Six unit/model tests pass: exact-period pose values; actual visible sheet/cube corner sets across the wrap seam; distinct inner/outer panel phases; projected framing; pulse bounds; responsive buffer bounds; and finite-sheet collision checks within neighboring pairs. Several assertions share one test, so this is six test cases rather than seven.
- A numerical seam sample at±0.0001seconds found sheet corner delta around1.6e-16, with cube visible corner sets below0.0001. The cube's90-degree endpoint is symmetry-equivalent; it is not a textured cube with a visible face discontinuity.
- V1 preserved HTML remains byte-identical: SHA-256 `ed851dfe0fbab2b3ac8c028c6349537828267d49923fd5c7295b6547f145c474`, source commit `29b16be455efb7676986fda697e1ccdaf9d0dc22`. Packaged under `/illustrated-v1/`, independently of the updated entry.
- No Polyfork model, module, CLI or MCP installation is introduced. Research is saved in `research/2026-12-05-polyfork-and-folding.md` for a later study.

## Remaining limits

The Buddha is still the supplied planar illustration; the dimensional movement comes from actual panel/cube geometry. The original artist's exact pivot/timing code is unavailable, so this is a closer procedural interpretation, not an exact reconstruction. Browser emulation does not establish physical iPhone/Safari performance, battery behavior or native touch testing. Independent review and final hosted handoff evidence follow separately.

## Final public handoff

Published saved version 2 successfully to https://shandao-buddha-core.thescale.chatgpt.site from source `8795fd0d67787f2df7ce58e128cc76bef75681b0`. The final HTML is 550371 bytes, SHA-256 `4903e00f50f587753f1aa3345a5c352fe6270a58e9e074cbfd23653e16c01bbd`.

The primary reviewer opened the actual public entry in the native in-app browser, verified `ready` / `buddha-core-v2`, and inspected desktop 1440×900, phone 390×844, short phone 320×400 and landscape 844×390. The document dimensions matched each viewport with zero overflow; the face and panel composition remained fully within the frame. Tab reached the named canvas with a visible 1px focus outline. Enter produced pulse 1, and a center pointer click at 390×844 produced pulse 2 while frame/time values advanced. No warning/error logs were captured. These were emulated dimensions and pointer input, not physical iPhone testing.

The public `/illustrated-v1/` route loaded `buddha-core-v1` with status `ready`. Browser Back returned to the active V2 entry with the animation advancing. The viewport override was reset and the existing live output tab retained. One full-page landscape screenshot call failed transiently; the documented native screenshot fallback succeeded, with the full 844×390 scene visible. Independent review covers the fuller local keyboard, still-mode, hold/drag and return-navigation journey.
