# Independent waterfall source and model review

November 27, 2026. Scope: the separate fixed, non-scrolling waterfall page in `shandao-ascii-pond`, its model/rendering/lifecycle, tea-preview navigation and Vite multipage entry. The primary agent owns CUA. This reviewer did not operate a browser or edit production application files; changes are limited to `tests/waterfall.test.ts` and this report.

The requested koi landing remains its existing scene. Its central link now leads to `/waterfall.html`. The original tea website and earlier river website were not changed by this reviewer. The waterfall is authored procedural scenery based on the supplied reference, not a conversion of the earlier moonlit river illustration.

## Confirmed findings and fixes

The following findings were reported during the first draft and their corrections were independently confirmed in source:

| Finding | Evidence before correction | Correction reviewed |
|---|---|---|
| Lost graphics could obscure the fallback | The opaque canvas only received an unused `data-ready="fallback"` attribute. | The shared failure path hides the canvas and stops scheduling. |
| Slow frames were underreported | The performance buffer recorded simulation delta after an 80ms clamp. | Measurements now record the raw interval; simulation alone remains clamped. |
| Wide/short framing clipped the crest | The initial 932 × 430 and 1280 × 500 projection reached normalized Y=1.0385, beyond the visible limit of 1. | Wide frames use world height 14.3; portrait uses 15.2. Tests project all central paths through the actual camera. |
| Sheet streaks moved upstream | Sheet UV increases from crest to foot, but noise added positive time. | Both sheet time terms are now negative, transporting features downstream. |
| High-lift spray reset before landing | Lift 2.9 at age 0.72 remained 0.12624 world units above its receiving ledge. | `sprayLifetime()` derives the ballistic return time for each lift. |
| Spray dimming left dark opaque points | RGB approached zero while material opacity remained 0.74. | Four-component vertex colors carry a sinusoidal alpha envelope; RGB retains its water tint. |
| Resize exceptions bypassed recovery | The later ResizeObserver callback called rendering outside the frame error guard. | Resize now catches failures and uses the same hidden-canvas fallback path. |
| Tea links overlapped at intermediate widths | At 800 × 600, adjacent 136px links were only 112px apart; their rectangles overlapped by 24px horizontally and 34px vertically. At 701 × 400, overlap was 9.86px horizontally. | Widths 701–1040 now use centers at 24%, 50% and 76%; narrow and wider layouts keep their own spacing. Actual browser bounds remain a primary-agent check. |

The referenced `waterfall-still.svg` was absent during the first source pass and is now present. Independent XML inspection found a 1440 × 900 composition, 36,000 text elements, an embedded Space Mono font, one background rectangle and zero image elements (1,376,022 bytes). It was generated from the authored world by the other assigned agent. The primary agent's actual graphics-loss/fallback observation is recorded below.

## Rendering and confinement

`createWaterfallWorld()` builds authored rocks, fern geometry, water sheets, a pool, spray points and localized mist. Rocks and foliage use static geometry and lighting; water and mist use time-dependent materials. Sheets and falling drops share `streamPoint()` trajectories. The depth buffer provides world-space occlusion against the terrain; this is a geometry-based boundary method rather than the earlier river's painted image masks.

The generated scene is rendered only into a target with one pixel per glyph cell. The displayed post-process samples cell colors and paints Space Mono atlas alpha over a constant dark background. The source render is never displayed beneath it. Only glyph ink receives scene color, so there is no photographic or video waterfall underlay. The small brand mark remains its intentional original graphic asset. Slot UVs clamp to texel centers within the chosen atlas glyph.

The final bright-water glyph family is chosen by color and fixed cell coordinates, with no independent time term. The earlier concern about time-driven glyph cycling on blue rock highlights is therefore removed in the final source. Actual scene colors still animate with the water. The primary agent additionally checked scene-target differences using real opaque rock/leaf coverage, rather than assuming every pixel in a rectangular bank region was terrain. Results and their sampled scope are recorded below; they do not claim a universal material-ID mask for the whole composition.

At review time, mobile cells were 3.6 × 5.4 CSS pixels and desktop cells 4.6 × 6.8. This favors composition detail but makes individual letter ink only a few pixels tall. The primary agent must judge glyph recognition at native scale; enlarged screenshots and model tests cannot settle that tradeoff.

