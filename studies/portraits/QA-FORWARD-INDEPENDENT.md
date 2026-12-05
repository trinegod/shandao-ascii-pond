# Independent review — portrait Forward Lean revision

December 4, 2026. Reviewed `portraits-forward-v4` at `http://127.0.0.1:5198/` and `/dissolve.html` through native Google Chrome/CUA. Scope: restored black fire silhouette, brighter Split Phase mark, smaller style-13 Forward Lean woman mark, and modest stream increase. No implementation edits by this reviewer.

## Artifacts and tests

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 821076 | `f33130196a40556286d8de97381418c58bc8a84d1db0ebce3599d2aefa3adcae` |
| `dist/dissolve.html` | 821056 | `627e2a8e41fb5cb524dcd4619b549aad647b7423635bc0115a241a3862f118ea` |

Final source tests: **10/10 passed**, including restored-face/no-relief assertions, anchor masks, burst bounds, brand timeline, containment, shader cleanup and gesture rejection. The source now returns zero in fire's former relief channel and no longer adds authored face relief in the shader. The brighter mark is a CSS palette/brightness adjustment. Forward Lean is a local vector asset using the same accurate 山道 contours; it introduces no runtime network dependency or GPU resource. Existing source sampling and glyph-only scene rendering remain in place; the selected marks are SVG vectors.

## Visual and layout results

Both entries were inspected at 1440×900, 390×844, 320×400 and 844×390 browser viewport overrides. Zero page overflow was reported. Complete source framing, woman's fingers/hand and the existing feathered portrait boundary remain intact.

Fire again has the requested dark negative-space face with its original bright eye anchors, without the invented mouth/cheek/jaw lines. The warm full-width aura stays active around it, and the brighter outlined mark remains centered and readable at all four sizes.

The woman mark now has the forward-leaning Latin/Chinese treatment of selected style13, rather than the prior vanishing-point/extruded treatment. Its smaller green form stays clear of the wrist. SHANDAO and 山道 are readable, though the short-screen Latin word is small by design. The slight stream increase did not erase the facial baseline or hand in inspected states.

| Viewport | Woman mark container (x, y, width, height) |
| --- | --- |
| 1440×900 | 1268, 775.23, 148, 96.77 |
| 390×844 | 272, 756.62, 100, 65.38 |
| 320×400 | 220, 328.39, 82, 53.61 |
| 844×390 | 744, 318.39, 82, 53.61 |

Fire geometry/placement remains the same as `QA-DEPTH-INDEPENDENT.md`: phone mark273px wide, short portrait137.20px and short landscape133.77px. No face/mark overlap was seen.

## Actual journeys

- Fresh fire entry: native Tab focused `#scene`, Enter accepted burst1, heat .993, time13.392, with phase `living`. Phone click during that active pulse respected cooldown (count stayed1). Space paused at14.174/heat .682, and short-layout resizes kept the scene time fixed.
- Fire `?motion=still`: time0.000/frame2/heat0, fully assembled mark; pointer and Enter did not activate it. Back restored paused14.174 and cleared the transient pulse, as designed.
- Woman phone tap paused at3.151; Enter resumed; Space paused at3.583. Mark and canvas remained contained through all four sizes.
- Woman `?motion=still`: time0.000/frame2, completed mark; pointer and Enter were ignored. Back restored3.583 paused.
- Current Chrome console error/warning log was empty.

No new confirmed defect was found in this scoped portrait revision. The separate Folded Path study has its own independent report and is not evidence for these routes.

## Limits

Viewport overrides are not physical-phone tests. No physical touch, Safari, screen reader, OS reduced-motion toggle, forced resource failure, actual hidden-tab transition, isolated performance or thermal run was added here. The reduced-motion query path, native mouse/keyboard and browser history were exercised. Source/visual checks support anchor preservation; this was not a GPU pixel-difference comparison. Hold/drag/multitouch contract coverage remains the existing model tests and earlier native hold/drag checks because that code is unchanged. Screenshots were inspected through CUA, not saved as image files. No publication or other Shandao project was modified by this review.
