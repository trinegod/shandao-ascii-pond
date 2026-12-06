# Shandao — Buddha Core

A standalone non-ASCII WebGL study: Steven's illustrated jade Buddha holds its gaze inside a faint cube while six stacks of square panels unfold and close around it. The scene fills a single viewport. Tap, Enter or Space adds a gentle ripple from the center through the surrounding panels. Each existing ripple continues to its natural end; repeated taps sustain the flow without resetting the scene.

This is a new direction, separate from every existing Shandao study. The top and bottom retain the Folded Path 山 / 道 characters. The upper side panels carry a Dharma wheel and yin-yang; the lower pair carries mirrored vector mudra hands facing inward. All marks fit within their panels, share the silver-white gleam and rotate with the surfaces. The face remains the original supplied illustration, displayed as a plane in a 3D composition, with its white exterior keyed out in the shader. It is not a sculptural 3D reconstruction. The reference recording inspired the arrangement and folding rhythm; the procedural motion is an original approximation, not recovered source code or an exact reproduction.

## Run

```sh
npm ci
npm test
npm run build
python3 -m http.server 5197 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:5197/. Serve `dist/` including `assets/`; the HTML is not a single-file download. `?motion=still` shows the same completed static composition used for system reduced motion. No installation, external network request or account is needed by the running artwork.

## Implementation

- Three.js 0.186.1, one instanced draw for 36 panels, derivative-antialiased edges and depth-tested dark faces.
- 5.6-second shared clock, sequential individual panel turns, restrained stack hinge/expansion and a full cube revolution coordinated with the collective panel turns and precise aligned holds. No whole-scene sway.
- Original JPEG with a shader exterior key, partial-white matte removal and edge color decontamination. The face/eye region is protected; no image redrawing or generative replacement.
- Independent 2.2-second radial ripples and light sweeps, with a fixed 12-slot pool and 200 ms activation interval. Existing fronts finish naturally; overlapping illumination is smoothly bounded to the original maximum brightness. Drag, long press, cancellation and multi-pointer gestures do not trigger a pulse.
- Fixed orthographic framing preserves proportions on portrait, landscape and desktop displays. Pixel buffer is capped at approximately 1.4 million pixels.
- System reduced motion renders a complete still; hidden pages stop the animation loop. Resource disposal and context-loss messaging are explicit.
- Semantic canvas activation, visible keyboard focus, no document scrolling, no audio, analytics, customer data or commerce.

See [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md), [QA-PRIMARY.md](QA-PRIMARY.md) and [QA-INDEPENDENT.md](QA-INDEPENDENT.md) for the original study. Current V8 interaction checks are in [QA-PULSES-PRIMARY.md](QA-PULSES-PRIMARY.md) and [QA-PULSES-INDEPENDENT.md](QA-PULSES-INDEPENDENT.md). V7 symbol checks remain in the QA-SYMBOLS reports. Physical iPhone/Safari validation remains outstanding.

The original illustrated V1 is preserved separately at `/illustrated-v1/`. This refinement's checks are in `QA-REFINEMENT-PRIMARY.md` and `QA-REFINEMENT-INDEPENDENT.md`. [Polyfork research and future scene ideas](research/2026-12-05-polyfork-and-folding.md) are saved without adding those assets to this composition.

V3 changes only the face-protection mask to remove remaining white pockets beside the ears; the V2 motion, layout, camera, colors and input behavior remain intact. See `QA-CUTOUT-PRIMARY.md` and `QA-CUTOUT-INDEPENDENT.md` for the focused regression pass.

V4 adds exact cube-to-jewel alignment, brisk turn-and-hold timing, silver lettering attached to two panel surfaces, a small warm color lift and bounded cube/jewel/reflected-light tap response. The original JPEG, V3 alpha silhouette and surrounding panel sequence remain preserved.

V5 replaces the two Latin marks with large silver 山 / 道 characters and extends the inner cube motion to a full revolution spanning the combined panel-turn window. It settles at the same jewel/nose alignment. The surrounding motion, head, cutout and lighting remain unchanged. V4 remains in Git history.

V6 rotates the horizontal character pair one corner counterclockwise and adds matching upright marks to the four visible side faces. Glyph size, full-turn motion, artwork and light response are unchanged. V5 remains in Git history.

V7 introduces the four side-symbol artworks while retaining the exact top/bottom character designs, full-revolution timing and face treatment. `symbol-marks.js` is editable vector source; no reference photograph is bundled. V6 remains in Git history.

V8 changes only tap-response composition: accepted taps add independent radial waves and face-light sweeps rather than replacing the previous start time. The main animation clock, cube and panel poses, original artwork, cutout, six symbols and framing are preserved. V7 remains in Git history.
