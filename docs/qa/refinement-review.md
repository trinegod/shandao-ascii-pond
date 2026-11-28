# Independent wheel and hover review

November 27, 2026. Scope: `codex/pond-wheel-entrance` in the independent pond app. Reviewed `copper-wheel.ts`, `entrance.ts`, `interaction.ts`, their integration in `pond.ts`/`main.ts`, the atlas mask update, HTML and responsive styles. Only tests and this review document were edited by this reviewer. The original tea website was read for comparison; it and the river were not changed.

The current user request removes visible landing labels and motion controls. The centered enclosing wheel, flames and stationary Shandao mark become the sole landing link. Those explicit directions supersede the earlier direct-Shop and visible-Pause requirements. System reduced motion, keyboard focus and tea-panel navigation remain relevant.

## Findings

The first revision's no-JavaScript fallback omitted all eight flames: the HTML contained only the bare wheel, while `mountEntrance()` created the flame images. This differed from the original site's server-rendered static composition. The primary agent corrected it after review: all eight flame images now appear directly in `index.html` at the shared scene's authored sizes and positions, and `mountEntrance()` no longer appends duplicates. The final source was independently checked. WebGL failure after normal JavaScript startup already retained those flames. No further production blocker was found in this bounded source/model review.

Both the pond and emblem now continue rendering while a tea dialog is open, whereas the earlier pond suspended behind the modal. This is a render-cost observation, not an assumed defect: the landing remains visible through the backdrop, and system reduced motion/hidden-document suspension still apply. The new wheel and active hover need a fresh foreground performance sample; earlier three-layer-only frame rates are not evidence for this revision.

## Artwork and lifecycle

`cmp` and SHA-256 comparisons confirmed that `src/copper-wheel.ts`, the bare-wheel WebP and the upright-flame WebP exactly match their counterparts in the original TEA WEBSITE. The library digest is `04b76498ac57a116eac3ffada5348d1d058f1cdf50aa59642914b84c2169e707`. Three.js is pinned to 0.186.1. The hub's 38% diameter, border and stationary placement match the original CSS. Overall emblem size changes for the new pond layout; the scene's internal artwork ratios do not.

Flames are direct scene children with translated positions, so wheel rotation does not rotate their local axes. The original vertex shader still gently deforms flame tips; it does not rotate the flame meshes. The hub and logo remain independent DOM elements. The pond's fish, water and plant layers still paint glyph atlas ink. The wheel and logo are intentionally the user's original graphic brand assets.

Entrance initialization waits for texture decode and module loading before creating GPU resources. Disposal during that wait prevents subsequent resource creation. Cleanup removes listeners/observation before renderer context loss, disposes geometry, materials and owned textures, and reveals the static emblem. The animation resets its frame clock after document visibility changes, avoiding a catch-up jump. Reduced motion renders a resting frame without scheduling the next animated frame. Resize preserves camera proportions. These are source conclusions; actual browser preference changes, graphics loss and hidden-tab behavior require browser evidence.

The sole landing anchor has an accessible name, a native `#shop` destination and a visible focus outline. The decorative emblem and logo descendants do not intercept pointer events. Existing route view restoration, native dialog Escape handling and return-to-opener focus remain in source. That is not a substitute for executing the current entry → product → Back → Return to pond journey at narrow and short viewports.

## Tests executed

`tests/refinement.test.ts` adds seven behavior checks. After the fallback correction, `npm test` passed all 16 tests, including the nine existing fish-model tests. `npm run build` passed TypeScript and Vite, producing `index-DAhhjKq5.js` at review time. The dynamically loaded Three chunk is 746.77kB minified / 191.66kB gzip and triggers Vite's 500kB chunk warning. The static emblem is already present while that dependency loads.

1. Instantiate the actual Three scene and update at 0, 12, 24 and 48 seconds. All eight flames keep identity world quaternions, an up vector of `(0,1,0)`, the authored radius and equal spacing. The first flame moves clockwise to the right at 12 seconds, downward at 24, and all centers return at 48.
2. Repeated scene updates retain the actual geometry arrays, object scales and camera matrices. Shared geometry/material resources dispose exactly once; repeated disposal/update after disposal is safe.
3. Across desktop, mobile and short layouts, pointer response leaves the central navigation island exactly fixed and never mutates base pad data. Outer offsets stay within 3px horizontally, 2px vertically and 0.055 radians, with finite values even directly over a pad center.
4. Distant or absent hover leaves pads unchanged. The response converges to rest and is exactly reset three seconds after the last hover sample.
5. Actual fish stepping responds gently to nearby hover; a deliberate tap retains stronger/wider attraction. Distant hover, expired targets and zero strength leave baseline swimming unchanged.
6. Actual `Pond.hoverAt()` calls are bounded under 1,000 pointer updates at one instant and retain at most eight ripples over time. Paused/failed ponds ignore hover, and pointer leave releases fish attraction.
7. The actual `Pond.render()` coordination sends the same moved pad pose to plant drawing and fish occlusion, then resets both together after hover expires. This uses recording substitutes for drawing; it does not execute a GPU mask.

The scene tests execute real Three objects without a renderer. They establish world transforms and resource behavior, not shader compilation, raster appearance or perceived flame motion. No screenshot hashes or source-string tests were added.

## Performance and verification limits

Hover input only updates bounded state; it does not draw on every pointer event. Hover ripples are limited to approximately one per 0.45 seconds. Plant/mask updates run on the pond scheduler at most once per 0.08 seconds, rather than per pointer event. After decay, static plant rendering stops again. A stationary pointer eventually quiets, and fish shape, palette, count, default speed and baseline steering remain unchanged in the model diff.

The primary agent owns CUA for this revision. This reviewer has not operated a browser, captured visual evidence or measured current frame timing. Prior child IAB unavailability must not be described as an app defect or independent UI pass. Physical phones, Safari, true touch behavior and real operating-system reduced-motion transitions are unverified here. The primary browser report must supply actual target bounds, keyboard focus/return, short-view reachability, live flame clarity, reduced-motion/fallback and current foreground pacing.

The primary agent reported a preliminary 390 × 640 journey with a fully contained 327.594px-square mark, changing wheel rotation, eight visually upright flames, successful Shop entry and Escape return focus. This is explicitly attributed preliminary browser evidence, not this reviewer's independent browser pass. Final production browser results belong in the primary report.
