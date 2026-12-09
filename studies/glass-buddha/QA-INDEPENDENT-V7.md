# Glass Buddha V7 independent review

Reviewed December 8, 2026 at `http://127.0.0.1:4173/` in a separate Chrome/CUA tab. No implementation files were edited. Browser overrides were reset and the review tab closed.

## Result

No blocking issue found in the reviewed transition or controls. The supplied BEFORE rises as a rigid mark; the two local seam passes are delayed; the brief handoff is shaped around the letters rather than a rectangular image plane. The D retains one open counter before and after. The AFTER mark settles into its original registration with clean dark counters and no obvious white matte. The scene and head remain composed as before.

The complete entrance/cut/settle is designed for 2.90 seconds. The hinge itself lasts .74 seconds; the primary owner confirmed that the 2–3 second requirement refers to the complete sequence.

## Observed journey

- **390×844 fresh entry:** BEFORE at logoAge .393, rotationX −.9105, splitAmount 0, `folding`. Its letters moved together, without per-letter bending. Logo bounds x95.1–294.9, y544.7–611.3.
- **Delayed passes:** replay sample at age1.015 showed BEFORE, upper pass begun, lower probes still0. After a real tap during the pass, age advanced to1.912, upper probes were all1, lower left0/right1, BEFORE still selected, split0, one wave age.484. The tap did not reset the cut.
- **Flare/hard switch:** actual replay reached age2.320, `handoff`, flare1.000, artworkAFTER, split0. The captured screen showed a localized pale mark-shaped flare with the D opening still dark, not a rectangular flash. No crossfade or double lettering was visible.
- **Settling:** AFTER was visually restored and readable; a desktop sample at age3.261 showed `rest`, split0, flare0. Exact2.90 timing and intermediate belt pop are established by the shared model/test, not a frame-perfect independent screenshot of the peak pop.
- **Additive ordinary taps:** at rest, logoAge17.928→18.963 and worldtime48.938→49.973; active waves1→2, oldest age.401→1.437; replay count stayed2.
- **Replay and focus:** Tab from the canvas reached Replay cut. Enter started replay3, reset only logoAge to.498, kept worldtime advancing to50.906 and existing oldest wave to2.369. Focus remained on `replay` while `aria-disabled=true`; the visible keyboard outline remained. Pointer Replay also worked. Target is118.3×44 CSS pixels, inside the viewport at x255.7–374/y784–828 on390×844.
- **320×568:** fresh BEFORE laser at age1.310, subsequent AFTER/rest and real Replay click inspected. D remained recognizable. Logo bounds x83.5–236.5/y377.9–428.9. Replay target x185.7–304/y508–552, fully reachable without scrolling.
- **1440×900:** actual fresh BEFORE/pass and AFTER/rest inspected. Logo bounds x598.8–841.2/y598.8–679.6. Replay target x1305.7–1424/y840–884. No clipping or scrolling; render buffer capped at1326×829.
- **Reduced motion query:** `?motion=still` immediately showed AFTER/rest with flare0, split0, scene time0 and Replay hidden. Back restored the animated V7 URL and Replay.
- **Rollback:** `/v6/` loaded `glass-buddha-v6`, old instructions and old settled composition with no Replay element. Browser Back returned to V7/playing. This is a usable preserved build, not merely a source folder.
- No console errors or warnings were returned during the journey.

Evidence: [independent-phone.jpg](evidence/v7/independent-phone.jpg). An unrelated installed Chrome extension badge can appear in these browser captures; it is not scene UI.

## Source/checks

Identity registration is appropriate: both supplied1280×426 states share the same scale and UVs. Stable 山/S/baseline agree closely; the local 道 difference cannot be eliminated without warping. The brief flare covers that unavoidable source difference rather than morphing letters.

Both textures are loaded, cleaned before mipmapping, and uploaded before the logo clock starts. `ink()` selects one texture with a binary condition at SWAP_AT; no BEFORE/AFTER color blend is used. Same-state blur is confined to the short flare. Its union/dilation alpha follows the lettering. Shared timing delays the lower pass .54 seconds; the120ms flare surrounds the swap at2.32 seconds. `presentationAge()` forces the crossing frame to peak flare without rewinding world time. The strips remain registered until the swap and return by2.90. Replay changes the logo clock only, with a guard while playing. Both textures, fixed particle geometry and render resources have teardown paths.

Independently ran `npm test`: **15 passed, 0 failed**. No extra render target was added; particles remain fixed-size. This was not a sustained performance benchmark.

## Limits

These are Chrome viewport/pointer/keyboard checks, not physical iPhone/Safari testing. Native multitouch/pinch, thermal performance, low-frame-rate hardware, loading failures and context-loss recovery were not independently exercised. System reduced-motion preference was not toggled; the explicit still query was tested. The source artwork remains an image-based surface with screen-space relighting, not newly modeled volumetric stone.
