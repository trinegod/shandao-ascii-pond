# Infinite Shrine V1 — primary verification

December 5, 2026, Arizona. Separate new study; no source changes to Buddha Core, Folded Path, Dissolution or other established work.

## Reference and asset validation

The latest upload is a 2.428-second dot-grid wave recording (SHA-256 `c8cd435398da716d4dbdc534b708a0563d1e74a8f69ce1e3ec3ce1c77852757a`). Initial development used the older similarly named tunnel recording; actual frame decoding of the new upload revealed that its tunnel image is only a recommendation thumbnail. The environment was replaced with the correct ordered wave field before publication. See docs/REFERENCE.md; no recording or reference screenshot is included in public source.

Original Polyfork GLBs are locally loaded. Door nodes are animated at their real hinges from zero rather than adding to their already-open export rotations. The doorway has a real opening. Small lantern window inserts make the light visible outside the asset’s dark internal faces. GLB hashes, licenses and dimensions are in ASSETS.md.

## Focused checks

Five pure tests pass for bounded/continuous automatic door motion, camera framing distance, smooth transition reversal, drawing-buffer budget and closed-phase resumption after manual return. Build succeeds with pinned Three.js 0.186.1 and esbuild 0.28.2. No new effect package or remotely executed model source is used.

Primary in-app browser tested the final local artifact at 1440 × 900 and 390 × 844. The scene fills the viewport; shrine roof, base and lantern remain visible in the wide composition. Reflection is reserved by a soft elliptical point mask. Native coordinate activation at 195,422 changes activations 0 → 1 and approaches smoothly to 1 with the door at 1. Final projected shrine bounds at 390 × 844 are [-.815,-.430,.774,.530], wholly inside the viewport. Enter on the canvas returns the scene and updates the control to Approach the shrine.

Canvas/document dimensions are both 390 × 844. Action control is 205.63 × 44 px at x92.18, y775; Credits is 54.61 × 44 px at x323.39,y723. No overlap in this viewport. Credits navigation shows asset names, license and change disclosure; Return to the shrine is visible at x27.3,y27.3 with a 143.17 × 68 px target and returns successfully. Captured browser warnings/errors are empty. Viewport override reset.

Independent review caught a later door snap after manual return and a narrow/short control overlap; both were corrected. It also caught hidden accessible text extending the document; its position now starts at top/left 0. Final independent outcome is recorded separately.

## Rendering scope and limits

82,832 points; the last rendered pass reports 35 draw calls and 6,510 triangles plus points. A planar reflection adds another rendering pass; the dataset is not a total GPU benchmark. Up to 30 fps, 1.2 million output pixels and a 768 × 768 reflection target. The actual point height field has a 32-second phase; independently phased water shimmer means this is continuous artwork, not yet a frame-identical exported video loop.

Models remain low-poly meshes with adjusted vertex color/materials and lighting. Water distortion and glow are authored shading, not fluid simulation. No physical iPhone/Safari, battery/thermal endurance, real touch device or graphics-context failure was tested by the primary reviewer. No Instagram export or posting performed.

Candidate HTML: 645,017 bytes, SHA-256 `db6e88c668fbd410ddfd8dea05bcc36d6ca2622bed59f344b051aa35b8cb17ce`.

Final reveal pass: mark opacity now starts at zero behind the closed grille and resolves between20% and80% door opening. Primary final390×844 reload visually confirms closed doors without visible characters, then the native action reaches approach1/door1 with the illuminated 山道 mark and reflected lettering. No captured warnings/errors. This8-byte bundle refinement changes only the opacity/light mapping and imports the existing easing function.

## Hosted handoff

Public saved version1 from source `17c2e6f77c3075b44ad86050fa878a87dfaf0f93`, deployment `appgdep_6b14b558559c81918062ec890cba218c`, succeeded at https://shandao-infinite-shrine.thescale.chatgpt.site. Primary in-app browser opened this actual route at390×844: the loading message resolved, both GLB models rendered, V1/point-field diagnostics were present, and canvas/document bounds matched the viewport. Native center tap produced activation0→1, approach1/door1 and a visible illuminated 山道 reveal. Shrine bounds remained[-.815,-.430,.774,.530]; no captured console warnings/errors. Viewport reset and live tab shown/marked as deliverable. Physical phone remains untested.
