# Independent review — Fire Aura and Dissolution

Reviewed December 4, 2026. Scope: the separate `shandao-portrait-studies` implementation, supplied-image composition, glyph rendering, motion masks, lifecycle, and the actual local entry journeys. Shared Steven UX review guidance and this project's `DESIGN.md` were applied. No application files or other Shandao projects were changed by this reviewer.

## Reviewed artifacts

| Entry | Bytes | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 808466 | `03b9eb0b1f31ab69195b21768d02b1c414bed15b3593c15487e6751b97f22a9c` |
| `dist/dissolve.html` | 808519 | `79916e4d1c8c66c3da68e60ee39abc88e265d5f3426f9440bc9ef2721cc430cf` |

Native Google Chrome, controlled through CUA, opened the actual entries at `http://127.0.0.1:5198/` and `/dissolve.html`. Requested sizes were browser viewport overrides, not physical phone tests. The final cleanup build was reloaded before the journeys below. The temporary tab was closed and the viewport override reset afterwards.

## Result and resolved finding

No remaining confirmed functional blocker was found in this bounded review. The initial shader helper leaked an earlier compiled shader when a later compilation failed. The final `gl-program.js` now deletes every allocated shader in `finally`, deletes a partial program on failure, and retains only a successful program for the scene's ownership list. The regression covers vertex failure, fragment failure, link failure, and success. `fail()` also disposes scene resources and listeners before displaying the text fallback.

`npm test` passed all **7 tests**: protected fire regions, woman face/hand anchors, finite mask raster, four-size containment, the 16-second phase boundary, shader failure cleanup, and hold/drag/multiple-pointer rejection. No new tests were added by this reviewer.

## Visual and rendering review

The source JPGs were inspected before implementation. Both contain existing stippled/glyph texture; the renderer reduces and blurs that texture into an offscreen luminance canvas, then samples it into a motion field. The final pass draws fresh atlas glyphs. There is no visible photo element or CSS photo backdrop; the reviewed page DOM had zero image elements. The original is a sampling input, not a raster layer displayed under glyphs.

Fire retains the frontal negative-space silhouette, paired bright facial anchors, lower chest texture, and chest mark. The exterior field visibly changes around that stable shape. The effect reads as a restrained curling/rising aura, with sparse upward sparks, rather than a large flame simulation. The polygon and eye/lower-body exclusions constrain its motion.

Dissolution retains the forehead, eye, nose, mouth, profile, neck and complete hand. Descending edge columns change while the core portrait stays anchored. The result is deliberately subtle; it is not a dramatic whole-face disintegration. Full-frame captures at elapsed 0.945, 7.946 and approximately 21.8 seconds retained recognizable face and hand placement. Character strokes are visible, but individual Hanzi are very fine at normal full-screen scale, especially in short landscape.

An independent parser checked the actual `assets/NotoSansSC-Rain.ttf` TrueType cmap: **54 of 54 required Hanzi map to nonzero glyphs**, with none missing. Runtime `data-cjk` was `true` on both entries. No tofu boxes were seen. The existing font notices and source-image provenance are documented by the project; this review does not establish ownership of the supplied reference art.

The wordmarks remain provisional pending Steven's mood boards. Their present placement was checked, not approved as final typography.

## Layout evidence

Both entries reported zero horizontal and vertical overflow at every size. Canvas bounds were the viewport; all pointer targets used below were inside it before input. A native scroll attempt on the 390×844 woman entry left `scrollX` and `scrollY` at zero.

| Viewport | Fire source rectangle (x, y, width, height) | Woman source rectangle | Observed result |
| --- | --- | --- | --- |
| 1440×900 | 499.5, 9, 441, 882 | 473.32, 9, 493.37, 882 | Full portraits centered, chest/lower-right marks contained. |
| 390×844 | 0, 32, 390, 780 | 0, 73.40, 390, 697.21 | Full source width, woman hand retained; both marks readable. |
| 320×400 | 62, 4, 196, 392 | 50.36, 4, 219.28, 392 | Complete portrait and hand fit; woman mark at x213.29–302, y358.80–378. |
| 844×390 | 326.45, 3.90, 191.10, 382.20 | 315.10, 3.90, 213.79, 382.20 | Narrow centered portraits with large black side margins, no cropping. |

Fire's short-layout mark remained within x112.88–207.13, y293.68–314.07 at 320×400; landscape mark within x374.88–469.13, y286.08–306.48. The small landscape portrait follows the explicit full-source containment contract; it is not a full-width crop.

## Actual interaction evidence

- From fresh fire entry, native Tab focused `#scene`; Enter paused at time **1.945**, frame **50**. A 700 ms press and an approximately 80 px drag did not toggle or advance that state. Space resumed. A subsequent phone-sized tap paused again at time **13.221**. Resizing while paused redrew for the new grid without advancing scene time.
- On the 390×844 woman entry, a native tap paused at **8.346**, frame **211**. A 700 ms hold and drag left both unchanged. Enter resumed and Space paused at **8.947**. Keyboard focus remained on the scene, and the accessible label and `aria-pressed` reflected each state.
- Both `?motion=still` entries rendered a complete composition at **time 0.000, frame 2**, with `aria-disabled=true`. Native pointer and keyboard input did not restart them. This exercised the query-controlled reduced-motion path, not an OS setting change.
- Browser Back from each still URL restored the previous paused entry and its exact time: fire **13.221**, woman **8.947**. The woman resumed and subsequently advanced to **21.799** with its composition intact.
- Current-tab console error/warning log was empty after both entry journeys.

## Lifecycle and limits

Source review confirmed bounded two-pass rendering, a reused field texture on resize, no per-frame particle allocation, tracked GL resources/listeners, context-loss fallback, suspension for hidden documents, and separate pagehide handling for persisted history versus disposal. The shader allocation failure regression was executed. The successful browser Back/resize cases were executed; forced context loss, blocked image/font/module loading, no-JavaScript entry, an actual hidden-tab transition, and allocation exhaustion were not independently exercised in Chrome.

Fallback is readable text, not a static recreation of the scene. Font failure omits Hanzi while keeping ASCII available. No underlay flash was observed, and source contains no visible reference-image fallback; startup was not filmed frame by frame.

This review did not measure isolated GPU frame pacing or memory, make a 30/60 fps claim, perform a pixel-difference proof of mask confinement, or test physical touch, multitouch/pinch, Safari, phone browser bars, native OS reduced motion, or a screen reader. Pointer hold/drag were native mouse actions; multipointer rejection is covered by the model test and source review. Screenshots were inspected through CUA and were not exported as local image artifacts. A browser extension's floating green control appeared in Chrome captures; it is not part of either study.
