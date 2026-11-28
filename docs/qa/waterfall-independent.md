# Independent waterfall review

November 27, 2026. This report separates the current perspective composition from the earlier orthographic prototype. The primary agent owns CUA and visual/browser verification. This reviewer independently inspected source, exercised real Three scene objects without WebGL, and ran tests/builds. No exact visual match to the reference reel is certified.

## Current scope and outcome

The koi landing's central emblem links to `/waterfall.html`. The current waterfall page is a fixed, non-scrolling scene with a Shandao return link. Tea-pad links and preview dialogs were removed from this page in the latest revision; earlier product-dialog journey evidence is historical. The original tea website and earlier river were not edited by this reviewer.

The current camera is perspective: eye `(0.65, 4.4, 14.4)`, target `(-0.15, 1.7, 0.3)`, responsive vertical FOV 62°, 54° or 49°. The upstream curtain intentionally enters above the frame. The required composition is the receiving shelf, lower falls and impact pool, not the entire crest. No new unresolved production defect was found after the cleanup fix below. Current browser journeys and performance remain the primary agent's responsibility.

## Current findings and corrections

- The primary agent corrected the geometry merge by converting the indexed ground plane with `toNonIndexed()` before combining it with non-indexed rocks. Real-world construction and geometry tests now pass. Merge failures also produce explicit errors instead of relying on a non-null assertion.
- This reviewer found a setup-failure cleanup gap: `WebGLRenderer` was allocated before world/atlas/post-processing setup, while cleanup was available only from a successfully returned mount. The observed merge-failure path could therefore hide the canvas without releasing the renderer. With explicit authorization, this reviewer added partial-world resource tracking and one idempotent mount disposer. A setup rejection now releases temporary and completed resources, installed listeners/observer, any scheduled frame, and the renderer/context before rethrowing to the page fallback. Normal exit uses the same disposer.
- A failure-injection test now throws during the third temporary geometry's normal calculation, verifies that all three temporary geometries are disposed exactly once, and verifies that both allocated terrain materials are released without a returned world. This exercises the actual construction error path; it is not a source-string assertion. Actual browser initialization-failure GPU cleanup was not independently exercised.
- The development `raw` view originally conflicted with the stability inspector: screen rendering left the target stale, allowing an invalid unchanged result. The inspector is now disabled when raw mode is active. Production excludes raw mode entirely.
- The pool ripple/foam origin was moved to Z=2.78, consistent with the revised bottom impacts at Z=2.75/2.8. The previous Z=2.1/2.2 placement was flagged for alignment review.
- At the primary agent's request, this reviewer changed only the displayed glyph brightness multiplier from 2.35 to 3.3 while implementing cleanup. Other visual formulas were preserved. The fallback generator uses the same multiplier.

## Current rendering and lifecycle

`createWaterfallWorld()` authors rock slabs, ground, ferns and grass, water sheets, a pool, spray and localized mist. Falling drops share the sheet trajectories and accelerate downward; sheet noise travels in the same direction. Spray lifetime is derived from its ballistic landing root, and RGBA vertex colors fade its opacity before resetting. Rocks, vegetation and sheet geometry retain their buffers across time updates.

The production scene is rendered into a target with one pixel per glyph cell. The displayed post-process paints Space Mono atlas alpha over a constant dark background; only glyph ink receives scene color. The source render is not displayed underneath. The small Shandao return mark remains its intentional original graphic asset. Atlas sampling clamps inside each glyph slot. Bright-water glyph selection depends on cell color and fixed coordinates, with no independent time-driven character cycling.

Depth testing provides world-space occlusion against terrain. The scenery diagnostic renders actual opaque rock/leaf coverage and compares sampled outer-bank cells, rather than assuming all cells in a rectangular bank region are terrain. It reads scene-target colors; equal target colors produce equal final glyphs because the post stage is deterministic for a fixed grid. This is sampled evidence, not a universal semantic water mask for every cell.

Current mobile glyph cells are 3.2 × 4.8 CSS pixels; desktop cells are 4.4 × 6.6. This favors composition detail. Individual character recognition at native scale remains a visual judgment for the primary browser check, not a conclusion from the model tests.

