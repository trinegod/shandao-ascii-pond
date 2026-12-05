# Independent review — Folded Path voltage revision

December 4, 2026. Native Google Chrome/CUA and source review of `folded-path-voltage-v2` at `http://127.0.0.1:5199/`, including the separate `/color-study.html`. Scope: brighter saturated chambers, smaller Chinese mark with unchanged Latin size, slower unfolding, world-space arcs and local illumination, and still color comparisons. No application edits by this reviewer.

## Final artifacts

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 559899 | `41b4af6e9b9d3c463e5e7e25e3cdd55fbdfb33d40141c0a2f48f379ac6fc577b` |
| `dist/color-study.html` | 2778 | `0453560dd6b8d8ff0324b6b791b7bc95443f8521eff14e958fe6b75473f54180` |

Seven Node tests passed against the final source. The last accessibility patch changed still semantics and decorative iframe focus, with geometry/palette/arc behavior unchanged. Visual and motion checks were performed on the immediately preceding rendering-identical build; final still and comparison journeys used the artifacts above.

## Visual, motion and layout results

The extra edge gain and saturation make the golden upper lines and burnt-orange lower passages more apparent while retaining dark occluding walls. The smaller Chinese shapes and raised Latin row read as one centered mark. Unfolding was visibly incomplete at2.183 seconds and complete later; the source timeline settles at4.7 seconds. The main route remains white.

At390×844, the initial four-arc event was paused at2.183 seconds for inspection. Branches were visible along upper and lower chamber edges; nearby panels acquired warm localized light. The center mark stayed clear. Source positions are fixed in world space and the camera passes them, so the events do not behave like a screen-fixed overlay. Some later active arcs are naturally depth-occluded or subtle: the12.774-second desktop event was much less prominent than the entrance. An active counter alone is not evidence of a conspicuous visible bolt. The inspected entrance does meet the requested visible arc treatment.

The scene was inspected at1440×900,390×844,320×400 and844×390. Each canvas filled the viewport with zero page overflow. The centered mark container retains the previous bounds:265×153.98 desktop,174×101.10 phone and150×87.16 on the two short screens. Chinese ink is smaller within that container. No clipping of the mark or unreachable pause surface was observed.

Native pointer pause, Enter resume and Space pause worked. Pausing froze the current arc and chamber pose. Short resizes retained time12.100; Back after a still visit restored the same paused state. Final still showed time0/frame1/arcs0, complete mark, `role=img`, `tabindex=-1` and an honest reduced-motion label. Clicking it did not advance motion. Current Chrome errors/warnings were empty.

## Color comparison journey

All three previews visibly rendered the same still scene in their named tones. At1440×900, all full-screen links were inside the viewport,44px high. Native Tab visited the header link and then the white full-screen link, skipping the decorative previews. Enter opened the correct white URL and tone; Back restored the originating link focus.

At390×844, native page scrolling reached the silver link at y394–438 before clicking it. Its still route used `#c9c6bd`; Back restored silver focus and scroll844. Another native scroll put champagne at y678–722 before clicking; its route used `#e3c993`, and Back returned to the comparison. White used `#fffdf5`. These actions did not change the default main-route color.

The comparison has intentional natural vertical scrolling on phones and short viewports. It had zero horizontal overflow at390×844,320×400,844×390 and1440×900. The final preview iframes are inert and aria-hidden; still canvases are non-tabstop images. This resolves the primary reviewer's identified focus issue. The short layout check verifies reflow; all three link journeys were executed at desktop/phone sizes, not repeated at both short sizes.

## Source and lifecycle review

Arcs use ten bounded, prebuilt ribbon meshes: four introductory events and six recurring events per18-second cycle, with explicit attack/release and quiet intervals. No geometry is appended during playback. Depth testing against the same chamber scene preserves occlusion; depth writes are disabled for the additive ribbons. Four light uniforms are reused for nearby panel illumination. Still mode clears all lights and hides arcs.

A direct probe against the production `createArcs` export created10 scene children, found4 active at2.2 seconds, then0 active in still mode. Disposal removed all10 children and fired20 geometry/material disposal events. The scene's existing terminal cleanup invokes this owner alongside the chamber/post resources. This probes normal ownership/disposal, not an allocation-failure injection or GPU leak profiler. Shared pause, visibility and page lifecycle logic remains in place.

## Performance and limits

At390×844 in Chrome, a bounded sample recorded230 rendered frames over9.923 wall seconds, approximately **23.18fps**. Scene time moved2.183→12.068 and frames49→279. This includes native control overhead and was not isolated from other browser activity; it is not a physical-phone benchmark or frame-time distribution. The30fps setting is a cap, not an achieved-rate claim. The underlying chamber geometry still submits roughly1.6–1.9 million triangles in observed states, plus a few small arc draws. Three comparison frames allocate separate still renderers but do not run continuous animation.

No confirmed open defect was found in the scoped review. Physical touch/phones, Safari, screen readers, native OS reduced-motion changes, actual tab hiding, forced context loss, exact pixel confinement, loop-seam differences and thermal endurance were not tested here. The prior review covers the unchanged chamber loop contract. Screenshots were inspected in CUA and not saved as files. The viewport override was reset and the temporary review tab closed. No publication or unrelated project changes were made.
