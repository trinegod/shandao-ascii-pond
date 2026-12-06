# Shandao — Infinite Shrine

[Open the live scene](https://shandao-infinite-shrine.thescale.chatgpt.site) · [All preserved studies](../../STUDIES.md)

An independent non-ASCII, single-screen motion study. A three-dimensional ancestral shrine and warm stone lantern sit in shallow reflective water while ordered points flow into rolling cosmic terrain around them. The supplied MOV’s main dot-field animation is the reference; the corridor thumbnail beneath it is not used.

The doors open and close on their own. Tap the scene, press Enter/Space on the canvas, or use **Approach the shrine** to open the doors and move closer to the illuminated vertical 山道 mark, which fades into view as the doors open. **Return to the water** restores the wider framing; repeated activation reverses smoothly. No commerce, account or audio.

## Run

```sh
npm ci
npm test
npm run build
python3 -m http.server 5199 --bind 127.0.0.1 --directory preview
```

Open http://127.0.0.1:5199/. The build is HTML plus two local GLB models and credit/license files. The running scene makes no external font, API or analytics requests. `?motion=still` or system reduced motion shows a completed still composition; approach/return changes the view immediately. Hidden tabs stop the animation clock.

## Implementation and scope

- Three.js 0.186.1 with GLTFLoader and Reflector; esbuild 0.28.2 bundles locally.
- Original Polyfork GLBs retain their original bytes. Runtime colors are desaturated/tinted, materials adjusted, doors animated at their real hinges, and emissive windows added to the lantern.
- A single GPU point field contains 82,832 regularly spaced points; motion is coordinated and periodic, not random per-frame scatter. A soft mask preserves the central pool.
- Real planar reflected scene, sampled with authored wave distortion. This is not a fluid simulation or ray-traced water.
- A 1.2-million-pixel drawing budget and 768 × 768 reflection target. Animation paints at up to 30 fps; no real-phone performance guarantee.
- Keyboard activation, 44 px controls, context/load failure recovery, local attribution page and ordinary return navigation.

See [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md), [reference analysis](docs/REFERENCE.md) and QA reports for evidence and limitations. This is a separate portfolio study; Buddha Core V7, Folded Path, Dissolution and the original site remain unchanged.

## Attribution

Ancestral Shrine and Stone Lantern by [Polyfork](https://polyfork.dev), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Sources and modifications are linked in ASSETS.md and the in-scene Credits page. 山道 contours derive from the existing Noto Sans SC outline export (SIL OFL 1.1). Three.js is MIT licensed. No reference recording is redistributed.
