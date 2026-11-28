# Shandao — the koi pond

A separate full-screen Shandao landing page. Water, koi, lilies, flowers and ripples are rendered from Space Mono glyphs. The original spinning copper Dharma wheel encloses the stationary Round Block mark; eight flames orbit while staying upright. The entire central emblem is the tea-house entry. No music interface, audio capture, daylight artwork or river background.

- Six koi on compact screens, ten on desktop, with red/white, gold and black/gold/white body patterns.
- Continuous heading, bounded turning, coherent tail/fin motion and temporary attraction to a water tap.
- Three coordinated GPU glyph layers; fish are masked beneath the lily surfaces. A generated glyph SVG is the static fallback.
- The landing does not scroll. Selecting the Shandao emblem opens the separate `/waterfall.html` garden: a fixed perspective camera, animated ASCII cascade, foliage and pool, with a home logo. Tea choices are intentionally removed while the background is refined. Existing `#shop`/guide/about preview URLs remain available.
- Continuous visible animation with system reduced-motion support, focus return, native history and responsive sizing. No visible landing labels, motion controls, audio or tracking. Desktop hover creates soft ripples and gently responds through nearby fish and outer lilies.

`npm run dev -- --port 5175` starts development. `npm test` runs the model checks. `npm run build` runs TypeScript and the Vite production build. Development-only `?inspect` exposes timing and paused-pixel checks; it is removed from production.

The shop is a collection preview, not live inventory or checkout. Physical-device/Safari verification is outstanding. See `DESIGN.md`, `docs/research/brand-and-koi-reference.md` and `docs/qa/` for provenance and actual evidence. The separate river repository and original tea site remain untouched.

Waterfall implementation sources and limits are in `docs/research/waterfall-rendering.md`. The renderer uses the existing Three dependency, authored geometry and a glyph-only GPU output pass. `node --experimental-strip-types scripts/waterfall-fallback.ts` regenerates the static glyph SVG from the same scene geometry; it approximates GPU lighting. Development-only `/waterfall.html?inspect` provides pacing, stable-scenery and graphics-loss checks. These controls are omitted from the production build. Development-only `?raw` shows source geometry before ASCII conversion; it cannot be enabled in production. The camera intentionally crops the upstream crest and preserves the lower receiving ledges and pool.
