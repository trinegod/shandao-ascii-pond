# Portrait brightness, detail and continuous motion — primary QA

December 4, 2026. Runtime `portraits-depth-v3`. This records the requested refinement after the v2 branding review.

## Completion criteria

Fire: a brighter, centered figure with clearer stable facial planes; orange/gold flame layers extending into the desktop sides; synchronized Split Phase halves; one narrow shine crossing the full word during assembly and an O-end spark; existing tap boost and pause controls preserved.

Woman: brighter green glyphs, more detailed sampling, continuous downward melt at forehead/jaw/chin, protected eye/nose/lips/hand, and a smaller, tighter, greener perspective mark. Both remain single-screen independent studies.

## Final artifacts and checks

- Fire `dist/index.html`: 842,435 bytes; SHA-256 `2287c88a3ecdea7999135032041b5ff17ea6773d8471701f2d61551b2280ed7b`.
- Woman `dist/dissolve.html`: 842,415 bytes; SHA-256 `fb44515d1e95b4e5d28d51dccb97207186810cf86da4aeaa30eb301860a2cd79`.
- Ten Node tests pass, including synchronized half progress, one-time shine/gleam, protected new facial contours, active forehead/chin melt masks, still behavior, bounded burst/cooldown, raster bounds, source aspect containment, phase closure, shader failure cleanup and gesture rejection.
- The build and whitespace checks pass. Final independent review covers the current artifacts and the narrow fixes described below.

The source face contains almost no visible tonal information in its black areas. New brow/eye/nose/cheek/jaw/neck relief is deliberately authored and stationary; this is an illustrative enhancement, not recovered photographic detail. Two cross-fading advection phases keep the woman's flow supplied continuously without a single stream front's long gap. Background remains black between glyphs; the JPGs are never displayed beneath the scene.

## Primary browser evidence

Used the ChatGPT in-app browser at `http://127.0.0.1:5198/` and `/dissolve.html`. Inspected 390×844, 1440×900, 320×400 and 844×390 across the changed compositions. Independent native Chrome review executed both full journeys at all four sizes. These are viewport tests, not physical-device tests.

At390×844, Fire now uses125×181 cells (previous95×137); Woman uses150×216 (previous114×165). This is approximately73% more glyph samples. Increased luminance sampling and exposure make the anatomy readable while the new masks keep the extra detail organized. Fire's surrounding aura continues across the wide desktop viewport; the source figure retains its original aspect ratio. Visible moving flame regions have orange shadows and brighter amber/yellow cores. The head, eyes, chest and new facial relief remain stationary during a tap boost. At a native phone tap, bursts became1 and heat0.856 while phase stayed living and time advanced to17.488.

Primary observed matching fire half opacity0.0234974 and translations−89.838/+89.838 at time0.410. The earlier deliberate bottom lag is removed. A fresh desktop screenshot sequence sampled the shine from time0.312 through1.202: shine0 before0.9, then0.008 at0.945 and0.330 at1.202 as the gradient crossed into the word. Later at12.669 assembly was complete and both shine/gleam were0. Independent review also observed the stronger mid-word shine near1.526. The shine now uses one root-space gradient through an outline mask; it does not restart on each locally transformed letter. Still mode showed complete lettering, shine0/gleam0, time0 and frame2 and ignored a native tap.

The final woman's mark is112px wide at390×844, with box x260–372,y753.930–822. The SVG's unused padding was cropped and its Chinese row moved14SVG units upward; its visible row spacing is tighter while both words remain readable. At844×390, the90px mark was x736–826,y317.305–372; page scroll size exactly844×390. Neither the portrait hand nor the logo was cropped.

The brighter woman's streams initially revealed a rectangular source boundary. Independent review confirmed it; final light and stream are now feathered inside all four source edges. Primary reloaded the final build at390×844 and1440×900: the outer ink fades into black, while face and fingers stay intact. Native tap paused at time9.434/frame260; Enter resumed. Falling streams remain concentrated around the crown/right face/jaw/chin and appear at successive animation phases. They do not replace the entire facial baseline. Fresh primary console warnings/errors were empty.

## Scope and remaining limits

The aura is a stylized periodic glyph field with coherent upward bands/curls, not a physically simulated fire volume. The portrait remains a single-image interpretation; no new 3D facial viewpoint is claimed. Its outer composition still occupies a contained portrait region on desktop, with black space around it. Fine symbols become small on short landscape screens.

Physical iPhone/Safari, actual multitouch, native OS reduced-motion switching, screen-reader speech, forced graphics/resource failures, long-session thermals and sustained frame-time measurements remain untested. The denser grid/richer shader increase work; two GPU passes, DPR≤2 and30fps paint cap are implementation budgets, not measured performance guarantees. The documented still query exercises the motion branch. See the independent report for native Back/paused-state and held/drag input evidence.

Both non-ASCII reference clips were separately decoded into time-separated frames and assessed. A repeating wireframe tunnel and a folding isometric panel-stack loop are feasible original browser reconstructions. Their exact source algorithms/timing are unknown, and no new video-inspired scene was built in this update.
