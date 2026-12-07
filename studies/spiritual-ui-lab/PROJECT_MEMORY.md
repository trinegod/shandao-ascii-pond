# Project memory

Updated: December 6, 2026 (America/Phoenix).
User: trinegod. Wider project: 108 Yōkai. Working folder label: Spiritual UI Lab; final app title undecided.

## User-confirmed direction

- Research novel reusable UX/UI beyond flat interaction and preserve the GitHub research for Codex.
- Create a black-screen fluid-glass scene with text and a movable lens.
- Explore ASCII Buddha/head rendering and glass magnifying the head.
- Keep spiritual and holistic intention central.
- Prefer code-driven interaction; explain which parts require an asset versus code.
- Preserve the supplied jade Buddha design while giving it sculpted 3D-looking depth.
- Put a sleek, condensed rectangular SHANDAO wordmark directly under its own left eye: viewer right in a frontal view.
- Add some graffiti to the jade Buddha crown; the assistant selected STILL HERE for the concept.
- Make isolated sculpted head concepts from both additional references: the three-faced stone character and the single third-eye stone character.
- Latest correction: keep each result as close to the original artwork as possible. Preserve face, expression, hair and proportions; introduce depth through sculpting and light.
- The user responded positively to the generated sculptural direction. The original artwork remains the authority when a concept drifts.

## Assets now included

Three unchanged original raster references plus three generated transparent PNG concepts are in assets/. All are images, not meshes. The concepts show the SHANDAO mark under the correct eye. The jade Buddha also has the STILL HERE crown tag. The two stone heads retain their distinct forehead motifs; the three-faced character remains a joined three-face assembly.

Read ART_FIDELITY.md for exact preservation rules. See assets/ASSET_MANIFEST.json for paths, provenance and hashes and references/IMAGE_PROMPTS.md for the generation prompts. Original authorship/license beyond user-provided status has not been established.

## Lead prototype

Latest effect pairing and priority:
1. Original package priority (superseded by the latest opening-source correction below): open with the three-faced gray stone head and its round black forehead jewel, plus the movable magnifying/refractive glass. Default asset: assets/shandao-three-faced-concept.png.
2. Use the separate single third-eye head for an optional ASCII overlay. Asset: assets/shandao-third-eye-concept.png.
3. The user also explicitly wants the magnifier available on the third-eye head. ASCII and lens are independent toggles: ordinary image, ordinary image plus lens, ASCII blend, and ASCII blend plus lens must all be possible.
4. Keep the jade Buddha available as an additional source. It is not the opening demo. Glass-over-text is a supporting experiment after the two priority demos work.

The user's phrase "black forehead jewel one" is interpreted as the three-faced gray head following the two stone-head concepts; this exact selection was stated in chat. Keep switching sources easy.

Start image-based to retain the artwork while implementing the interaction. Support replacement by a future faithful GLB/glTF through a clean adapter. A code-generated mesh is possible but is not automatically an exact reconstruction. Do not replace the face with generic primitive geometry and call the requested likeness complete.

## Confirmed technical findings

- Inspected React Bits FluidGlass uses procedural WebGL2 glass shapes; no external lens model is required. It exposes text, image/video media and follow/drag/static interactions.
- Text and media are texture inputs. Arbitrary DOM children or another canvas are not automatically refracted.
- Canvas UI ASCII Object supports images and GLB/glTF. Image ASCII remains image-based.
- Real 3D head rendering plus lens composition should share a GPU source/render target. The lens must sample the same visible content.
- A browser can render an existing model without requiring the user to use Blender. Creating a detailed faithful model is separate asset work.

## Provisional choices

Black composition, ivory text/glyphs and clear glass; STILLNESS is editable scene copy. SHANDAO is the requested cheek wordmark, not an approved final app title. STILL HERE is editable graffiti for the jade Buddha only. Start with a still head and pointer/touch lens movement. Magnify the visible content by default; a smooth head revealed inside an ASCII exterior is optional. No audio, accounts, commerce or full dashboard is in this first study.

## Implemented prototype — December 6, 2026

Title selected for this study: **Still Form**. It is an independent study in the existing public `trinegod/shandao-ascii-pond` collection, under `studies/spiritual-ui-lab/`; the main koi/Matrix site and earlier scene renderers are not changed.

Latest user clarification supersedes the earlier generic playground layout:
- Latest explicit user correction: `/` opens the **jade Buddha with STILL HERE on its crown** and its movable magnifier. The mobile/iPhone experience is the priority. This supersedes the package’s three-face opening instruction. The three-faced head remains an additional selectable inspection source. No ASCII controls appear in either inspection scene.
- `/third-eye/` is a separate page that opens the single diamond-third-eye head in full ASCII, glass off. It has only a small **Menu** button during normal viewing. Sliders and navigation are inside that hidden menu.
- `/third-eye/?view=glass` is the clearly named **Inspect this mask** entry: the same diamond-third-eye head as a sculpted-looking PNG with glass on. **Third-eye ASCII** returns to its ASCII view. These are presets of the same preserved mask, not different faces. Third Eye supports independent ASCII/glass settings. Outside-glass dragging translates the flat head; inside-glass dragging moves the lens. This is pan, not rotation. The user asked about entirely gesture-only controls; the current provisional choice retains one small menu for discoverable, keyboard-accessible effect selection.
- The opening jade Buddha, three-faced head and text use pointer following or touch dragging for the lens. The original jade Buddha is the opening source; editable text is an optional supporting experiment.

