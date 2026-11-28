# Shandao — the koi pond and golden Buddha

The full-screen koi landing remains the entrance. Water, koi, lilies, flowers and ripples are rendered from Space Mono glyphs. The original spinning copper Dharma wheel encloses the stationary Round Block mark; eight flames orbit while staying upright. Selecting that central emblem opens a separate black page at `/buddha.html` with a seated Buddha rendered in gold ASCII. Both pages fill the viewport without document scrolling.

- The koi scene retains six fish on compact screens and ten on desktop, with red/white, gold and black/gold/white markings, articulated fins/tails, pointer ripples and gentle responses from nearby fish and outer lilies.
- The Buddha forms over approximately six seconds, makes one slow turn that completes at 24 seconds, then holds its orientation with a gentle hover and restrained glyph shimmer. It does not keep spinning indefinitely.
- The statue's visible surface comes from glyphs sampled from actual 3D geometry and lighting, not an image with an ASCII overlay. Space Mono Bold is used in the animated glyph atlas.
- The Buddha page has only the upper-left Shandao home link as visible navigation. It returns to the koi pond. There are no tea choices or shop controls on this scene.
- System reduced motion shows the complete resting statue without its formation, turn or hover. Hidden documents suspend rendering. A generated glyph SVG from the same mesh provides a still fallback when graphics are unavailable; the native home link remains usable.

The supplied reel's exact mesh and source code were not located. The implementation uses a **CC0 scan of “Seated Buddha, date unknown” from the Minneapolis Institute of Art**, sourced from its public archive. It is a detailed licensed alternative, not a claim of exact identity with the reel. Geometry provenance, verification and conversion details are recorded in [the source note](docs/research/buddha-model-source.md). `node scripts/bake-buddha.mjs` regenerates the compact geometry and still glyph SVG from the preserved source; use `--dry-run` to validate without writing outputs.

`npm run dev -- --port 5175` starts development. `npm test` runs the model checks. `npm run build` runs TypeScript and the Vite multipage production build. Development-only `/buddha.html?inspect` exposes formation, resting-state, reduced-motion, pacing and graphics-loss diagnostics. Development-only `?raw` displays source geometry for inspection. These tools are not available in production.

The waterfall is a historical direction: its source and research remain in the repository, while `/waterfall.html` redirects to the Buddha page. Existing `/#shop`, guide and about preview routes are retained separately; they are tea-style examples, not live inventory or checkout. No audio, tracking, daylight artwork or river background is introduced. The separate river repository and original tea site remain untouched.

See `DESIGN.md` and `docs/qa/` for the active brief and actual verification evidence. Physical iPhone/Safari testing remains outstanding. This README describes the implementation, not a live deployment status.
