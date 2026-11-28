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

## Hanzi rain and startup refinement — November 27, 2026

This narrow follow-up is reviewed against commit `4cb5b0d`. Scope: only the background falling characters become Chinese; the Buddha's Space Mono surface and SHOP/ABOUT implementation stay unchanged; the complete static fallback must not appear during normal formation startup. The user's later clarification preserves the entire menu, including its decorative symbols. The primary agent continues to own browser testing. Earlier Matrix browser results above describe the preceding version unless a follow-up result is explicitly identified here.

The initial refinement had two confirmed findings:

1. **Resolved in source:** the bounded 1600ms font race and `allSettled` rejection path permitted `makeRainAtlas()` to rasterize before the bundled Hanzi font was ready. The final renderer retains an initially blank atlas and paints/uploads only after the own-font readiness promise succeeds. Rejection leaves the decorative rain absent while the statue and navigation remain usable. Disposed/failed guards prevent late work; a successful late draw refresh does not reset elapsed time or formation. The existing bounded initial setup remains.
2. **Resolved in source and build ordering:** setting the still image `hidden` fixes the normal startup flash, but a JavaScript module download failure happens before the page's catch handler exists. `noscript` does not apply with JavaScript enabled. The primary added a capture-phase resource-error handler to reveal the still on module failure. A second inspection caught Vite hoisting the module above the initial body-end listener; the final handler is in the head **before** the generated module tag and defers element updates until `DOMContentLoaded` when necessary. The generated production HTML preserves this order. This early-failure ordering scenario was not reproduced in a browser by this reviewer.

Independent binary inspection of `public/fonts/NotoSansSC-Rain.ttf` used its actual table directory, format-4 `cmap`, `loca` and `glyf` data. The font is **14,736 bytes**, contains all **54 unique requested BMP Hanzi**, and has **zero missing mappings and zero empty requested outlines**. Units per em are 1000; the requested glyph outline extents are x `16…979`, y `−93…854`. This establishes actual glyph coverage, not browser rasterization quality. Font family metadata identifies Noto Sans SC Medium, and `NotoSansSC-OFL.txt` accompanies the font. SHA-256: `0d68df4031fd7f37d2be8be56880d98e396cbf2dfd73f51b7bf2d90f2a6c9461`.

Diff inspection confirms the Hanzi atlas is separate from the original Space Mono statue atlas. Its shader lookup clamps to each 32×32 cell's half-texel bounds and corrects the existing tall rain cell aspect so the Hanzi remain square with vertical spacing. The background rain alphabet contains only CJK ideographs. The Buddha surface shader, original atlas alphabet, geometry and camera are unchanged. Both `buddha-menu.ts` and `buddha-menu.css` were restored byte-for-byte to `4cb5b0d`, so menu labels, symbols, timing, focus behavior and dimensions are unchanged. The gold files, shared Buddha model, koi application files, packed geometry and static glyph asset also have no diff from that baseline.

Final narrow source checks passed: `npm test` **36/36**, `npx tsc --noEmit`, preserved-file diff checks and `git diff --check`. The actual inline handler extracted from generated `dist/buddha.html` was also executed in Node VM with controlled script-error/DOM-ready events: normal startup stays hidden; unrelated and classic-script errors do not reveal it; an early module failure waits for the DOM, then reveals the still and hides the canvas; a late module failure reveals immediately. This executes the shipped handler's control flow, but is not a browser network or CSS test. No unresolved confirmed source finding remains.

The primary supplied these **attributed follow-up browser observations**: desktop entry through the actual koi link captured `fallback.hidden=true` before renderer readiness and a black scene with logo/compact menu, followed by formation at `5.845` seconds and turning at `23.507`. Desktop bounds and keyboard Shop/About/Escape/focus checks passed. At emulated **390×640**, actual pond → entry again captured the hidden fallback before readiness; the first screenshot showed only the forming base glyphs. At `9.382` seconds the font state was ready and the primary observed coherent Hanzi rain. Menu targets remained `112×52` with 16px labels; Shop/close/About/Escape worked with focus restored and zero overflow. These are primary browser observations, not this reviewer's independent execution or physical-phone results.

The final generated renderer bundle inspected here is **`buddha-CPvzKgtT.js`**. The primary completed these supplemental checks through CUA using a temporary `ThreadingHTTPServer` on port **4181**, serving the unmodified production `dist` with `no-store` and selected response overrides. No test controls or failure flags were shipped. These results are attributed to the primary, not an independent browser execution by this reviewer.

| Fixture / viewport | Primary's observed result |
| --- | --- |
| Font delayed 10 seconds | At elapsed `2.491`, phase `forming`, `rainFont=loading`, and fallback hidden, the screenshot showed the partial base/torso. At elapsed `14.385`, phase `turning`, `rainFont=ready`, Hanzi rain was visible. Formation continued without resetting when the font arrived. |
| Geometry request returns 503 | Body entered fallback state, the canvas was hidden and the still was visible. SHOP opened its reading panel; Escape returned focus to SHOP. |
| Font request returns 503 | Canvas remained ready at elapsed `0.193`, phase `forming`, with `rainFont=unavailable` and the still hidden. The statue continued forming without background rain. |
| Module request returns 503 | The early head error handler revealed the still and hid the canvas. The original native SHOP link `/#shop` successfully navigated to the retained pond tea house. |
| Final normal desktop entry | At elapsed `0.080`, phase `forming`, the fallback remained hidden. At elapsed `13.150`, phase `turning`, Chinese rain was visible. No console errors or warnings were reported. |
| 320×400 and 640×320 | Menu bounds matched the baseline, with zero overflow. About/close and Shop/Escape were usable. |
| 390px phone viewport | Both links and return focus were checked successfully. This is browser emulation, not a physical phone. |

All pending fixture items for this narrow revision are closed. The no-JavaScript reveal remains supported by source/build inspection of the `noscript` override; a native JavaScript-disabled browser run was not included in these fixture results. The prior independent-browser, physical-device, native OS reduced-motion and real hidden-tab limitations still apply.
