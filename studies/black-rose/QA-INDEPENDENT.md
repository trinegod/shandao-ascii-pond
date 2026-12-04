# Black Rose — independent review

December 3, 2026. Final artifact: **855,355 bytes**, SHA256 **`a1ec51a1ca4d19ec06f1ec62df81fd6677c03d1a34f9fdce1be7bc019355ad8e`**, scene `black-rose-v1`.

**No confirmed blocker remains in this review.** The independent reviewer read the design, renderer, skeleton, rose, environment, gesture and response modules; exercised the actual entry in native Chrome; and reran the final tests. No application files or other studies were modified by this reviewer.

## Finding resolved

The environment initially removed its instanced stones and disposed their geometry/material but did not call `InstancedMesh.dispose()`. An actual-module probe observed zero mesh disposal events for the 2,304-byte instance-matrix attribute. The vendored Three renderer releases that attribute through its instanced-mesh disposal listener, separately from geometry disposal. The primary implementer added `stones.dispose()` and an idempotent environment guard. The final resource-event regression passes, including repeated teardown.

The first visual candidate's rose was difficult to distinguish against the beam, particularly on phones. The final petal-edge/inner-ring refinement received a separate visual check: the dark bloom now reads more clearly as a layered flower, without becoming a bright purple object. The skull remains the stronger visual focal point.

## Native Chrome journey

Used a separate task-owned Chrome tab through CUA at `http://127.0.0.1:5192/`. Native input and read-only DOM diagnostics were used; no synthetic event dispatch or application-state mutation. Viewports below are desktop-browser emulation. Temporary tabs were closed and viewport overrides reset afterward.

The four-layout/input matrix used the improved-edge candidate `b79d57ab…`. Refined flower appearance and pointer response were then checked at390×844 and320×400 on `24b04a6c…`. The final `a1ec51a1…` changes only environment teardown/test code, with no further visual or input change; that final delta was verified through source and tests rather than repeating every browser action.

| Viewport | Observed composition and bounds |
| --- | --- |
| 1280×800 | The seated skull, rib/limb structure, separate rose, spotlight beam and lit ground are readable with ample surrounding darkness. The figure is shown as a complete seated subject rather than a face closeup. Skeleton x≈0.297…0.513/y0.363…0.889; rose x≈0.463…0.685/y0.396…0.910. Serif mark at x28/y28, height25px, separate from subjects. |
| 390×844 | Both subjects contained. On the refined flower candidate: skeleton x0.113…0.524/y0.425…0.714; rose x0.446…0.862/y0.444…0.725. Small serif mark x20/y22, height21.5px. Bloom edge and inner rings are distinguishable, though fine petal and tooth detail remains limited by glyph resolution. |
| 320×400 | Both subjects and ground contacts fit. Skeleton x≈0.113…0.524/y0.368…0.871; rose x≈0.441…0.860/y0.402…0.891. Mark x20/y18, height20.5px; Chinese seal is intentionally hidden by the short-height rule. |
| 844×390 | Complete subjects fit with space on both sides: skeleton x≈0.350…0.509/y0.367…0.889; rose x≈0.482…0.644/y0.397…0.910. Mark remains in the upper left. |

No horizontal or vertical page overflow was observed. The scene is the full-viewport named button and is reachable directly by Tab. Its solid inset focus outline was visible; keyboard focus did not require scrolling.

Actual input sequence:

- Native Tab→Return produced response1, observed attention0.545 and the accessible response text. Immediate Return retained response1, confirming cooldown.
- After attention returned to0, a native pointer click produced response2/attention0.725 and a visible light/rose response. It subsequently settled to0.
- A separate700ms held press and60px drag, performed after settling, retained response2 and attention0. These were actual pointer actions, not only model tests.
- On the refined flower candidate, phone click `(245,460)` produced response1/attention0.733. Fresh console error/warning log was empty.
- Fresh `?motion=still` rendered frames2/time0/attention0/taps0 and exposed disabled state. Return and pointer activation retained those values. Back returned to the enabled animated scene. Resize across the four sizes retained containment.

## Rendering, motion and lifecycle

The source render target is sampled into the Space Mono atlas; final output is glyph ink plus a fixed dark floor. There is no underlying illustration or raster scene overlay. Original meshes provide the skull openings, ribs, petals, stem and ground; physical spotlight/shadows share their world transforms. The visible beam and ground pool form one coherent composition in the inspected views. This was a visual/source alignment review, not a pixel-exact shadow measurement.

Response amplitude and repeated taps are bounded. Skeleton/rose transforms derive from time rather than accumulating displacement. The environment has fixed36 stones and104 dust points; no growing particle list or per-tap geometry allocation was found. Final source freezes the shared composition in the reduced-motion branch and cancels animation on teardown. Pagehide/pageshow and visibility handlers reset time integration and transient response.

`npm test`: **6/6 passed** on final source. Tests cover gesture rejection/cooldown, response settling, finite geometry, repeated pose, still pose, full camera containment at the required sizes and resource disposal. `node --check` passed for scene/environment. Final artifact checksum and size were independently verified.

## Limits

The refined scene reports149 draw calls in its diagnostic, up from133 before additional petal edges. No isolated frame-time/GPU benchmark was performed by this reviewer; no steady-fps claim is made.

Opening a second native Chrome task tab did **not** make the inspected page report `document.hidden=true`, so an actual hidden→visible suspension transition remains unverified here; only its source path was reviewed. Physical iPhone/Safari/touch, hardware multitouch, native OS reduced-motion toggling, screen-reader speech, forced WebGL loss, long-session thermals and the hosted version were not independently tested. The still query exercises the same motion branch but is not an OS setting test. Dark flower readability also depends on the viewer's display and ambient light.
