# Shandao — Glass Knot

A small, turning glass knot refracts the original moving Spiral Sanctum. A standalone material/interaction study with no portrait or eclipse disk. The knot is genuine Three.js geometry; its transmitted image comes from the current rendered spiral.

Drag to turn it. Tap, Enter or Space sends light through the spiral without restarting earlier waves. Arrow keys change orientation; Home clears manual orientation. The Studies link returns to the existing collection. Native browser pinch zoom is permitted. System reduced motion, or `?motion=still`, stops autonomous movement while preserving direct inspection.

## Run

```sh
npm ci
npm test
npm run build
python3 -m http.server 4321 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4321/` on that computer. This is a local development address, not a phone-accessible hosting link. Public preview: [https://shandao-glass-knot.thescale.chatgpt.site](https://shandao-glass-knot.thescale.chatgpt.site).

`model.js` and `tap-gesture.js` preserve the original Spiral Sanctum models. `spiral-shader.js` adapts its original shader for Three.js and the transmission buffer. `knot-model.js` owns the compact framing and pose. `app.js` owns geometry, glass material, input and lifecycle. Three.js 0.186.1 and esbuild 0.28.2 are pinned; all runtime code is bundled, with no external asset downloads, analytics, accounts or paid-generation calls.

The glass uses rasterized screen-space transmission and a generated studio environment for reflected highlights. It is not path tracing: multi-bounce self-refraction and physically projected caustics are not simulated. The capture is 75% of the display buffer's dimensions, limiting its additional GPU cost. Physical phone performance and touch still need device testing. See QA.md and QA-INDEPENDENT.md for observed results.

A prebuilt copy is included in `preview/`; serve that directory directly to inspect the saved version without installing build dependencies.
