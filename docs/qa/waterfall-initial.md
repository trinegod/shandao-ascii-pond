# Waterfall destination — primary browser verification

November 27, 2026 (local Arizona date). Production preview: `http://127.0.0.1:4175/` → `/waterfall.html`. Final inspected waterfall bundle: `waterfall-BoDRDFSu.js`. The primary agent operated the Codex in-app browser. These are desktop-browser viewport checks, not physical iPhone/Safari tests.

## Reference and visual result

The supplied share URL resolved to [ansenjeo's waterfall reel](https://www.instagram.com/reel/Df-HyTeOhox/). The video was viewed in the browser at multiple points, including roughly 14 and 36 seconds. It shows a game avatar and changing camera within a dark rock gorge: pale cascades break over irregular ledges, green vegetation surrounds the water, and spray/reflections animate in the lower pool. The website uses a stationary composition and omits the game avatar/UI, as requested.

This is a custom geometry reconstruction of those observed elements, not the creator's original scene or a pixel-perfect copy. No source game model or original renderer was obtained. Space Mono glyphs render the rocks, foliage, falling sheets, drops, spray, mist and pool. Only glyph coverage from a GPU atlas is displayed; the underlying scene render is never displayed as an image. The original Shandao logo and solid tea text remain normal readable graphic/UI elements. The cool blue-gray rock and pale water palette is paired with olive foliage. The mobile camera protects the central falls and impact area, cropping the outer gorge.

Early visual passes exposed an overly narrow upper channel, insufficiently visible foliage and light glyph weight. The channel/foreground vegetation, static rock shading and bold Space Mono atlas were refined before the final production journey. The final scene has 253,471 authored triangles, merged rock/foliage batches, 4,300 bounded water/spray particles and a fixed camera. No new dependency was added.

## Executed journeys and viewport bounds

All reported controls were inside the current viewport before activation. No locator auto-scroll was used to establish reachability. The page dimensions matched each tested viewport and document scroll stayed zero. Only the native tea dialog's reading area scrolls.

| Viewport | Observed bounds / journey |
| --- | --- |
| 1280 × 800 | Shandao logo and enclosing Dharma wheel x440,y200,w400,h400. Clicking it changed the actual document URL to `/waterfall.html` and loaded the final bundle. Logo x28,y24,w116,h71.2. Tea links: Green x392.8,y608,w136,h64; Oolong x572,y648,w136,h64; Pu-erh x751.2,y600,w136,h64. Oolong opened **Big Red Robe**, focused its heading, and visible **Return to waterfall** closed the dialog and restored Oolong focus. Top-left logo returned to the unchanged koi landing. |
| 390 × 640 | Centered fall visually inspected at native scale. Logo x18,y16,w94,h59.6. Green x29.25,y486,w97.5,h58; Oolong x146.25,y518,w97.5,h58; Pu-erh x263.25,y486,w97.5,h58. Graphics-loss/Green tea journey described below. |
| 320 × 400 | From the koi landing, native Tab focused the contained emblem (x25.6,y65.6,w268.8,h268.8); Return loaded the waterfall. Logo x18,y10,w84,h44. Green x12.59,y304,w90,h48; Oolong x115,y324,w90,h48; Pu-erh x217.40,y304,w90,h48. Four native Tabs reached Pu-erh; Return opened **Ripe Pu-erh** and focused its heading. Close remained visible at x124,y15,w162,h44. |
| 800 × 600 | Intermediate layout checked after fixing overlapping tea links. Green x124,y440,w136,h64; Oolong x332,y470,w136,h64; Pu-erh x540,y434,w136,h64. Rectangles are separated. Green opened **West Lake Longjing**; Escape restored its link focus. |
| 640 × 320 | Full short-landscape screenshot inspected. Whole fall/impact retained. Logo x18,y10,w84,h44. Green x74,y233.60,w108,h48; Oolong x266,y248,w108,h48; Pu-erh x458,y233.60,w108,h48. Pu-erh opened the correct preview; close x396.13,y15,w188.88,h44 remained reachable. Escape restored Pu-erh focus. |

At 320 × 400, the Ripe Pu-erh dialog had a 325px reading viewport for 813px content. Native scrolling reached scrollTop488 and exposed the full final preview note at y308.20–371.20; the close button stayed visible and document scroll remained zero. Escape returned focus to Pu-erh. Browser history was also exercised: Back from a tea route restored the waterfall, then Back returned to the koi document; Forward loaded the waterfall again and its renderer resumed. Closing a dialog currently adds the clear-hash route to history, so Back after an explicit close can revisit the tea preview. That behavior matches the existing preview routing and is recorded rather than described as a history-pop close.

The final production page showed no development inspector. The tab's only retained warning was from an earlier development build using removed `PCFSoftShadowMap`; source now uses `PCFShadowMap`. No new production console error or warning appeared in this pass. Temporary viewport overrides were reset and the local waterfall preview retained as the deliverable tab.

## Motion, static regions and performance

Development-only checks ran at `/waterfall.html?inspect`, with the same renderer and no external browser automation. The corrected timing probe records raw frame intervals; only simulation advancement is capped after long delays.

| Viewport | Frames / ten-second sample | Mean FPS | p95 interval | Glyph cells |
| --- | --- | --- | --- | --- |
| 1280 × 800 | 598 | 59.86 | 18.5ms | 32,922 |
| 390 × 640 | 597 | 59.67 | 18.5ms | 12,971 |

These are observed browser pacing samples, not a guarantee for physical phones. Final foliage tint changes only a static material value; no geometry or animation logic changed after these samples.

The stable-scenery diagnostic rendered actual opaque rock/leaf coverage to a mask, then compared scene-target colors at time0 and time5. Across 5,810 covered outer-bank cells, **0 changed**. Elsewhere, 8,768 cells changed. An initial rectangular-region comparison also included animated water visible through gaps; it was replaced with the actual geometry mask so those gaps were not misclassified as rock movement. The final glyph mapping is deterministic for unchanged input colors. This verifies the sampled bank region, not every possible overlap between mist and central rocks.

Water sheets scroll downstream; drops follow the same authored crest-to-foot paths. Spray uses ballistic lifetimes derived from each lift and fades through vertex alpha before reset. Depth testing and opaque depth writes hide water behind rock surfaces; translucent effects do not write depth. Pool foam, rings and the approximate reflection field share the water plane. Static camera framing and particle trajectory contracts are covered by the independent tests. Reflections are an authored animated approximation, not a ray-traced mirror of the entire gorge.

## Fallback and limits

At 390 × 640, **Test waterfall fallback** deliberately lost the scene's WebGL context. The canvas became hidden, the loaded 1440 × 900 glyph SVG became visible, and tea navigation remained available. Green opened **West Lake Longjing** with heading focus; Escape returned focus to Green and scroll stayed zero. The SVG is generated from the same scene geometry/camera, contains 36,000 text glyphs, embeds the existing Space Mono font and includes zero raster images. Its CPU lighting approximates the GPU result and does not duplicate GPU shadows/PBR exactly.

The final test suite passes **23/23**, including seven waterfall-specific checks of deterministic geometry, frame containment, acceleration, actual particle alpha/reset continuity and unchanged static mesh buffers. TypeScript and the multipage production build pass. Three's existing 746.77kB minified / 191.66kB gzip shared chunk still triggers Vite's size warning. See [independent review](waterfall-independent.md) for resolved findings and source-review scope.

Physical iPhone/iPad, Safari, true touch input, native operating-system reduced-motion changes, no-JavaScript startup and prolonged low-power/thermal behavior were not tested. Reduced-motion and visibility lifecycles were inspected in source; browser history restoration was exercised. The tea collection remains illustrative, with no live inventory or payment flow. The original tea site and independent river were left untouched.
