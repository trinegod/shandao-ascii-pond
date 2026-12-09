# Glass Buddha project memory

## December 8, 2026

The user rejected Glass Knot and the oversized Eclipse head direction. The current request is the original spiral moving very fast toward the viewer indefinitely, with the same gray head much smaller, centered, and glass-like, catching and refracting the spiral's light. They authorized finishing while away. Earlier explicit public portfolio and GitHub backup authorization remains applicable.

Implemented an independent scene, `glass-buddha-v1`, with 6.5-unit/second forward travel, a fixed small image-derived relief, live offscreen spiral refraction/reflection, preserved stone-gray features, and additive tap light. No changes were made to the original Spiral Sanctum or other hosted studies.

The original PNG is not a rotatable mesh. This is a shallow relief with authored depth, not reconstructed 360-degree anatomy. Avoid saying the head is a full sculpture or that the material simulates physical multiple light bounces.

Initial browser inspection exposed banding in an 8-bit linear capture. Half-float capture corrected it on the inspected GPU. Independent review identified event-triggered changes to motion-blur exposure; exposure is now updated only by scheduled animation draws, and tap/resize draws reuse it.

Tests cover scale, continuous depth recycling, finite relief and first reveal, and independent wave ages. Build and browser evidence are in `QA.md` and the independent report. Physical iPhone touch, pinch, sustained GPU performance, and the byte-target fallback remain unverified.

Retrieval names: Glass Buddha, fast spiral head, glass head, velocity spiral. Keep Glass Knot as its own archived direction. The source index and catalog will include this scene; the earlier live visual library is not redeployed merely to add a card.

## V2: jewel-origin refinement

The user liked the current glass scene and requested the same head without its neck, ears intact, slightly farther back, with the infinite outward spiral aligned exactly to the forehead jewel. They asked to slow the flow slightly to read reflected light more clearly. No logo is requested yet.

Implemented render-time jaw clipping without changing the PNG, image-plane height 2.45→2.25, optical centering of the remaining head, and speed 6.5→4.8 (about 26% slower). A shared anatomical projection anchors the spiral at source pixel (562,535). Pointer movement only affects glass light/refraction, never the spiral's vanishing point. V1 remains in hosted source `72806439bd1c5c7fdc479341fb480b3f9c7ea037` and public GitHub commit `928e904`.

Six tests pass, including neck/ear/chin landmarks and responsive jewel projection. Main browser checks at390×844 and 320×568 confirm a complete floating head, no scroll, and unchanged spiral-origin coordinates during drag. Independent review and final live verification are recorded in QA.

## V3: foreground spiral and clean screen

The user approved V2 and requested a slight depth refinement: put the head behind the spiral, reduce excessive cheek refraction, slow the flow a little more and remove Studies. Preserve the jewel origin and stronger crown/jewel reflections.

Implemented foreground filament coverage in the existing capture alpha, composited undistorted over the head to place the approaching spiral in front. Cheek displacement and reflection are reduced locally, retaining more of the original facial detail. Speed is 4.1 versus 4.8, about 14.6% slower. Studies is removed entirely; browser Back provides exit. No artwork, mask, head size, origin projection, wave clock or gesture model changes.

V2 is preserved at hosted source `859a687828ea9d0fc939b62d07bb365da1957c37` and public commit `331fd56`. V3 browser review and current limits are in QA.md and QA-INDEPENDENT-V3.md.

## Pending logo direction — hold for mood board, December 8, 2026

The user approved V3 and explicitly asked to hold off on changes while they prepare logo mood boards. The proposed mark is exactly `山SD道`: 山, stylized Latin SD, then 道. Position it in the marked lower-center open space beneath the head, clear of the head and spiral path. The moving spiral light should still reflect/refract across the mark. Typography, material, and final placement await the user's selected mood board; do not implement or publish this direction yet.

The annotated phone screenshot is preserved privately outside the public repository at `../private-references/glass-buddha/2026-12-08-logo-placement.jpg` (relative to the repository root). Original attachment: `/tmp/codex-remote-attachments/01a21f22-a1f0-7730-99d3-4e8f62d171ca/D54267E6-A4C2-488E-BA09-3AE72AAEDB0A/1-Photo-1.jpg`. Do not publish the reference automatically.

Future separate concept: a dark shrine doorway slowly opening with god rays. Keep it as a future direction, not a current implementation task. This update records intent only; the approved scene remains unchanged.

## V4: selected stone 山SD道 — implemented, December 8, 2026

The user supplied and approved the wide charcoal cracked-stone 山SD道 mark, ending the previous hold. They requested modest size in the previously marked lower-center space, folding upward into view, a quick swish/cut gesture, and restrained pressure movement while staying anchored. They additionally asked for physically convincing reflection based on the stone and actual passing spiral light.

Implemented a transparent image-derived mark with three panels, bottom-hinged entrance, localized light slash, small cut displacement and damped recoil. Once settled it does not repeat the entrance; tap energy only adds to the existing live light/pressure response. The mark samples current spiral radiance with GGX dielectric stone relighting and stays foreground while the head stays behind the spiral. Preserve V3 at hosted source c376139c38e0ba09d97a12da5f56eb6979c76d3d and public commit 9398fce. No other study is changed.

