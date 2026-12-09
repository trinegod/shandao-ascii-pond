# Shandao — Glass Buddha

[Open the public motion study](https://shandao-glass-buddha.thescale.chatgpt.site).

A small gray glass head with no neck, sitting behind the approaching strands of a rapidly advancing spiral that originates at its forehead jewel. This independent motion study preserves the original Spiral Sanctum composition and the supplied stone head's frontal likeness. It is separate from Glass Knot, Buddha Core, Still Form, and the main koi site.

The face is an image-derived shallow relief with a custom glass shader. The shader samples the current rendered spiral for transmission and reflection. It is not a recovered 360-degree head, and the reflections are an artistic approximation rather than physical ray tracing.

A small foreground **山SD道** stone mark uses the user’s revised JPG directly. It folds upward, two localized lasers trace its existing belt seams from opposite sides, and the middle strip briefly separates before returning to the supplied arrangement. Its rough-surface relighting samples the live spiral. The original D, open counter, cracks, proportions and projecting band remain; there is no regenerated before/after logo. It is layered image artwork, not a full stone mesh or physical cutting simulation.

## Run

Install the locked dependencies with `npm ci`, then `npm test` and `npm run build`. Serve `dist` with `python3 -m http.server 4325 --directory dist`. Open `http://localhost:4325/`. The public repository also includes a byte-preserved `preview/` directory that can be served without installing dependencies.

## Interaction

- The spiral advances continuously. Tap or click to add an independent light wave; existing waves and the running clock continue.
- Drag to guide the light across the glass. The portrait remains frontal and centered.
- With the canvas focused, Enter/Space adds light, arrows guide it, and Home centers the light.
- Use the browser’s Back navigation to leave the study; the scene has no visible links or menus.
- System reduced motion, or `?motion=still`, presents a still scene. Direct light guidance remains available.

The normal view has no sliders or effect menu. No audio, analytics, accounts, or third-party runtime requests are used by the scene. The font is the system monospace stack; Three.js and the artwork are bundled locally.

See `DESIGN.md`, `ASSETS.md`, `PROJECT_MEMORY.md`, `QA.md`, and `QA-INDEPENDENT-V6.md` for implementation boundaries and actual verification.

Laser/VFX repository assessment and implementation choice: [RESEARCH-LASER.md](RESEARCH-LASER.md).
