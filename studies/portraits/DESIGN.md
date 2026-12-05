# Shandao: Fire Aura and Dissolution

Two independent, reference-led ASCII motion studies in the same project. Keep the approved koi/Buddha, Night Drive, lotus and saved skeleton studies intact. These pages have no commerce navigation, scrolling, comparison interface, sound, tracking or runtime CDN requests.

## Current creative scope

Steven supplied two portrait-format JPGs on December 4, 2026. The first is an already-ASCII image of a dark frontal figure with bright eye-shaped anchors, a luminous exterior field and lower chest texture. Preserve that exact composition while the exterior field rises as fire. The selected 20 / Split Phase Shandao mark is centered on the chest. Its outlined halves enter from opposite sides with identical timing. A narrow outline shine crosses the entire word during assembly, followed by a brief O-end gleam. Both effects play once. Warm seam accents connect it to the aura.

The second is a stippled/glyph portrait of a woman, including her hand. Preserve forehead, visible eye, nose, lips, jaw, neck and hand while selected columns dissolve and reform downward. Use actual locally served Chinese characters mixed with Latin ASCII. Place the smaller 13 / Forward Lean mark at the lower right, clear of the hand. Both Latin and 山道 rows share the same forward shear and rising baseline. Neither scene pretends to animate a new 3D camera from a single reference image.

The latest December 4 direction selects styles20 and13; earlier14/18 artwork remains in history. These are original vector interpretations of the supplied references, retained for further visual revision. The portrait logo now uses lighter green #9ee9b1, jade #4bba7b and deep green #195a37 following Steven's request to try green instead of red. Fire keeps its cream/warm-red outline accents. Style 22 is a fallback, not an active alternative or switch. Later non-ASCII video references are saved in the workspace `references/evolving-video/`, outside this runtime. Both clips were locally decoded and assessed as feasible browser effects; the selected traveling tunnel is now developed separately in the Folded Path study. The evidence remains in the surrounding workspace references/evolving-video/ANALYSIS.md.

## Rendering and masks

The JPGs are sampling inputs only. An offscreen luminance reduction suppresses their existing fine glyph texture; the final screen contains fresh Space Mono/CJK atlas glyphs against black, with no image beneath them. A modest horizontal-neighbor filter suppresses isolated baked vertical lines in the woman reference before adding moving streams.

`field.js` authors normalized masks. Fire uses a manually drawn negative-space figure polygon, eye protection and a lower-body exclusion. The fire field uses upward traveling periodic noise, shaped tongues, curls, fine filaments and sparse embers in warm orange/gold. It extends across the viewport beyond the contained portrait, with a soft transition instead of stretching the person. Existing figure, eye and chest samples stay anchored. The user rejected the v3 authored facial relief. ChannelB is now zero: preserve the original black silhouette and original eye samples, without an invented mouth or face contours. Woman masks protect major facial and hand anchors; the forehead, jaw/chin, right contour and selected edge regions release into falling Hanzi/ASCII lanes. Two complementary advection phases blend through their reset points so there is always a descending sample. A continuous face baseline survives every phase; the eye, nose, lips and hand retain their protected tonal anchors.

The low-resolution motion field is rendered once per glyph cell, followed by an atlas pass. Two draws per frame; no per-frame particle allocation. All continuous motion frequencies share a 16-second cycle. The visible character substitutions are discrete; the overall motion is periodic, not a claim of optical-flow reconstruction from a video.

## Layout and motion contract

Contain the full source aspect ratio at all sizes, centered. Fire adds a procedural glyph aura across the surrounding viewport; the woman retains black outside her portrait. Phone portraits occupy most of the screen; landscape retains the complete figure/hand rather than cropping. Both subjects and wordmarks fit 390×844, 320×400, 844×390 and 1440×900 with no page overflow.

Fire tap/Enter triggers a 2.6-second aura boost with a 2.8-second cooldown; it resumes a paused fire scene. Space pauses/resumes without a new burst. Woman tap/Enter/Space pauses/resumes for inspection; no separate visible buttons. The scene clock drives the one-time logo entrance and burst envelope. Still mode immediately shows fully assembled marks and rejects boosts. Holds, drags and multipointer input are rejected, and browser pinch is permitted. System reduced motion and `?motion=still` show a complete still composition. Visibility changes suspend the animation; page exit releases owned graphics resources; browser Back may restore a suspended page. Actual device and lifecycle claims must be supported by QA evidence, not inferred from source alone.

