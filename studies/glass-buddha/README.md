# Shandao — Glass Buddha

[Open the public motion study](https://shandao-glass-buddha.thescale.chatgpt.site).

A small gray glass head with no neck, sitting behind the approaching strands of a rapidly advancing spiral that originates at its forehead jewel. This independent motion study preserves the original Spiral Sanctum composition and the supplied stone head's frontal likeness. It is separate from Glass Knot, Buddha Core, Still Form, and the main koi site.

The face is an image-derived shallow relief with a custom glass shader. The shader samples the current rendered spiral for transmission and reflection. It is not a recovered 360-degree head, and the reflections are an artistic approximation rather than physical ray tracing.

A small foreground **山SD道** mark uses two supplied stone images. The solid mark folds upward rigidly, two staggered laser contacts cut the upper and lower seams, and a 120-millisecond silhouette-shaped flare conceals a direct switch to the approved cut picture. The middle belt makes a small dimensional pop and settles into the exact supplied arrangement. The complete sequence takes about 2.9 seconds. Both images preload and share one parent and coordinate system; no generated or redrawn letters are used. Boundary-aware matte cleanup removes pale JPEG edge contamination while retaining dark stone interiors and copper/teal rims.

Rough stone relighting samples the current spiral. This is a paired-image optical illusion with shallow panel motion, not a full stone mesh or physical fracture simulation. The two artworks have small local differences at 道; the flare conceals them rather than stretching the letters.

[Previous approved V6, preserved unchanged](https://shandao-glass-buddha.thescale.chatgpt.site/v6/). Its deployment snapshot lives in `checkpoints/v6`, with hashes in `checkpoints/V6.json`.

## Run

Install the locked dependencies with `npm ci`, then `npm test` and `npm run build`. Serve `dist` with `python3 -m http.server 4325 --directory dist`. Open `http://localhost:4325/`. The public repository also includes a byte-preserved `preview/` directory that can be served without installing dependencies.

## Interaction

- The spiral advances continuously. Tap or click to add an independent light wave; existing waves and the running clock continue.
- The logo entrance plays once per page load and then holds its finished form. There is no replay button.
- Drag to guide the light across the glass. The portrait remains frontal and centered.
- With the canvas focused, Enter/Space adds light, arrows guide it, and Home centers the light.
- Use the browser’s Back navigation to leave the study; the scene has no visible links or menus.
- System reduced motion, or `?motion=still`, presents the finished logo immediately without flash, particles or hinge. Direct light guidance remains available.

The normal view has no sliders or effect menu. No audio, analytics, accounts, or third-party runtime requests are used by the scene. The font is the system monospace stack; Three.js and the artwork are bundled locally.

See `DESIGN.md`, `ASSETS.md`, `PROJECT_MEMORY.md`, `QA.md`, and `QA-INDEPENDENT-V8.md` for implementation boundaries and actual verification.

Laser/VFX repository assessment and implementation choice: [RESEARCH-LASER.md](RESEARCH-LASER.md).
