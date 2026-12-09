# Glass Buddha V6 independent review

Reviewed December 8, 2026 against the current local build at `http://127.0.0.1:4325/`. This review used a separate Chrome tab through CUA, actual entry and interaction, and source inspection. No runtime files were modified. The temporary viewport override was reset and the review tab closed afterward.

## Result

No confirmed blocking defect in the final exact-source V6. The mark retains the supplied rough charcoal geometry and the D remains open and recognizable during the fold, laser pass, brief separation and settled state. The white presentation background and letter counters are clean against the dark scene, without the earlier rectangular matte or a conspicuous pale fringe. The head, jewel-origin spiral and clean-screen hierarchy remain intact.

This is **not an intact-to-cut transformation**. The source already contains the raised middle belt. The animation folds that approved picture up, traces its two existing seams with separate local contacts, briefly separates its three UV strips, then restores the original registration. This matches the latest instruction to prioritize the exact picture rather than invent new letter shapes.

At-rest reflected light is visibly animated without taps: phone-size samples at logo ages 20.708 and 28.892 seconds, both with taps 0, showed the warm copper illumination changing across the S, D and belt. The larger coarse highlights remain visibly rough rather than glassy. The result is a restrained moving warm sweep; teal/violet are faint rather than equally prominent. It should not be described as dramatic multicolor reflection or physically exact ray tracing. I do not recommend changing the source shape or indiscriminately brightening it to exaggerate this.

## Actual browser journey

- **390 × 844 entry:** observed folding at age .876 seconds, rotation X −1.4084. The mark rose from its lower edge. At age 2.477 it was `assembled`, all cut probes 0 and splitAmount 0; the pre-existing source belt was present, as expected. The D counter was open. Bounds were x95.1–294.9, y544.7–611.3, with clear separation below the face.
- **Two contacts and tap during the pass:** a real click at (195,580) during `laser` added one wave. At age 3.810, logoCut .311, upper cutLeft 1/middle 0/right 0 and lower cutLeft 0/right 1 established opposite directions; oldest wave age was .367. Both bright, compact contacts were visible on their separate seams, with no full-screen or full-width beam. The entrance continued instead of restarting. Tiny sparks are present in the bounded source system; individual sparks were not reliably separable in every phone screenshot, so this review does not claim a prominent shower.
- **Separation and rest:** an observed sample at age 6.540 had splitAmount .425 in `extruding`; the D remained a D. Settled samples had splitAmount 0 and stage `rest`, restoring the original composition.
- **Repeated taps after settling:** first sample had logoAge 17.591, one active wave, oldest age .417. After a separated second tap, logoAge was 18.641, active waves 2, oldest age 1.467. Stage remained `rest`, all cut probes 1 and splitAmount 0. Existing waves aged forward instead of being replaced or reset.
- **Drag/no scroll:** dragging (190,580) to (300,750) changed gaze to (.522,−.764); taps remained 3. Logo age advanced to 19.241 and oldest wave age to 2.067. Jewel origin stayed (.5049269,.5122589). Scroll stayed (0,0), document and viewport both 390 × 844.
- **320 × 568 entry:** inspected assembled at age 2.568, early laser at 3.534 and rest at 12.169. The complete mark, head and open D remained visible. Mark bounds x83.5–236.5, y377.9–428.9; no clipping or overflow.
- **844 × 390 short landscape:** complete head and mark visible. Mark bounds x369.5–474.5, y259.5–294.5. Document matched viewport and scroll remained zero. The mark is naturally smaller at this short height.
- **1440 × 900 desktop:** complete centered composition; mark bounds x598.8–841.2, y598.8–679.6. No clipping. The renderer capped its buffer at 1326 × 829 rather than allocating the whole CSS viewport.
- **Keyboard:** Tab reached the scene canvas. Home, ArrowRight and Space operated the scene; gaze X advanced to .125 and Space added a wave while stage stayed `rest`, with no page scrolling. The canvas remains the full-screen interaction target.
- **Still mode and return navigation:** `?motion=still` immediately showed the original assembled mark with stage `rest`, rotation 0, split 0 and time 0. Clicking left time/taps at 0. Browser Back returned to the animated URL and `playing`; Forward returned to `still` and time 0.
- No console errors or warnings were returned during this journey.

Phone evidence: [independent-logo-phone-v6.jpg](evidence/independent-logo-phone-v6.jpg). Some Chrome captures include an unrelated installed extension badge and keyboard focus outline; these are not newly added scene controls.

## Source and automated checks

The approved JPG and the latest supplied attachment have identical SHA256:

`571cd031e45afdaf6118cae3ec093109ce9056471ae2f8e4f45f5e004d8abddb`

`logo-texture.js` removes the near-white matte and unmattes transitional edge pixels before CanvasTexture mipmapping. The original file is unmodified; opaque dark stone RGB is copied. All three strips use contiguous UV windows from that same texture, with no replacement before-image or synthesized bridge in the D. They return to zero separation by 6.90 seconds.

`laser-model.js` supplies the shared timing and opposite contact directions. Glow and particle emission sample artwork alpha, suppressing contact in empty glyph space. The 80-point system is fixed-size with finite lifetimes and creates no per-frame particle allocations. The entrance age is independent of wave energy. Teardown covers mesh and Points geometry/materials, texture, capture target and renderer; the temporary JPG texture is disposed after the CanvasTexture is prepared. These paths were inspected, not subjected to a hardware context-loss stress test.

The spiral capture renders before the logo samples it. The logo uses image-derived normals, authored belt-bevel normals, rough dielectric BRDF terms, and deliberate exposure on a display-referred capture. This is screen-space relighting of a supplied image, not recovered volumetric stone, HDR lighting or a physical fracture simulation.

Independently ran `npm test`: **14 passed, 0 failed**. Those tests supplement the visible journey above rather than proving image quality by themselves.

## Limits

Chrome viewport, pointer and keyboard testing is not physical iPhone/Safari testing. Native multitouch and pinch, sustained phone frame rate, thermal behavior, unsigned-byte capture fallback, failed-asset loading and hardware context-loss recovery remain unverified. No formal performance benchmark or flash analysis was performed. The cooler reflected hues remain intentionally subtle at the small phone logo size.