The logo is not a full 3D sculpture; panel transforms and image-derived normals approximate dimensionality. Its original image already contains a cut band. We animate this band rather than claiming to reconstruct missing uncut surfaces. Asset provenance and the extraction prompt are in ASSETS.md; verification is in QA.md and QA-INDEPENDENT-V4.md. The dark shrine doorway remains a future separate concept.

## V5: higher mark and laser-created cut — December 8, 2026

The user requested a slightly higher logo, closer to the head. They correctly pointed out that the V4 artwork already looked cracked and wanted the cut to be caused by a compact visible laser. They preferred the laser direction over a tap-to-break alternative and asked about helpful repositories and environmental detail.

Implemented a new intact stone asset, with no baked horizontal band or fracture lines, and raised the same-size mark32px at390×844. After the upward hinge, the intact mark holds briefly; a localized one-second laser pass progressively creates the seam, with contact sparks and cooling heat. Only afterward does the lower portion shift. Existing taps never restart the entrance or laser. Small bounded contact debris supplies environmental detail without a new background object.

V4 remains preserved at public Git commit c22e91c and hosted source dd2fa4ce2380e49c85d3a490210d72773cde3ebd. Current implementation is image-based procedural cutting, not a volumetric fracture simulation. Twelve tests pass; actual entry and review results are in QA.md and QA-INDEPENDENT-V5.md. Research references and the decision to keep the existing Three.js runtime are in RESEARCH-LASER.md.

## V6: exact revised logo takes precedence

The user rejected V5's single slit and smooth stone. An initial unpublished attempt used two lasers with an edited starting frame; the user caught that its D looked like B. They paused work and supplied a corrected 山SD道 photo, explicitly prioritizing the exact image: use two lasers only if this can preserve it, otherwise keep fold-in and light alone. Do not regenerate this artwork again.

Implemented the revised JPG unchanged on disk (see ASSETS.md hash), pre-mipmap white-matte removal, original-image UV strips, two opposite-direction local laser traces and a brief separation that settles to the supplied arrangement. This does not claim the picture begins uncut; its pre-existing belt is preserved by design. Increased live rough illumination retains source cracks and shadowed bevels. Prior V5 remains public commit7e05e0f and hosted source2dc17d3807f5fcc17e337ac1af510a129d9c654f. V6 keeps the same head, spiral, size/position, input and speed; all other studies remain independent.

Fourteen checks pass. Final browser and independent review results are recorded in QA.md and QA-INDEPENDENT-V6.md. Physical iPhone testing and sustained GPU performance remain unverified. The user asked to keep the surrounding environment as-is.

## V7 paired-image logo cut — December 8, 2026

The user supplied a genuine uncut BEFORE image and asked for a 2–3 second optical transformation into the approved AFTER, with two laser passes, a roughly 80–120 ms handoff, replay and rollback. They explicitly repeated the rigid fold-up preference in their final note. Implemented 2.90s sequence, staggered seam contacts, local 120ms silhouette flare and binary swap, small belt pop, live rough lighting and bounded dust. No image regeneration. Both preloaded textures share one parent/UV frame; identity alignment preserves already matching 山/S/baseline. Local D/Dao differences are concealed, not warped away.

V6 is backed up byte-for-byte in checkpoints/v6 and exposed at /v6/. It remains hosted source e8b7a2391bb33db75c68d4139e32dd13d782d3a4, public GitHub e39b917. Replay is a new explicitly authorized review control; ordinary taps never restart the logo. Reduced motion shows AFTER immediately. Fifteen tests pass, including slow-frame handoff at full flare. The first QA pass found and removed a rectangular flare footprint; the final bloom follows the source silhouettes. Browser and independent review evidence is recorded in QA.md and QA-INDEPENDENT-V7.md. Physical iPhone/GPU performance remains unverified.

## V8: remove replay and clean pale edges — December8,2026

The user approved the V7 transformation but noticed a faint outline and pale flecks under 山/D in a zoomed phone screenshot. They asked to preserve all names/letter shapes and explicitly remove Replay cut: once completed, the entrance stays completed. Removed the Replay UI and handler. Kept automatic intro, two-pass cut,120ms handoff, reflection lighting and normal additive taps exactly as before.

Diagnosed neutral gray JPEG white-matte contamination on the real D underside. Added two regression cases, confirmed failure in V7, then implemented narrowly bounded edge unmatting with dark-core/chromatic-rim protection and no sampling across a counter. Seventeen tests pass. Original image hashes are unchanged. Independent source measurements confirm D baseline pale pixels disappear without modifying protected interior/rim pixels. No separate persistent rectangular border was reproduced; there is no resting border geometry, and the verified correction targets the matte fringe. V7 rollback remains at public90db33b/hosted07efc8c0671a4e1dd7dc510c550d4ddeaea965fd; /v6/ remains unchanged. Actual browser results/limits are in QA.md and QA-INDEPENDENT-V8.md.
