# Still Form — Shandao Spiritual UI Lab

A working image-based inspection prototype. The opening jade Buddha with STILL HERE on its crown stays on pure black while a movable glass lens magnifies and refracts its actual detail. A separate third-eye study offers independent image, ASCII and glass combinations. Jade and editable text are supporting studies.

The supplied transparent PNGs are unchanged. This is not a rotatable 3D model, a depth reconstruction, or a CSS blur pretending to be glass.

## Run locally

Requires Node.js 20+ and Python 3. No dependency installation is needed.

```sh
npm run check
npm test
npm run build
python3 -m http.server 5202 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:5202/`. Localhost is available only on the serving computer. The phone preview is: https://shandao-still-form.thescale.chatgpt.site/

The collection lives at `/library/`: preserved Shandao scenes with a clear **Open study** action and an honest description of each concept's intended use. No authentication, checkout or sign-up flow is implied.

## Interaction

- **Buddha** opens first with the original jade head, STILL HERE crown and glass. **Three faces** remains selectable as a preserved additional head. Mouse movement follows detail; touch drags the glass. No ASCII controls appear in this opening study.
- **Third eye** is a separate page (`/third-eye/`), opening in glyph-only ASCII with the glass off. Drag outside the lens to move the flat head; drag inside to move the lens. The head translates only, within a bounded range. This is not 3D rotation.
- **Adjust** opens the otherwise hidden inspection settings. Third eye has only one small **Menu** button; its sliders and other navigation stay hidden until opened. Inside that menu, **ASCII overlay** and **Magnifying glass** are independent. ASCII mix 0 is the source image; 100 is glyph-only. **Inspect this mask** opens the same third-eye PNG with glass on (`/third-eye/?view=glass`); **Third-eye ASCII** returns to its glyph interpretation. Density and contrast adjust the interpretation.
- **Smooth inside glass** is an optional, explicitly different reveal. Off by default, the glass samples the visible composite. When enabled, only the inside of the glass samples the original smooth source.
- The **Buddha** retains the supplied sage, gold and cheek lettering. **Glass over text**, inside Adjust, uses the same glass over an editable word.
- Focus the scene, use arrow keys to move the lens (or the Third Eye head when glass is off), Shift for larger steps, Home to center it and Space to pause following. Alt+arrows move the Third Eye head with glass enabled. **Reset view** restores the selected study's defaults, including head position. Escape closes adjustments and restores focus to **Adjust** (or **Menu** on Third eye).

## Rendering and future models

`src/sources.js` owns source loading and framing. `src/app.js` creates aligned smooth and image/ASCII composite frames. `src/renderer.js` samples the composite in a single WebGL2 shader with inverse magnification, radial refraction, subtle dispersion and a restrained glass rim. There is no original photograph layered beneath an unrelated magnifier.

Textures update when source, composition or layout changes; pointer-only lens motion changes uniforms. Rendering sleeps once movement settles and while the document is hidden. Resolution is capped at 1.8 million pixels / 1.75 DPR. System reduced motion removes lens interpolation.

A future faithful GLB implementation can replace the image source with a rendered canvas. Sharing GPU render targets directly would need an additional texture adapter. No model loader, unseen head geometry, rig or depth map is bundled.

## Verification and limits

See [QA evidence](docs/qa/primary.md), the independent review and [PROJECT_MEMORY.md](PROJECT_MEMORY.md). `?no-webgl` exercises the static artwork fallback; `?missing=jade` exercises asset failure and recovery through another study. These query parameters do not change external state.

Image fidelity is bounded by the supplied concept PNGs. At full ASCII mix, finite glyph resolution cannot preserve every tiny engraved letter; lower the mix or enable the smooth reveal for exact cheek lettering. Physical iPhone/Safari testing is still required before making device-specific guarantees.

## Provenance

All six supplied images retain the SHA-256 hashes in `assets/ASSET_MANIFEST.json`. The package's artwork and research guidance are preserved. Original authorship/licensing beyond the user's supplied status is not independently established. The lens and ASCII implementation are original project code; no reference repository's runtime code was copied. Space Mono is self-hosted with its OFL notice in `fonts/`.
