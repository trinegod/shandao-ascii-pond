# Spiral Sanctum V1 — primary verification

December 6, 2026. New independent study, separate from the public library's baseline `ca352f459f3b17fa8b327b776fb74aef6a55480e`. User selected the second supplied recording (orange spiral) and requested a darker/muted palette with the quality and simplicity of Buddha Core. No new request to alter older studies.

## Rendered result

Pure WebGL2, one full-screen triangle, 28 mathematically projected rings. Geometry travels continuously through depth; helical offsets produce the overlapping spiral. Copper/rose highlights, violet shadow filaments and a quiet teal fringe replace the reference's saturated orange/rainbow. The central passage remains visible; large nearby curves extend beyond the viewport intentionally. The scene is a procedural interpretation in the requested changed palette, not the original source animation or a pixel-identical replica.

No external assets, packages or runtime requests. Six static files total 13,804 bytes. Canvas buffer is capped at 1.1 million pixels. Geometry is calculated once per paint and passed to a fixed shader uniform array. Fine-line/rib detail is filtered at small scales. No video, image overlay, sound, visible logo or menu is present.

## Model verification

Five tests pass: complete 28-second closure, matching ring positions across 7-second recycling seams, responsive/aspect-preserving buffer limits, independent tap waves under more than 10 simulated minutes of accepted input, and rejection of hold/drag/multitouch/cancelled gestures. Incoming/outgoing ring contributions reach zero at the pool boundary. Simulation is not a browser endurance or GPU performance benchmark.

## Primary browser journey

Local preview HTTP200 at `http://127.0.0.1:5201/`. Native in-app browser tab55, measured actual 726 × 913 viewport, canvas/document both exact 726 × 913 with no scroll. Fresh entry reports ready / spiral-sanctum-v1 and visible continuous geometry. Visual inspection at multiple phases shows a coherent small central aperture, broad foreground arcs and fine threads following the rings. The revised highlight level remains muted but readable in this browser.

Five rapid pointer activations approximately 300 ms apart correctly accept three due to the 420 ms input bound. Active wave count grows 1 → 2 → 3; oldest age advances .217 → .818 → 1.418 seconds while main time advances 21.295 → 22.496. Existing waves do not restart. Tap illumination visibly travels inward through the structure. Enter and Space separately activate the canvas, retain visible solid focus and do not scroll the page.

`?motion=still` shows a complete static scene with role img / tabIndex −1 / frames 1 / time 0 / active 0. Browser Back restores the playing entry. Runtime warning/error capture empty. Approximate observed draw count 1,062 over 35.278 animation seconds is consistent with 30 paints/second in this session; this is not a physical-device GPU benchmark.

Independent code and actual desktop/phone/short/landscape browser review is recorded in `QA-INDEPENDENT.md`. Primary browser inspection is not claimed as physical iPhone testing.

## Artifact checksums

| File | SHA-256 |
| --- | --- |
| index.html | 596571a1ccc9176c1fa81458efc71d9c96c0828e7d269a3f061cf147c3c1d4b9 |
| model.js | 3550113aede0082e71639b7673e0c018d5d9292d0267c85633a79ed0460fae47 |
| scene.js | ca9233c3a6d0b9a260e111b7f0eb4407bb0268ab87426f1cdcbfb98ef6b42512 |
| shaders.js | 59450a9d894dd4e2b8afa779a08e8f32e528f0a9d5c38fdbfa7af8b012de7fa2 |
| style.css | 531dfcec61d3991098735fab5f4e105225f7c8c26dbda8de49e9ddffe8ca44a1 |
| tap-gesture.js | d580253a98f1e0104da4bcfd36491934e6f51804badb7efdc681eb9193da4bb0 |

## Limits

Physical iPhone/iOS Safari, mobile GPU performance, thermal/battery endurance, forced context loss and actual assistive-device interaction remain untested. Browser reduced-motion/query checks do not prove every operating system preference path. Extremely fast activations inside 420 ms are ignored to keep light calm and state bounded; accepted waves retain their full lifetime. The muted palette and slower measured rhythm deliberately differ from the source recording.
