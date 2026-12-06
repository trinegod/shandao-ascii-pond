# V6 six-face Chinese marks — independent review

Reviewed December 5, 2026 against V5 commit `d3d7fe16a378ec6a75819abe44d4f21ab0977cae`. Scope: rotate the existing top/bottom marks 90° counterclockwise and add upright Chinese marks to the four visible side end faces, preserving all other artwork and behavior. No runtime files were edited by this reviewer.

Reviewed artifact: `dist/index.html`, 563,556 bytes; SHA-256 `3d9940502d62b7ab6d71092baa18620b4a195af07e7237739fdb1b9b02bf73d7`.

## Result

No confirmed blocking findings. Exactly six visible end sheets carry print. At rest, top 山 and bottom 道 each move one corner counterclockwise relative to V5; the four side marks are upright and unmirrored. The characters remain attached to their sheets through animation. Desktop, phone-sized and short viewport interactions pass. All nine repository tests passed independently.

## Assignment and orientation

| Visible face at rest | Panel | Character | Treatment |
| --- | --- | --- | --- |
| Top | 17 | 山 | 90° counterclockwise relative to V5 |
| Bottom | 18 | 道 | 90° counterclockwise relative to V5 |
| Upper left | 6 | 山 | Upright |
| Upper right | 30 | 山 | Upright |
| Lower left | 29 | 道 | Upright |
| Lower right | 5 | 道 | Upright |

Independent code review confirms one camera-facing end sheet per arm, with the remaining 30 panels unmarked. The instance attributes select only these six faces and the correct atlas slot. The updated geometry test derives the visible end sheet from camera depth rather than simply duplicating the expected list.

The fixed camera is at (8, 6.1, 8). Vertical faces preserve world-Y up; U is flipped only on their reverse sides, removing horizontal mirroring. Horizontal reverse sides retain V5's V correction, after which the inverse UV mapping `(v, 1−u)` displays a counterclockwise quarter-turn. Desktop still-view inspection confirms the resulting geometry and reading orientation, including the asymmetric 道. Natural perspective skew remains. Mid-turn physical rotation can temporarily invert any character; this is expected surface motion, not a reversed resting texture.

## Preservation checks

Compared current exports/files with V5:

- Both original CJK contour strings are exact matches.
- `glyphPlacement()` and `createBrandMask()` are byte-identical function bodies; inset remains .11 and stroke remains 4. Therefore the measured V5 raster ink bounds `[56,56,455,455]` and balanced 56-pixel margins in each 512-pixel atlas slot are preserved. No second atlas harness was necessary.
- `motion.js`, `core-layout.js` and `tap-gesture.js` are byte-identical.
- Face vertex/fragment shaders and cube-glow vertex/fragment shaders are byte-identical, preserving the clean cutout, colors and illumination.
- Runtime diffs are confined to panel assignment/orientation attributes, shader UV selection and version/diagnostic metadata. The existing cube turn, panel choreography, fixed face, camera, framing and tap response remain unchanged.

## Actual browser journey

Inspected local `http://127.0.0.1:5197/` and `?motion=still` in native desktop Chrome using temporary viewport overrides. These are browser layout checks, not physical phone testing.

| Viewport | Evidence |
| --- | --- |
| 1440 × 900 | Still composition shows all six correctly assigned marks, centered with clear border spacing. Canvas bounds exactly equal the viewport; document dimensions show no overflow. |
| 390 × 844 | Animated marks follow their panels; all arms and the face remain visible. A coordinate click at the visible scene center increments pulse count 1 → 2 and illuminates the panels/cube/face. No overflow. |
| 320 × 400 | Moving and still compositions remain fully visible; glyphs are legible in their resting orientations; no clipping or document overflow. |

From the actual animated entry, Tab focuses the canvas with the visible 1px outline. Enter increments pulse count 0 → 1 and announces the panel pulse. Phone-sized click supplies the second pulse. The full canvas is inside the viewport, so the tested target is reachable without locator auto-scrolling. The cube continues its zero-tilt turn during these interactions.

At the short viewport, opening `?motion=still` and clicking the scene leaves time 0, frame 1, turn 0 and pulse count 0 unchanged. Browser Back restores the active animated route and prior pulse count. The inspected tab recorded no console errors or warnings. Viewport override was reset and the review tab closed. No additional server or atlas harness was started for V6.

## Limits

Physical iPhone/iOS Safari, battery/thermal endurance and the hosted publication were not tested by this reviewer. The marks are decorative surfaces and rotate with their sheets; they are not screen-upright navigation labels. The face remains the supplied planar illustration.
