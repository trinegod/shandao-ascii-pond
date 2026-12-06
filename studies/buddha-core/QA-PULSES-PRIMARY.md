# Buddha Core V8 — additive ripples

December 6, 2026. Baseline source `3bae700899b51ea963a46468308a0cad8a556d3e`; existing public V7. User confirmed Buddha Core and requested repeated taps to add ripples without restarting the current effect. No visual redesign requested.

## Cause and change

V7 replaced its single pulse start timestamp on every accepted tap. The main folding clock did not reset, but light intensity dropped back toward zero and the wave front returned to the origin. Primary IAB reproduction showed charge .673 → .304 after another tap while the main clock advanced.

V8 gives each accepted tap its own 2.2-second lifetime and outward front. A fixed 12-slot pool accepts at most one activation per 200 ms and reuses only expired slots. Panel light and independent face sweeps combine with `1 - product(1 - contribution)`, preserving a single pulse and keeping repeated-tap brightness within the original maximum. The cube/jewel charge uses the same bounded combination. No pulse owns or modifies the main animation clock.

`motion.js`, `core-layout.js`, `brand-mark.js`, `symbol-marks.js`, `tap-gesture.js`, original artwork, preserved V1 and style remain unchanged. Cutout/color math is unchanged; face-light sweeps now sample each live pulse independently. Existing projection, cube revolution, panel transforms, six marks and their orientations remain intact.

## Checks

All 13 tests pass. Four new behavior tests verify single-pulse parity, preservation of an existing front/highlight on another tap, ten simulated minutes of continuous accepted taps without lost live waves or growing memory, and still/resume behavior. Existing loop, exact alignment, symbol assignment, framing and maximum-expansion collision checks pass. Ten minutes is a model simulation, not a browser endurance benchmark.

Final build: `dist/index.html`, 568,015 bytes; SHA-256 `5cd3fd6c95738360cbd868e32fd2bed182f2ec9a0cfeb356d01b55a68ff8e2c9`. HTTP 200 at the owned local preview `http://127.0.0.1:5197/`.

Primary in-app browser, actual 726 × 913 viewport: fresh V8 ready entry; complete scene visible. Four real pointer activations produce active counts 1 → 2 → 3 → 4 and oldest ages .160 → .560 → .868 → 1.268 seconds. Main time advances 37.157 → 38.266 seconds and charge smoothly rises .226 → .781 → .984 → 1.000. No earlier ripple age is reset. Screenshot inspection confirms the face and six panel marks remain present, with warm cube/jewel illumination during overlap.

Enter and Space each activate from a reachable, focused full-viewport canvas with a solid focus outline and scroll position 0,0. A Space immediately after Enter inside the 200 ms interval was correctly ignored; Space separately after return navigation activated normally. Still-query entry exposes role img/tabIndex -1 with frames1/time0/active0/charge0. Browser Back returns to the animated entry. Captured warnings/errors empty.

Primary IAB viewport override did not change the actual 726 × 913 DOM size, so this report does not claim phone emulation from that attempt. Override was reset. Independent Chrome review confirmed actual 390 × 844, 1440 × 900 and 320 × 400 viewport/document dimensions, real pointer/keyboard additive activation, still behavior and return navigation; see `QA-PULSES-INDEPENDENT.md`.

## Limits

Physical iPhone/iOS Safari, thermal/battery endurance and context-loss recovery were not retested. The head remains the supplied planar illustration. Tap light is authored shading, not physical refraction. Extremely rapid duplicate activations within 200 ms are intentionally ignored; accepted ripples never replace live ones.
