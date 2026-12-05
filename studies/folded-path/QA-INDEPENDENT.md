# Independent review — Folded Path

December 4, 2026. Reviewed the standalone study at `http://127.0.0.1:5199/` through native Google Chrome/CUA and by reading its source. No application changes were made by this reviewer. The separate portrait review is `../shandao-portrait-studies/QA-FORWARD-INDEPENDENT.md`.

## Reviewed artifact

Final `dist/index.html`: **555407 bytes**, SHA-256 **`6d6f16efb1762cd35944241b395812f349920eebe8f7a3639aeef57132a4fbf8`**. This includes level-3 exposed chamber surfaces, warmer orange/gold shading, fog ending at 45 units, and whole-root frustum culling. `npm test` passed **5/5** after these changes.

The confirmed reference is the traveling chamber MOV. I read its local analysis and inspected its contact sheet; I did not play the original movie at full speed during this review. The study is an original procedural interpretation, not an exact reconstruction of the source camera or geometry. Its linework is geometric wireframe shading, not an ASCII-glyph conversion or a raster/video underlay.

## Findings resolved

- Initialization failure previously left partially created GPU resources and handlers capable of restarting. The final catch calls terminal disposal, and start/paint/toggle guard the disposed state.
- The prior cleanup omitted the InstancedMesh's own disposal event. Final cleanup disposes chambers, geometry, both shader materials, post geometry, render target and renderer. This releases the instanced attributes through Three's ownership path.
- The original pointer handler accepted right-click and could accept a drag that returned near its origin. A native right-click reproduced the unwanted pause in the earlier build. The final shared gesture helper rejects non-primary buttons, movement over 10px, holds over 500ms, cancellation and multiple pointers. Native right-click, a 700ms press and a 90px drag all left paused time13.147/frame287 unchanged after the fix.

No confirmed unresolved defect was found in the final scoped review. Failure paths were inspected in source; forced GPU failure was not executed here.

## Visual and responsive review

The revised surfaces remove the pervasive internal checkerboard edges of the first draft. Large dark walls now occlude smaller repeated openings, with bright golden upper lines and burnt-orange lower lines. Actual movement reads as travel through chambers. The white 山道 / SHANDAO mark unfolds and then remains stable and legible. Foreground architectural walls intentionally extend beyond the viewport; the mark and controls remain contained.

All four browser viewport overrides had a full-size canvas and zero horizontal or vertical page overflow. Final culling was visually rechecked at each size; no empty side or missing chamber was seen in inspected states.

| Viewport | Mark bounds (x, y, width, height) |
| --- | --- |
| 1440×900 | 587.50, 373.01, 265, 153.98 |
| 390×844 | 108, 371.45, 174, 101.10 |
| 320×400 | 85, 156.42, 150, 87.16 |
| 844×390 | 347, 151.42, 150, 87.16 |

The short layouts retain a readable centered mark and reachable pause surface. The hint appears on keyboard focus or pause. The green floating extension button visible in Chrome screenshots belongs to the host browser, not this study.

## Executed journeys

- Fresh entry displayed the chamber before mark completion. The mark reached `assembly=complete`; native Tab focused `#scene`, with a visible focus outline. Enter paused and the control's accessible label changed to resume.
- Phone pointer click resumed from13.147 to13.729. Space paused at60.919. Resizing while paused changed the framebuffer/layout without advancing scene time.
- The pre-culling build's loop was observed moving from time70.337/phase.90759 to72.086/phase.00478, with the complete mark preserved. The first very narrow phase-selector attempt missed the transient post-wrap window; the broader follow-up succeeded. This is continuation evidence, not a pixel-exact seam comparison.
- After the final culling update, phone pointer pause stopped at50.082. Short portrait/landscape resizes retained that time. Enter resumed, and Space paused at59.115.
- Final `?motion=still` stayed at time0.000/frame1 with a complete mark. Pointer and Enter left that state unchanged and announced the reduced-motion explanation. Back restored paused59.115/frame1304 exactly.
- Current Chrome error/warning logs were empty. The temporary viewport override was reset and the review tab closed.

## Source, loop and resource checks

Geometry is a periodic Menger lattice. Exposed-face winding, coplanar-edge suppression and whole-cell bounds agree with the instance translations. Camera wrap moves one 9-unit tile while matching lateral position and rotation. Color modulation is periodic and independent of world Z; the final fog reaches zero before the finite far boundary. Tests cover corridor clearance, camera wrap, viewport-buffer aspect/budget, one-time unfolding and surface topology. These do not substitute for a GPU seam difference test.

Frustum selection uses each complete 9-unit root AABB with the updated camera projection/view matrices. It compacts unchanged root matrices into one InstancedMesh and updates its count. The test browser reported54–63 visible roots in sampled states, or about1.617–1.887 million submitted triangles; geometry cost remains substantial despite one instanced geometry draw plus the post pass. Buffer pixels are capped near1.4 million, DPR at1.6, and rendering is capped at30fps. Those are limits, not achieved-frame-rate claims. No independent isolated performance/thermal benchmark was run. The primary reviewer reported an earlier wide IAB sample around15fps before the final culling change; it should not be presented as a final-device benchmark.

Hidden-tab handling cancels RAF and resets timing on return. Browser history exercised the persisted-page path. Reduced-motion changes repaint a complete still; page disposal prevents restart. Actual hidden-tab transitions, native OS reduced-motion toggling, no-JavaScript and forced context-loss recovery were source-reviewed only in this pass.

## Limits

These are desktop Chrome viewport overrides, not physical phone, touch, Safari or screen-reader tests. Screenshots were inspected through CUA and were not saved as image artifacts. No pixel-identical loop proof, exhaustive culling proof, leak profiler or long-duration GPU test was performed. The supplied reference was used as visual evidence; exact reference matching is not claimed. No publication, existing Shandao site or unrelated study was changed by this review.