The implementation is dependency-free HTML/CSS/ES modules, Canvas2D composition and an original WebGL2 glass shader. This smaller stack was selected for the standalone prototype; React/Vite in the package was a suggested default, not a required dependency. No reference effect package was installed or copied.

### Rendering and fidelity

`src/sources.js` loads the original transparent PNGs and supplies a contained source frame. `src/app.js` produces an aligned smooth frame and final image/ASCII blend. `src/renderer.js` samples that actual composite, with inverse magnification, radial refraction, slight dispersion and a subtle rim. The optional **Smooth inside glass** reveal explicitly samples the second smooth frame instead. It starts off. The glass is a screen-space optical shader, not a physical mesh or CSS blur.

All six package image files retain their manifest SHA-256 hashes. Three faces, hair, expressions, jewel/third eye and viewer-right SHANDAO lettering remain in their supplied positions. No head was regenerated, recut, repainted or redesigned. Original transparent edges were inspected on black, including under magnification. Full-ASCII mode approximates the artwork; tiny cheek lettering is not guaranteed legible at phone glyph resolution. Image mode is the fidelity reference.

No mesh, rig, depth map or faithful side/back reconstruction exists. The source boundary can later accept a model renderer's canvas. Direct GPU render-target sharing would need a further texture adapter; it is not claimed to work already.

### Files and operation

- `index.html`, `style.css`, `src/{model,sources,renderer,app}.js` implement the scenes.
- `scripts/build.mjs` emits the main page and a separate `dist/third-eye/index.html` entry with the correct default image and base URL.
- `library/` is a separate naturally scrolling showcase linking all 13 preserved directions, with honest landing/loading/interaction concept labels.
- `tests/model.test.mjs` checks framing, pixel limits, real lens sampling coordinates, independent mode endpoints, bounded pan and all six source hashes.
- `README.md` contains exact local commands, interaction instructions, provenance and limits.
- `docs/qa/primary.md` and `docs/qa/independent.md` record actual browser review and remaining limits.

Run `npm run check`, `npm test`, `npm run build`, then `python3 -m http.server 5202 --bind 127.0.0.1 --directory dist`. Open `http://127.0.0.1:5202/` or `/third-eye/` on the serving computer. The public phone URL is recorded in README and deployment notes after publication.

### Verification and fixes

Six model/asset tests and syntax checks pass. Browser checks cover visible magnification of facial detail and ASCII, separate head/lens drags, resized desktop/phone/short layouts, menu scrolling, keyboard focus, pause/reset, source navigation and static fallback. Independent review identified stale gesture state on source changes/reset and misleading fallback drag text; both were corrected. See QA files for final route checks and test environment.

Rendering sleeps when the lens settles or the page is hidden; texture uploads happen on composition/layout changes, not every lens-only frame. Pixel work is capped at 1.8 million / 1.75 DPR. Reduced motion removes interpolation. Static fallback keeps original artwork available without WebGL2. No audio, accounts, telemetry, purchases or personal-data collection was added.

### Next concrete step

Review the published opening jade-Buddha inspection demo and the separately linked Third Eye ASCII / Inspect this mask entries. Only add further effects after choosing the direction. A faithful rotatable GLB remains separate asset work requiring front-view comparison with originals. Physical iPhone/Safari QA remains outstanding; do not represent desktop viewport emulation as a physical-device test.

## Publication result

The prototype is published publicly; see [DEPLOYMENT.md](DEPLOYMENT.md) for the exact verified URLs and hosted source commit. The live mobile-sized entry journeys passed after publication. Original artwork hashes remain intact. This study is backed up with the other scenes in the public `trinegod/shandao-ascii-pond` repository.


## December 6, 2026 — touch containment and Third Eye perspective

User reported the whole screen following a downward lens drag, then requested the earlier ASCII reference's ability to move/flatten the head. The supplied 6.36-second iPhone recording was decoded locally with AVFoundation. Frames show the native ChatGPT close/share controls descending with the website; this proves native sheet movement is present, not a DOM scroll diagnosis.

Implemented scene-only `touch-action:none` and non-passive cancelable touchmove prevention, fixed the scene document and contained overscroll. No document-wide touchmove cancellation; settings and the independently styled library still scroll. Physical-device retest remains required: web CSS cannot guarantee suppressing the host app's own gesture recognizer.

Canvas UI's official ASCII Object reference documents drag-to-orbit, with OrbitControls and pan disabled. Our original implementation now provides bounded perspective tilt of the unchanged third-eye PNG: one finger outside the glass tilts (up/down can flatten the perspective), two fingers translate, inside-glass drag moves only the lens. It does not reconstruct side/back anatomy. Tilt happens before ASCII and glass composition. No external runtime code or dependencies were adopted. Menu stays the only visible control in Third Eye; keyboard equivalents and Reset remain available.

New files: `src/gestures.js`, `src/plane.js`, `tests/gestures.test.mjs`. Pointer transitions, cancellation, paused lens, multiple contacts and unchanged art hashes are covered by 12 automated tests. Composition coalesces to animation frames. Independent review caught auxiliary WebGL failure potentially freezing the render loop; it now uses the original-art fallback and clears the frame token before composition. Plane context loss is also detected.

Primary browser tested 390×844 entry→Buddha lens down→Third eye tilt→glass over tilted ASCII→keyboard pan/home→Menu manual scroll→Reset→Escape focus→Back to Buddha. These were mouse/keyboard in phone-size emulation, not genuine touch or physical iPhone tests. See QA notes for independent short-screen checks and outstanding native-host verification.

Reference: https://canvasui.dev/docs/components/ascii-object — interaction studied, implementation not copied.
