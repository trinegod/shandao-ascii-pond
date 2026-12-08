# Glass Buddha V5 independent review

Reviewed December 8, 2026 using the current source and built local preview at `http://127.0.0.1:4325/`. Chrome was controlled through CUA in a separate review tab. The review tab was closed and the viewport override reset afterward. No runtime files were changed by the reviewer.

## Result

No confirmed blocking defect in the reviewed change. The logo now visibly starts intact, without V4's pre-existing horizontal band. A small moving contact creates a narrow cut progressively from left to right; the lower fragment slips only after the pass. The higher placement remains clear of the head at all inspected viewports. The original head, jewel origin, spiral speed, and clean-screen composition remain intact.

The effect is restrained: the contact is visible as a small bright pinpoint and local warm illumination rather than a full-screen streak. The small particle system is appropriately bounded in source; individual sparks are tiny and were not reliably separable in every captured phone frame, so this review does not claim a prominent spark shower. The resulting dark seam is visibly distinct from the uncut initial state.

## Browser evidence

- **390 × 844 natural entry:** observed `intact` at logo age 2.514 seconds with cutLeft/cutMiddle/cutRight all 0. The full mark looked continuous, retaining ordinary letter openings and negative space. No white rectangle or obvious white alpha fringe was visible.
- **Tap during the laser:** triggered a real click during the pass. At logo age 3.974 seconds the stage was still `laser`, cutLeft and cutMiddle were 1, cutRight was 0, logoCut was .724, scene time was 4.231 seconds, and one tap wave was active. The entrance did not restart. A screenshot showed a small illuminated contact near the right side and a seam behind it, with no full-width beam.
- **Higher placement:** the 390 × 844 mark bounds are approximately x95.1–294.9, y544.7–611.3. This is about 32 CSS pixels higher than V4 while retaining the same width. There is visible separation between the face and mark.
- **Taps after the cut:** first sample had active waves 1, oldest age .483 seconds, logo age 16.562 seconds, time 16.819 seconds. A second separated tap produced active waves 2, oldest age 1.535 seconds, logo age 17.613 seconds, time 17.870 seconds. Both samples remained `rest` with all three cut probes equal to 1.
- **Drag:** dragged from (190,580) to (300,750). Gaze changed to (.520,−.763); taps stayed 3; the oldest wave age advanced to 2.250 seconds; the complete cut stayed intact. Origin remained (.5049269,.5122589), scroll remained (0,0), and document dimensions equaled the 390 × 844 viewport.
- **320 × 568 natural entry:** observed intact at age 2.614 with all cut probes 0; then partial cutting at age 3.562 with cutLeft 1 and middle/right 0; then the final settled split. All three states were visually inspected. Mark bounds x83.5–236.5, y377.9–428.9 remain fully inside the viewport. Ordinary glyph openings remain transparent.
- **844 × 390:** complete head and mark remained visible. Mark bounds x369.5–474.5, y259.5–294.5, document and viewport both 844 × 390.
- **1440 × 900:** centered complete mark at x598.8–841.2, y598.8–679.6; no document overflow or clipped head/logo.
- **Keyboard:** Tab reached the canvas with a visible solid focus outline. Home, ArrowRight and Space worked; gaze X advanced toward .16, Space added a wave, stage remained `rest`, all cut probes remained 1, and page scroll stayed 0.
- **Still mode:** `?motion=still` immediately showed the final cut logo with rotation X 0, all cut probes 1, stage `rest`, scene time 0, and no entrance or laser. Clicking changed guided light but left time and tap count at 0. Browser Back returned to the normal animated URL and `playing` mode.
- No console warnings or errors were returned in the tested journey.

## Source review

`laser-model.js` supplies the shared start/end times and contact-to-cut relationship for the fragment shader and point particles. Before LASER_START, cutAt is exactly 0. During the pass, only positions behind the moving tip acquire a kerf. `slipAt` starts after LASER_END, so the lower fragment cannot move prematurely. The screen-space contact and particle spawning sample artwork alpha, preventing an illuminated machining contact in ordinary empty glyph space.

The 40-particle system has fixed geometry, finite lifetimes and alpha-gated visibility. Its shader positions particles near their birth contact; it does not accumulate new allocations every frame. Final teardown now disposes both meshes and Points geometry/materials, as well as the artwork texture and capture target. These disposal paths were inspected in source, not stress-tested via repeated physical context loss.

The lighting remains image-normal/screen-space relighting with physical BRDF terms, not recovered solid stone geometry or exact ray tracing. The laser cut is an alpha/UV kerf and fragment displacement rather than volumetric fracture. This is a materially better intact-to-cut sequence than V4 while retaining that technical limit.

## Remaining limits

These are browser viewport, mouse and keyboard checks, not physical iPhone/Safari testing. Native multitouch, pinch, thermal performance, sustained phone frame rate, unsigned-byte capture fallback, failure-loading paths, and hardware context-loss recovery remain unverified. No performance benchmark or formal flash analysis was conducted. Screenshots in the review tool output include an unrelated installed Chrome extension badge, which is not site UI.
