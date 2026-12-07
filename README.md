# Shandao — UI & Motion Studies

A public collection of independent interface and motion prototypes: ASCII environments, refractive glass, identity reveals, folding geometry and interactive scenes.

**[Open the study library](https://shandao-still-form.thescale.chatgpt.site/library/)** · **[Inspect the new head](https://shandao-still-form.thescale.chatgpt.site/)** · **[Explore Third Eye ASCII](https://shandao-still-form.thescale.chatgpt.site/third-eye/)**

Each study has a named entry, a clear open action and preserved source. Concept labels describe possible landing, loading or identity uses; these are not functioning authentication or commerce flows. See [the complete index](STUDIES.md) and [machine-readable catalog](studies/catalog.json). The existing koi/Buddha site's source remains at the root. New studies are isolated under `studies/` and do not alter its production routes.

[Still Form](studies/spiritual-ui-lab/README.md) preserves the supplied portraits, samples the actual image/ASCII composite through glass, supports mouse/touch-oriented input, and documents its tests, fallback behavior and physical-device limits.

## Original koi and Buddha project


[Live website](https://shandao-living-koi-pond.thescale.chatgpt.site) · [Approved v1.0.0 release and complete backup](https://github.com/trinegod/shandao-ascii-pond/releases/tag/v1.0.0)

[Open the complete study library](STUDIES.md) for the preserved Moon & Lotus, Night Drive, Black Rose, Fire Aura, Dissolution, Folded Path and Buddha Core directions, with their live links and separate source folders.

The full-screen koi landing remains the entrance. Water, koi, lilies, flowers and ripples are rendered from Space Mono glyphs. The original spinning copper Dharma wheel encloses the stationary Round Block mark; eight flames orbit while staying upright. Selecting that central emblem opens a separate black page at `/buddha.html` with a seated Buddha rendered in green ASCII. Both pages fill the viewport without document scrolling.

- The koi scene retains six fish on compact screens and ten on desktop, with red/white, gold and black/gold/white markings, articulated fins/tails, pointer ripples and gentle responses from nearby fish and outer lilies.
- The Buddha forms over approximately six seconds, makes one slow turn that completes at 24 seconds, then holds its orientation with a gentle hover and restrained glyph shimmer. It does not keep spinning indefinitely.
- The statue's visible surface comes from glyphs sampled from actual 3D geometry and lighting, not an image with an ASCII overlay. Space Mono Bold is used in the animated glyph atlas.
- Descending Matrix-green Chinese characters fade in after the Buddha forms; a soft green radiance stays behind the sculpture. The original SHOP and ABOUT code effects, sizes and positions are unchanged. They resolve into stable links and open readable native panels within the scene, with a tea-style preview, keyboard focus, Escape, browser history and return to the scene. The upper-left Shandao mark returns to the koi pond.
- The statue and rain pause while a reading panel is open. System reduced motion shows fixed code and immediately readable navigation.
- System reduced motion shows the complete resting statue without its formation, turn or hover. Hidden documents suspend rendering. A green-tinted glyph SVG from the same mesh provides a still fallback when graphics are unavailable; the native home link remains usable.

The supplied reel's exact mesh and source code were not located. The implementation uses a **CC0 scan of “Seated Buddha, date unknown” from the Minneapolis Institute of Art**, sourced from its public archive. It is a detailed licensed alternative, not a claim of exact identity with the reel. Geometry provenance, verification and conversion details are recorded in [the source note](docs/research/buddha-model-source.md). `node scripts/bake-buddha.mjs` regenerates the compact geometry and still glyph SVG from the preserved source; use `--dry-run` to validate without writing outputs.

`npm run dev -- --port 5175` starts development. `npm test` runs the model checks. `npm run build` runs TypeScript and the Vite multipage production build. Development-only `/buddha.html?inspect` exposes formation, resting-state, reduced-motion, pacing and graphics-loss diagnostics. Development-only `?raw` displays source geometry for inspection. These tools are not available in production.

The waterfall is a historical direction: its source and research remain in the repository, while `/waterfall.html` redirects to the Buddha page. Existing `/#shop`, guide and about preview routes are retained separately; they are tea-style examples, not live inventory or checkout. No audio, tracking, daylight artwork or river background is introduced. The separate river repository and original tea site remain untouched.

See `DESIGN.md` and `docs/qa/` for the active brief and actual verification evidence. Physical iPhone/Safari testing remains outstanding. This README describes the implementation, not a live deployment status.

## Standalone studies

[Night Drive](studies/night-drive/README.md) is a separate working ASCII concept: a detailed car, wet road, moonlit city and mountains, interactive twin exhausts and cloud-sourced lightning. Its source, tests, licenses and self-contained preview are preserved under `studies/night-drive/`. It has its own build instructions and is not connected to the koi/Buddha website's navigation, routes or production build.

[The Black Rose](studies/black-rose/README.md) is another independent study: a small seated skeleton, one dark rose and a silver spotlight, all rendered from living glyphs. It includes a soft tap response, a small alternate Shandao wordmark, source, tests, review notes and a self-contained preview. It is not linked into the main website.

## Portrait motion studies

[Fire Aura and Dissolution](studies/portraits/README.md) are separate, reference-led full-screen studies: a figure with a rising ASCII aura and an anchored woman’s portrait with falling Hanzi/ASCII. Their source images, authored masks, renderer and self-contained pages are preserved under `studies/portraits/`. **Selected branding:** Synchronized Split Phase with a traveling shine on the fire figure; a smaller softened-jade Forward Lean mark positioned nearer the portrait. Glyph rendering preserves the original black fire silhouette and eyes, full-width orange/gold fire and continuous green melt around the woman’s forehead and chin. Fire now has a clean black chest beneath a smaller mark with recurring shine; tap/Enter strengthens the masked aura and Space pauses. Both studies remain open for visual refinement. These drafts are not connected to the main site's routes, navigation or production build.

## Gold backup

The approved gold version is preserved at `/buddha-gold.html`, without a visible theme switch. Its renderer/CSS are byte-identical to commit `1c2bdd033217f39102500852e53f2f88812efd19`; the page imports point to the preserved files. Git tag `codex/gold-buddha-v1` retains the complete original source. A full source ZIP also sits beside this checkout as `shandao-gold-buddha-v1-backup.zip`. The static model and original SVG remain unchanged.

The Buddha and menus keep the project's original Space Mono ASCII symbols. The background rain uses 54 Hanzi from a self-hosted 14.7KB Noto Sans SC subset; source and OFL license are in `public/fonts/`. A delayed font uploads the Chinese atlas when ready without restarting the scene. A failed font omits background rain while the Buddha and navigation remain available. Startup hides the completed still from the first HTML paint; only actual loading/rendering failure or no JavaScript exposes it. The earlier Latin-rain Matrix revision is preserved at commit `4cb5b0dbdbac11766e69928c036760544df9201d`, tagged `codex/matrix-latin-v1`.

No new effect package was added. Shared UI guidance informed the stable controls, source backup, reading-panel separation and independent journey review; see `docs/qa/matrix-primary.md` and `matrix-independent.md` for current evidence.

## Folded Path

[Folded Path](studies/folded-path/README.md) is a separate non-ASCII WebGL study: full-screen recursive chambers, warm amber/orange edges and a muted champagne unfolding 山道 mark, branching electrical arcs and vibrant amber light. Its procedural geometry, shaders, responsive camera, location-aware tap lightning, tests, research and portable preview are preserved under `studies/folded-path/`. It does not alter the main site or other studies. [Open the live study](https://shandao-folded-path.thescale.chatgpt.site/).

The Folded Path [logo color study](https://shandao-folded-path.thescale.chatgpt.site/color-study) compares white, warm silver and muted champagne on identical still scenes. Muted champagne is now selected for the main experience. Motion stays continuous during taps; nearby electrical strikes reflect on the lettering.
