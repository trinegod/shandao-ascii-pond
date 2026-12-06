# Infinite Shrine V2 — water and composition polish

December 5, 2026, Arizona. Scope: unify the selected point-field direction with the water and shrine; twin lanterns; lower/tighter mark; clean artwork without visible Approach/Credits overlays. No rotation or reverse side was implemented. Previous studies are unchanged.

## Changes and inspected outcome

One GLSL height function and a 32-second phase now drive the water mesh and the dots, with a .035 world-unit separation. Broad swells, fine ripples, slope-based reflection distortion and paired amber light patches connect the surface visually. The field is smaller/dimmer with a quiet pool around the shrine. Primary browser inspection caught a dark horizon seam; distant water now fades into the actual scene background, rendering before the transparent dots. Reloading the final candidate confirmed the seam was removed and near dots/reflections remained visible.

The same licensed lantern model is cloned at x=±2.2 with separate matching lights. Both lanterns are visible in phone wide and close views. The mark is at doorway y=1.78, with tighter character spacing. The visible action and credit overlays are removed; the canvas retains its accessible name, role, keyboard focus and live status. Attribution remains on the separate credits route, HTML author link and README.

## Executed primary journey

In-app browser, local URL http://127.0.0.1:5199/. At 390×844, the document and canvas both measure exactly 390×844, no scroll overflow. Actual coordinate tap at (195,420) changed activation count 0→1 and reached approach=1, door=1 with the centered mark visible. Projected shrine bounds were [-.815,-.430,.774,.530], entirely within the viewport. Both lanterns were visually inside the viewport as well. Enter on the focused canvas returned the view and changed the accessible name/status. At 1440×900, the document fit exactly; Space initiated approach. Keyboard focus was visibly outlined. No captured console warnings/errors.

These interaction checks preceded the final horizon-only shader/render-order adjustment. After that adjustment, the final built page was reloaded and visually inspected at the native viewport; water, field, shrine and twin lights rendered correctly with the horizon transition fixed. The independent reviewer covers the final candidate’s full journey, narrow/short layouts and return path separately. Temporary primary viewport override was reset.

Five existing motion/budget tests passed. The final build succeeds. Original GLB hashes remain unchanged from ASSETS.md. Final HTML is 644,613 bytes; SHA-256 `9ec6cc98a5decc101ffcc4c6d9df2ea579f39dfb961ea7977d0599dcb7932ece`.

## Limits

This is a layered, stylized water shader with planar reflection distortion, not a fluid simulation or a physically exact reflection off each wave. The final rendered-pass diagnostics show 47 draw calls / 58,784 triangles plus 82,832 points; a reflection adds another render pass. These counts are not a device benchmark. Rendering remains capped at 30 fps, 1.2 million output pixels and a 768×768 reflection target. No physical iPhone/Safari, thermal/battery endurance or screen-reader device testing. No additional paid assets, third-party effects, tracking or external runtime services.

## Published verification

Sites version 2 deployed successfully to https://shandao-infinite-shrine.thescale.chatgpt.site from source `a9678302b93c4f423cf985d7dcb938e5337020b6`. The public entry was inspected in the in-app browser at 390×844: ready, `infinite-shrine-v2`, two lanterns and the water-bound field. Native tap at (195,420) reached activation 1 / approach 1 / door 1, with the complete shrine and both lanterns visible. Enter returned to activation 2 / approach 0 / door 0. Canvas/document stayed 390×844; captured errors/warnings were empty. The final published render-pass counters were 32 draw calls / 55,004 triangles, consistent with the independent review after the horizon render-order change. These supersede the earlier pre-fade counters above. Viewport reset, existing public tab shown and marked deliverable. Physical-iPhone limits still apply.

Public backup runtime files and preview are byte-identical to the reviewed source/build; other study folders were not modified.
