# Glass Knot independent review

Date: December 8, 2026. Scope: the separate Glass Knot study at `http://127.0.0.1:4321/`. This review does not approve the rejected Eclipse portrait or alter the original Spiral Sanctum.

Reviewed the collection guidance, shared UX playbook, original Spiral Sanctum design contract, final Glass Knot design/provenance/QA documents, and the rendering, interaction, framing and build sources. Browser verification used an independent Chrome automation tab through CUA, separate from the implementing agent's in-app browser. No runtime edits were made by this reviewer.

## Result and visual assessment

No remaining blocking defect was found in the inspected local implementation and journeys. The original spiral remains the dominant full-screen composition. One compact knot occupies its center; no head, black-sun disk, Chinese mark, particles or extra decorative layer is present. Openings and changing silhouette establish an actual three-dimensional object.

The first material pass appeared too gray and metallic. After the implementing agent bound the environment map explicitly and reduced its reflection intensity, the reviewer reloaded the final build and inspected it again. The result reads as dark smoke glass: curved copper/violet spiral fragments bend through its body, with bright edge highlights and dark thicker sections. Some orientations retain broad reflective highlights; the appearance is not perfectly colorless optical glass. This is an artistic limitation, not evidence of a flat opacity overlay or an opaque replacement mesh.

Source comparison confirmed `model.js` and `tap-gesture.js` are identical to the original Spiral Sanctum files. The spiral shader changes are limited to Three.js shader integration, screen-UV sampling for the transmission capture, fixed-grain coordinate adaptation and the linear/output color pipeline. Original ring timing, pattern and palette calculations are retained.

## Actual browser evidence

These dimensions are browser viewport emulation, not physical-device tests. Observations of the final material follow an explicit page reload after the rebuild.

| Check | Observed result |
| --- | --- |
| Desktop, 1792 × 998 | Full spiral and compact knot rendered, with no head or eclipse disk. The final material was also inspected at this size in still mode. No clipped knot geometry was observed. |
| 390 × 844 | The small knot leaves substantial surrounding spiral visible. Its width varies with rotation; the inspected broad poses occupied roughly 40% of the viewport, rather than filling the phone screen. |
| Final narrow drag | Drag (145,410) → (285,470) produced yaw approximately 1.26 and pitch 0.42. The knot visibly changed orientation. Page scroll remained (0,0), tap count remained zero, and no wave was created by dragging. |
| Final two-click overlap | First sample: one active wave, oldest age 0.418 s, clock 19.718 s. Second: two active waves, oldest age 0.884 s, clock 20.183 s. Existing wave age, orientation and scene clock continued without reset. |
| Keyboard | Arrows adjusted manual orientation. Home cleared the manual yaw/pitch offsets. Enter added a wave in the final build; Space was also exercised earlier with the same unchanged handler. The normal-mode automatic clock continues after Home, as intended. |
| 320 × 568 | Complete knot and full-screen spiral fit. Document dimensions matched the viewport and scroll stayed (0,0). Keyboard canvas focus was visible; Tab reached Studies. |
| Reachable return target | Studies measured 83 × 44.5 CSS px at x14/y12, wholly inside the narrow viewport before activation. Its label and focus outline were visible; no locator auto-scrolling was needed. |
| Exact return journey | Enter on Studies loaded the actual public study library. Browser Back restored the ready local scene, preserved orientation state and restored focus to Studies in this Chrome run. |
| 844 × 390 | The knot remained small, centered and fully in view. Repeated Arrow Down moved pitch toward its 1.15-radian limit without clipping or page movement. |
| Forced still mode | At `?motion=still`, time remained 0.000 and active waves stayed zero. Drag changed yaw to 1.305 and pitch to 0.210 immediately; Home restored manual offsets to zero. A click did not start a wave. |
| Still idle | After interaction and viewport restoration, frame count stayed at 13 across repeated observations while time remained 0.000. No idle animation loop was observed in this mode. |
| Console | No warnings or errors were returned in the final reviewed tab. |
| Cleanup | Viewport override was reset to the original 1792 × 998. |

## Rendering, input and lifecycle review

- Actual runtime evidence reports `MeshPhysicalMaterial`, transmission 1, IOR 1.46 and transmission capture scale 0.75. Source confirms `TorusKnotGeometry`, an explicitly bound generated environment map, roughness 0.018 and base reflection intensity 0.24. Material transmission and capture resolution are distinct values.
- Screen UV keeps the spiral's framing consistent between the display and its smaller transmission target. No capture-scale stretching or detached rectangular refractive layer was apparent in the inspected views.
- The desktop display buffer measured 1405 × 782, or 1,098,710 pixels. The transmission pass adds a target at 75% of each display dimension; the 1.1-million-pixel limit is the main buffer budget, not a total GPU-work guarantee. The renderer reported 16,388 triangles. Observed desktop frame/time samples were approximately 30 fps; this is not a mobile performance benchmark.
- Wave storage is bounded to eight independent slots and a 3.2-second lifetime. Source does not replace a live wave when adding another. Tap spacing and the separate animation clock remain unchanged from the original study.
- Gesture code rejects drags, long presses and multi-pointer sequences as taps. Pointer cancellation, lost capture, blur and visibility changes clear the pointer state. Browser native pinch is permitted by CSS. Actual mouse drag/tap behavior passed; model tests and code inspection do not certify native touch behavior.
- Visibility and page lifecycle handlers cancel animation frames, clear gestures, resume from the existing scene clock, and dispose geometry/material/environment/renderer resources on a non-persisted exit. Browser Back was exercised. Hidden-tab suspension and GPU context loss were reviewed in code but not directly established by this reviewer on a physical device.
- The forced still query uses the same rendering branch as the OS reduced-motion preference, while retaining direct inspection. Live OS preference switching was not performed. The absence of a visible pause control follows Steven's recorded continuous-motion preference and the original Spiral Sanctum design contract.

## Remaining limits

Physical iPhone/Android touch, native pinch and touch cancellation, live OS reduced-motion switching, forced GPU failure, hidden-tab GPU resource behavior, sustained mobile thermals and mobile frame rate remain untested by this reviewer. The fallback/error route was inspected in source, not induced in the browser. The reviewed source has no external image/HDR requests or generation-service calls.

This glass uses rasterized screen-space transmission and studio reflections. It does not provide full path-traced internal bounces, physically projected caustics or exact optical simulation. Publication requires a final smoke check at the deployed URL; this report covers the local preview.
