# Shandao: Fire Aura and Dissolution

Two independent, reference-led ASCII motion studies in the same project. Keep the approved koi/Buddha, Night Drive, lotus and saved skeleton studies intact. These pages have no commerce navigation, scrolling, comparison interface, sound, tracking or runtime CDN requests.

## Current creative scope

Steven supplied two portrait-format JPGs on December 4, 2026. The first is an already-ASCII image of a dark frontal figure with bright eye-shaped anchors, a luminous exterior field and lower chest texture. Preserve that exact composition while the exterior field rises as fire. The provisional Shandao lettering is centered on the chest, with a restrained ember/glow effect.

The second is a stippled/glyph portrait of a woman, including her hand. Preserve forehead, visible eye, nose, lips, jaw, neck and hand while selected columns dissolve and reform downward. Use actual locally served Chinese characters mixed with Latin ASCII. Place the provisional lettering at the lower right. Neither scene pretends to animate a new 3D camera from a single reference image.

Final brand typography, logo and palette are pending Steven's forthcoming mood boards/storyboards. Current marks are placeholders to validate placement and motion only; do not declare them final or overwrite the other scenes' identity. Later non-ASCII video references are saved in the workspace `references/evolving-video/`, outside this runtime. Steven explicitly deferred that direction.

## Rendering and masks

The JPGs are sampling inputs only. An offscreen luminance reduction suppresses their existing fine glyph texture; the final screen contains fresh Space Mono/CJK atlas glyphs against black, with no image beneath them. A modest horizontal-neighbor filter suppresses isolated baked vertical lines in the woman reference before adding moving streams.

`field.js` authors normalized masks. Fire uses a manually drawn negative-space figure polygon, eye protection and a lower-body exclusion. The fire field uses upward traveling coupled waves, fine filaments, restrained source displacement and sparse rising embers only in the exterior mask. Figure, eye and chest samples stay anchored. Woman masks protect major facial and hand anchors; the right contour and selected edge regions release into larger falling Hanzi/ASCII lanes. A continuous face baseline survives every phase.

The low-resolution motion field is rendered once per glyph cell, followed by an atlas pass. Two draws per frame; no per-frame particle allocation. All continuous motion frequencies share a 16-second cycle. The visible character substitutions are discrete; the overall motion is periodic, not a claim of optical-flow reconstruction from a video.

## Layout and motion contract

Contain the full source aspect ratio at all sizes, centered with surrounding black. Phone portraits occupy most of the screen; landscape retains the complete figure/hand rather than cropping. Both subjects and wordmarks fit 390×844, 320×400, 844×390 and 1440×900 with no page overflow.

Tap or keyboard Enter/Space pauses/resumes for inspection; no separate visible buttons. Holds, drags and multipointer input are rejected, and browser pinch is permitted. System reduced motion and `?motion=still` show a complete still composition. Visibility changes suspend the animation; page exit releases owned graphics resources; browser Back may restore a suspended page. Actual device and lifecycle claims must be supported by QA evidence, not inferred from source alone.

## Provenance and pending work

The user supplied the reference images; source ownership/license beyond that is not independently established. Do not claim these references as original Shandao artwork. The renderer, shader fields and masks are authored here. Space Mono and the existing Noto Sans SC subset retain their OFL notices. The latter contains exactly 54 supported Hanzi; no missing-font substitutions are required when it loads. New original logo/mood-board assets will be credited separately when supplied.

Read the shared UX review playbook for responsive containment, interaction and evidence. No third-party effect package or external visual code was installed. The shared design-resource index was consulted; project identity remains specific to these references.

## Portfolio publication preference

On December 4, 2026, Steven explicitly approved publishing these drafts and supplied reference images, then requested public access for employers and resume use. Keep these Shandao study pages and their repository backup public unless he requests a different audience. This preference concerns Shandao portfolio work, not unrelated accounts or private material.
