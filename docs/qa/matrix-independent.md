# Matrix Buddha independent review

Reviewed November 27, 2026, on `codex/matrix-buddha`, against the preserved gold commit `1c2bdd033217f39102500852e53f2f88812efd19` and the Matrix contract in `DESIGN.md`. This review covers source, behavior tests and backup integrity. The primary agent owns browser journeys and visual/performance checks; no independent browser execution is claimed here.

## Result

No unresolved confirmed source defect after the three corrections below. `npm test` passes **36/36** tests, including five new Matrix behavior tests; `npx tsc --noEmit` passes. Browser reachability, live GPU appearance and physical-device performance are separate evidence requirements.

## Confirmed findings and resolution

1. **CPU/GPU rain mismatch.** The first renderer used a different shader hash from `rainColumn()`, so tests of the model would not describe the actual column speeds and phases. The final renderer uploads `[seed, speed, tail, period]` from `rainColumn()` into a retained RGBA Float DataTexture during resize, and the fragment shader reads those fields. The tests exercise downward movement and Float32 packing over seven viewport sizes and 90 seconds of sampled motion.
2. **Faint solid silhouette from unequal background colors.** The first statue and empty-background branches used different halo colors. Even blank glyph ink could therefore reveal the geometry as a darker solid shape. Both branches now use the same halo base. Statue color is multiplied by atlas alpha; the global radiance remains a screen-space background independent of the sculpture. This is a source proof, not a claim of an independently executed blank-atlas GPU comparison.
3. **Short-screen camera adjustment had the wrong sign.** Adding the camera offset shifted the sculpture downward. The final code subtracts the same offset from eye and target, preserving camera orientation and raising the sculpture approximately 24 CSS pixels for widths and heights below 500px. The gold camera remains unchanged. Actual menu/plinth clearance must still be checked in the browser.

## Behavior and rendering review

`tests/matrix.test.ts` executes the production model, rather than matching source strings:

- Rain is absent through the formation boundary, enters continuously over three seconds and stays bounded at full strength.
- Rain uses whole, coarse cells at 320×400, 390×640, 640×320, 932×430, 1280×500, 1280×800 and 1920×1080. These are model viewports, not browser tests.
- Each column has stable positive speed. Every non-wrapping step moves downward. Float32 texture values retain the trajectory within 0.001 row in the tested time range, allowing equivalent offscreen wrap positions.
- At every tested wrap, the old tail is more than eight rows below the viewport and the new head more than eight rows above it. A visible trail cannot jump upward at reset.
- Resizing retains each column's seed, speed and tail; it changes the field extent. Combining the actual reduced-motion statue pose with rain timing produces the same complete composition at every sampled time.

The glyph renderer still consumes the museum-derived packed geometry, renders its lighting to an offscreen target and selects Space Mono atlas glyphs from that shading. No statue image or raw solid pass is composited beneath the glyphs in the production route. `?raw` is development-only. Background code uses wider cells and a descending head/tail envelope; the surface light band descends without displacing mesh geometry. Atlas sampling clamps within each glyph's half-texel boundary. The retained gold binary, shared statue model and original turn/hover tests remain unchanged.

Source review confirms immediate resource registration, one disposal path for GPU resources, observer/listener cleanup and failure fallback. Resize and draw errors hide the live canvas and expose the static glyph SVG. Page exit disposes a scene that finishes loading late. Reduced motion draws a fixed complete pose without a continuing animation frame; hidden documents and open reading panels suspend the loop, and resume resets the previous-frame timestamp. A directly loaded open panel is detected before scheduling starts. A resize may repaint once while a panel is open; it does not advance the simulation.

## Menu and return navigation

The menu keeps native anchor semantics, fixed accessible names and stable target positions while its decorative text resolves. Pointer hover and keyboard focus resolve a link immediately; system reduced motion and renderer failure resolve both labels. Resolution from scrambled symbols into fixed words occurs during seconds 8–11 of the introduction. Symbols are not announced by assistive technology.

The source supplies native modal containment, a persistent close control, internally scrolling content, Escape handling and hash routes for Shop, About and the existing tea previews. Before changing content it records the current content scroll and focused link; a return restores that link and only scrolls it if outside the content bounds. Closing restores the original scene link. Duplicate `popstate`/`hashchange` delivery is guarded by the current route. Panel-open events suspend rendering, including direct-hash entry. All menu listeners and generated symbol elements are removed on disposal.

These source observations alone do not establish target reachability. The attributed production pass below supplies measured bounds and executed journeys. Physical-device and remaining failure/performance limits are kept separate.

## Gold preservation and backup audit

The annotated tag `codex/gold-buddha-v1` dereferences to exactly `1c2bdd033217f39102500852e53f2f88812efd19`.

- `src/buddha-gold-scene.ts` and `src/buddha-gold.css` are byte-identical to their originals at that commit.
- `src/buddha-gold-page.ts` changes only its two imports to the saved gold CSS and scene.
- `buddha-gold.html` changes only its title and script path.
- Shared `src/buddha-model.ts` is byte-identical to that commit.
- Vite includes the independent gold HTML entry.

