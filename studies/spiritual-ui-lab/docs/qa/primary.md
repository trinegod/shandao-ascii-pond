# Still Form — primary verification

December 6, 2026. Browser: ChatGPT in-app browser on macOS, with explicit viewport overrides. Independent review uses Chrome. These are browser/emulation checks, not a physical iPhone test.

## Completion criteria

Opening head is the supplied three-faced gray black-jewel PNG on black; no ASCII controls on that scene. Lens visibly magnifies actual eye, hair, fractures, cheek mark and silhouette. Separate Third Eye entry defaults ASCII and keeps independent toggles in a hidden menu. All source files remain unchanged. No horizontal overflow or unreachable menu actions. Existing collection remains separate.

## Observed

- Opening lens enlarged the viewer-right eye and SHANDAO engraving at 1.8×; moving across forehead enlarged actual cracks and hair. Original face proportions and black surround were retained.
- Third-eye smooth image, mixed ASCII and full-glyph composition were inspected. Full-glyph lens enlarged the actual glyphs rather than revealing an unrelated image. Independent reviewer also compared mix 0/mix 100 and the intentional smooth reveal.
- At 390×844, primary header/source controls measured at least 44px and were inside viewport; document dimensions equaled viewport. Third Eye now hides the footer and brand; only Menu remains visible. Panel itself scrolls rather than the scene.
- Outside-glass drag moved head by 40×25CSSpx with fixed lens; inside-glass drag moved only lens. Normalized pan is bounded to±18% so the portrait cannot be lost. Keyboard Home+ShiftRight put the lens at scene center+40px; Space paused it and retained focus.
- Library tested at 390×844 and 1440×900. Thirteen study actions exist, no horizontal overflow. Manually scrolled to Open Still Form, asserted its 48px target inside viewport, clicked, and used browser Back. Open Buddha Core was similarly visible and opened the actual existing public scene; Back restored the library.
- Browser console returned no app errors/warnings during normal rendering.

## Checks and corrections

`npm run check`, `npm test` (6 passing), and `npm run build` pass. Image SHA256 assertions cover all six supplied assets. Independent review confirmed cleanup of gesture state on source changes/reset and fallback text before final release. Source changes/reset also release any captured pointer; context loss/hidden page cancel active gestures.

A browser automation timeout interrupted one batch; after restoring the same tab, the intended controls were exercised again successfully. Both review browsers occasionally produced screenshots missing unrelated native page text. A subsequent screenshot restored it; this was treated as capture/compositing evidence, not proof of image-source leakage. The independent source-switch comparison did not reproduce old-head ghosting.

## Limits

No physical iPhone, Safari touch hardware, screen-reader session, or sustained battery/performance benchmark was run. Exact physical-touch coverage is recorded separately by the independent reviewer. Full ASCII is an interpretation at finite glyph resolution and does not preserve tiny lettering as readable text. Source PNG edge quality is inherited, not regenerated. WebGL is a screen-space lens, not a full 3D raytraced optical volume.

Final live route and deployment evidence is added after publishing.

## Final local entry checks

The revised production build was opened from `/`, then its visible **Third eye** link was clicked. It navigated to `/third-eye/` with the correct page title, third-eye source, ASCII on, mix 100, density 100, glass off, and only **Menu** visibly present. Opening Menu, switching ASCII off and glass on produced the original sculpted-looking single head with an enlarged eye/SHANDAO region. This confirms the same third-eye portrait supports the requested alternative, rather than replacing it with a different head.

All 12 earlier scene URLs in the catalog returned HTTP 200 outside the restricted network; this is availability evidence, not a fresh full journey test of every old renderer. Moon & Lotus, Night Drive and Black Rose public access changes were confirmed by native Sites tools. Their source/renderers were not changed.

Keyboard verification on the separate Third Eye entry: ArrowRight moved the head by 12 CSS px with glass off; Home restored pan to (0,0). With glass enabled, Alt+arrows provide the equivalent head movement. Graphics fallback reports interactive rendering unavailable and displays disabled, unchecked effect toggles rather than claiming the visible static image is ASCII.

Final 320×400 separate-route check: opened Third Eye, opened Menu, manually scrolled inside the panel. Back-to-inspection/Library group occupied y160.79–252.79; Reset occupied y268.79–312.79 (44px high). Document remained 320×400. Clicking the visible Back to head inspection link returned to `/#three` with the original three-faced head and glass. Temporary viewport override was reset.

## Latest user clarification — final release entry

The user changed the opening source to the original jade Buddha with STILL HERE on the crown and prioritized iPhone. This supersedes the earlier three-faced opening acceptance criterion above. The three-faced head remains a selectable inspection source. Third Eye remains the same single gray diamond-third-eye mask across its ASCII and glass views.

Final 390×844 journey: `/` visibly displayed jade, STILL HERE, the correct cheek mark and magnified eye; clicked **Third eye** to its ASCII page; opened Menu and manually scrolled to **Inspect this mask** (y552.79–596.79, 44px). Clicking navigated to `/third-eye/?view=glass`, dataset source third / ASCII false / lens true, and the actual original mask rendered. Dragging the lens onto the diamond eye magnified its exact detail. Temporary viewport override reset.

Independent follow-up code review confirmed jade default, third-eye presets, Reset and base-URL return routing. Its minor inherited noscript jade-description finding was corrected in `scripts/build.mjs`. The actual third-eye fallback image was already correct. No source artwork was changed.


## Touch/perspective update — December 6, 2026

Observed physical recording: native ChatGPT sheet close/share controls translate down together with the web content (roughly125px between sampled frames). Native sheet drag is present; page overscroll was not established as the cause. Hypotheses considered: document rubberband, dynamic viewport reflow, native host sheet; the controls moving with the scene support the third. Web containment is a mitigation, not a verified native-app fix.

Implemented containment tests use the actual exported gesture binding with synthetic touch/pointer events: scene touchmove is canceled, another surface is not; lens/head ownership, tilt bounds, two-finger centroid baseline, no accidental tilt after lifting one finger, third-finger interruption, cancel/reset/lost capture all pass. These tests do not emulate Safari's gesture arbitration. All six artwork hashes still match. `npm run check`, `npm test` (12 tests), and production build pass.

Primary final local browser: ChatGPT IAB macOS,390×844. Opening jade lens dragged from(232,450) to(232,660), document scroll0 and stage y86/height644 unchanged. Visible Third eye navigation opened /third-eye/. Drag(190,360)→(225,500) produced tiltX−59.893°,tiltY14.973°,pan0, visibly flattened perspective. Enabling glass and dragging it onto that tilted head magnified the same glyphs without changing head pose. Final rebuild rechecked moderate tilt and clean error/warning logs.

Keyboard Home restores front; Control+ArrowDown translates exactly12CSSpx without tilt. Menu manually scrolled455px while document scroll stayed0; Back to Buddha target y446.79–490.79 and Reset y650.79–694.79 were visible and44px high before clicks. Reset returned pan/tilt to0; Escape returned focus to Menu. Manually scrolled again and clicked Back to Buddha inspection, returning to actual jade entry. Temporary viewport override reset.

Remaining: real iPhone multi-touch, Safari rubberband, ChatGPT native sheet arbitration and sustained mobile performance are not verified by these browser checks. The public URL can be opened directly in Safari to avoid the ChatGPT sheet container. No claim that code controls the host app.
