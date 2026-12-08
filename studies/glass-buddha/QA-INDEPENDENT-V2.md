# Independent QA — Glass Buddha v2

Reviewed 2026-12-08 against the local build at http://127.0.0.1:4325/ in a separate Chrome tab. Scope: removal of the neck, preserved ears/jaw, smaller head, slower travel, shared jewel/spiral origin, and affected interaction/return journeys. No runtime files were edited by this reviewer.

## Result

No confirmed blocker in this focused review. The visible neck is gone. Desktop and phone views show a curved chin and both elongated pierced lobes; no straight stump, obvious disconnected fragment, or newly clipped ear was visible. The smaller head retains recognizable brows, nose, mouth, forehead cracks and jewel. The spiral visibly contracts toward the jewel and expands outward through the surrounding scene. Gray image detail remains strong, with moving spiral light appearing within the surface; this remains a frontal image-derived relief, not a full glass sculpture or rotatable head.

## Source review

Reviewed `head-mask.js`, `flight-model.js`, `app.js`, `glass-shader.js`, `spiral-shader.js` and the six model tests. The original portrait UVs remain unchanged. The authored Hermite jaw boundary removes the neck while preserving the lower ears, and its coverage is applied to both the main portrait sample and normal-estimation samples. No new runtime portrait asset or rejected mesh is introduced.

`composition()` projects the measured jewel UV through the same orthographic framing and head translation used to render the portrait. Its result feeds `portalOrigin` for the background spiral. Pointer guidance no longer offsets the spiral coordinates and only affects glass sampling/light. This is stronger evidence for geometric alignment than a screenshot alone. Runtime origin values below agree with that projection. Refraction can shift individual light filaments inside the head; that is separate from movement of the background vanishing point.

Head plane height changes from 2.45 to 2.25 world units (about 8.2% smaller before the neck crop). Travel changes from 6.5 to 4.8 depth units/second (about 26% slower). The outward travel sign is preserved. Prior exposure scheduling and separate spiral capture target remain intact; this refinement adds no render-target feedback path.

## Actual browser evidence

| Viewport | Runtime full-image plane height | Runtime spiral origin (bottom-up normalized) | Observation |
| --- | ---: | --- | --- |
| 1792×998 | 287.9 px | 0.5014423, 0.5139450 | Clear chin/lobes, small centered head, jewel visually matches spiral focus. |
| 390×844 | 214.0 px | 0.5049269, 0.5122589 | Clear neck-free silhouette; both ears fully visible. Origin projects to approximately (196.92, 411.65) CSS px from top-left, matching the visible jewel. |
| 844×390 | 112.5 px | 0.5011967, 0.5139450 | Entire head and Studies remain visible; face is necessarily small. Keyboard scene focus outline visible. |
| 320×568 | 163.8 px | 0.5045969, 0.5139450 | Runtime framing and zero-scroll state verified after browser Back; no independent pixel-level silhouette conclusion from this capture. |

These heights describe the complete original image plane, including transparent margins and cropped neck area; visible head height is smaller.

At 390×844, an actual mouse drag from (160,440) to (315,640) changed gaze to approximately (0.614,-0.516), with zero page scroll and no tap registered. Origin stayed exactly (0.5049269,0.5122589) through that drag and subsequent taps. Two separate clicks produced two active waves: the oldest age increased from 0.537 to 1.085 seconds rather than resetting, while the scene clock advanced from 32.284 to 32.832 seconds.

At 844×390, Home followed by ArrowRight moved guidance to about (0.157,0), Space added a wave, and the page remained at scroll (0,0). Tab moved focus from the scene to Studies. The link was fully inside the viewport at x14/y12, approximately 83×44.5 px, with `:focus-visible` true. Enter opened the actual public UI & Motion Studies library. Browser Back returned to the local v2 scene with retained tap count/gaze and a continuing clock. No warning/error console messages were captured. Temporary Chrome viewport override was reset.

## Limits

This was desktop Chrome with viewport emulation and mouse/keyboard input, not a physical phone or touch-device test. No new physical multitouch, pinch-zoom, OS reduced-motion switching, GPU-loss, byte-render-target fallback, performance benchmark, or formal flash analysis was performed. Unchanged lifecycle/still behavior remains covered by the earlier `QA-INDEPENDENT.md` rather than being represented as newly retested here. The 320×568 runtime check is intentionally distinguished from the clear desktop/390×844/844×390 visual checks. Exact origin alignment is established by shared projection code and matching runtime values, supported visually; no pixel-difference instrument was used. Artistic approval of likeness and material remains Steven's decision.
