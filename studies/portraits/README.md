# Shandao — Fire Aura & Dissolution

[Open Fire Aura](https://shandao-fire-and-dissolution.thescale.chatgpt.site/) · [Open Dissolution](https://shandao-fire-and-dissolution.thescale.chatgpt.site/dissolve) · Public, no sign-in required.

Two separate full-screen ASCII studies based on the images supplied by Steven. The fire figure is at `/`; the dissolving woman is at `/dissolve.html`. They share a small glyph renderer, but have independent compositions, masks and motion. Neither is connected to the existing koi/Buddha site or other studies.

These are motion/composition drafts. **Final logo, typography and visual identity await Steven's new mood boards and logo.** Current SHANDAO lettering only establishes the requested placement: chest center on the figure, lower right on the portrait.

The source JPG is processed offscreen into a luminance field. Only fresh glyphs are drawn to the visible scene. Fire rises around a protected silhouette; the portrait preserves facial/hand anchors while mixed Chinese and ASCII streams dissolve and reform on selected edges. The local CJK font covers all 54 decorative Hanzi used. A full motion cycle is 16 seconds, with separate discrete character substitutions.

Tap or press Enter/Space on the focused scene to pause/resume for inspection. Holds, drags and multiple pointers do not toggle it. System reduced motion, or `?motion=still`, provides a still composition. There is no scrolling, audio, tracking or commerce UI. Both pages require WebGL 2; a graphics failure produces a readable recovery message.

## Portfolio focus

A creative coding study in preserving recognizable portrait structure while animating the material that draws it. The implementation combines source-image luminance processing, hand-authored semantic masks, a two-pass WebGL glyph renderer, locally served Hanzi/ASCII atlases and bounded looping motion. Responsive containment preserves the original composition at narrow and short viewport sizes. Keyboard/tap inspection, reduced motion, resource cleanup and an independent native-browser review support the visual work.

The source artwork was supplied as a reference; the project demonstrates its procedural glyph treatment and animation, not original portrait illustration or a reconstructed 3D model. Seven focused tests and the browser evidence are documented in the QA notes. Physical-phone performance remains unmeasured.

## Run locally

Use Node 20 or later. From the repository root, run `cd studies/portraits`, then `npm ci`, `npm test` and `npm run build`. Serve `preview/`, for example `python3 -m http.server 5198 --directory preview`. Open `http://localhost:5198/` or `http://localhost:5198/dissolve.html`.

The build embeds scripts, sampling images, fonts and OFL notices in each HTML page. No runtime network dependency is required. esbuild is a development dependency only; the renderer is original WebGL 2 code with two draw calls per frame. Motion fields run at glyph resolution, display DPR is capped at 2 and painting is capped at 30 fps. These budgets are not physical-phone performance measurements.

The JPGs are user-supplied reference artwork, not claimed as original Shandao art or independently licensed stock. See [DESIGN.md](DESIGN.md), the font source/license files and QA notes for provenance, verification and remaining limits. Non-ASCII video references are saved in the surrounding workspace for later work and are not used by this runtime.
