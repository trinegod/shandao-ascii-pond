# Infinite Shrine — independent review

Reviewed December 5, 2026. This is the separate Cosmic Shrine project; no Buddha Core files were changed by this reviewer. Applied the shared UX review sequence to the actual local entry, approach/return interaction, credit navigation, responsive framing and motion behavior.

Final bundle verified by hash/code/test: `dist/index.html`, **645,017 bytes**, SHA-256 **`db6e88c668fbd410ddfd8dea05bcc36d6ca2622bed59f344b051aa35b8cb17ce`**.

The independent browser journey below ran on the immediately preceding 645,009-byte bundle, SHA-256 `5c98c7ce9d0fd9746aba5307f0ea0c81320bc2770490eafb8979242571f5866a`. The final change only gates the doorway mark opacity until doors are 20% open, makes it fully visible at 80%, and reduces closed-door light/halo. The reviewer checked the `smooth` import, clamped reveal expression and final rebuilt hash, then reran all five tests. No layout, geometry, camera, control, lifecycle or motion timing changed. The primary agent owns the final closed/open visual check; this independent reviewer did not repeat the browser journey after that small reveal change.

## Result

No confirmed blocking findings remain in the final candidate. The real shrine and lantern GLBs render in the final undulating point-field environment, with a clear central reflection pool. Approach/return works through the canvas, visible control and keyboard. The shrine stays framed at all tested sizes. Credits are reachable and their return paths work. Five repository tests pass independently; the inspected Chrome tab recorded no console errors or warnings.

This review initially encountered the earlier corridor environment. Visual and interaction checks were repeated after it was replaced by the selected point-grid terrain; the small subsequent reveal change and its verification boundary are disclosed above.

## Findings resolved before sign-off

1. **Manual return could later snap the doors open.** Initially, expiry of the seven-second manual hold switched directly from zero to the current global `doorAt(time)` phase. A return at time 10 could jump from closed to fully open after time 17. The final code sets `autoOrigin=holdUntil`, clears the manual transition and resumes `doorAt(t-autoOrigin)`. The automatic cycle therefore starts at its closed phase, holds closed for the first three seconds and eases open. Independently inspected the revised state handoff and ran its regression test. Final browser return transitions reached approach 0 and continued into the resumed automatic loop; sampled door progression matched the reset phase rather than the previous global phase.
2. **Short phone controls overlapped.** At 320 × 400, the initial Return button and Credits shared y344–388 and overlapped horizontally by 9.43px. In the final build the button occupies y344–388 and Credits y291–335, providing 9px vertical separation. Both labels and hit regions remain inside the viewport in both action states.
3. **Hidden text created latent document overflow.** The initial off-screen static positioning of the screen-reader heading/status produced a 866px document in an 844px viewport. Explicit top/left/margin reset now keeps the document exactly equal to the viewport. Final measured dimensions pass at all four tested sizes.

## Final browser journey

Browser: native desktop Chrome with temporary explicit viewport overrides. Routes: `http://127.0.0.1:5199/`, `credits.html`, and `?motion=still`. These are responsive browser checks, not physical iPhone tests.

| Viewport | Actual result |
| --- | --- |
| 1440 × 900 | Wide and approached compositions fit. Full canvas is inside the viewport, with separate 44px-high action and Credits targets. Document 1440 × 900. |
| 390 × 844 | Shrine roof, foundation and doorway remain in view when wide and close. At full approach the shrine's projected bounds are x −.815… .774 and y −.430… .530, safely inside the camera frame. Document 390 × 844. |
| 320 × 400 | Wide/close shrine fits, controls remain readable and no longer overlap. Both action labels occupy x57.18…262.82; Credits occupies x253.39…308 but is vertically separated. Document 320 × 400. |
| 844 × 390 | Landscape shrine and lantern remain visible, with the action at x319.18…524.82 and Credits x765.19…824. Document 844 × 390. |

Executed actions:

