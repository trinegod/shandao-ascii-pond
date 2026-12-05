# Shandao: Fire Aura and Dissolution

Two independent, reference-led ASCII motion studies in the same project. Keep the approved koi/Buddha, Night Drive, lotus and saved skeleton studies intact. These pages have no commerce navigation, scrolling, comparison interface, sound, tracking or runtime CDN requests.

## Current creative scope

Steven supplied two portrait-format JPGs on December 4, 2026. The first is an already-ASCII image of a dark frontal figure with bright eye-shaped anchors, a luminous exterior field and lower chest texture. Preserve that exact composition while the exterior field rises as fire. The selected 20 / Split Phase Shandao mark is centered on the chest. Its outlined upper half enters from the left and lower half from the right, followed by a brief O-end gleam. Warm seam accents connect it to the aura.

The second is a stippled/glyph portrait of a woman, including her hand. Preserve forehead, visible eye, nose, lips, jaw, neck and hand while selected columns dissolve and reform downward. Use actual locally served Chinese characters mixed with Latin ASCII. Place a combined 14 / Vanishing Point + 18 / Isometric Gate mark at the lower right, clear of the hand. Both Latin and 山道 rows use the same perspective. Neither scene pretends to animate a new 3D camera from a single reference image.

The December 4 mood boards select styles 20 and 14/18. These are original vector interpretations of the supplied references, retained for further visual revision. The portrait logo uses pale jade #bcd9c8, sage #629b79 and deep green #234c38 following Steven's request to try green instead of red. Fire keeps its cream/warm-red outline accents. Style 22 is a fallback, not an active alternative or switch. Later non-ASCII video references are saved in the workspace `references/evolving-video/`, outside this runtime. Steven explicitly deferred that direction.

## Rendering and masks

The JPGs are sampling inputs only. An offscreen luminance reduction suppresses their existing fine glyph texture; the final screen contains fresh Space Mono/CJK atlas glyphs against black, with no image beneath them. A modest horizontal-neighbor filter suppresses isolated baked vertical lines in the woman reference before adding moving streams.

`field.js` authors normalized masks. Fire uses a manually drawn negative-space figure polygon, eye protection and a lower-body exclusion. The fire field uses upward traveling coupled waves, fine filaments, restrained source displacement and sparse rising embers only in the exterior mask. Figure, eye and chest samples stay anchored. Woman masks protect major facial and hand anchors; the right contour and selected edge regions release into larger falling Hanzi/ASCII lanes. A continuous face baseline survives every phase.

The low-resolution motion field is rendered once per glyph cell, followed by an atlas pass. Two draws per frame; no per-frame particle allocation. All continuous motion frequencies share a 16-second cycle. The visible character substitutions are discrete; the overall motion is periodic, not a claim of optical-flow reconstruction from a video.

## Layout and motion contract

Contain the full source aspect ratio at all sizes, centered with surrounding black. Phone portraits occupy most of the screen; landscape retains the complete figure/hand rather than cropping. Both subjects and wordmarks fit 390×844, 320×400, 844×390 and 1440×900 with no page overflow.

Fire tap/Enter triggers a 2.6-second aura boost with a 2.8-second cooldown; it resumes a paused fire scene. Space pauses/resumes without a new burst. Woman tap/Enter/Space pauses/resumes for inspection; no separate visible buttons. The scene clock drives the one-time logo entrance and burst envelope. Still mode immediately shows fully assembled marks and rejects boosts. Holds, drags and multipointer input are rejected, and browser pinch is permitted. System reduced motion and `?motion=still` show a complete still composition. Visibility changes suspend the animation; page exit releases owned graphics resources; browser Back may restore a suspended page. Actual device and lifecycle claims must be supported by QA evidence, not inferred from source alone.

## Provenance and pending work

The user supplied the reference images; source ownership/license beyond that is not independently established. Do not claim these references as original Shandao artwork. The renderer, shader fields and masks are authored here. Space Mono and the existing Noto Sans SC subset retain their OFL notices. The latter contains exactly 54 supported Hanzi; no missing-font substitutions are required when it loads. The two additional user-supplied mood-board images are saved in references/. The Latin vector paths are authored here; Chinese path contours derive from the existing OFL Noto Sans SC subset. Preserve both font notices. The board images are documentation only, not runtime layers.

Read the shared UX review playbook for responsive containment, interaction and evidence. No third-party effect package or external visual code was installed. The shared design-resource index was consulted; project identity remains specific to these references.

## Review refinement

Independent review found a small phone overlap between the initial 146px perspective lockup and the lower wrist. The phone lockup is now 128px, keeping 18px right clearance and 22px bottom clearance at 390×844. Desktop stays 190px; short screens use 100px. This preserves both the hand and legible Chinese structure. Thin fire outlines use non-scaling strokes to remain continuous at the 141px short-screen width.
