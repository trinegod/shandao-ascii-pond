# Infinite Shrine V4 — independent review

December 5, 2026, Arizona. Reviewer: independent `cutout_review` agent. Baseline `0b153dd50bfac3af76b77ddc52a08ad232aa56fb`. Reviewed the focused change against the project design and Steven's shared UX review playbook. No runtime files were edited by the reviewer.

**Result: no remaining blocking findings in the reviewed scope.** Final artifact independently checked: `dist/index.html`, **678,437 bytes**, SHA-256 **`d2592453eb783ad3bade8908bc83fcf2f4c3dade8f170ad31c5b29ea69c80790`**. All 12 tests passed independently; `git diff --check` was clean.

## Code and geometry review

- Inspected the original ancestral-shrine GLB rather than assuming the rear inset was a separate door. The unwanted feature consists of indexed body triangles 632–651: two face triangles, six reveal triangles, and twelve band triangles. Removing those alone exposes the original central plaster opening. The replacement closes that opening at z −1.53, x ±.42, y .6–2.75, using the original plaster vertex color and existing material before the normal harmonization pass.
- Independent GLTF parsing verified body triangles 2,534→2,514, the exact index filter, unchanged position/normal/color arrays, unchanged front-door geometry, and unchanged front hinge matrices. The original GLB is preserved. The final automated geometry test additionally exercises rear/front raycasts.
- Painted SHAN / DAO contours project onto the actual plaster, repaired face and rear posts through the already installed Three.js DecalGeometry addon. The projection depth does not reach the interior wall. This is original editable lettering, not a supplied image uploaded as a decal.
- Eight preallocated ripple slots only reuse expired slots; saturation retains active starts and origins. The 12.4-second flight starts again only after completion. Ordinary scene taps and Enter/Space/F no longer approach or recenter. A deliberately approaches/returns while retaining yaw; Home explicitly restores the front. Lamp actions remain separate.
- The orb change is confined to its existing rim strength/exponent. Its dark body and original geometry remain intact.

## Confirmed issue resolved: water and point clearance

The first candidate used a geometric ripple wavelength of about 1.26m on a water mesh with roughly 1.36m spacing. A numerical audit of the water's triangle interpolation found 4,320 submerged dot centers among 334,611 sampled point/time cases, with minimum clearance −.07475m. Repeated finite-difference ripple evaluations also added avoidable fragment cost.

The final implementation separates fine luminous rings from broad geometry: roughly 5.24m geometric wavelength, 0.018m soft bound on the summed displacement, shared water/point height, and one analytic ripple-gradient evaluation per water fragment. The analytic derivative and calm-center mask were reviewed.

Final worst-case eight-coincident-ripple audit sampled **1,456,611 cases**, x/z −42…42 in .5m steps and time .2…5.2 in .1s steps, using the same triangle-interpolated surface and .035m dot lift. **Zero sampled centers submerged; minimum clearance +.0009264m** at x .5, z −7.5, t 2.8. This is a finite numerical regression check, not a proof over all possible origins, phases or GPU precision.

## Browser journey evidence

Independent browser: Chrome, local `http://127.0.0.1:5199/`, using native CUA taps and keyboard actions. Final build tested at **390×844, 1440×900 and 320×480**. These are viewport emulation checks, not physical iPhone tests. Temporary QA tab was closed and viewport override reset.

- **Repeated rear taps, 390×844:** after orbiting to yaw 3.142, a native tap on the rear wall started journey 1 at 2.340. Three more taps on water and rear wall produced starts `2.340,2.936,2.970,3.003`. Journey start stayed 2.340; its age advanced. Yaw remained 3.142, approach remained 0, and approach activations remained 0. Four independent ring systems were visible. The painted lettering and reflection remained readable, with no open hole or visible repair seam.
- **Capacity:** eight rapid taps filled all eight ripple slots. A ninth tap preserved every start exactly (`19.187,19.219,19.254,19.287,19.321,19.353,19.388,19.419`) and left rippleCount at 12. Journey 2 retained start 19.187 and continued aging. No camera reset occurred.
- **Deliberate approach/return:** A approached from the rear; a second A returned to approach 0 while yaw stayed 3.142. Earlier oblique rear inspection on the unchanged rear-art code showed lettering attached to the wall/posts without a floating-plane gap.
- **Desktop 1440×900:** Home restored the front; F followed by Enter added two distinct ripple starts to one journey. Shrine, orb and reflection fit the viewport. Document bounds were exactly 1440×900. Error/warning logs were empty after effect activation.
- **Narrow/short 320×480, `?motion=still`:** native Tab focused the canvas; eight Right presses and A produced the close rear view without changing the selected orbit. The full head-to-ground composition and readable SHAN / DAO remained in frame. Canvas/document bounds were exactly 320×480. Both native lantern targets were 48×48 and the orb target 64×64, all fully inside the viewport.
- **Still interaction:** Enter produced the static charged composition without starting continuous movement. L turned only the left lantern off; R then turned the right off. A returned while retaining rear yaw and both power states. L/R restored the lamps; Home restored the front. Keyboard focus and status text matched these actions.
- **Credits return:** directly opened `/credits.html` at 320×480. The `Return to the shrine` link was fully visible at x24…167, y24…92 and successfully returned by native click to the working scene. Fresh error/warning logs remained empty.

## Limits

No physical iPhone/Safari, real multitouch, assistive-technology device, long thermal/battery run, GPU timing benchmark or forced context-loss test. Pointer gesture separation is covered by the unchanged gesture code and passing tests; the final narrow drag attempt began on a lantern target, so it is not claimed as an independent successful orbit-drag journey. Eight simultaneous ripples are the intentional capacity limit; additional taps at saturation do not replace existing effects. The paint is an original aesthetic direction and can still be revised. No other study was changed during this review.
