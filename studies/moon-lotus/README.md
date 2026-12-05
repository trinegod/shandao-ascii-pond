# Shandao — Moon & Lotus

Preserved independent concept study. Does not modify or deploy the current koi/Buddha website.

`Shandao-Moon-Lotus-Study.html` is a standalone copy with its fonts, logo and renderer embedded (about 824KB). Its browser rendering was verified over local HTTP; direct file opening was unavailable to the browser automation tool. Desktop and phone screenshots are in `evidence/`. See `QA-PRIMARY.md` and `QA-INDEPENDENT.md` for observed checks and limits.

Run from this folder:

```sh
python3 -m http.server 5190 --bind 127.0.0.1
```

Open http://127.0.0.1:5190. Move the pointer or tap the water to send a ripple. System reduced motion shows a still composition. There is no shop/navigation because this is an artwork study.

The scene uses original procedural lunar relief, 29 curved lotus petals, seven dark sepals, perspective wave fields, shared reflection distortion, an ASCII atlas, an independently assembled brand mark and two faint submerged fish. No source photo or solid object rendering is displayed behind the glyphs. Lunar markings are illustrative, not an astronomical map. Reflections are coordinated artistic screen-space reflections, not ray tracing. Rain is intentionally deferred.

This standalone folder vendors the already installed Three.js 0.186.1 (MIT, `vendor/THREE-LICENSE.txt`) and the site's existing Space Mono font (OFL, `assets/OFL.txt`). Brand artwork is the user's existing Shandao mark. The artwork makes no runtime remote requests and uses no analytics. This source snapshot does not alter the main site or the separate hosted preview.

Prototype-only diagnostic API: `window.moonLotusStudy.stats()`, `.replay()`, `.setStill(seconds)`, `.resume()`. These are for local verification, not visible product controls.

`?motion=still` exercises the same still-rendering path as the OS reduced-motion preference. Rebuild the standalone file with `node package-preview.mjs`; this packager reuses esbuild installed at the repository root. The generated HTML itself has no dependency on that project.

## Preservation record

Archived on 2026-12-05. [Hosted study](https://shandao-moon-lotus-study.thescale.chatgpt.site) has custom/owner-preview access as verified through Sites metadata; the source and standalone artifact are publicly backed up here. The original local design and QA notes remain historical records. No artwork changes were made for this archive.
