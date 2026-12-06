# Infinite Shrine V4 — primary verification

December 5, 2026, Arizona. Baseline `0b153dd50bfac3af76b77ddc52a08ad232aa56fb`. Scope: additive taps without camera/flight resets, independent overlapping ripples, a slightly brighter dark orb rim, removal of the rear door-like inset, and original painted SHAN / DAO lettering. Shared UX playbook and active DESIGN.md were applied. No new dependency or remote effect source was installed.

## Completion criteria and implementation

Repeated scene taps must preserve the current orbit, camera approach, particle journey start, and existing active ripple starts/origins. Lamp taps retain their own switch action. Scene Enter/Space/F matches a tap; A is a deliberate approach/return shortcut without recentering, and Home remains the explicit front reset. The whole scene still occupies one viewport without visible text controls.

Eight independent 5.2-second ripple slots are allocated once. Further taps at capacity leave the active effects untouched. A completed particle journey can start again; an in-flight journey cannot restart. Waves share their height function with the dots. The final broad wave has a 5.24m wavelength and a summed soft height bound of 1.8cm; fine light rings remain visible. Analytic slope uses one ripple evaluation per water fragment instead of four repeated finite-difference evaluations.

The orb retains its dark core and diamond geometry. Its existing rim changes from resting alpha .55 to .72 and exponent 3.4 to 3.15. Rear geometry removal affects only 20 inspected inset/reveal/band triangles from a runtime clone. Matching plaster closes the original hole; the front hinged doors are preserved. Original letter paths, paint wear and drips are projected onto actual wall/post surfaces using the installed Three.js DecalGeometry addon. Source GLB bytes remain unchanged.

## Checks executed

Twelve tests pass, including repeated-tap start/origin retention, saturation without replacement, expired-slot reuse, bounded flight/charges, pointer separation, and a real GLTFLoader rear-repair raycast proving a closed back wall and unchanged front hinge children/transforms. Build succeeds and diff check is clean.

Primary browser: existing ChatGPT in-app tab 49, local `http://127.0.0.1:5199/`, using real CUA taps, keyboard actions and orbit. Tested 390×844, 1440×900 and 320×480. These are responsive browser emulation checks, not physical iPhone testing.

- At 390×844, the complete shrine/orb fit. Orbit to yaw3.142 revealed readable SHAN / DAO lettering and its reflection, with no rear inset or visible open hole. Paint stayed attached through the side/rear view; it did not float in front of posts.
- At the rear, native taps on the shrine and on both sides of the water increased ripple count 4→6 and active ripples 1→3. Journey2 retained start68.000; its age progressed .23→.53. Earlier ripple start68.000 stayed intact while new starts68.267/68.299 were added. Yaw stayed3.142, approach0 and activations0. The automatic door cycle continued independently.
- Desktop1440×900 on the analytically optimized ripple build: taps at(400,670), (1040,670), and the shrine at(720,450) visibly produced separate concentric ring systems. Three ripple starts were retained, one journey ran, yaw/approach stayed0. The existing reflection remained legible. Oblique rear view showed paint conforming to plaster and posts, with no visible repair seam. Console warning/error log was empty after activation.
- At320×480 with `?motion=still`, eight Right presses reached the rear and A approached without recentering. Shrine and orb stayed within the viewport; the rear mark remained readable. Document stayed320×480. A returned; Home restored the front. Tab reached the left48px lamp target; Space toggled power0 while right stayed1, and a later Space restored it. Native orb target64px and both lamps fit within the viewport.

## Findings resolved

Independent review found the initial fine geometric ripple wavelength was shorter than the existing water mesh spacing, allowing some dots to appear beneath interpolated water. It also identified repeated fragment slope sampling as an avoidable fill-rate cost. Final code uses broad bounded displacement and an analytic gradient, while keeping fine visual rings in light. The independent numerical clearance audit and final browser report are recorded in `QA-PAINT-INDEPENDENT.md`.

Final HTML: **678,437 bytes**, SHA-256 **`d2592453eb783ad3bade8908bc83fcf2f4c3dade8f170ad31c5b29ea69c80790`**. The final 1.8cm bound refinement is covered by independent sampled clearance and final browser activation, rather than repeating all earlier primary screenshots.

## Limits

No physical iPhone/Safari, actual multi-finger input, screen-reader device, battery/thermal endurance, GPU timing benchmark, or forced graphics/network failure testing. Eight simultaneous ripple slots are a deliberate capacity limit. The field remains finite and faded; water uses planar reflection with authored distortion, not fluid simulation. Typography is an original first painted direction, available for later aesthetic revision. No other study was revised.

## Public verification

Published saved version 5 on December 5, 2026, Arizona, from source commit `4936c9993e43a2b265bb8b1ae9e5c938650c035e`. In the in-app browser at 390×844, the public URL loaded `infinite-shrine-painted-v4` with all three models and document bounds exactly 390×844. The resting orb retained its dark center and clearer rim. Native arrow-key orbit showed the repaired rear wall, readable SHAN / DAO paint and its reflection, including an oblique view.

A rear-wall tap started journey 1 at 26.013. Three additional native taps on the water/rear wall produced independent starts `26.013,26.142,26.174,26.208`; the journey start remained 26.013, its age advanced, yaw remained 3.142, approach remained 0 and activations remained 0. Four ring systems appeared without a view reset. Fresh error/warning logs were empty. Home restored the front, the viewport override was reset, and the public tab was retained as the deliverable. Physical iPhone/Safari remains untested.
