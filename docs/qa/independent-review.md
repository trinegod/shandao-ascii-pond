# Independent pond review

November 27, 2026. Scope: the new independent `shandao-ascii-pond` app. The requested landing is intentionally full-screen with no page scrolling; tea panels may scroll internally. This scope differs from the river site's natural-scroll requirement. Neither the river implementation nor the original Shandao site was edited by this reviewer.

The review follows Steven's shared UX playbook and the local request: readable living ASCII koi, a central branded lily entry, simple reachable tea panels, user-controlled motion and responsive behavior. No browser has been operated by this reviewer for this pond task; the primary agent owns CUA. Source and model results below must not be described as independent browser verification.

## Confirmed finding fixed

The initial `Pond.resize()` multiplied each fish's length/speed by a per-event ratio clamped to0.5–2. At a constant desktop width, the height sequence800→200→400→800 doubled both values; repeated round trips grew the fish without bound. The primary agent authorized a focused fix: `fishDimensions()` now derives dimensions from stable fish ID and the current bounded absolute viewport scale, `resizeFish()` preserves identity/position, and `Pond.resize()` calls that helper. Twenty repeated multi-step round trips now preserve length, speed and position.

The primary agent subsequently increased base koi length and body/fin proportions. Tests were run against those larger fish, not just the initial smaller model. No fish-sample, palette or CSS changes were made by this reviewer.

## Other source findings sent for review

- Hidden-at-start behavior is corrected in source: the pond now receives current document visibility before starting. The modal and document visibility share a suspension rule, preventing rendering behind an open tea panel; resume still respects explicit pause.
- Return navigation is corrected in source: `renderRoute()` guards duplicate hash/pop renders, saves the previous route's panel scroll and focused content-link href, and restores them when returning inside the same open dialog. Fresh entry from the pond clears old view state. The primary agent still needs to execute the exact third-tea → Back journey at a short mobile size.
- Explicit pause now has a user override, so subsequent reduced-motion media changes do not accidentally resume a manually paused scene. Initial reduced-motion still supplies the default.

## Pure model tests

`tests/pond.test.ts` contains nine behavior-oriented tests, all passing:

1. Twenty multi-step resize round trips preserve fish objects, position, size, speed and identity.
2. Different resize histories converge to dimensions determined by the final viewport.
3. Responsive layouts have a centered contained entry pad and finite, positive glyph spacing.
4. Zero or negative elapsed time does not move fish.
5. Ten minutes of steering and temporary corner attraction remain finite and within bounded edge excursions, without identity changes.
6. A delayed frame cannot teleport fish across the pond.
7. Tail bending is continuous and visibly stronger than head motion.
8. Color/glyph body markings stay attached to the bent body across time rather than randomizing.
9. Sampled bodies, tails and fins remain bounded with printable ASCII, finite opacity and valid palette indices.

These assertions target movement and rendering contracts rather than duplicating implementation formulas. Tests do not assert a screenshot hash or freeze a particular artistic fish size. `npm test` completed with9 passed and0 failed.

## Density and visibility model

`visibility-model.json` records a600-second simulation sampled every0.25seconds. It uses the earlier Canvas2D renderer's actual glyph-cell centers and `fishSample()`, then excludes centers beneath its97%-radius lily ellipses. This estimates fish-mark availability; it does not model antialiasing, partial glyph coverage or human perception. The subsequent WebGL renderer uses a full-radius ellipse with the leaf notch retained, so these numbers are a model baseline, not an exact measurement of the final GPU mask.

| Viewport | Minimum visible fish cells | Longest no-fish interval | Longest interval below12 fish cells |
|---|---:|---:|---:|
| 320 × 400 | 0 | 1.5s | 2.5s |
| 390 × 640 | 43 | 0 | 0 |
| 640 × 320 | 92 | 0 | 0 |
| 1280 × 800 | 538 | 0 | 0 |

The small320px scene can briefly empty around331seconds in this deterministic run. It does not remain empty for more than a few seconds, but earlier inward steering could improve fish presence. Maximum center excursions were approximately1.10–1.14 body lengths outside the viewport. The model smoothly steers fish back instead of teleporting or wrapping them.

## Runtime checks still required

Verify actual-size fish/glyph recognition and red/white versus black/yellow/white identity, steady tail motion, Pause/Resume, reduced motion, resize/orientation changes, hidden-tab startup/resume, central and direct entry controls, internal panel scrolling, third-tea detail/Back, Escape/Return to pond focus, and short/mobile control bounds. The landing must remain unscrollable while panel content stays reachable. Check font/canvas failure and performance separately. The current source uses ordinary links and a native modal, but DOM presence and source inspection alone do not prove those journeys.

