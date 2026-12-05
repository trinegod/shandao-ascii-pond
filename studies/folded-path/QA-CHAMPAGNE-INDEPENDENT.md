# Independent review — champagne and continuous lightning

December 4, 2026. Reviewed `folded-path-champagne-v3` at `http://127.0.0.1:5199/` in native Google Chrome through CUA, with source/model review. No runtime files were changed by this reviewer and nothing was published.

## Final artifact and result

`dist/index.html`: **564348 bytes**, SHA-256 **`222e90af5dada48b14683ad37765a9f7d72079747fe0ab0cb785469d119ed69e`**.

`dist/color-study.html`: **2759 bytes**, SHA-256 **`44452604a58dc07b253fb3df8dcf5940281a0de634c78e39546f9f1746217385`**.

Nine Node tests passed against final source. No confirmed open blocker remains. One centered-light defect found during review was fixed and retested: the old reflected-light gradient shrank to about3 SVG units after a centered keyboard strike. Final code normalizes its direction and supplies a minimum span; a centered tap produced endpoints(666,86)→(74,344), with reflection opacity .34. This preserves a broad wash across the mark.

The final artifact also varies arc depth independently of side, so nearer events can appear on multiple corridor walls. This last adjustment was reloaded for a final desktop trigger, close visual inspection and motion sample. Earlier responsive/interaction checks used the same rendering and controls apart from that depth distribution.

## Actual entry and controls

- Fresh phone entry at0.747 seconds showed unfolding Chinese with word opacity0. At5.064, Chinese was complete and the Latin word remained at0, confirming the requested quiet delay. The word later reached1. Source/model tests verify Chinese completion at4.7, word fade beginning at5.7 and completion at7.8 seconds.
- Native desktop Tab focused the canvas. Enter triggered a centered strike with `lastStrike=0.000,0.000`; motion stayed `playing`. On the corrected build, phone center click produced strike1 at1.314 seconds; Space produced strike2 at1.632. Neither action paused animation.
- A700ms held press and an80px drag left strike count2 while time advanced to3.331. The actual gesture helper rejects holds, movement and multiple pointers; physical multitouch was not exercised.
- Phone click(90,250) at390×844 produced normalized coordinates−.538,.408 and a visible bolt near that location. At320×400, click(250,280) produced .563,−.400. At844×390, click(600,150) produced .422,.231. These were native clicks on a viewport-contained canvas, not programmatic event dispatches.
- Reduced-motion query showed time0/frame1/arcs0, complete mark/word, `role=img`, zero reflection and zero tracing. Pointer and Space did not activate it. Back resumed the previous live scene; no pause state or pause control remains.
- Native Chrome's current console error/warning log was empty, including the final build sample. The primary reviewer separately reported two IAB `MutationObserver.observe` non-Node exceptions during comparison navigation/DOM inspection, without an application stack. Those were not reproduced in this Chrome review; their origin is unverified here. The empty Chrome log is not a claim that every browser session had no errors. The temporary viewport override was reset and review tab closed.

## Visual and responsive judgment

The selected default is muted champagne `#e3c993`. It separates from the warm corridor without the former bright-white emphasis. The slightly raised Latin word remains clearly associated with the Chinese row. The hallway moves continuously and looks more luminous; wall illumination responds to nearby arcs. Tap bolts were visibly distinct from the regular architectural lines. They are world-space effects with depth occlusion, so some branches are naturally hidden by intervening surfaces.

Reflected light is visible as a restrained brightening across the logo. The Chinese electrical tracing is clipped to the character shapes; its thin highlights are subtle at the150px short-screen mark size and should not be described as a large bolt silhouette. A desktop close capture inspected the final mark during an active centered strike: trace opacity .8, reflection .34, with no visible light rectangle outside the characters. This was visual inspection, not a pixel-mask difference test.

All four scene sizes had zero horizontal/vertical page overflow and contained mark/canvas targets:

| Viewport | Mark container (x, y, width, height) |
| --- | --- |
| 1440×900 | 587.50,373.01,265,153.98 |
| 390×844 | 108,371.45,174,101.10 |
| 320×400 | 85,156.42,150,87.16 |
| 844×390 | 347,151.42,150,87.16 |

The initial mouse-only phone tap left the instructional hint hidden. Keyboard focus exposes it; subsequent interaction in that keyboard-focused session may retain the browser's focus-visible state. No mouse-only persistent hint was observed after the final change.

## Comparison and return navigation

The separate comparison now accurately labels champagne as selected. At390×844, native scrolling reached its44px full-screen link at y678–722 before clicking. It opened `/?motion=still&markTone=champagne` with the correct color and frozen scene. Back restored the originating link focus and scroll1089. Native scrolling then reached the header's44px “Open the motion study” link; clicking it returned to a new continuously moving champagne entry. White/silver rendering and links are unchanged from the preceding review and were not exhaustively repeated here.

## Code, lifecycle and performance evidence

The camera repeats a9-unit tile in16.5 seconds, versus18 previously; sway amplitudes are unchanged. The arc system owns a fixed set of15 scheduled meshes and two reusable tap slots, with four reusable light vectors. Rapid taps reuse those slots, and a .16-second cooldown rejects duplicate immediate activations. Tap geometry is updated in-place. The wrap offset preserves active tap locations relative to the repeated corridor. Tests exercise100 strikes, bounded child count, cooldown, wrap survival, still suppression, finite rays, normal disposal and idempotent disposal.

Partial arc construction registers allocations before subsequent work and cleans them on failure. Normal scene teardown disposes the arc owner, instanced mesh, geometry, materials, target and renderer. SVG tracing/reflection reuse existing nodes and share scene time; still mode sets their opacity to zero. Visibility/page lifecycle guards remain present. Actual hidden-tab transitions and forced GPU failure were not injected in this review.

On the final build at1440×900, a bounded Chrome sample recorded215 frames over9.419 wall seconds: approximately **22.83fps**. Scene time advanced8.598→18.048, crossing the16.5-second repeat. This was not an isolated benchmark and provides no frame-time percentile or physical-phone performance claim. The30fps setting remains a cap. The heavy chamber geometry remains the dominant resource budget; the new tap pool itself is bounded.

## Limits

All phone/short sizes were desktop Chrome viewport overrides, not physical devices or Safari. No physical touch, screen reader, native OS reduced-motion switch, thermal/endurance run, GPU leak profiler, exact seam image comparison or exhaustive mask difference was performed. The query path exercises the same reduced-motion branch. Browser screenshots were inspected through CUA and not saved as image artifacts. Earlier reviews are history only; the evidence above identifies what was rechecked for this revision.