The ZIP `/Users/stevenadkins/Documents/ChatGPT/ShanDao ASCII concept/shandao-gold-buddha-v1-backup.zip` is 6,517,386 bytes. All **65 tracked files** at the preserved commit were compared byte-for-byte with ZIP entries: **zero missing, zero different**. SHA-256: `b5e51565ed28b47146089cb3f028dda6b0bc06bb0a6d26e78fc04400fcc52cfc`.

## Attributed primary browser evidence

The primary agent supplied these observed results for production bundle **`buddha-vGRbD987.js`** at **`http://127.0.0.1:4175`**. They are browser viewport emulation, not physical phone tests, and were not independently executed by this reviewer. Rectangles below are CSS pixels in `(x, y, width, height)` order. The primary checked bounds before activation and used native keyboard input and actual panel scrolling.

| Viewport | Observed journey and bounds |
| --- | --- |
| 1280×800 | From the koi landing, clicked the entry at `(440, 200, 400, 400)` to reach Matrix. Two native Tab presses focused Shop and immediately resolved its visible text; Return opened the panel with its title focused. Shop was `(168.4, 616, 124, 56)` and About `(987.59, 616, 124, 56)`. Opened the contained West Lake Longjing card; Back restored card focus; Escape closed the panel and returned focus to Shop. There were zero visible buttons on the closed scene. |
| 390×640 | Shop was `(53.2, 568, 112, 52)` and About `(224.8, 568, 112, 52)`. Scrolled the panel to `223`; Pu-erh card `(40, 383.77, 310, 125.8)` lay inside panel vertical bounds `119…627`. Opened its detail; Back restored both scroll `223` and card focus. Returned to the scene, then opened and closed About with correct focus return. |
| 320×400 | Menu rectangles were `(33.59, 338.60, 112, 49.40)` and `(174.40, 338.60, 112, 49.40)`; the primary visually observed the full figure above them. Native Return opened About. At panel scroll `440.5`, the “Visit the tea table” link `(40, 294.84, 162.8, 44)` was inside panel vertical bounds `105…391`. Clicked that link, then Escape returned focus to About. |
| 640×320 | Menu rectangles were `(46.4, 258.6, 112, 49.4)` and `(481.59, 258.6, 112, 49.4)`. Dialog `(20, 8, 600, 304)` contained its 44px close control. Opened and closed Shop, used the home link to return to the pond, then clicked the contained pond entry `(198.4, 38.4, 243.2, 243.2)` to return to Matrix. |

The primary reported zero page overflow at every size and observed scrolling confined to the reading panel. Scene elapsed time stayed exactly **0.213 seconds** before and after reading a detail and returning with Back, confirming the panel pause in that journey. The preserved `/buddha-gold.html` route loaded the gold rendering with `ready=true`, time advancing through `16.743`, its original description and home link.

For the final rain shader, a desktop development performance sample recorded **562 frames, 56.20fps, p95 32.5ms**. This sample preceded the final menu word-animation-only change; it is not a physical-device or sustained 60fps claim. A supplemental development sample at emulated **390×640** recorded **384 frames, 38.46fps, p95 50.6ms**. The gold preview was also loaded and animating in another in-app-browser tab during that sample, so it does not establish isolated phone-viewport performance. No 60fps phone claim is supported. Physical-device performance remains untested.

The development reduced-motion diagnostic held elapsed time `103.291`, yaw `−0.16`, rain strength `0.26`, and resolved names `SHOP`/`ABOUT`. This was a diagnostic override, not a native operating-system setting test. Diagnostic buttons were removed from the user-visible preview on request; temporary development QA remained separate.

The primary's supplemental forced-graphics-loss check observed canvas `ready=fallback`, canvas `hidden=true`, the fallback image loaded and `hidden=false`, and resolved `SHOP`/`ABOUT` labels. At 1280×800, fallback Shop remained contained at `(168.4, 616, 124, 56)`. Clicking it opened a readable panel with title focus; “Return to scene” closed it and restored Shop focus. The temporary QA tab was then closed.

Production direct entry at `/buddha.html#about` opened About with title focus. “Return to scene” closed it and focused About; browser Back reopened About; browser Forward closed it and restored About focus. The final production console had no errors or warnings, and the closed scene had zero visible buttons. The primary reports that the user preview is the clean production page; compact labels remain 18px desktop and 16px mobile. The application renderer did not change after bundle `buddha-vGRbD987.js`.

## Evidence limits

No independent browser, physical phone, Safari, screen reader, native operating-system reduced-motion setting or real hidden-tab transition was exercised by this reviewer. Source and pure tests cannot verify perceived green contrast, live shader compilation, menu visibility over the statue, touch ergonomics or GPU pacing. Gold browser evidence in `buddha-independent.md` is historical and must not be presented as Matrix validation. The fallback is a green-tinted static glyph statue; it does not reproduce animated rain. No exact film font/code reproduction is claimed.

The supplemental evidence completes the reported graphics-failure, direct-hash and Back/Forward journeys. Isolated phone-viewport performance was not established because another animated preview was present during sampling. The observed production journeys and development diagnostics above do not remove the independent-browser, physical-device, native reduced-motion or real hidden-tab limits.