## Tests executed

Seven new tests pass in `tests/waterfall.test.ts`:

1. Procedural scenery randomness is reproducible for the same seed, differs for another seed and stays within its promised range.
2. Every sampled drop follows its authored sheet, accelerates downward, stays within bounded lane/depth extents and reaches the receiving ledge. Out-of-range normalized ages clamp to endpoints.
3. Spray has finite radial travel, a continuous apex and descending movement after the apex.
4. Each derived lifetime lands on its receiving ledge before reset, including the final maximum authored lift of 3.8; samples just before and after bracket that landing. Spray travel tests also include the final maximum speed of 3.5.
5. Empty, tiny, mobile and desktop layout sizes produce finite, bounded render targets and the correct frame aspect ratio.
6. The actual `createWaterfallWorld()` camera contains sampled central falls and receiving ledges at 320 × 400, 390 × 640, 640 × 320, 932 × 430, 1280 × 500, 1280 × 800 and 1920 × 1080.
7. Eighty actual `updateDrops()` steps verify that spray discontinuities occur only near transparent endpoints, alpha remains finite and bounded, and every static mesh geometry buffer stays unchanged.

The seventh check exercises actual Three scene objects and particle attributes without creating a WebGL context. It does not execute shaders or prove pixel-level material confinement. These tests use behavior and projection, not source strings or screenshot hashes. The final full `npm test` run passed all 23 tests in approximately 1.6 seconds, after extending spray fixtures to the final authored lift/speed. No production source was edited during this final pass.

## Lifecycle, navigation and remaining checks

The fixed page has no document scrolling; tea content scrolls inside a native modal. All three tea-pad hashes match real catalog IDs. Opening focuses the product heading; Escape and the return control close the dialog and restore the corresponding anchor. The upper-left Shandao link returns to the koi page. Source behavior alone does not establish that those controls are visible, fully reachable or unobstructed at the required viewport sizes.

Reduced motion keeps shared scene time fixed and schedules no continuous frame loop. Visibility changes stop/restart scheduling without a large simulation catch-up. Resize preserves the centered camera and updates target/grid dimensions. Non-persisted page exit disposes the mounted scene; an exit during asynchronous startup disposes it when startup resolves. Context loss is terminal for that mount, revealing static art and retaining ordinary navigation. These paths require actual runtime checks, including WebGL failure and the generated fallback.

The primary agent owns final production entry → waterfall → each tea preview → internal scroll → Escape/return → koi/Back evidence at desktop, mobile, short landscape and intermediate 800 × 600 sizing. No browser, physical phone, Safari, touch or real operating-system motion-preference test is claimed by this independent source/model review.

## Final attributed browser evidence

The primary agent supplied the following actual development-browser results. This reviewer inspected the corresponding diagnostic source but did not execute the browser actions:

- At scene times 0 and 5 seconds, the diagnostic checked 5,810 outer-bank cells covered by opaque rock/leaf geometry: zero changed. Another 8,768 cells changed. An earlier unmasked rectangular bank comparison had 136 differences from water visible through terrain gaps; those gaps were correctly excluded using rendered static-geometry coverage. The comparison reads the scene render target. Since the final glyph stage is a deterministic function of cell color and coordinates, equal source cells also retain their final glyph output. The sampled result is limited to the checked outer-bank coverage.
- At 1280 × 800, the ten-second foreground sample recorded 598 raw frame intervals, approximately 59.86 fps and 18.5ms p95. At 390 × 640, it recorded 597 intervals, approximately 59.67 fps and 18.5ms p95. These are host-browser observations with viewport emulation, not a physical-phone or universal steady-60-fps guarantee. A final static foliage emissive-tint increase followed the measurements; motion, geometry and scheduling were unchanged.
- At 390 × 640, forced graphics loss hid the canvas, the SVG decoded with natural width 1440 and its fallback composition was visibly present. Green tea opened the correct West Lake Longjing preview; Escape restored the Green tea anchor focus.

Final source reinspection found the eight reported fixes retained, the static glyph fallback present, and no new confirmed production defect within this review's scope. Primary production journeys were still being completed when this report was finalized. Native operating-system reduced motion, physical phones and Safari remain untested; reduced-motion lifecycle conclusions here are from source inspection.
