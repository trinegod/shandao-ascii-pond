# Independent Buddha page review

November 27, 2026. Scope: `codex/gold-ascii-buddha`, specifically the Buddha model, packed scan decoder, scene lifecycle, glyph pipeline, page/CSS/HTML and generated assets. The primary agent owns browser checks. This reviewer changed only `tests/buddha.test.ts` and this report; no application or unrelated waterfall files were edited.

## Findings resolved

Two findings were sent to the primary agent and their fixes are confirmed in source:

- The decoder accepted an extremely small positive quantization scale. Changing only the scale header to `1e-40` produced non-finite Float32 positions without rejection. The runtime now requires the format's exact bake scale of 12,000. The new regression test includes this case, alongside bad signatures, lengths, counts, indices and other invalid scales.
- ResizeObserver cleanup was registered after `observe()`. Disconnect is now registered first, so an exception during observer setup still has a disposer.

No further confirmed production blocker was found in this source/model review. It does not certify an exact visual match to the supplied reel or independent browser usability.

## Actual scan and fallback evidence

The source research report identifies the Minneapolis Institute of Art seated Siam Buddha scan and records the archive's CC0 license, source hash and node transforms. This reviewer inspected that local provenance record and the resulting runtime data; the external license/source investigation belongs to the asset agent.

The actual public binary decodes to 35,643 vertices and 192,000 indices (64,000 triangles). Its normalized bounds are approximately X ±1.147, Y 0–2.6 and Z ±0.64767. The maximum X/Z radius is 1.30707. Normal lengths range from 0.999975 to 1.000025, consistent with the documented quantization. Positions and normals are finite; indices remain within the vertex array.

- Binary: 1,195,732 bytes; SHA-256 `3935857cf98a758931af133841f00ce09a447a277a8cbf2d735ac59a6f0de227`.
- Static SVG: 680 × 840; 517,265 bytes; 12,735 text glyphs; embedded Space Mono; zero image elements. SHA-256 `6c86e0b3c61546ab39b00b7b8e2a3e39999a579ef3688ceb2384a2fb7454a727`.

The fallback uses the same actual mesh with a fixed front view and approximate CPU shading. Its font weight, camera angle and lighting are not identical to the animated shader, so it is not represented as a pixel-identical resting frame.

## Rendering and motion review

The production renderer builds its geometry from the packed museum scan's positions, normals and triangle indices. Source texture images are not used. Surface lighting and converging sparks render into a small offscreen target; the displayed post-process paints gold only through Space Mono glyph-atlas alpha on black. There is no sculpture image underneath the glyphs. The separate Shandao return logo remains its intended graphic asset. Atlas UVs clamp within individual slots.

The intro reveals upward through the actual surface, makes one full measured turn and reaches a resting yaw by 24 seconds. Rotation then stays fixed. A bounded ±0.017 hover, subtle character shimmer and sparse outline motes continue intentionally; “resting” does not mean an entirely static image. Reduced motion immediately selects the fully revealed resting orientation, disables sparks, fixes hover at zero and holds shader time constant.

The orthographic frame uses the measured mesh radius and a minimum horizontal span of 2.82. The test proves the whole statue and plinth fit at every yaw, including the maximum hover, rather than sampling only a few rotation angles. It covers 320 × 400, 390 × 640, 640 × 320, 932 × 430, 1280 × 500, 1280 × 800 and 1920 × 1080. This proof covers the scan, not every incoming formation spark, and does not establish visual prominence or native-size glyph legibility.

## Lifecycle and fallback review

Resources are retained as allocated and released by an idempotent disposer, including geometry, materials, textures, target, renderer/context, timers and installed listeners/observer. The initialization catch invokes that disposer before rethrowing. Binary fetch has a 12-second timeout. Exit during asynchronous startup is checked by the page integration and disposes the completed mount if the page has already exited.

Shader compilation errors are configured to throw, and drawing/resize errors enter the failure path. That path stops scheduling, hides the opaque canvas and reveals the static SVG. Successful drawing marks readiness and hides the fallback. Visibility transitions cancel/restart scheduling and reset the frame clock; failed or disposed mounts cannot restart. Reduced motion schedules a resting draw without a continuous frame loop. These are source conclusions; actual GPU failure cleanup and operating-system preference/visibility transitions were not independently exercised by this reviewer.

The page is intentionally non-scrolling. Its home mark is a normal named link to the koi pond, with visible keyboard focus and responsive minimum height. The screen-reader description explains the motion and return action. Source/DOM presence alone does not prove viewport reachability, focus return or browser Back behavior; those remain primary-agent journey checks.

## Executed checks

`npm test` passed **31 tests**, including seven new Buddha tests:

1. One smooth, bounded full turn with settled final yaw.
2. A small continuous resting hover without continued rotation.
3. A fixed, fully revealed reduced-motion pose, with the reveal seam finished.
4. Correct packed position/normal/index decoding from a known fixture.
5. Rejection of malformed binary data, including the reproduced non-finite scale case.
6. Detailed finite actual scan data with normalized normals and valid indices.
7. Full actual scan/plinth containment for every yaw and hover at the seven viewport sizes.

`npx tsc --noEmit` also passed. No source-string or screenshot-hash tests were added. The tests do not execute WebGL shaders or inspect a browser.

## Attributed browser observations and limits

The primary agent reported that the live shaders render successfully and the sculpture faces forward correctly. It reported approximately 59.50 fps and 18.5ms p95 at 1280 × 720, measured before a final constant brightness adjustment, and inspected the 390 × 640 composition. These are attributed in-app host-browser observations, not this reviewer's independent pass or physical-phone measurements.

The primary agent subsequently completed the gold-page production journey at 1280 × 800, 390 × 640, 320 × 400 and 640 × 320. It reported no document overflow, contained controls, a visible 2px keyboard-focus outline, working return/Back/Forward navigation and the legacy waterfall redirect. Natural elapsed time 37.393 seconds showed phase `resting` and yaw 6.1232 (one full turn minus 0.16); at 11.082 seconds, yaw 0.7228 and the visible side pose demonstrated the turn. The development reduced-motion check held elapsed 45.883 and yaw −0.16 unchanged; forced graphics loss showed the fallback and retained home navigation. Final tests were 31/31 and the TypeScript/production build passed.

These are explicitly attributed primary-agent observations for the completed gold version, not an independent browser pass and not validation of the subsequent Matrix experiment. Physical phones, Safari, native touch, real operating-system reduced motion and hidden-tab recovery are not independently certified here.
