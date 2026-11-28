# Closer waterfall composition — primary verification

November 27, 2026 (Arizona). This revision follows the user's background-first request. The previous orthographic release and its tea-dialog checks are historical: see [initial verification](waterfall-initial.md). They are not evidence for the current composition.

## Reference and visual changes

Replayed [ansenjeo's supplied reel](https://www.instagram.com/reel/Df-HyTeOhox/) in the Codex in-app browser, including the close view near7 seconds and ending view near44.6 seconds. Observed a broad curtain entering beyond the upper edge, an exposed left shelf, larger dark rock masses dividing lower falls, horizontally spreading spray, a pool and near-bank grass. The original game avatar, overlay labels and moving camera are omitted.

Changed the orthographic camera to fixed perspective; cropped the upstream crest intentionally; replaced the uniformly populated cliff with larger asymmetrical masses (205,766 total scene triangles); reshaped all five flow paths; added bounded shelf ferns and a supported grass bank; aligned pond foam/ring centers to the revised impact area; increased mist and glyph brightness. The scene was inspected in development both before conversion (`?raw`) and after conversion. Raw rendering is compiled out of production; the output remains Space Mono glyph coverage with no underlying illustration. Tea labels and dialogs were removed. The top-left Shandao home logo is the only waterfall control.

This is a closer authored reconstruction, not an exact match. The creator's original meshes, textures, camera values and lighting setup were not supplied. Our rocks remain more faceted and the arrangement is simplified; the spray is bounded particles/sheets rather than a fluid simulation. A single stationary view cannot reproduce all of the reel's moving-camera frames. Reflections are an authored wave field, not a reflected render of the entire gorge.

## Development motion evidence

In the primary agent's in-app desktop browser, ten-second samples measured:

| Viewport | Frames | Mean FPS | p95 interval | Glyph cells |
| --- | --- | --- | --- | --- |
|1280 ×800|592|59.20|18.5ms|35,502|
|390 ×640|597|59.70|18.5ms|16,348|

These measurements precede only the final constant brightness lift and initialization-cleanup fix; camera/geometry/animation workloads are unchanged. They are viewport emulation, not physical-phone benchmarks.

The geometry-mask diagnostic compared times0/5. Of6,068 covered outer rock/leaf-bank cells,0 changed;6,589 other cells changed. This establishes stability for the sampled region, not every central rock overlapped by spray. Actual mesh buffers and particle fade/reset behavior are covered in tests.

An intermediate ground mesh had incompatible indexed geometry and caused initialization failure. The browser exposed the fallback instead of live motion. It was identified through canvas state and console errors, corrected using non-indexed ground geometry, and the actual-world tests passed again. The independent review identified cleanup missing on initialization exceptions; the final revision addresses that path. Do not treat screenshots alone as proof that the live renderer is running.

## Final production journey

Executed in the primary Codex in-app browser on `http://127.0.0.1:4175/`, with final bundle `waterfall-CuiXuz0z.js`. This is not Steven’s external browser. Bounds were read before activation; no locator scrolling was needed. The production page had exactly one visible navigation link, no tea choices and no diagnostic controls. Canvas `data-ready=true` and advancing elapsed time confirmed live rendering.

|Viewport|Actual entry and return evidence|
|---|---|
|1280 ×800|Central entry x440,y200,w400,h400; click opened the separate waterfall document. Home link x28,y24,w116,h71.2; click returned to the koi pond. Live elapsed7.891s.|
|320 ×400|Native Tab focused the entry at x25.6,y65.6,w268.8,h268.8; Return opened the waterfall. Tab focused home at x18,y10,w84,h44 with a visible2px outline; Return returned home. Back reopened the live waterfall; Forward returned to the pond.|
|390 ×640|Entry x31.2,y156.2,w327.6,h327.6 opened the waterfall; home x18,y16,w94,h59.6. Full phone screenshot inspected.|
|640 ×320|Lower falls/pool visible in short landscape; home x18,y10,w84,h44 returned to the pond. Entry x198.4,y38.4,w243.2,h243.2 then reopened the waterfall.|

All four layouts had zero horizontal or vertical document overflow. Production snapshots were visually inspected for composition, logo alignment and glyph readability. Only earlier development merge-error entries remained in the tab’s console history; no new production error/warning appeared during these journeys.

A fresh development navigation loaded the regenerated fallback. At390 ×640, deliberate graphics loss set `data-ready=fallback`, hid the canvas and exposed the loaded new glyph SVG. Its composition was visually inspected, the home link remained in bounds, scroll stayed zero, and clicking home returned to the pond. Temporary viewport overrides were reset and the production waterfall preview was retained.

An independent agent reviewed source/tests and another assessed the recorded journey evidence. The latter’s own browser creation failed because the browser was unavailable in that agent context; it did not independently execute the journey. See [independent review](waterfall-independent.md) and [journey assessment](waterfall-journey-independent.md).

Final `npm test` passed **24/24**; TypeScript and the production build passed with the same inspected `waterfall-CuiXuz0z.js` bundle. `git diff --check` passed.

## Limits

Physical iPhone/iPad, Safari, native touch, native OS reduced-motion changes, no-JavaScript startup and prolonged low-power/thermal use remain untested. Reduced-motion and hidden-page handling remain implemented and source-reviewed. The glyph SVG fallback uses the actual perspective world with CPU diffuse lighting, perspective-correct interpolation and homogeneous clipping; it approximates GPU shadows/PBR. It contains35,990 text glyphs and no raster scene. The existing shared Three bundle still produces Vite's size advisory.

The koi landing and its Shandao logo inside the rotating Dharma wheel are unchanged. The original tea site and independent river worktrees remain clean.
