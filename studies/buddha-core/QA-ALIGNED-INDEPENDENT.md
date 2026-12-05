# Buddha Core V4 — independent alignment and lighting review

Reviewed 2026-12-05 in native Chrome through CUA at `http://127.0.0.1:5197/`. Applied the shared UX review sequence and the study's existing visual/interaction contract. The reviewer did not edit runtime, art or geometry files.

Final reviewed artifact: **554645 bytes**, SHA-256 `6a59da8c68e91e18cdd6e5ce46829adb60eb2ad21e25183aa198b7c60a759bce`.

## Result and resolved finding

No confirmed blocker remains. The first candidate's lower SHANDAO mark was upside-down at rest. Both primary and independent review identified it; reverse-face UV handling was corrected from a horizontal flip to a vertical flip. The final screenshot shows both marked surfaces reading SHANDAO in the same upright orientation at rest. They move and rotate with their sheets, rather than remaining fixed on the screen.

Exactly two panels are marked: instance17 is the outermost positive-Y/top panel, and instance18 is the nearest negative-Y/lower panel. The path data matches the existing Folded Path geometric Latin wordmark exactly. No lettering was added to the other 34 panels. On a phone the marks are deliberately small surface decoration, not navigation or essential body text.

## Alignment and scope evidence

An independent Three.js projection calculation confirmed the fixed camera-up shift `0.07255557150565775`, equivalent to world offset approximately `[-.0243482324,.0638642162,-.0243482324]`. It aligns the nearest upper cube corner to the forehead jewel UV(.5,.607), including the existing face's .015 world-Y offset. With the symmetric camera, the nearest vertical cube edge and the illustrated nose center both project to screen x0.

The actual implementation derives that translation from the face/camera transforms. At rest, screenshots show the top front corner meeting the jewel and the vertical edge centered down the face. The inner cube's pitch/roll wobble is removed. Observed diagnostic values include time1.509 / turn.515907 / restfalse, then time2.526 / turn1.570796 / resttrue. `coreTilt` remained0. The eased turn lasts approximately1.232seconds; exact holds occupy the remainder of the5.6-second loop. The quarter-turn endpoint retains the same visible cube geometry.

Source comparison against `2b00637ae14d3151a3be3c9bd4ec4bf8eb88977a` proves the surrounding `panelPose` function is byte-unchanged. The cutout protection/key/alpha math is also byte-unchanged, and the original JPEG retains SHA-256 `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`. Existing pale ear pockets remain absent. Face color/light changes occur after the existing matte calculation, so they do not enlarge its silhouette.

Tap visibly warms and brightens the cube edges and jewel, with a moving highlight across the illustrated head. The face remains the original planar artwork; these are authored shader sweeps, not physical refraction from a sculpted mesh. Base warm/gold accents remain restrained and retain the eyes, curls, expression and dark contour.

## Final browser journey

- **1440×900:** the complete six-arm composition is contained and centered. Both marks read correctly in the still/rest pose. Fresh animated entry exposes the named canvas; native Tab gives its1px focus outline. Enter and Space increase pulse count0→1→2. The first pulse screenshot at charge.878 shows warm cube edges, brighter jewel and moving panel highlights while the inner cube is in its exact held alignment.
- **390×844:** both marks are visible on the requested panels, head/cube remain centered, canvas and document dimensions equal the viewport. Back from the still route returns to the animated scene. A center pointer click changes pulse count2→3; charge.618 and the screenshot confirm the tap response while the cube holds atπ/2.
- **320×400:** all panel arms, head and bottom keyboard hint remain within the viewport. A700ms held press and65px drag leave pulse count3 unchanged. Motion continues and charge returns to0.
- **844×390:** the full composition and bottom hint remain visible with no document overflow. The held cube remains aligned while outer panels continue their original loop.
- **Still and return:** `?motion=still` remains at frame1/time0/pulses0 after a click and Enter. The preserved V1 route opens; Back returns to V4 still, then Back restores V4 animation, observed at frame3138/time53.965/coreResttrue/tilt0.

Document width/height matched the viewport at all four sizes. The canvas target was inside the viewport and was reached using native keyboard/pointer input rather than locator auto-scrolling. Chrome's captured warnings/errors were empty. The extension badge visible in native screenshots is unrelated to the site. Viewport override was reset and the owned review tab closed.

## Checks and limits

All **9 model tests pass**. They cover cube holds/monotonic turn, corner/jewel/nose alignment across five aspect ratios, marked-panel geometry, loop seams, original panel phase separation, full-cycle bounds, bounded pulse/buffer size and adjacent-sheet collisions. The final geometrically strengthened marked-panel test was rerun successfully after its test-only update; runtime artifact stayed unchanged.

This is desktop Chrome with emulated viewport sizes and pointer input, not a physical iPhone/Safari check. Native OS reduced-motion, real multitouch, screen-reader speech, forced graphics/asset failures and thermal/battery performance were not retested. The still-query path and existing gesture boundaries were exercised. This reviewer did not publish or verify a new hosted deployment.
