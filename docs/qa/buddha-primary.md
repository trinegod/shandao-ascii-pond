# Gold ASCII Buddha — primary verification

November 27, 2026, Arizona. This supersedes the waterfall direction. The active journey is the preserved koi landing → separate gold Buddha page → Shandao home link → koi landing. The old waterfall URL redirects to the Buddha. Original tea-site and river worktrees remain clean.

## Reference and implementation

Inspected the supplied Instagram share, resolved to https://www.instagram.com/reel/DgFSDVdtpB5/, and the creator's profile in the Codex in-app browser. Observed a gold seated Buddha assembling upward from a lotus pedestal, surface-following spirals/sparks, black background and partial Python code. The snippets use surface sampling, height-dependent arrival times, angular offsets and eased flying sparks. Full code and exact model were not located; failed media export was not retried. No claim of an exact copy is made.

Used a verified CC0 Minneapolis Institute of Art seated Siam Buddha scan, normalized to height2.6. Its35,643 vertices and64,000 triangles retain the real sculpture. The compact runtime binary is1,195,732 bytes, with no texture images. Source, checksums and license remain in assets/source and docs/research/buddha-model-source.md. A rising fragment reveal and5,200 surface-seeded sparks assemble the mesh over about6seconds. One18-second eased turn follows; orientation stops at24seconds, while a±.017-unit hover and restrained gold glyph shimmer continue. Roughly94 slow motes remain. Every visible statue pixel comes from a Space Mono Bold atlas; the source geometry is never displayed in production. The black regions are black, not a hidden image. A generated SVG contains12,735 glyphs and no raster scene for loading/graphics failure.

Inspected both the source geometry in development and the glyph output. Increased directional contrast, then balanced gold brightness for the narrow view. The entire figure and plinth remain inside the frame. The museum model's broad tiered pedestal, face, robe and proportions differ from the creator's sculpture; it is a licensed close alternative. Small phone glyphs necessarily lose some facial detail. This is not a full duplicate of the reel.

## Production journey

Executed in the primary agent's Codex in-app browser at http://127.0.0.1:4175/, final bundle buddha-BCHk7BM4.js. This is browser viewport emulation, not Steven's external browser or a physical phone. Bounds were read before activation, so locator auto-scrolling was not relied upon. All listed pages had zero horizontal/vertical document overflow.

|Viewport|Verified entry, return and content|
|---|---|
|1280×800|Entry x440,y200,w400,h400 clicked into separate Buddha document. Home x28,y24,w116,h71.203; native Tab produced2px focus outline, Return opened pond. Canvas ready=true, elapsed7.296, phase turning;0production buttons.|
|320×400|Entry x25.602,y65.602,w268.797,h268.797; native Tab focused Enter Shandao, Return entered. Home x18,y10,w84,h44; native Tab/Return returned to pond, with2px focus outline. Back reopened Buddha and Forward returned to pond. Full statue screenshot inspected.|
|390×640|Entry x31.203,y156.203,w327.594,h327.594 clicked into Buddha. Home x18,y16,w94,h59.578. Native scroll attempt left scrollX/Y at0. Formation and completed-statue screenshots inspected. Home returned to pond.|
|640×320|Entry x198.402,y38.402,w243.195,h243.195 entered. Home x18,y10,w84,h44 returned. Full figure/plinth and logo visible in short landscape screenshot.|

The actual animation progressed from elapsed7.296/yaw−.1390 through22.976/yaw6.1126 and naturally reached elapsed37.393, phase=resting, yaw6.1232. Another screenshot at11.082/yaw.7228 showed the three-dimensional side view. Tests additionally cover exact completion and long-term bounded hover. The production legacy /waterfall.html route was opened and visibly resolved to /buddha.html. No tea controls or development diagnostics appeared. Temporary viewport overrides were reset; the verified production preview was retained.

No new errors were captured during the production journey. The same tab retained an early development error from opening before the geometry bake existed, plus an unattributed earlier animation-promise error; those are not silently described as a clean entire tab history. They did not recur during the final production checks.

## Motion, failure and performance

Development ten-second samples in this browser:

|Viewport|Frames|Mean FPS|p95 interval|Glyph cells|
|---|---|---|---|---|
|1280×720|595|59.50|18.5ms|39,360|
|390×640|600|59.99|18.5ms|21,684|

The desktop timing preceded only the last constant lighting adjustment; the phone timing used that final shader. These are not physical-device performance measurements.

The development reduced-motion diagnostic used the same motion gate as the OS preference: completed pose, elapsed45.883 and yaw−.1600 stayed unchanged across separated reads. Native OS preference switching was not tested. Deliberate WebGL loss at390×640 hid the canvas, revealed a loaded680px-wide glyph SVG, and kept the home target reachable. A subsequent screenshot confirmed the SVG had painted; the first immediate post-loss capture was black. Clicking home returned to the pond. Hidden-page suspension is implemented and source-reviewed; a physical-device background/resume test was not performed.

## Independent review and limits

Independent source review found a malformed quantization header could create non-finite decoded positions and a ResizeObserver cleanup registration order issue. Both were fixed, reviewed and retested. Another agent reviewed the route shell and assessed the primary browser evidence; it disclosed having authored the initial shell and did not claim a separate browser run. Accessible entry wording was corrected to Enter Shandao and describes the Buddha destination.

Final npm test:31/31 pass. TypeScript and Vite production build pass. Actual-model tests verify finite positions, normalized normals, triangle bounds, malformed data rejection, complete reveal, one turn then fixed orientation, reduced motion and full scan/plinth containment at seven viewport sizes across every yaw/hover. The deterministic bake reproduces geometry/fallback hashes. git diff --check passes. The existing shared Three bundle retains Vite's size advisory.

Physical iPhone/iPad, Safari, native touch, OS reduced-motion switching, disabled-JavaScript startup and prolonged low-power/thermal behavior remain untested. No checkout or tea catalog was added to this scene. See buddha-independent.md and buddha-journey-independent.md for attributed independent findings.
