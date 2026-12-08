# Glass Buddha independent review

Date: December 8, 2026. Scope: the separate small glass portrait and fast spiral at `http://127.0.0.1:4325/`. This review does not approve or modify the rejected large Eclipse portrait, Glass Knot or the original Spiral Sanctum.

Read the collection guidance and shared UX playbook, reviewed the final design/provenance/QA documents, and inspected the app, two rendering shaders, framing/relief model, input model and test coverage. Browser checks used a separate Chrome automation tab through CUA. No runtime edits were made by the independent reviewer.

## Result

No remaining blocking defect was found in the inspected final local build and journeys. The approved face remains small, frontal and centered. Its high cracked crown, stern eyes, jewel, long pierced ears and neck are recognizable. Moving spiral bands are visible across and bent around its surface, producing a gray glass treatment. There is no knot, black-sun disk, lettering sculpture or exposed rectangular image background.

The original image still contributes visible gray detail beneath the glass effect. This is an image-derived shallow relief with artistic screen-space refraction/reflection, not a recovered full head or physically ray-traced glass volume. At short viewport sizes the fine cracks and eye details naturally become less distinct, but the full silhouette remains visible.

## Actual browser evidence

Browser: independent Chrome automation tab. Viewports below are browser emulation and mouse/keyboard interaction, not physical-phone evidence. The page was explicitly reloaded after the final exposure-scheduler correction before the final narrow-screen input and return checks.

| Journey/check | Observed result |
| --- | --- |
| Desktop entry, 1792 × 998 | Complete small face and full-screen spiral. Gray likeness and changing distorted light visible. Canvas reported half-float capture, speed 6.5 depth units/s and multiplier 45.5. No console errors or warnings. |
| 390 × 844 | Full image plane measured 233.0 CSS px high; visible alpha silhouette is smaller, with approximately 140px visible width. Crown, both lobes and neck fit with substantial surrounding spiral. Document matched viewport and scroll remained (0,0). |
| Final narrow drag | Drag (140,415) → (300,500) changed gaze to approximately (0.536,-0.184). Tap count stayed zero; page scroll stayed (0,0). The head stayed centered and frontal while the light changed. |
| Final overlapping clicks | First sample: one active wave, oldest age 0.650 s, scene time 2.950 s. Second: two active waves, oldest age 1.567 s, scene time 3.866 s. The existing wave and animation clock continued rather than restarting. |
| Keyboard | Home centered the reflected light. Arrow Right/Up moved gaze toward (0.16,0.16). Enter and Space each added waves with accessible status feedback; total tap count advanced from 2 to 4. |
| 320 × 568 | Full portrait remained centered and complete, with plane height 178.4px. Document dimensions matched viewport, scroll (0,0). Canvas keyboard focus was visible. |
| Studies target | Tab reached Studies. Its visible target measured 83 × 44.5 CSS px at x14/y12, wholly inside the viewport before activation. No locator auto-scroll was needed. |
| Exact exit/return | Enter on Studies loaded the actual public study library. Browser Back restored the ready local composition, retained gaze state and restored focus to Studies in this Chrome run. The clock continued after return. |
| 844 × 390 | Full face remained centered, plane height 122.5px. All silhouette features fit; the spiral filled the viewport; no page overflow or scrolling occurred. |
| Forced still mode | At `?motion=still`, time and phase stayed 0 and no waves were active. Drag changed gaze immediately to approximately (0.209,-0.128). Click did not initiate a wave; Home centered gaze. |
| Still idle | After interactions and viewport restoration, frame count remained 18 and time remained 0.000 across later observations. No continuing idle loop was observed in this mode. |
| Final console/cleanup | No errors or warnings returned. Viewport override reset to the original 1792 × 998. |

## Confirmed finding and correction

The initial motion-blur exposure was derived inside every `paint()` call. Input or resize repaints could shorten the measured interval and sharpen/brighten the entire moving background. A first duplicate-time guard did not fully cover input between scheduled draws on high-refresh displays.

The implementing agent corrected this by keeping a separate `lastExposureTime` and updating `frameInterval` exclusively in the scheduled draw branch of `tick()`. Event-driven paints now reuse that exposure. Final source inspection confirmed this separation, and the rebuilt app was reloaded for the final input, overlap, keyboard and return checks. No remaining code-level exposure-timing defect was found in that path. Actual 120Hz-device behavior was not measured.

## Rendering and lifecycle review

- The spiral renders first into its own target. The backdrop and portrait sample that target only after `setRenderTarget(null)`. The capture scene does not contain those sampling meshes; no read/write texture feedback loop was found.
- Linear target color and final output conversion are separated. The inspected browser selected half-float capture. The unsigned-byte fallback remains an explicit untested quality limit; dark-gradient banding could differ there.
- Frontal orthographic mapping keeps the accepted texture coordinates fixed. Authored relief and texture detail affect lighting/refraction normals without changing the image silhouette or exposing invented side geometry. Source asset hashes were compared against the approved cutout and matched.
- Fast travel retains the original ring model with continuous index recycling. The edge shader integrates the previous scheduled interval and reduces high-frequency detail during larger movements. This produces broader bands than the slow original. Source/model continuity and changing browser states were checked; intermittent browser captures do not establish a formal frame-by-frame flicker or flash assessment.
- The measured desktop main buffer was 1405 × 782 (1,098,710 pixels). The full-size capture adds another buffer/pass, so the 1.1-million-pixel cap applies per buffer, not to total GPU work. Desktop frame/time sampling was roughly 30–34 rendered frames/s in this browser; 60Hz is a scheduling cap, not a verified sustained rate. Narrow-view samples varied and are not a physical-phone benchmark.
- The image is not drawn until texture loading completes; normal-mode reveal then ramps over 0.65 seconds while the spiral clock continues. The first captured ready entry was complete. A throttled cold load was not independently recorded frame by frame.
- Waves use bounded independent slots. Gesture logic rejects drags, holds, cancellations and multi-pointer taps; actual mouse drag/tap behavior passed. Visibility/page handlers stop scheduling, clear pointer state and dispose geometry, materials, texture, render target and renderer on final exit. Browser Back was exercised; hidden-tab GPU behavior and context-loss recovery remain code-reviewed rather than device-tested.

## Limits

Physical iPhone/Android touch, native pinch and cancellation, live OS reduced-motion changes, sustained mobile thermals/frame rate, forced GPU failure, image-load failures and the unsigned-byte rendering path were not tested by this reviewer. Forced still mode exercises the same rendering branch as the OS preference but is not an OS-switch test. No formal flash-analysis certification is claimed.

The absence of a visible pause control follows the recorded continuous-motion preference; OS reduced motion and the documented still query remain available. Publication requires a smoke check at the deployed URL; this report covers the local build.