Physical phones and Safari have not been tested by this reviewer. Browser access problems in the earlier river task do not imply a pond defect; any attempted pond review must record its own actual tool results.

## Final source and browser-access follow-up

The corrected source now initializes `pond.hidden` from `document.hidden || house.open`, suspends the loop when a tea panel opens, combines both conditions on visibility changes, and resumes on close through `Pond.start()`'s paused guard. The route view cache and explicit pause override are present as described above. No additional source blocker was found in this bounded final review.

The static pond SVG is shown until active canvas startup sets `data-ready="true"`. Failed startup keeps the fallback, hides the unusable motion control, and retains tea navigation. The no-script notice accurately says the live pond and tea-house preview require JavaScript. These are source observations; no new browser recovery result is claimed.

One permitted bounded CUA attempt was made for `http://127.0.0.1:5175/`: `cua.getTab({url:...},{browser:"iab"})` returned **Browser is not available: iab** after6.15seconds. No UI interaction, viewport emulation, screenshot, native Chrome retry or external Playwright action followed. The activity was closed. The independent model/source review is complete, but the primary agent's CUA checks remain the browser journey evidence; they are not an independent second browser pass.

## WebGL batching review

The primary agent replaced per-glyph Canvas2D draws with one instanced WebGL2 batch per material layer after measuring approximately 15.7 fps for Canvas2D at 1280 × 800. That earlier measurement does not establish the performance of the new renderer. This follow-up independently reviewed `glyph-surface.ts` and its integration in `pond.ts`; browser validation remains with the primary agent.

One confirmed rendering issue was corrected by this reviewer with authorization. The atlas was uploaded with straight alpha, linearly filtered against transparent black, then multiplied by its filtered alpha in the fragment shader. This attenuated partially covered glyph edges twice. The atlas now uploads premultiplied before filtering; the shader multiplies its RGBA sample only by the glyph's overall opacity. `ONE, ONE_MINUS_SRC_ALPHA` blending and the premultiplied canvas then use the same representation throughout.

Sampling is also clamped to the first and last texel centers of the individual glyph/palette slot. Atlas-level `CLAMP_TO_EDGE` alone does not isolate neighboring slots. Existing font padding may already have concealed bleed, so this was a preventive boundary correction, not a claim of observed visual contamination. The clamp preserves the interior UV scale rather than stretching every glyph inward.

A pure numerical boundary check used an opaque red component of 0.8 adjacent to transparent black. Expected premultiplied output is `0.8 × edgeCoverage × glyphOpacity`; the following fixtures passed with the corrected formula and rejected the former extra multiplication at every fractional coverage:

| Edge coverage | Glyph opacity | Expected / corrected red | Former red |
|---:|---:|---:|---:|
| 0.25 | 1 | 0.20 | 0.05 |
| 0.50 | 1 | 0.40 | 0.20 |
| 0.75 | 1 | 0.60 | 0.45 |
| 0.50 | 0.45 | 0.18 | 0.09 |
| 1 | 0.36 | 0.288 | 0.288 |

This is a numerical validation fixture and source review, not an executed GPU shader test. It deliberately does not assert source strings or add an implementation-mirroring test. Following the change, `npm test` passed all nine model tests and `npm run build` passed TypeScript and production bundling (`index-CP8wMTjb.js` at that point). Actual shader compilation, glyph clarity, isolated layers, paused `readPixels`, fallback and new frame timing require the primary agent's browser evidence.

The batching path keeps world coordinates in CSS pixels and scales the framebuffer separately for DPR. Instance attributes advance once per glyph; six vertex IDs form each quad. The fish material alone uses the rotated lily masks; plants and water retain their separate layers. Current `layout()` supplies exactly nine pads, matching the shader's nine uniforms. Static plants are redrawn on resize, and no source illustration or raster fish underlay is used by this renderer.

An additional lifecycle finding was sent to the primary agent: context loss stopped the loop and hid the canvases, but a later reduced-motion media change could call `setPaused(false)` and restart the invisible loop. The primary agent added a permanent `failed` flag, set by the context-loss handler and checked by `resize()`, `start()` and `frame()`. This fix is independently confirmed in source. Context restoration intentionally requires a reload; the static SVG and tea interface remain the recovery path.

The developer-only paused-pixel check must reject lost contexts instead of treating zero-filled readback as a successful freeze. That diagnostic caveat was sent separately for correction. A valid freeze result requires all three contexts to remain active throughout its comparison interval. No further production blocker was found in this bounded GPU source review. Read the primary browser review for the actual runtime results and remaining device/performance limits.
