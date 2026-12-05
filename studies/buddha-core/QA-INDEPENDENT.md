# Buddha Core — independent review

Reviewed 2026-12-05 using native Google Chrome through CUA at `http://127.0.0.1:5197/`. Applied Steven's shared UX review playbook and the new study's DESIGN.md. Scope was this study only; no implementation, older study or deployment was changed by this reviewer. Reviewer writes are this report and `tests/panel-intersection.test.mjs`.

Final inspected `dist/index.html`: **550001 bytes**, SHA-256 `ed851dfe0fbab2b3ac8c028c6349537828267d49923fd5c7295b6547f145c474`.

## Finding resolved

The original independently tilted sheets physically intersected during opening. Chrome screenshots at1440×900 (t26.636, mean opening.8682) and390×844 (t42.895, opening.8875) showed triangular portions of adjacent edges cutting through panel faces. A numerical check of actual `panelPose` transformations found neighboring-sheet crossings in406 of801 samples across the8-second loop, with as many as30 adjacent pairs intersecting. The first crossing occurred at t.78, arm0, pair0/1. Existing loop/framing tests did not detect this.

The implementation now gives each arm a shared phase and orientation, retains the separation between sheets and limits X/Y tilt. Added a meaningful geometry regression: actual finite sheet edges are intersected against the neighboring sheet's plane/triangles over401 times and two pulse expansion states, with a minimum normal-gap assertion. It passes. Final browser opening samples at390×844 (.8991),320×400 (.8905) and1440×900 (.8667) showed orderly parallel stacks instead of the earlier crossings. No confirmed blocking finding remains.

## Actual journey and composition

| Viewport emulation | Observed final result |
| --- | --- |
| 1440×900 | Complete six-arm arrangement and central face at both rest and opening peak. No document overflow; no clipped panel at inspected phases. |
| 390×844 | Complete centered arrangement with generous surrounding negative space. Face remains recognizable, with curls, ears, eyes, jewel and mouth intact. No white source rectangle or visible panel cutting through the face. |
| 320×400 | All six arms fit at opening.8905. Native center click generated pulse1, charge.981 while mode remained `playing`. No scroll or overflow. |
| 844×390 | Complete compact arrangement fits the short landscape viewport; focus hint fits below it. Pulse illumination remained visible. No overflow. |

The art is intentionally the supplied raster illustration composited into a 3D panel scene, **not ASCII or a reconstructed 3D head**. The source JPEG and shipped asset are byte-identical, SHA-256 `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`. The shader keys the white exterior and protects the eye/face region. Observed expressions and proportions remain unchanged; the small jewel glimmer is the added illumination.

On the final build, fresh entry followed by native Tab focused `#scene` with its1px outline and visible keyboard hint. The target occupied the viewport before activation. Enter changed pulses0→1 and Space1→2; frames82→142→198 and time2.208→3.459→4.509 continued advancing. The response visibly brightened the surrounding panel edges and settled. On the preceding candidate, whose gesture code is unchanged, a700ms hold and65px native drag did not increment the pulse count after a successful click.

Final `?motion=still` displayed the complete composition with image semantics: frame1/time0, opening0, pulses0 and charge0. Native click and Space left those values unchanged. Browser Back returned to `playing`, preserving the earlier two pulses and resuming frames. Both owned tabs were closed and the viewport override reset. Captured Chrome error/warning logs were empty.

## Model, resources and limits

`npm test` passes **5/5**, including the new collision check, exact8-second transform repeat, bounded framing, pulse completion and responsive buffer limits. The panel instance count stays36 with one shared geometry/material, and renderer buffer sizing is capped near1.4million pixels. Pulse state is a single timestamp, not an accumulating pool. Source review found an idempotent resource disposer, late-texture disposal guard, hidden-document suspension, reduced-motion branch, persisted-page return handling and explicit context-loss messaging. No new concrete lifecycle defect was identified.

No isolated frame-rate distribution, thermal/battery run, physical phone/touch, Safari, native OS reduced-motion switch, screen-reader session, forced context loss or failed-asset browser fixture was executed in this bounded pass. Still-query behavior and actual Back navigation were verified; hidden-tab suspension and failure cleanup were source-reviewed only. The scene's original procedural folding is not an exact reconstruction of the supplied recording. No hosted URL was inspected or published by this reviewer.
