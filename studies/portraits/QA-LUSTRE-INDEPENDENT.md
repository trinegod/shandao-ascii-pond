# Independent review — portrait lustre revision

December 4, 2026. Native Google Chrome/CUA review of `portraits-lustre-v5` at `http://127.0.0.1:5198/` and `/dissolve.html`. Scope: darker sampled shirt, smaller fire mark, brighter aura/ink, restrained recurring shine, and inward/desaturated woman mark. No implementation edits by this reviewer.

## Final artifacts and checks

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 821294 | `ead93f82d94534c0651cf8737ba09ffa828be5d6f7fc0e7f8993b12ff2e1512e` |
| `dist/dissolve.html` | 821274 | `2739c775c07f5e790399a8a5a9a31fb7d1a01e801979446816d11d1735c4b4eb` |

Ten Node tests passed. Source review confirmed the shirt fade acts on sampled fire luminance from normalized Y .57–.68; face/eye anchor masks and portrait framing are unchanged. The aura and fire ink gains do not introduce a raster underlay. The vector mark remains separate from the glyph scene. The recurring shine uses the existing shared timeline, with 6.4-second cycles, quiet intervals and a lower .88 peak after the initial assembly. Still mode returns zero shine. No new GPU resources were added for these changes.

## Visual and layout evidence

Both routes were inspected at 1440×900, 390×844, 320×400 and 844×390 viewport overrides. All had zero page overflow. The fire figure reads as a dark silhouette with the original eye accents; the shirt no longer competes with the outlined mark. Flames still fill the width and retain readable glyph texture. The smaller mark remains readable, although the short-screen word is naturally small.

The woman mark is visibly quieter and further from the viewport edge. It does not cover the face, fingers or wrist in the inspected states. At short portrait size it is close to the lower-right wrist edge, but the visible letter shapes remain beside the hand. The facial baseline and full hand are retained. Computed settled identity opacity was .92.

| Viewport | Fire mark bounds (x, y, width, height) | Woman mark bounds |
| --- | --- | --- |
| 1440×900 | 596.52, 629.83, 246.95, 54.88 | 1246, 747.23, 148, 96.77 |
| 390×844 | 85.80, 581.03, 218.40, 48.53 | 250, 728.62, 100, 65.38 |
| 320×400 | 105.12, 279.92, 109.76, 24.39 | 204, 312.39, 82, 53.61 |
| 844×390 | 368.49, 272.92, 107.02, 23.78 | 728, 302.39, 82, 53.61 |

## Actual journeys

- Fresh fire route: native Tab focused the canvas; Enter triggered burst1 with heat .914 while time advanced to15.648. Phone click later triggered burst2/heat .926 at27.828. Space paused at27.895 and the resized short layouts retained that time.
- Resuming with Space did not add a flare. The recurring shine was observed at49.547 seconds with `shine=.849`, complete assembly and zero heat; it is a passing highlight rather than continuous full-word flicker. An initial selector waiting for shine above .9 was inappropriate for the recurring .88 ceiling; the corrected nonzero selector verified the actual event.
- Fire still query showed time0/frame2, complete mark, zero heat/shine, and disabled control semantics; pointer and Enter did not activate it. Back returned to the existing animated entry.
- Woman phone click paused at9.950. Enter resumed and Space paused at10.383. Still query stayed at0/frame2. Back restored paused10.383. Pointer action did not start the still version.
- Current Chrome console error/warning log was empty.

No confirmed open defect was found in this scoped revision. Earlier gesture/resource findings and their resolution remain recorded in the preceding QA documents.

## Limits

These were Chrome viewport overrides, not physical phones, physical touch or Safari. Native OS reduced-motion, hidden-tab transitions, forced failures, screen readers, GPU mask differences and isolated performance were not newly tested. The query-based reduced-motion path and actual mouse/keyboard/history journeys were exercised. Screenshots were inspected through CUA, not saved as image files. No publication or other project was changed by this review.
