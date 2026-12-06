# V7 side symbols — independent review

Reviewed December 5, 2026 against V6 commit `259367e8a9de36b093b111df6b77362164ad747d`. Scope: replace the four side characters with a Dharma wheel, yin-yang and an inward-facing mirrored pair of mudra hands, retaining the top/bottom Chinese marks and all existing movement, cutout, light and input behavior. No runtime files were changed by this reviewer.

Final artifact: `dist/index.html`, 566,975 bytes; SHA-256 `8335552e9fd3628ab413843917a5bc635c34794b7c75b34dc145a281b000ab59`.

## Result

No confirmed blocking findings. The symbols occupy their intended six stack-end surfaces. The hand pair reads as the requested stylized pinch/mudra, with separated tall fingers, a curved wrist/palm and a clear negative-space pinch opening. At rest the pinch sides point inward toward each other. No flower, stem, added eye or photograph is present in the new symbols. The top/bottom Chinese tiles are pixel-identical to V6. All nine repository tests passed independently.

## Visual and reference review

Read Steven's tattoo reference `6-Photo-6.jpg` and additional gesture reference `3-Photo-3.jpg` locally. Compared the hand structure in the final desktop/phone composition and the actual vector atlas. The implementation is an original, simplified vector interpretation of the gesture; it is not a claim of an exact tattoo tracing. The two tall fingers, shorter outer finger, thumb/finger pinch, slender curving wrist and palm opening remain apparent at the tested phone size. Linework and wrist shading provide detail without filling the palm into a solid blob. The mirrored pair has matching proportions and balanced spacing.

| Surface | Panel | Slot | Final mark |
| --- | --- | --- | --- |
| Top | 17 | 1 | Preserved 山 and its V6 orientation |
| Bottom | 18 | 2 | Preserved 道 and its V6 orientation |
| Upper left | 6 | 3 | Eight-spoke Dharma wheel |
| Upper right | 30 | 4 | Yin-yang |
| Lower left | 29 | 5 | Mudra facing inward/right |
| Lower right | 5 | 6 | Matching mirrored mudra facing inward/left |

The 2048 × 1024 atlas uses four columns and two rows. Shader row selection accounts for the canvas texture's flipped Y direction; final rendering confirms that the second-row hands reach their proper panels. Exactly six surfaces remain marked, with no new marks on the other thirty sheets. Existing silver/gray material, gleam, perspective and reverse-face correction remain in use.

## Actual atlas measurements

Ran the actual V6 and V7 `createBrandMask()` functions in a temporary local browser QA harness. Compared every RGBA channel of the first two 512 × 512 tiles: **524,288 pixels compared; zero changed pixels; maximum channel difference 0**. This establishes preservation of the Chinese artwork beyond source-string equality.

Measured nontransparent ink bounds within each 512 × 512 tile:

| Mark | Inclusive bounds | Left / right / top / bottom clearance |
| --- | --- | --- |
| 山 | 56, 56 → 455, 455 | 56 / 56 / 56 / 56 px |
| 道 | 56, 56 → 455, 455 | 56 / 56 / 56 / 56 px |
| Dharma wheel | 57, 57 → 454, 454 | 57 / 57 / 57 / 57 px |
| Yin-yang | 57, 57 → 454, 454 | 57 / 57 / 57 / 57 px |
| Left hand | 79, 57 → 432, 454 | 79 / 79 / 57 / 57 px |
| Right hand | 79, 57 → 432, 454 | 79 / 79 / 57 / 57 px |

Hands retain their natural taller aspect ratio while sharing the icons' 398-pixel maximum extent. Both hand tiles have identical bounds. Comparing one tile to the horizontal reflection of the other shows minor canvas antialias differences: 88 thresholded pixels differ out of 262,144 (about 0.034%); mean alpha difference is 0.089 on a 0–255 scale. Their vector geometry and visible silhouette form a matching mirrored pair, rather than two independently drawn hands.

Harness: `/tmp/shandao-cutout-qa/symbols-independent.html`, outside the website deployment. It contains vector code and pixel diagnostics only, with no reference photographs. Its local-only server on port 5198 was stopped after review.

## Preserved behavior and code checks

- `motion.js`, `core-layout.js` and `tap-gesture.js` are byte-identical to V6.
- Face vertex/fragment and cube-glow vertex/fragment shader exports are byte-identical, preserving ear cutout, face coloring, jewel response and cube glow.
- The Chinese UV orientation remains the V6 quarter-turn with the same reverse-face correction. Updated atlas coordinates only select the enlarged texture's correct cells.
- The original paths/circles supply the new symbols; no tattoo or hand reference photo bytes are embedded or uploaded by these changes.
- Independent `npm test`: **9 passed, 0 failed**, including full cube turn, held jewel/nose alignment, intended face/slot assignment, loop closure, panel framing, bounded pulse and panel separation.

## Browser journey

Final artifact inspected at `http://127.0.0.1:5197/` and `?motion=still` using native desktop Chrome with explicit viewport overrides. This is responsive browser testing, not physical iPhone testing.

| Viewport | Observed outcome |
| --- | --- |
| 1440 × 900 | All six resting marks are clear and correctly assigned. Hands face inward. Canvas/document dimensions equal the viewport with no overflow. |
| 390 × 844 | Resting hand outlines and pinch openings remain readable; symbols stay attached to rotating sheets. Coordinate click on the visible scene center triggers one pulse. No overflow. |
| 320 × 400 | Complete still composition remains visible with all six marks and clean face cutout. No scrolling, clipping or off-screen interaction target. |

From the animated route, Tab focuses the full-viewport canvas with the visible 1px outline. Enter produces pulse 0 → 1 with the existing accessible announcement. A phone-sized click produces pulse 1 → 2, with visible panel/cube/face illumination. The scene remains inside the viewport and requires no locator auto-scrolling. In the short still route, clicking leaves time 0, frame 2, turn 0 and pulse count 0 unchanged. Browser Back restores the active scene and prior pulse count. No console warnings or errors were recorded.

Temporary viewport overrides were reset and the Chrome review tab closed.

## Limits

The small phone panels simplify the apparent interior hand detail; the silhouette and pinch opening remain the primary cues. Physical iPhone/iOS Safari, sustained battery/thermal performance and the hosted publication were not tested by this reviewer. Symbols rotate with their physical panels and can become oblique or inverted mid-turn; resting orientation is correct. The central head remains the supplied planar illustration.
