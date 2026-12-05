# Shandao — Fire Aura & Dissolution

Two separate full-screen ASCII studies based on the images supplied by Steven. The fire figure is at `/`; the dissolving woman is at `/dissolve.html`. They share a small glyph renderer, but have independent compositions, masks and motion. Neither is connected to the existing koi/Buddha site or other studies.

These are standalone portfolio motion studies. The current branding interprets Steven's selected mood boards: **20 / Split Phase** on the fire figure's chest, and **14 / Vanishing Point + 18 / Isometric Gate** beside the woman's lower-right hand. The perspective mark uses jade-green faces and shading to sit with the portrait's pale silver-green glyphs. The other Shandao scenes remain independent.

The source JPG is processed offscreen into a luminance field. Only fresh glyphs are drawn to the visible scene. Fire rises around a protected silhouette; the portrait preserves facial/hand anchors while mixed Chinese and ASCII streams dissolve and reform on selected edges. The local CJK font covers all 54 decorative Hanzi used. A full motion cycle is 16 seconds, with separate discrete character substitutions.

On Fire Aura, tap or press Enter to strengthen the fire for 2.6 seconds; a 2.8-second cooldown prevents stacking. Space pauses/resumes for inspection. On Dissolution, tap or press Enter/Space to pause/resume. Holds, drags and multiple pointers do not activate either scene. System reduced motion, or `?motion=still`, provides a still composition. There is no scrolling, audio, tracking or commerce UI. Both pages require WebGL 2; a graphics failure produces a readable recovery message.

## How the marks are made

`brand-marks.js` contains vector paths, not cropped board images. The Latin lettering is newly drawn geometric lettering. The woman's 山道 contours come from the bundled OFL Noto Sans SC font and share one projected plane with SHANDAO. This is an interpretation of the supplied styling, not an exact recovered source font. SVG keeps the logos crisp while the portraits remain entirely glyph-rendered.

`brand-motion.js` uses the scene clock: the upper fire half slides/fades from the left, the lower half from the right, then a single O-end gleam finishes the opening. It does not replay with the background's 16-second loop. The aura and mark share pause/reduced-motion behavior. `burst.js` controls the smoothly rising, non-stacking tap response; the existing figure/eye/chest mask confines the shader changes to the aura.

The mood-board JPGs in `references/` document selected directions and are not displayed by the runtime. Style 22 / Raster Rush remains an unused fallback. See [QA-BRANDING-PRIMARY.md](QA-BRANDING-PRIMARY.md) and [QA-BRANDING-INDEPENDENT.md](QA-BRANDING-INDEPENDENT.md) for the reviewed revision and remaining device-testing limits.

## Run locally

Use Node 20 or later. From this directory, run `npm ci`, `npm test` and `npm run build`. Serve `preview/`, for example `python3 -m http.server 5198 --directory preview`. Open `http://localhost:5198/` or `http://localhost:5198/dissolve.html`.

The build embeds scripts, sampling images, fonts and OFL notices in each HTML page. No runtime network dependency is required. esbuild is a development dependency only; the renderer is original WebGL 2 code with two draw calls per frame. Motion fields run at glyph resolution, display DPR is capped at 2 and painting is capped at 30 fps. These budgets are not physical-phone performance measurements.

The JPGs are user-supplied reference artwork, not claimed as original Shandao art or independently licensed stock. See [DESIGN.md](DESIGN.md), the font source/license files and QA notes for provenance, verification and remaining limits. Non-ASCII video references are saved in the surrounding workspace for later work and are not used by this runtime.
