# Enclosing wheel refinement — browser evidence

November 27, 2026. Primary-agent checks in the Codex in-app browser against the local production preview, `http://127.0.0.1:4175/`. Development-only instrumentation used `http://127.0.0.1:5175/?inspect`. These are desktop browser viewport checks, not physical iPhone/Safari tests.

## Delivered composition

Only the centered Shandao emblem remains on the landing. The upper-left brand, pond title, separate Shop/Enter text, lower-left hint and visible Pause control are gone. The entire centered circle is a native link with the accessible name “Enter the Shandao tea house” and a visible keyboard outline. Space Mono pond glyphs, fish shapes, colors and baseline swimming remain intact.

The original tea site's copper-wheel library was copied byte-for-byte. The original wheel and flame WebPs and Round Block logo are reused. Eight flames orbit the stationary hub/wordmark with their world orientation upright, using the original tip deformation and 48-second rotation. No intro timeout remains. Static HTML includes the same eight flames while graphics load or when JavaScript is unavailable. Browser screenshots showed the enclosing wheel, upright flames and stationary lettering; the actual scene rotation attribute changed across observations. Independent tests verify world transforms over a complete revolution.

## Responsive and navigation checks

At each recorded landing size, document dimensions equal the viewport; no page scrolling or clipped entry was observed.

| Viewport | Entry bounds | Evidence |
| --- | --- | --- |
| 1280 × 800 | Centered 400px square | Full pond visual inspection; all original fish palettes visible, legible central identity, no surrounding landing labels. |
| 726 × 913 | x163, y256.5, 400px square | Native browser viewport; wheel enclosing logo with eight upright flames. |
| 390 × 640 | x31.203, y156.203, 327.594px square | Whole entry visible. Open Shop, then Escape returns focus to `enter`; page scroll remains zero. |
| 320 × 400 | x25.602, y65.602, 268.797px square | Tab to sole entry, Return opens Shop and focuses its heading. Native Tab moves to Ripe Pu-erh and scrolls the panel. Product link bounds x40, y179.672, w240, h136.297 are entirely inside viewport before activation. |
| 640 × 320 | x198.402, y38.402, 243.195px square | Whole wheel/entry contained in short landscape; no document overflow. |

At 320 × 400, Return on the focused Ripe Pu-erh link opened the correct detail and focused its heading. “Back to the tea table” was visible at x40, y125, w179.93, h44 before clicking. Back restored the same product focus, bounds and panel scroll position (470px). Escape closed the panel and restored focus to the center emblem. The tested production bundle was `index-DAhhjKq5.js`; the later edit only corrected a development-only diagnostic and documentation.

## Pointer and GPU coordination

A native mouse drag across the upper-left outer lily, from (150,120) to (175,135), exercised the mouse-pointer path. The development inspector reported two ripples, a nearby pad displacement of −0.723px / −0.392px and rotation 0.0171rad. The central pad displacement/rotation stayed exactly zero. GPU `pads[i]` and `angles[i]` uniforms were read individually; all uploaded centers and angles matched the currently drawn pad poses (`maskMatches: true`). This is runtime GPU-uniform evidence, in addition to the independent model coordination tests. The native action held a mouse button; pure no-button hover and physical touch were not separately exercised.

The inspector was corrected to read each uniform element explicitly, because `getUniform(pads[0])` need not return the complete array. This diagnostic is compiled out of production. No application change was needed for mask upload behavior.

## Foreground pacing and fallback

Ten-second development samples included the rotating Three emblem and all active pond layers:

| Viewport / koi | Frames | Mean frame interval | Mean FPS | p95 / maximum interval |
| --- | --- | --- | --- | --- |
| 1280 × 800 / 10 | 269 | 37.226ms | 26.86 | 66.8 / 84.7ms |
| 390 × 640 / 6 | 268 | 37.318ms | 26.80 | 52.2 / 85.7ms |

These are observed pond scheduler intervals in the in-app browser, not a 60fps claim or a separate measurement of the Three renderer. A sustained hover stress sample was not performed.

At 390 × 640, the development graphics-failure control deliberately lost the fish WebGL context. The pond switched to its static glyph fallback, while the emblem remained ready. Clicking the exposed right side of the central entry opened Shop; Escape returned focus to the entry. The debug overlay covers the center on this small viewport, so the coordinate was chosen from observed bounds; the overlay is absent in production. No console errors/warnings were captured before or after this check. The production page was restored and viewport overrides reset afterward.

## Independent review and limits

See [refinement-review.md](refinement-review.md). Seven additional behavior tests cover real Three world transforms/disposal and actual fish/pad coordination, bringing the suite to 16 passing tests. The review's missing static-flame finding was fixed. The production build passes; Three's dynamic chunk is 746.77kB minified / 191.66kB gzip and emits Vite's size warning. The static emblem is available before it loads.

Physical iPhones, Safari, true touch gestures, real operating-system reduced-motion changes, hidden-tab suspension, no-JavaScript browser startup and loss of the emblem's own WebGL context were not browser-tested in this pass. Reduced-motion and lifecycle behavior were reviewed in source. The independent reviewer performed source/model review, not a second browser pass. Shop remains a tea-style preview without live purchasing. The original tea site and independent river were not modified.