- Opened the final normal route from its entry state. Tab reached the canvas and displayed the 1px visible focus outline. Enter changed the label to **Return to the water**, increased activations 0 → 1, and smoothly moved approach/door values to 1/1, visibly revealing 山道 inside the doorway.
- Space on the focused canvas initiated return, changed the label to **Approach the shrine**, and increased activations 1 → 2. Intermediate values decreased smoothly; the camera reached approach 0. Space did not scroll the page.
- A coordinate click at the visible phone scene center initiated approach, activations 2 → 3. A 700ms hold and a 55px drag did not create further activations. The visible return button initiated return, activations 3 → 4. No locator auto-scrolling was used to reach scene controls.
- Opened **Credits** from the phone scene, scrolled the attribution/footer into view, and used browser Back. The prior approached scene and activation count were restored, and animation resumed. Also exercised the explicit **Return to the shrine** link earlier in the review; it returned to a loaded scene. Credit-page scrolling is intentional and separate from the single-viewport artwork.
- At 320 × 400, opened `?motion=still`: time 0, frame 1, doors fully open, approach 0. Clicking **Approach the shrine** changed approach instantly to 1 and rendered frame 2. Enter on **Return to the water** returned instantly to approach 0 and frame 3. Time stayed 0, doors stayed open, and the frame count remained 3 across subsequent observations. Thus the still composition retains usable approach/return without continuous motion.
- Read the inspected tab's captured console: zero errors or warnings. Temporary viewport override was reset and the review tab closed.

## Code, asset and lifecycle review

- The two original GLB hashes match the documented downloads: shrine `b26b80d7cf1cf8d0e6564d446636a3fb07f1917a4b8a4d3b647992dc8994171e`; lantern `59fed48e8e24f817814f5f94457e8cde61b372e8b75170dc6e10467a29c0b7d6`. The final browser reports and visibly renders both models.
- Door leaves are found by their actual GLB node names. Their pre-exported open rotations are reset to zero, then assigned absolute opposing angles `+door*1.42` / `−door*1.42` around the existing hinges. They are not incorrectly opened by adding an extra angle to the exported pose. The reveal is placed inside the doorway, not drawn as a full-screen overlay.
- Manual transitions start from the currently rendered approach/door state, allowing reversal without a discontinuity. The new automatic-phase reset fixes the delayed door snap described above.
- Final environment has 82,832 regular points. It is a GPU-deformed point field with a 32-second wave phase; no corridor lattice instances remain in the final render. The quiet central pool keeps the shrine/lantern reflection readable. Water remains below the first tread and does not flood the doorway.
- Main drawing buffer is capped at about 1.2 million pixels and DPR 1.65. The Reflector uses a fixed 768 × 768 target and adds a reflection render pass. Final runtime diagnostics observed 35 draw calls and 6,510 triangles, plus the point field; these counters are evidence of scene scale, not a physical-device performance benchmark.
- RAF stops when hidden and does not continuously run in still mode. Visibility/pageshow restart resets the time delta. Non-persisted pagehide disposes geometries/materials/textures, reflection target and renderer. Browser-history return was exercised successfully. Load/context-error handlers expose a named failure message, Try again and credits; error injection was not performed.
- Attribution is separated from the artwork and identifies Polyfork, source assets, CC BY 4.0, scene modifications, Noto Sans SC and Three.js. The local credit page and links are present; this independent review did not re-audit the external provider's licensing claims.

Independent command checks: **5 tests passed, 0 failed**, including a repeat on the final reveal bundle. Coverage includes bounded continuous doors, responsive approach framing, transition reversal, drawing-buffer budget and closed-phase automatic resumption after a manual hold. The bundle hash and asset hashes were read again after browser checks; original GLB bytes remain unchanged.

## Remaining limits

No physical iPhone/iOS Safari, sustained thermal/battery benchmark, forced WebGL context-loss test, failed-network injection or hosted publication test was performed by this reviewer. System reduced-motion preference itself was not changed; the equivalent scene still branch was exercised through `?motion=still`. The distant field uses original procedural scene code inspired by the supplied recording; this review does not claim a frame-exact reconstruction of the source video.
