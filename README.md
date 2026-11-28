# Shandao — the koi pond and Matrix Buddha

The full-screen koi landing remains the entrance. Water, koi, lilies, flowers and ripples are rendered from Space Mono glyphs. The original spinning copper Dharma wheel encloses the stationary Round Block mark; eight flames orbit while staying upright. Selecting that central emblem opens a separate black page at `/buddha.html` with a seated Buddha rendered in green ASCII. Both pages fill the viewport without document scrolling.

- The koi scene retains six fish on compact screens and ten on desktop, with red/white, gold and black/gold/white markings, articulated fins/tails, pointer ripples and gentle responses from nearby fish and outer lilies.
- The Buddha forms over approximately six seconds, makes one slow turn that completes at 24 seconds, then holds its orientation with a gentle hover and restrained glyph shimmer. It does not keep spinning indefinitely.
- The statue's visible surface comes from glyphs sampled from actual 3D geometry and lighting, not an image with an ASCII overlay. Space Mono Bold is used in the animated glyph atlas.
- Descending Matrix-green code fades in after the Buddha forms; a soft green radiance stays behind the sculpture. SHOP and ABOUT resolve from code into stable links. They open readable native panels within the scene, with a tea-style preview, keyboard focus, Escape, browser history and return to the scene. The upper-left Shandao mark returns to the koi pond.
- The statue and rain pause while a reading panel is open. System reduced motion shows fixed code and immediately readable navigation.
- System reduced motion shows the complete resting statue without its formation, turn or hover. Hidden documents suspend rendering. A green-tinted glyph SVG from the same mesh provides a still fallback when graphics are unavailable; the native home link remains usable.

The supplied reel's exact mesh and source code were not located. The implementation uses a **CC0 scan of “Seated Buddha, date unknown” from the Minneapolis Institute of Art**, sourced from its public archive. It is a detailed licensed alternative, not a claim of exact identity with the reel. Geometry provenance, verification and conversion details are recorded in [the source note](docs/research/buddha-model-source.md). `node scripts/bake-buddha.mjs` regenerates the compact geometry and still glyph SVG from the preserved source; use `--dry-run` to validate without writing outputs.

`npm run dev -- --port 5175` starts development. `npm test` runs the model checks. `npm run build` runs TypeScript and the Vite multipage production build. Development-only `/buddha.html?inspect` exposes formation, resting-state, reduced-motion, pacing and graphics-loss diagnostics. Development-only `?raw` displays source geometry for inspection. These tools are not available in production.

The waterfall is a historical direction: its source and research remain in the repository, while `/waterfall.html` redirects to the Buddha page. Existing `/#shop`, guide and about preview routes are retained separately; they are tea-style examples, not live inventory or checkout. No audio, tracking, daylight artwork or river background is introduced. The separate river repository and original tea site remain untouched.

See `DESIGN.md` and `docs/qa/` for the active brief and actual verification evidence. Physical iPhone/Safari testing remains outstanding. This README describes the implementation, not a live deployment status.

## Gold backup

The approved gold version is preserved at `/buddha-gold.html`, without a visible theme switch. Its renderer/CSS are byte-identical to commit `1c2bdd033217f39102500852e53f2f88812efd19`; the page imports point to the preserved files. Git tag `codex/gold-buddha-v1` retains the complete original source. A full source ZIP also sits beside this checkout as `shandao-gold-buddha-v1-backup.zip`. The static model and original SVG remain unchanged.

The Matrix experiment uses the project's Space Mono ASCII symbols, digits and Latin code characters, not a claim of the film's exact custom glyph font. No new effect package was added. Shared UI guidance informed the stable controls, source backup, reading-panel separation and independent journey review; see `docs/qa/matrix-primary.md` and `matrix-independent.md` for current evidence.
