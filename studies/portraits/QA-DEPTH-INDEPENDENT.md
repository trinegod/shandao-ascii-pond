# Independent review — portrait depth refinement

Reviewed December 4, 2026, version `portraits-depth-v3`, at `http://127.0.0.1:5198/` and `/dissolve.html`. Scope: full-width fire aura, authored stable facial relief, increased glyph detail, continuous woman streams, synchronized split mark and single shine sweep, tighter jade mark, and affected interactions. The updated `DESIGN.md` and Steven's shared UX playbook were applied. No runtime files were edited by this reviewer.

## Final artifacts

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 842435 | `2287c88a3ecdea7999135032041b5ff17ea6773d8471701f2d61551b2280ed7b` |
| `dist/dissolve.html` | 842415 | `fb44515d1e95b4e5d28d51dccb97207186810cf86da4aeaa30eb301860a2cd79` |

Native Google Chrome was controlled through CUA in a separate temporary tab. Desktop 1440×900, phone-shaped 390×844, short 320×400 and landscape 844×390 were browser viewport overrides, not physical-device tests. Final woman edge feather and fire word-wide shine were reloaded and checked after their targeted corrections. The tab was closed and viewport override reset.

## Finding and resolution

The first depth candidate exposed a hard rectangular woman boundary: at 390×844, increased green streams abruptly met black at source y73.4 and approximately y770; desktop showed straight side cutoffs around x473.3 and x966.7. Source inspection confirmed that the stream remained nonzero at the source edge while the exterior returned black.

The final shader multiplies **both** woman light and stream by an internal feather: x0–.045/.955–1, y0–.045/.965–1. All four sizes were rechecked. The abrupt cutoff is softened, with recognizable face, fingers and hand retained. The woman intentionally remains a contained portrait with black side margins; the correction does not make that composition full-width. No remaining confirmed functional blocker was found in this review.

## Visual assessment

Fire now has distinguishable amber/orange shafts, brighter cores, curls and sparse sparks across the full viewport. They continue into the formerly empty side areas without stretching the central figure. No abrupt vertical join was seen at the contained portrait's upper/side aura boundaries in the four inspected layouts. The treatment reads as broad stylized rising fiery bands; it is not a physically simulated flame with individually tracked volumetric tongues.

The new brow/eye/nose/cheek/jaw/neck relief makes the dark face more recognizable. These contours stay in place during changing aura phases and boosts. They are newly authored illustrative detail, not recovered detail from the mostly black supplied face. Source geometry/aspect and the lower body stay contained. At short landscape the figure is necessarily small, while the generated field fills the width.

The woman is visibly brighter and greener, with denser coordinated glyphs. Moving green tracks are more apparent through the crown/forehead and along the jaw/chin/right edge; the eye, nose, lips and complete hand remain readable across observed phases. The face baseline never disappears. The source uses downward advected luminance samples with two complementary phases; the effect is fine flowing character texture rather than large separated fragments. Individual glyphs become very fine at short sizes; no missing-character boxes were seen and `data-cjk=true` remained active.

The jade mark is smaller and tighter, reads as SHANDAO / 山道, and clears the hand. Fire stays an outlined vector wordmark over glyph scenery. No source-photo underlay or mood-board raster layer was introduced.

## Layout evidence

All four layouts retained the complete source composition and reported zero document overflow. Canvas targets were inside the viewport before native input. Final wordmark containers:

| Viewport | Fire (x, y, width, height) | Woman (x, y, width, height) |
| --- | --- | --- |
| 1440×900 | 565.65, 622.97, 308.70, 68.59 | 1248, 769.90, 168, 102.10 |
| 390×844 | 58.50, 574.96, 273, 60.66 | 260, 753.93, 112, 68.07 |
| 320×400 | 91.40, 276.88, 137.20, 30.48 | 212, 327.30, 90, 54.70 |
| 844×390 | 355.12, 269.95, 133.77, 29.72 | 736, 317.30, 90, 54.70 |

The phone grids were 125×181 fire and 150×216 woman. This is a verified density change, not a measured performance improvement.

## Actual journeys

- **Synchronized entrance:** fresh desktop fire at time .719 had equal upper/lower opacity .280845 and opposite translations ±66.1623. Another early capture at .976 again had equal opacity .594342 and translations ±37.3205. The lower half no longer lags. The later final outline mask uses one gradient across the word; at time 1.526, shine=.912 and gradient translation 179.104 were observed with assembled halves. At 3.058, assembly was complete and shine/gleam were both zero. No repeating per-letter shine was visible in that final inspection.
- **Fire boost:** native Tab focused the canvas; Enter produced burst 1, heat .966, phase `living` at time 14.074. At 390×844 two rapid clicks accepted only one further burst: heat .947 at 25.563, then zero at 27.663 while frames advanced 678→732. Screenshots showed stronger outer flames, with stable facial contour placement. A 700 ms hold and approximately 100 px drag did not add a burst. Space paused at 41.588; resizing to both short layouts kept that time fixed.
- **Fire still/Back:** `?motion=still` rendered time 0.000/frame 2, heat 0 and completed mark; pointer/Enter did not restart it. Back restored the prior paused time 3.059 and completed, unlit shine/gleam state.
- **Woman controls:** native Tab→Enter paused the desktop scene at 36.835/frame 959. A 700 ms hold and approximately 100 px drag left both unchanged. Space resumed. The final feather build's short-size native tap paused at 14.969; both source and mark remained contained.
- **Woman still/Back:** final `?motion=still` stayed at time 0.000/frame 2 after pointer, Enter and Space input. The mark was complete. Back restored 14.969 paused, rather than replaying the entrance.
- Current Chrome console error/warning log was empty after the final checks.

The fire behavior/most geometry checks preceded the final localized woman-feather and logo-gradient corrections. Those final changes were then inspected directly; input/lifecycle code and other rendering formulas were unchanged.

## Source and tests

Final `npm test`: **10/10 passed**. Tests cover burst bounds/cooldown/settling, synchronized single-play brand state, still completion, fire exclusions, woman anchors, new contour and crown/jaw masks, finite raster ranges, four-size containment, phase closure, shader allocation cleanup and hold/drag/multiple-pointer rejection.

The new fire extension is procedural and uses the existing glyph-field/post pipeline. Stable relief occupies its own source mask channel and has no phase or heat term. The woman retains at least a substantial undissolved base beneath bounded removal; streams are reduced at protected anchors and now fade at the perimeter. Downward sampling uses source coordinates above each destination and complementary weights through resets.

Rendering remains two GL passes with reused resources and no per-frame particle allocation. Larger source sampling, denser grids and richer field math add work even though draw count is unchanged. Brand shine adds a bounded SVG mask/gradient. Existing disposal, context-loss message, hidden-document suspension and persisted-history handling remain in place. No new external runtime dependency was added.

## Limits

No physical phone, Safari, screen reader, actual multitouch/pinch, native OS reduced-motion switch, actual hidden-tab transition, forced context/font/image failure, isolated frame-pacing run, thermal check or memory profile was performed in this revision. Reduced motion was exercised with the documented query; held/drag input used a native mouse. Model tests cover multipointer rejection. Visual comparisons and mask/source tests support the stability findings; this was not a deterministic GPU pixel-difference or optical-flow measurement, and no sustained frame-rate claim is made.

Screenshots were inspected through CUA but not saved as image files. Chrome's floating green extension control is unrelated to the study. This review covers local artifacts only, not publication or GitHub state.