Reduced motion freezes shared scene time and does not schedule a continuous loop. Hidden-document transitions cancel/restart scheduling and reset the clock, avoiding a large simulation catch-up. Resize updates the perspective aspect/FOV and target/grid dimensions through a guarded path. Runtime drawing errors, resize failures and context loss stop the loop and hide the opaque canvas so the static fallback can show. A failed mount remains terminal until reload. Non-persisted page exit disposes the mount; exit during asynchronous startup disposes it once startup resolves. Real operating-system preference changes and hidden-tab recovery were not independently tested here.

## Current tests, build and fallback

The final `npm test` run passed **24 tests**, including eight waterfall tests:

1. Seeded scenery randomness is repeatable and bounded.
2. Drops stay on their authored sheet trajectories, accelerate down, remain within lane/depth bounds and reach receiving ledges.
3. Spray has finite radial travel, a continuous apex and descending motion after the apex, including maximum speed 3.5 and lift 3.8.
4. Derived lifetimes bracket each receiving-ledge landing before reset.
5. Empty, tiny, mobile and desktop sizes produce finite perspective parameters and bounded glyph targets.
6. The actual perspective camera contains the first receiving shelf, lower falls and an impact-pool patch at 320 × 400, 390 × 640, 640 × 320, 932 × 430, 1280 × 500, 1280 × 800 and 1920 × 1080. The upstream crest is deliberately excluded. These are frustum tests, not assertions that every sampled point is unobstructed by foreground terrain.
7. Eighty actual particle-update steps reset spray near transparency and leave every static mesh geometry buffer unchanged.
8. Injected partial-construction failure releases created geometry and materials.

`npm run build` passed TypeScript and Vite after cleanup and brightness changes, producing `waterfall-CuiXuz0z.js` and both HTML entry points. Vite retains its warning for the shared Three chunk: 746.77kB minified / 191.66kB gzip. No dependency or configuration changes were made by this reviewer.

The regenerated perspective fallback was independently parsed: 1440 × 900, 35,990 text elements, one background rectangle, embedded Space Mono, zero image elements, 1,381,902 bytes. SHA-256: `49a7ee956f42482bbe8cf6fc0d366a276b27a9ee0d7194ebf14b1c11c5c59231`. It comes from the same authored world and camera, with a CPU approximation of GPU lighting/shaders; it is not claimed pixel-identical to the live renderer. Actual display and return-navigation recovery belong in the current primary browser report.

## Current attributed browser evidence

The primary agent supplied these perspective-stage development-browser results; this reviewer did not execute the browser:

- At times 0 and 5 seconds, 6,068 sampled opaque rock/leaf outer-bank cells had zero changes; 6,589 other cells changed.
- Desktop pacing was approximately 59.20 fps with 18.5ms p95; mobile-size pacing approximately 59.70 fps with 18.5ms p95. These are in-app host-browser observations, not physical-phone measurements or a universal steady-60-fps guarantee.
- Those measurements preceded the final constant glyph-brightness increase and setup-cleanup change. Neither change alters geometry or motion scheduling, but they are not represented as a new measurement of the final bundle.

The primary agent is executing the final production journey: koi emblem → waterfall → visible Shandao return link → koi, including browser Back, reachable keyboard focus, viewport bounds, no scrolling, graphics fallback and current visual inspection. This reviewer makes no independent browser, Safari, physical-device, native touch or real operating-system reduced-motion claim.

## Historical evidence — superseded composition

The earlier orthographic prototype had tea-pad links and preview dialogs. It produced a 5,810-cell outer-bank stability result with zero changes, 8,768 other changed cells, desktop approximately 59.86 fps and mobile-size approximately 59.67 fps. Its graphics-loss check showed an earlier SVG and retained the Green tea preview journey. Those results do not validate the current perspective art or the now-removed tea controls.

Earlier source findings were corrected before this revision: an opaque lost canvas hid the fallback; frame metrics used clamped rather than raw intervals; sheet noise ran upstream; high-lift spray reset before landing; RGB-only spray dimming left black points; resize exceptions bypassed recovery; and intermediate-width tea controls overlapped. The old requirement to keep the entire crest visible was explicitly superseded by the closer perspective composition. The previous 1,376,022-byte SVG and 36,000-text count are historical; use the current fallback hash above.
