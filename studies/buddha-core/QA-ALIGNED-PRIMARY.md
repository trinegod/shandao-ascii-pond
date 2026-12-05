# Buddha Core V4 — aligned cube, two panel marks and tap light

2026-12-05. Baseline source `2b00637ae14d3151a3be3c9bd4ec4bf8eb88977a` / public backup `fd89f1468db906d970f001eb2ee8571a3a67a270` remains preserved in Git history.

## Implemented behavior

- Inner cube tilt is identically zero. One quintic-eased quarter-turn lasts 1.232 seconds; the remaining 4.368 seconds of each 5.6-second cycle holds exactly. No spring, rocking or overshoot. Endpoint quarter-turn geometry is identical because the cube is untextured and symmetric.
- The cube's fixed camera-plane translation is derived from the original jewel's UV(.5,.607), face size, face quaternion and world offset. The front top corner projects onto the jewel; the vertical edge shares the nose's screen center. This is world-space alignment, not a phone-specific CSS adjustment. Tests verify less than .001 CSS-pixel projection difference at 390×844,320×400,844×390,1440×900 and2560×1440.
- The exact original Folded Path geometric Latin SHANDAO contours are rasterized once into an alpha-only texture. Two instance flags select the upper outermost and lower nearest sheets (17/18). The existing panel shader maps that mask onto the sheet UVs with a restrained gray/silver gleam. No floating DOM logo, new page controls or extra instanced draw is introduced.
- An initial lower label appeared upside-down. Reverse-face UV orientation was corrected before final review. Both labels read correctly at rest and move with their physical surfaces; oblique/inverted phases during a full sheet rotation are intentional.
- Face shading applies a restrained saturation/warm-pigment lift. Tap response brightens the existing cube linework, adds a soft depth-tested edge halo, animates two bounded authored highlights over the image, and lifts the jewel. This is stylized reflection on the original image, not a claim of physical refraction or a sculpted head. No full-screen flash or sound.

## Verification

Nine model tests pass: exact cube holds/no rocking/monotonic turn, projection alignment across five viewports, geometric identification of the requested panels, and six existing motion/framing/collision/pulse/buffer tests. `panelPose` remains unchanged from V3. Source JPEG, CSS, input gesture implementation and page shell remain unchanged.

A separate GPU probe renders actual V3 and V4 face shaders at source resolution1254×1254 with charge.8/lightPhase.5. All **1,572,516 alpha samples are identical**, including the cleaned ear/jaw pockets. The lighting changes RGB only. Original JPEG hash remains `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`.

Primary native in-app browser inspection: fresh still entry at normal726×913 shows both gray labels upright at rest, the corner aligned with the jewel, warm details and clean ears. At390×844, the full-page rendering shows a centered full scene and panel lettering. A native center pointer click produced pulse1 at time16.586/frame964/charge.307 while coreRest=true and coreTilt=0; the screenshot visibly showed brighter cube edges and jewel. Document dimensions and canvas bounds exactly match390×844. Captured warning/error logs were empty. One native viewport screenshot immediately after resizing showed a scaled preview artifact; the documented full-page capture and final scene inspection showed the correct bounds/composition. Independent Chrome review provides four-size, full interaction and return-navigation evidence.

Final reviewed artifact:554645bytes; SHA-256 `6a59da8c68e91e18cdd6e5ce46829adb60eb2ad21e25183aa198b7c60a759bce`.

## Limits

Desktop browser viewport emulation is not physical iPhone/Safari testing. Small printed panel lettering is decorative and naturally foreshortens during movement; it is not a navigation label. The face remains the original planar illustration. Physical touch, thermal/battery behavior, real OS motion preference and forced graphics/asset failures were not retested. No shrine scene or third-party asset was added.

## Published handoff

Saved Site version4 from source `e6919b97419ee9314d1495d548592e59b9ec54b9`. Deployment `appgdep_6b149f904d2c8191866f0349bfb81206` succeeded at https://shandao-buddha-core.thescale.chatgpt.site. Final native in-app browser entry at390×844 shows version `buddha-core-v4`,36panels and marked instances17,18. Canvas/document bounds exactly match390×844. Native center click gives pulse0→1, charge.285 at time17.743, coreRest=true, coreTilt=0; live image visibly shows the two silver marks and head/cube pulse. Captured errors/warnings empty. Viewport override reset and existing live tab shown to Steven. Browser emulation only, not a physical iPhone check.
