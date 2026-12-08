# Independent QA — Glass Buddha v3

Reviewed 2026-12-08 at http://127.0.0.1:4325/ in an independent Chrome tab. Scope: clean screen, slower travel, softer cheek refraction, foreground spiral compositing, fixed jewel origin, input continuity and native browser exit/return. No runtime files were edited by this reviewer.

## Result

No confirmed blocker in this focused review. At 1792×998, 390×844 and 844×390, the head remains small and centered, with the existing neck-free jaw and elongated lobes intact. Continuous spiral filaments visibly cross the head and reconnect with the surrounding field. This gives the requested foreground relationship. Cheek planes remain comparatively quiet and readable beneath them; stronger light remains around the crown and jewel. The forehead jewel remains the convergence point. This is a stylized layered relief effect, not depth-tested volumetric glass.

No Studies control appears in the normal rendered scene or accessibility tree. The scene remains keyboard focusable, with a visible focus outline when keyboard input is used. Chrome's injected extension bubble visible in the QA browser is not part of the application source.

## Code and compositing review

Reviewed `app.js`, `spiral-shader.js`, `glass-shader.js`, `flight-model.js`, `index.html` and `style.css`.

- The same completed RGBA spiral render target carries linear environment RGB plus foreground coverage in alpha. Its fullscreen material is opaque, so coverage does not blend the target with its clear color. The backdrop deliberately outputs alpha 1.
- Coverage combines bounded filament contributions with a union expression. The portrait samples the undistorted environment at its projected screen UV and mixes it with the glass result using `front.a * .82`. This replaces color rather than adding a duplicate bright pass. No black rectangular layer, obvious doubled brightness, color seam or broken filament join was visible during this review.
- Foreground sampling occurs after the offscreen spiral pass is complete and after `setRenderTarget(null)`. Neither backdrop nor portrait is included in the offscreen scene. No render-target feedback or new draw pass was introduced.
- Foreground RGB is the full environment sampled under a filament mask, rather than a physically separate foreground radiance buffer. The result is an intentional visual approximation; it should not be described as physically accurate occlusion.
- Cheek weighting smoothly reduces bend and reflection offset toward 38%, increases preserved image contribution, and lowers transmitted/reflected intensity near the measured cheek regions. Crown/jewel weighting remains effectively unchanged. No hard mask edge was visible.
- Speed is 4.1 depth units/second, approximately 14.6% slower than v2's 4.8. Head scale, neck mask, shared orthographic jewel projection and origin uniform remain unchanged.

## Actual interaction evidence

At 390×844, runtime reported `glass-buddha-v3`, `ready=true`, `foregroundSpiral=true`, `cheekBendScale=0.38`, speed 4.1, half-float capture and a 214.0 px full-image plane. The origin remained exactly `(0.5049269, 0.5122589)` through a mouse drag and two clicks. The drag from (150,410) to (325,670) produced gaze approximately `(0.653,-0.578)`, no accidental tap, and scroll `(0,0)`.

Two successive clicks produced one and then two active waves. Oldest wave age advanced from 0.467 to 0.900 seconds while scene time advanced from 23.750 to 24.183 seconds. Neither the wave history nor the scene clock reset. Screen and accessibility observations confirmed the normal state has no return link; the hidden failure link remains available only for failure rendering.

At 844×390, the complete head remained visible with a 112.5 px full-image plane. Home centered guidance, ArrowRight moved it right, and Space added one wave. The scene had visible keyboard focus and the page remained at scroll `(0,0)`. The origin remained `(0.5011967, 0.5139450)`.

For the native exit journey, this QA tab first visited the public study library and then navigated to the local scene. Browser Back returned to that actual library, and Forward returned to v3. Forward performed a fresh document load in this run, resetting transient taps/time; the reveal subsequently completed to `ready=true`, with animation advancing and no failure state. This confirms browser navigation works; it does not promise state persistence across full navigation. A direct-entry tab with no prior history naturally has no prior page to return to.

No warning/error console messages were captured. Temporary viewport overrides were reset to the original 1792×998 desktop size.

## Limits

This was Chrome viewport emulation with mouse and keyboard, not a physical mobile/touch-device test. No new 320 px, multitouch, pinch, OS reduced-motion, GPU-loss, byte-target fallback, formal flash analysis or performance benchmark was performed. Unchanged lifecycle and still behavior were not broadly retested. Visual checks sampled multiple live states and were supported by code inspection; they are not a frame-by-frame temporal or calibrated color measurement. Native Back/Forward was verified through the browser automation API, not a physical phone edge-swipe. The head remains an image-derived frontal relief, and final artistic approval remains Steven's decision.
