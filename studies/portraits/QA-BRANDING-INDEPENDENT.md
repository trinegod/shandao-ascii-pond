# Independent review — selected branding and fire response

December 4, 2026. Reviewed `portraits-brand-v2` against the supplied Photo 3/Photo 4 mood boards, the updated `DESIGN.md`, and Steven's shared UX playbook. Scope: original vector interpretations of 20 / Split Phase and 14 / Vanishing Point + 18 / Isometric Gate, their placement/entrances, fire interaction, and preservation of the supplied portraits. No runtime files were changed by this reviewer.

## Final artifacts

| Entry | Bytes | SHA-256 |
| --- | ---: | --- |
| `dist/index.html` | 838135 | `d3b589e1c7c1bc5ea224544374a20d3dc929a81f963355196a89fe536ee9c9b9` |
| `dist/dissolve.html` | 838115 | `70cee84b99b8f0d80310e63720dff3d473f63b2b27aea05895a91d0c0e820296` |

Actual entries were tested through native Google Chrome/CUA at `http://127.0.0.1:5198/` and `/dissolve.html`. Four browser viewport overrides were used: 1440×900, 390×844, 320×400 and 844×390. These are emulated dimensions, not physical-phone results. The final palette/clearance build was reloaded and rechecked. Its only final changes were woman-specific CSS; fire runtime behavior was unchanged from the full fire journey immediately before it. The temporary Chrome tab was closed and viewport override reset.

## Finding resolved

The initial 146px woman mark overlapped the lower-right hand/wrist at 390×844. Its container occupied x226–372, y720.62–822, and Latin strokes crossed the wrist edge around x232–244. Reducing the phone width to 128px moved the final container to **x244–372, y733.12–822**; actual painted strokes start farther right. The final screenshot shows clear separation from the wrist. Short-screen width remains 100px and was already clear. No remaining confirmed functional or placement blocker was found in this bounded review.

## Visual result and layout

Fire's slanted cream outline, warm split seam, opposite-direction assembly and O-end gleam visibly relate to the selected Split Phase reference. Both halves return to `translate(0 0)` at rest; the open counters and lettering remain readable at the approximately 141px short-screen width. The mark stays centered on the chest and does not cover the facial anchors.

The woman's Latin row recedes across a shared perspective with the extruded 山道 row. Both characters remain recognizable and accurately formed; the contours are derived from the bundled Noto Sans SC glyphs rather than approximated invented strokes. The final pale-jade front, sage top and deep-green sides harmonize with the portrait. These are interpretations of the boards, not exact raster copies. The small final Latin letters are necessarily compact at the 100px short-screen size.

Full source composition, face, fingers and hand remain visible at all four sizes. All measured pages had zero horizontal/vertical overflow. Final mark containers:

| Viewport | Fire (x, y, width, height) | Woman (x, y, width, height) |
| --- | --- | --- |
| 1440×900 | 561.24, 648.45, 317.52, 70.55 | 1226, 740.06, 190, 131.94 |
| 390×844 | 54.60, 597.50, 280.80, 62.40 | 244, 733.12, 128, 88.88 |
| 320×400 | 89.44, 288.20, 141.12, 31.36 | 202, 312.56, 100, 69.44 |
| 844×390 | 353.21, 281.00, 137.59, 30.57 | 726, 302.56, 100, 69.44 |

Short landscape intentionally contains the entire portrait in a narrow centered column with side margins. Artwork stays rendered from glyphs; the newly selected logos are SVG vector shapes. Neither source photos nor mood-board images are displayed under the glyph scene.

## Native journey evidence

**Entrance:** A fresh 390×844 fire load at time 0.849 showed top opacity 0.436 with x translation −51.85, and bottom opacity 0.160 with x translation +77.31. Later both were fully opaque at zero translation. On a fresh desktop load the O gleam was observed at time 2.110 (`gleam=0.043`), then disappeared after assembly. Later scene times beyond 16 seconds retained the complete mark with zero gleam. The single-play state is driven by elapsed time, not the repeating background phase.

**Fire boost:** A native phone click advanced bursts 0→1 and heat to 0.995 while phase stayed `living`; frames advanced 282→296 and time 10.481→10.899. The screenshot showed a visibly brighter, warmer and more active outer aura while the silhouette, eyes and chest stayed in place. Two rapid subsequent clicks produced only one further accepted burst. Heat returned to zero with frames/time continuing (frame 584, time 21.650). A 700ms hold and approximately 100px drag did not increase the count. Native Enter then produced burst 3 and heat 0.991. Desktop Tab reached the canvas before Enter; Enter again produced a visible boost without pausing.

**Pause:** Space paused fire at time 30.282; resizing to both short layouts kept that time fixed while redrawing the grid. The label correctly explained Space resume without a flare versus tap/Enter resume with a flare. Woman retained its separate tap/Enter/Space pause contract. On the final phone build native Tab→Enter paused at 12.444, tap resumed, and Space paused at 12.927. A held press and drag were also rejected in the unchanged woman runtime.

**Still and Back:** Both `?motion=still` entries rendered complete marks at time 0.000/frame 2 with zero heat. Pointer/Enter/Space actions did not animate fire; pointer/Enter did not animate woman. Fire halves were at zero translation, gleam zero; woman opacity was 1. Browser Back restored fire paused at 13.239 and woman paused at 12.927, with assembly complete rather than replaying the entrance.

The inspected Chrome console contained no errors or warnings. All actions targeted the full-screen canvas at coordinates inside the viewport before input; native keyboard focus was verified on `#scene` rather than inferred from DOM presence.

## Code and numerical checks

`npm test` passed **9/9** on the final source. Coverage includes bounded burst envelope, cooldown/non-stacking, settled zero response, one-time assembly/gleam, fully formed still mode, protected fire/portrait masks, raster bounds, source containment, phase continuity, shader failure cleanup, and hold/drag/multiple-pointer rejection.

Source review confirmed:

- One burst envelope lasts 2.6 seconds with a 2.8-second cooldown; repeated input does not accumulate heat.
- Fire heat changes source displacement and illumination inside the authored aura mask. Core/eye/chest samples stay on the stable path, and warm color mixing is weighted by that same region.
- Brand animation uses the scene clock, so pause and reduced motion also govern the entrance. The gleam is restricted to its initial 2.05–2.95-second window.
- New marks add bounded SVG paths and DOM updates; they add no new framebuffer, texture or particle resources. Existing two-pass GL rendering and cleanup remain in place.
- Visibility/media changes reset pending burst heat; persisted Back resumes the prior clock without repeating the entrance. Ordinary page disposal still releases tracked graphics resources/listeners. No new network/font dependency was added for the vector marks.
- The final project documentation now describes the selected styles, green palette, corrected phone width and distinct fire/woman input contracts.

## Limits

No physical phone, Safari, real multitouch/pinch, screen reader, native OS reduced-motion setting, actual hidden-tab transition, forced graphics/font/image failure, or isolated performance/memory measurement was performed in this revision review. Reduced motion was exercised with the documented query path; hold/drag were native mouse actions. Existing model tests cover multiple-pointer rejection. Mask stability was checked by source/model review and visible comparisons, not a deterministic GPU pixel-difference test. The renderer's existing 30fps cap is not a measured sustained frame-rate result.

Screenshots were inspected through CUA but not saved as image artifacts. Chrome's unrelated floating green extension control appeared in captures and is not part of either study. Publication and GitHub release are outside this review; these findings concern the local final build only.
