# Independent review — Infinite Shrine ritual V3

December 5, 2026, Arizona. Baseline: `8178e6f99e35ec3ab623fe46efcf4c8f91dd3761`. Scope: selected orb and fragments, field-to-orb-to-shrine particle ritual, independent lantern switching, camera orbit, native keyboard targets, and preservation of approach/return and reduced motion. No runtime files or other studies were edited by this reviewer.

## Result and final artifact

No unresolved blocking finding. Final `dist/index.html` is **671,126 bytes**, SHA-256 **`a5985cd507fc18b17ceb5a579f64fd37b4477447ed4e9231854a654f4e1a68cd`**. Ten tests pass and `git diff --check` is clean. The final browser checks described below followed the trail shader compilation correction.

## Findings resolved

1. **Particle heads and trails followed different positions.** The original fractional `chosen()` value blended the head partway toward its flight position while the trail always reached the full flight position. At the original default origin, 309 of 858 selected points were fractional; a point at (9, −19.5) selected at approximately .494 demonstrated the discrepancy. Selection is now binary and shared. The trail source domain was also extended to radius 57 to cover the full 30 + 27 selectable extent.
2. **Orb hotspot edge clearance was smaller than its hit target.** The 64px orb used a 25px edge check. It now reserves 36px, including focus clearance; lamps reserve 28px for their 48px targets. Inspected final targets remained completely inside the tested viewports.
3. Primary activation QA exposed GLSL reserved word `active` in the lazily compiled trail shader. The final code uses `flightStrength`. The independent reviewer reloaded the corrected build, saw actual trails, checked the full sequence, and then verified an additional fresh Chrome tab had **no console errors or warnings after activation**. Historical errors from the pre-fix tab are not counted as final failures.

## Code review

- A single bounded 12.4-second journey runs at a time. Repeated taps update the ground pulse without changing the current flight origin or start. The next completed journey can retarget. GPU point/trail buffers are allocated once, not per tap.
- Head and delayed trail samples use the same seeded path. Selected points reach the orb and return around the roof to their original grid positions. The final lower selection density and trail opacity keep the sequence legible.
- Each lantern controls its own pane material, point light, halo and shader contribution. Original orbital GLB bytes match the asset audit; only orb/fragments are retained, with the original animation clip and replacement scene materials.
- Pure review harness covered stationary tap, drag suppression, hold suppression, two-pointer cancellation, bounded charges within floating-point tolerance, repeat-pulse behavior and journey restart. The project then added relevant tests; all ten pass in the final source.
- Reduced motion substitutes static charge changes and instant camera/lantern updates; it does not force the particle journey to continue. Keyboard names/help, native buttons, focus rings and status messages remain available without visible text overlays.
- New runtime source adds no external service, telemetry, local storage or credentials. Shared wave and bounded output/reflection targets remain. The expanded field and trails increase rendering work; geometry limits are not a mobile performance guarantee.

## Executed browser journey

Independent Chrome review at `http://127.0.0.1:5199/`, with 390×844, 320×480, 844×390 and 1440×900 viewport overrides. These are browser emulation checks, not physical iPhone/Safari tests. Canvas/document dimensions matched each viewport with no scene scroll overflow. Orb, shrine and both lanterns fit wide and approached compositions. A browser-extension widget visible in some screenshots is not part of the scene.

**Ritual:** Native coordinate taps on the water triggered the light sequence without incrementing shrine approach activations. A second tap during a journey changed status to “Another ripple spreads through the water” while retaining the journey count. F and the native orb button also triggered the ritual. On the corrected desktop build, timed visual observations recorded:

| Journey age | Observed state |
| --- | --- |
| 4.00s | Orb charge 1, shrine charge 0; visible particle gathering and attached trails around the orb; expanding water illumination. |
| 8.12s | Orb charge 0, shrine charge 1; returning arcs on either side of the roof with shrine/water illumination. |
| 12.81s | Journey inactive, both charges 0; calm field restored. |

The final phone build also showed a charged orb at age 3.92s and settled state after completion. A fresh final Chrome context compiled and activated the corrected trail shader without warnings/errors.

**Lanterns and native keyboard route:** At 390×844, coordinate taps independently changed left and right states. Native Tab moved from canvas to left lamp, right lamp and orb. Space on left and Enter on right produced `off,on` then `off,off`, with matching pressed states, changed panes/reflections and no accidental shrine action. F/L/R shortcuts worked on the canvas. Focus rectangles measured 48×48 for each lamp and 64×64 for the orb, entirely inside the viewport; focus was visibly indicated.

**Orbit and shrine:** A horizontal drag from (69,675) to (296,675) moved yaw from 0 to approximately −1.333 while leaving journey and approach counts unchanged. Side geometry/reflection remained complete; Home restored front framing. In the short still layout, sixteen Right-key presses traversed a complete revolution, including the rear at yaw 3.142 and the original front at 6.283. No finite field edge was visible at inspected angles. Shrine tap and Enter approached; Space returned. A final fresh 390×844 journey explicitly reached approach/door **1/1**, then **0/0** after return.

**Still branch:** At `?motion=still`, time stayed 0 and frames advanced only for input/resize. F switched to orb charge 1 / shrine charge .650 without running a journey; a later F restored both to 0. L/R toggled lamps, Enter/Space approached and returned, and arrow/Home orbit remained usable. Complete composition and native targets fit 844×390.

**Credits return:** Direct `credits.html` at 320×480 included the new Divination Orb credit, original asset links and modifications. Document width stayed 320px and the page scrolled naturally to its last paragraph. Home returned to top; Tab focused **Return to the shrine**, verified in viewport at x=24/y=24, approximately 143×68px. Enter loaded the actual root scene, version `infinite-shrine-ritual-v3`, with an exact 320×480 document. This did not rely on locator auto-scrolling.

Temporary Chrome viewports were reset and both independent QA tabs closed. The primary in-app browser was not modified.

## Remaining limits

No physical iPhone/Safari, assistive-technology device, real multitouch/pinch gesture, thermal/battery endurance, slow-network or forced WebGL context-loss test was performed. Multitouch cancellation was reviewed and unit tested, not exercised with two physical fingers. The scene is a finite fading field with authored particle paths and planar reflection distortion; it is not a fluid solver or ray-traced environment. Screen diagnostics showed 101,765 field points and 4,403 trail points, with render-pass counts varying by framing; these do not establish frame-time performance on phones. Hidden visual controls intentionally reduce discoverability while retaining named keyboard-accessible actions.
