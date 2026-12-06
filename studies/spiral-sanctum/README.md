# Shandao — Spiral Sanctum

A standalone procedural WebGL 2 study: muted copper, violet and teal filaments form an endlessly winding spiral. The scene fills the viewport without scrolling. Tap, Enter or Space adds a light wave without restarting existing motion; moving a mouse produces a small viewpoint response.

This is a separate portfolio experiment, not a replacement for Buddha Core, Infinite Shrine, Folded Path, the portraits or the original koi/Matrix website. No logo or shopping navigation has been added.

## Run locally

```sh
npm test
npm run build
python3 -m http.server 5201 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:5201/`. Serve the entire output directory, including JavaScript modules and stylesheet. No npm dependencies, install step, external fonts, images, account or runtime network service are needed. `STUDY_OUTPUT=preview npm run build` selects another output folder. `?motion=still` renders the complete static composition used for system reduced motion.

## Implementation

- One full-screen triangle with an original fragment shader; 28 exponentially scaled off-center elliptical rings generate the passage.
- Geometry is calculated once per rendered frame in `model.js` and passed through a fixed uniform array. The shader layers illuminated edges, soft glow, engraved threads, radial ribs and spectral fringes around that geometry.
- Seven-second travel and 28-second full phase, with fully faded boundary rings for invisible index recycling. No randomized geometry or unbounded particle creation.
- Eight fixed interaction-wave slots, 3.2-second lifetimes and a 420 ms activation interval; expired slots alone are reused. Combined light is bounded.
- Render buffer capped at 1.1 million pixels and DPR 1.65. Rendering is scheduled at at most 40 Hz (typically 30 draws/second on a 60 Hz display). Hidden pages stop rendering. Reduced-motion rendering is static.
- Native pointer/keyboard input, focus treatment, accessible announcements and visible WebGL failure text. Short drags/holds/multiple pointers do not trigger waves; native pinch zoom remains available.

The effect is an original reconstruction guided by the supplied orange-spiral recording. Its muted palette, exact geometry and timing are authored for this study. It is not the source animation or a pixel-for-pixel duplicate. See [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md), [QA-PRIMARY.md](QA-PRIMARY.md) and [QA-INDEPENDENT.md](QA-INDEPENDENT.md).

Browser-size emulation is not physical iPhone testing. Actual-device GPU performance, battery use and thermal endurance remain to be assessed.

## Public portfolio copy

[Open Spiral Sanctum](https://shandao-spiral-sanctum.thescale.chatgpt.site). The included `preview/` contains the byte-identical deployed files; serve that directory directly or use the build command above to create `dist/`. Publication verification is in [QA-PUBLICATION.md](QA-PUBLICATION.md).
