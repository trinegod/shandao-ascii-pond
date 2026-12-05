# Buddha Core v2 — independent review

Reviewed 2026-12-05 at `http://127.0.0.1:5197/`, using native Chrome through CUA with viewport emulation. Applied Steven's UX review playbook and current DESIGN.md. No runtime source or older studies were edited by this reviewer.

Final artifact: **550371 bytes**, SHA-256 `4903e00f50f587753f1aa3345a5c352fe6270a58e9e074cbfd23653e16c01bbd`. The full journey used the550381-byte candidate; the final ten-byte difference removes an unused Quaternion allocation. A fresh final-build390×844 entry/pulse smoke also passed.

## Result

No confirmed blocking defect remains. Comparing equal desktop crops of v2 and `/illustrated-v1/?motion=still` shows a visibly reduced pale fringe at the curls, ears and chin. The illustration retains its recognizable hair, facial contours, eye highlights, jewel and expression. Some light drawing details naturally remain; the result should be described as cleaned compositing, not a new painted edge or an altered face. The source and shipped JPEG remain byte-identical, SHA-256 `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`.

The individual panels now visibly turn at different phases, then return to orderly stacks. Desktop phase.4363/opening.7558 clearly showed the staggered sequence; the face stayed stationary and unobstructed while the cube changed orientation. This is more active than v1 and does not rely on whole-world sway. The design remains an original procedural interpretation, not a verified exact reproduction of the source recording.

## Geometry and source evidence

Ran an additional read-only finite-sheet intersection probe using the actual `panelPose` model: **354060 pair/time/pulse cases, zero crossings**. It covered all630 distinct pairs among36 sheets,281 times spanning the5.6-second cycle and two pulse expansion values, including different arms and nonadjacent sheets. This extends the neighboring-sheet regression without adding an implementation-mirroring test.

Per-sheet Z turns occur about each sheet's normal; the shared X/Y tilt therefore keeps sheet planes parallel within each stack. Full rotations return the sheets to the same visible shape. The untextured cube's quarter-turn endpoint is symmetry-equivalent. The new model test compares actual corner sets immediately across the loop boundary and asserts meaningful inner/outer phase separation. `npm test` passes **6/6** on the final source.

The matte computes partial coverage from the sRGB-tagged texture's decoded RGB, removes white contamination at keyed edges and retains the protected face region. It adds no image, mesh, target, scheduler or persistent pool. Existing36-panel instancing, bounded buffer size, single pulse timestamp, still/hidden branches and resource disposal remain in place. No new concrete lifecycle defect was found.

## Browser journey

All four viewport sizes were visually inspected with no document overflow: **1440×900,390×844,320×400,844×390**. The six-arm composition remained contained, with a fully visible head and no observed clipping or face occlusion at the inspected opening, rest and pulse phases. Short landscape retained the bottom keyboard hint inside the viewport.

Native Tab focused the named canvas with a1px outline. Enter changed pulse count0→1, Space1→2, and a native320×400 center click2→3 while time and frames continued. A700ms held press and70px drag left the count at3. Charge subsequently returned to zero. Phase advanced from.9633 to.0795 across a loop during this journey without an observed discontinuity in the reassembled layout; the numerical seam test supplies the finer geometric check.

On v2 `?motion=still`, time0, opening0, charge0 and pulses0 stayed fixed after native click and Enter. Returning from the preserved v1 route via Back correctly restored the v2 still route; a further Back returned to the animated entry. Still-frame count stayed3 during input after browser restoration/resize paints; it was not a continuously advancing loop.

Fresh final-build phone smoke: status `ready`, phase.4397/opening.7613 at t13.662/frame567 with no pulses; native center click produced pulse1/charge.800 at t14.644/frame618. Final screenshot retained the cleaned head and staggered panels. Chrome captured error/warning logs were empty. Both owned review tabs were closed and the viewport override reset.

## Limits

Browser sizes are desktop emulation, not physical iPhone/touch or Safari. Native OS reduced-motion, physical multitouch, screen-reader behavior, forced graphics loss/asset failure, thermal/battery behavior and an isolated performance distribution were not retested. Still-query and Back behavior were exercised; hidden-tab/resource handling was source-reviewed. No deployment or hosted URL was inspected or published by this reviewer.