## Provenance and pending work

The user supplied the reference images; source ownership/license beyond that is not independently established. Do not claim these references as original Shandao artwork. The renderer, shader fields and masks are authored here. Space Mono and the existing Noto Sans SC subset retain their OFL notices. The latter contains exactly 54 supported Hanzi; no missing-font substitutions are required when it loads. The two additional user-supplied mood-board images are saved in references/. The Latin vector paths are authored here; Chinese path contours derive from the existing OFL Noto Sans SC subset. Preserve both font notices. The board images are documentation only, not runtime layers.

Read the shared UX review playbook for responsive containment, interaction and evidence. No third-party effect package or external visual code was installed. The shared design-resource index was consulted; project identity remains specific to these references.

## Review refinement

Independent review found a small phone overlap between the initial 146px perspective lockup and the lower wrist. Version 2 reduced the phone lockup to128px. This refinement further reduces it to112px, keeps18px right/22px bottom clearance at390×844, tightens the Chinese row by14SVG units and crops unused viewBox padding. Desktop is168px and short screens90px. This preserves both the hand and legible Chinese structure. Thin fire outlines use non-scaling strokes to remain continuous at the 141px short-screen width.

## December 4 detail pass

Increase offscreen luminance sampling resolution by1.5× per axis and reduce glyph-cell width: phone fire4.1→3.1px and woman3.4→2.6px; desktop fire5→3.8px and woman4.1→3.1px. At390×844 this gives125×181 fire cells and150×216 portrait cells, approximately73% more samples than version2. Higher density is coordinated with shadow lift, brighter glyph ink and explicit contour/melt masks; it is not random character scrambling. Background remains black between glyphs.

The fire logo moves slightly upward on the chest (normalized y.735), stays optically centered and is70% of the contained portrait width with320px cap. Its two halves now share one eased progress value; the earlier stagger that looked like catch-up is removed. The shine uses one word-wide gradient through a vector-outline mask so it crosses letters in sequence. There is no extra perpetual shine animation.

The render budget remains two GPU passes, display DPR≤2 and30fps painting. The denser grid and richer shader do more work; these are implementation caps, not a measured phone frame-rate guarantee. Test physical-device heat/performance before treating this as production mobile optimization.

## Latest direction: Forward Lean and restored silhouette

The v4 fire revision removes all authored facial-relief geometry and its shader contribution. Existing warm full-width aura, protected eye/chest sampling and tap boost remain. Split Phase outline weight increases1.05→1.24, shine mask1.8→2.2, and the mark receives a modest brightness/halo lift. No further redesign of the fire study is intended.

Dissolution uses the new13 Forward Lean SVG in `brand-direction-assets.js`, with original Latin lettering and retained OFL Chinese contours. Width is148px desktop,100px phone and82px short-screen; safe insets remain. Green #a3e9b3 integrates it with the existing brighter green portrait. Stream carrying and drip gain rise slightly; face/hand masks remain unchanged. Earlier QA sections are historical; see QA-FORWARD-PRIMARY.md and QA-FORWARD-INDEPENDENT.md for current evidence.

## Lustre refinement — current v5

The user requested the woman mark22px left and28px higher on regular screens (16px on short screens). It is now pale desaturated jade #acc9b8 at92% final opacity, with a softer local shadow. Its size and Forward Lean contours remain unchanged. The portrait renderer itself is unchanged in this pass.

Fire removes sampled shirt/chest texture with a smooth source-luminance fade across normalized y.57–.68, leaving black under the smaller centered chest mark. The original eye/head samples stay intact. Mark width is56% of the contained portrait, capped264px, versus70%/320px previously. Flame-field light is14% stronger and glyph-ink gain2.15→2.30. The mark's synchronized entrance stays; after4seconds a1.7-second outline sweep and brief Ogleam repeat every6.4seconds with quiet intervals. Pausing freezes that clock; still mode has no shine. The field repeats every16seconds; the recurring shine has its separate6.4-second period, so claims about16seconds refer to the field only.

Current evidence: QA-LUSTRE-PRIMARY.md and QA-LUSTRE-INDEPENDENT.md. Earlier review sections and older QA documents describe prior versions.
