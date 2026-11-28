# Shandao — the koi pond

A separate full-screen Shandao landing page. Water, koi, lilies, flowers and ripples are rendered from Space Mono glyphs. The owner's original copper Dharma wheel and approved Round Block mark form the central entry. No music interface, audio capture, daylight artwork or river background.

- Six koi on compact screens, ten on desktop, with red/white, gold and black/gold/white body patterns.
- Continuous heading, bounded turning, coherent tail/fin motion and temporary attraction to a water tap.
- Three coordinated GPU glyph layers; fish are masked beneath the lily surfaces. A generated glyph SVG is the static fallback.
- The landing does not scroll. Enter the tea house opens a keyboard-accessible dialog with internally scrolling Shop tea, Tea guide, About and tea details.
- Pause and reduced motion, focus return, native history, responsive sizing and no audio/tracking.

`npm run dev -- --port 5175` starts development. `npm test` runs the model checks. `npm run build` runs TypeScript and the Vite production build. Development-only `?inspect` exposes timing and paused-pixel checks; it is removed from production.

The shop is a collection preview, not live inventory or checkout. Physical-device/Safari verification is outstanding. See `DESIGN.md`, `docs/research/brand-and-koi-reference.md` and `docs/qa/` for provenance and actual evidence. The separate river repository and original tea site remain untouched.
