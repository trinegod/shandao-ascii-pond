# Shandao — Fire Aura & Dissolution

Two separate full-screen ASCII studies based on the images supplied by Steven. The fire figure is at `/`; the dissolving woman is at `/dissolve.html`. They share a small glyph renderer, but have independent compositions, masks and motion. Neither is connected to the existing koi/Buddha site or other studies.

These are standalone portfolio motion studies. The current branding interprets Steven's selected mood boards: **20 / Split Phase** on the fire figure's chest, and **13 / Forward Lean** beside the woman's lower-right hand. The smaller Forward Lean mark uses pale green lettering, with Latin above larger 山道 on a shared forward-slanted plane. The other Shandao scenes remain independent.

The source JPG is processed offscreen into a luminance field. Only fresh glyphs are drawn to the visible scene. Orange/gold fire rises around a protected silhouette and fills the surrounding viewport. The original black silhouette and eye anchors are restored; the rejected authored face and mouth are removed. The brighter green portrait preserves facial/hand anchors while mixed Chinese and ASCII streams continuously melt downward around the forehead, jaw and chin. The local CJK font covers all 54 decorative Hanzi used. A full motion cycle is 16 seconds, with separate discrete character substitutions.

On Fire Aura, tap or press Enter to strengthen the fire for 2.6 seconds; a 2.8-second cooldown prevents stacking. Space pauses/resumes for inspection. On Dissolution, tap or press Enter/Space to pause/resume. Holds, drags and multiple pointers do not activate either scene. System reduced motion, or `?motion=still`, provides a still composition. There is no scrolling, audio, tracking or commerce UI. Both pages require WebGL 2; a graphics failure produces a readable recovery message.

## How the marks are made

`brand-marks.js` and `brand-direction-assets.js` contain vector paths, not cropped board images. The Latin lettering is newly drawn geometric lettering. The woman's 山道 contours come from the bundled OFL Noto Sans SC font and share one forward-slanted plane with SHANDAO. This is an interpretation of the supplied styling, not an exact recovered source font. SVG keeps the logos crisp while the portraits remain entirely glyph-rendered.

`brand-motion.js` uses the scene clock: the fire halves slide/fade from opposite sides with matching timing, a narrow shine sweeps across the letter outlines, and a single O-end gleam finishes the opening. It does not replay with the background's 16-second loop. The aura and mark share pause/reduced-motion behavior. `burst.js` controls the smoothly rising, non-stacking tap response; the existing figure/eye/chest mask confines the shader changes to the aura.

The mood-board JPGs in `references/` document selected directions and are not displayed by the runtime. Style 22 / Raster Rush remains an unused fallback. See [QA-FORWARD-PRIMARY.md](QA-FORWARD-PRIMARY.md) and [QA-FORWARD-INDEPENDENT.md](QA-FORWARD-INDEPENDENT.md) for this refinement, with earlier branding evidence retained. The denser grid gives about73% more glyph samples on a390×844 screen; detail is organized by the reference luminance and flow masks.

## Run locally

Use Node 20 or later. From this directory, run `npm ci`, `npm test` and `npm run build`. Serve `dist/`, for example `python3 -m http.server 5198 --directory dist`. Open `http://localhost:5198/` or `http://localhost:5198/dissolve.html`.

The build embeds scripts, sampling images, fonts and OFL notices in each HTML page. No runtime network dependency is required. esbuild is a development dependency only; the renderer is original WebGL 2 code with two draw calls per frame. Motion fields run at glyph resolution, display DPR is capped at 2 and painting is capped at 30 fps. These budgets are not physical-phone performance measurements.

The JPGs are user-supplied reference artwork, not claimed as original Shandao art or independently licensed stock. See [DESIGN.md](DESIGN.md), the font source/license files and QA notes for provenance, verification and remaining limits. The two later non-ASCII videos have now been inspected from decoded frames: a perspective wireframe tunnel and an isometric panel-stack assembly. Both can be rebuilt as browser loops; the selected traveling tunnel is now a separate Folded Path study. The recordings and analysis remain in the surrounding workspace and are not used by this runtime.

## Current refinement

Dissolution's same-size Forward Lean mark now sits slightly inward and higher, in a softened desaturated jade. Fire's sampled white shirt texture has been removed, its chest stays black, and its smaller centered logo receives a recurring outline sweep and O-end gleam. Flames are modestly brighter. The shine pauses with the scene and is absent in still mode. See the latest [primary](QA-LUSTRE-PRIMARY.md) and [independent](QA-LUSTRE-INDEPENDENT.md) review notes.
