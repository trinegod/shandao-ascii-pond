# Shandao — The Black Rose

[Private animated preview](https://shandao-black-rose-study.thescale.chatgpt.site) · Requires the owning ChatGPT account.

An independent, full-screen ASCII study: a small bowed skeleton sits beside a single black rose under a silver spotlight. It is kept separate from the koi pond, Matrix Buddha, lotus and Night Drive concepts.

The visible scene is rendered from Space Mono glyphs sampled from original procedural 3D geometry, lighting and shadows. There is no illustration behind the characters. The bone model, layered petals, ground, light shaft and drifting dust share the same camera and illumination. A small shadowed serif Shandao wordmark sits in the upper left.

Open the page and let the scene settle. Tap or click the scene to send a soft ring of light across the ground and stir the rose; the skeleton responds subtly. Tab focuses the scene and Enter or Space triggers the same response. Holds, drags and multi-pointer gestures do not trigger it. System reduced motion, or `?motion=still`, shows a still composition. No scrolling, audio, tracking, inventory or checkout is included.

## Development

Use Node 20 or newer. From the repository root, run `cd studies/black-rose`, then `npm ci`, `npm test` and `npm run build`. From that study directory, serve `preview/` with an ordinary static server, for example `python3 -m http.server 5192 --directory preview`, and open `http://localhost:5192/`. The build embeds the scripts, font and license notices into one HTML file and requires no runtime CDN or external model service.

Three.js r186 is vendored under its MIT license; Space Mono is included under the SIL Open Font License. The small wordmark uses a local system serif font. Meshes, shaders and choreography were authored for this study. See [DESIGN.md](DESIGN.md) for the brief, provenance and deferred sword-shrine/game-reference ideas.

See [QA-PRIMARY.md](QA-PRIMARY.md) and [QA-INDEPENDENT.md](QA-INDEPENDENT.md) for actual checks and limits. Phone-sized browser checks are not physical iPhone/Safari testing. Fine dark petal detail is deliberately subtler than the ivory skeleton. The scene requires WebGL; graphics failure shows a readable message, rather than a simulated animated result.
