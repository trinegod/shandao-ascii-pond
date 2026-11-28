# Pond primary browser review — November 27, 2026

Environment: Codex in-app browser on the host Mac. Viewport overrides are desktop/mobile-size emulation, not a physical phone or Safari. No music, microphone, notes or audio UI is implemented.

## Visual and rendering checks

The public reference reel was revisited in the browser, including its visible koi, lilies, flowers and dark pond. The first implementation's koi were too thin; body width, scale, palette and glyph weight were revised. The central lily was reduced so the koi remain prominent. The actual approved wheel and Round Block logo were reused, with provenance recorded in the research report. Fish body patterns are deterministic in object coordinates; fins and tails follow a continuous bend and their glyph strokes turn with heading.

Canvas2D's first desktop sample was too slow: 159 intervals over the ten-second control, mean63.836ms (15.665fps), p95 118.4ms and max202.1ms at1280×800. Per-glyph drawImage calls were replaced with a WebGL2 instanced batch for each layer. The first GPU sample recorded264 intervals, mean37.939ms (26.358fps), p95 52.4ms, max83.7ms at the same size. Both are foreground in-app observations, not physical-device or steady-frame-rate claims.

The GPU paused-pixel check compares all RGBA bytes across1.1seconds: water0 changes, fish0 changes, plants0 changes. Earlier Canvas2D screenshot byte arrays and getImageData differed slightly even for the never-animated plant layer; those failed comparisons are not counted as a pause pass. The final GPU check is the authoritative freeze evidence. The SVG fallback is display:none while the live scene is ready, and the renderer receives only an atlas of font glyphs, never a pond/fish image.

## Primary journeys checked during implementation

- 390×640: document and canvases measured exactly390×640; no horizontal or vertical document overflow. Enter the tea house measured x103.6/y357.2,182.8×44px, inside the viewport before activation. The Shop dialog opened with visible heading focus. The visible West Lake Longjing card was activated; correct details and PageDown internal scrolling worked. Escape returned to the central entry with scrollY0.
- 320×400: document measured320×400. Entry x68.6/y227.25,182.8×44px; motion x94.3/y353,131.4×44px; direct Shop x217.45/y6,88.55×44px. All were reachable. The fixed dialog header/navigation remained inside the viewport. Native Tab brought the first tea card fully into view at y254.58–390.88 before Enter. Product PageDown changed the panel scrollTop to266 while document scrollY remained0. Tea guide → Tab brought Green tea to y326.78–390.78 before Enter; it expanded. Return to pond restored entry focus and scrollY0.
- 1280×800: document measured1280×800. Entry x548.6/y456.18,182.8×46px. Native scrolling over the landing left both scrollX and scrollY at0. Water/fish/plants occupied the full page; all fish palettes, large character silhouettes and the centered identity were visually inspected.

Independent source review fixed cumulative fish scaling on repeated resize. Further source corrections preserve explicit motion choices, suspend rendering while hidden or while a tea panel is open, and retain prior product-card focus/list scroll when returning inside the dialog. Final production retests are appended below after the final build.

## Limits

Independent browser access was unavailable to the child agent. Its code/model review is separate from the primary browser checks. Native mobile touch/pinch, physical-phone GPU pacing, Safari and real OS motion-preference changes are not certified. The no-JavaScript path presents static glyph art and an enable-JavaScript notice; interactive tea panels require JavaScript. The tea collection is illustrative, with no prices, stock, payments or checkout. At320×400 the model's ten-minute visibility sample had a1.5second interval with all fish bodies out of view; fish naturally leave and return at the edges.


## Final GPU and production checks

The final premultiplied, slot-isolated GPU renderer compiled and rendered successfully. At390×640, a ten-second sample recorded300 intervals: mean33.383ms (29.955fps), p95 34.9ms, maximum49.1ms, with six koi. A subsequent paused-pixel check on all active contexts again found zero changed bytes in water, fish and plants. The permanent context-loss guard prevents animation from restarting after graphics failure.

The development Test graphics fallback control lost the fish context. All three live canvases became hidden, the glyph SVG became visible, and the motion control disappeared. Direct Shop tea still opened the collection; Return to pond restored the direct Shop focus and retained the fallback. The central entry test was obstructed by the development inspection panel, so that click was not counted; production has no inspection panel. The diagnostic now refuses pixel comparisons on lost contexts.

Production script `index-CP8wMTjb.js` was verified in the actual document at localhost4175. At320×400, entry → three native Tabs reached Ripe Pu-erh with the whole target visible at x40/y179.67,240×136.30px, panel scrollTop470. Enter opened the correct product. Browser Back restored that same card, focus, rectangle and scrollTop470. Escape restored the central entry, closed the dialog and left scrollY0. At1920×1080, the document/canvas measured exactly1920×1080; entry x868.6/y596.18,182.8×46px. Entry → About → Return to pond passed. No production console errors/warnings were reported. Temporary viewport overrides were reset.

Independent source review corrected a GPU alpha-filtering issue and made slot sampling explicit. Its pure numeric boundary check is recorded separately; the primary browser's final active-context results provide actual GPU evidence. The historical ten-minute fish-visibility sample used the earlier Canvas2D pad mask and should not be presented as a GPU visibility guarantee.


Final small-control adjustment: About now has a44×44px minimum target. The resulting production bundle `index-D0cd38Zg.js` and stylesheet `index-DB-yn0OL.css` were reloaded from localhost4175. At320×400 all three panel links fit; About measured44×44px. The Ripe Pu-erh → browser Back → Escape journey passed again with the same restored card rectangle and scrollTop470. No app changes followed this final production check.
