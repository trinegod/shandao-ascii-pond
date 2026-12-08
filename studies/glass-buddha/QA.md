# Glass Buddha verification

Date: December 8, 2026. The original sections below record V1; the current V2 results follow at the end.

## Completion criteria

Small approved gray head centered inside the original full-screen spiral; substantially faster continuous forward motion; visible moving refraction/reflection through the face; preserved frontal likeness and transparent ear holes; taps do not reset movement or existing light waves; no phone scrolling; keyboard and return navigation remain usable.

## Automated checks

`npm test`: four passing tests. They verify the portrait's size across phone/short/desktop aspect ratios, outward ring travel and index continuity, finite shallow relief and initially transparent reveal, and retained ages of active waves after another tap.

`npm run build`: passes, bundling Three.js locally and targeting Safari 16 / Chrome 110 syntax. This target is not equivalent to running a physical Safari device.

## Primary browser inspection

In-app browser, local `http://127.0.0.1:4325/`:

- 390 × 844: complete face visible, centered, full image plane 233 CSS pixels tall. Studies link at (14, 12), approximately 83 × 44.5 pixels, entirely inside viewport. Page and viewport both 390 × 844, scroll offset (0, 0).
- 375 × 568: complete face remains visible, plane 178.4 pixels tall; document and viewport both 375 × 568, scroll offset (0, 0).
- Drag exercised on the regular phone layout; scene stayed in place without page movement. Live spiral bands visibly bend across the forehead, cheeks, nose and jewel. Gray details and transparent ear holes are retained.
- Half-float capture confirmed in the DOM diagnostics. The first 8-bit banding defect was corrected before the final local inspection.
- No console warnings or errors in the inspected entry/drag path.

## Independent review and fixes

See `QA-INDEPENDENT.md` for separate browser journey evidence. The reviewer confirmed the small gray-glass likeness, live moving bands, no scroll on drag, and overlapping taps preserving earlier wave ages. The reviewer identified a duplicate-event exposure issue; scheduled frame timing now exclusively owns blur exposure, with event draws reusing it.

## Limits

Browser viewport testing is not physical iPhone testing. Native Safari multitouch, hardware pinch zoom, thermal behavior, sustained phone frame rate, context-loss recovery, and unsigned-byte fallback appearance have not been exercised on a device. Reviewer sampling in desktop Chrome was roughly 30–34 drawn frames per second at the largest buffer; 60 Hz is only the scheduling cap. No formal flash-analysis certification is claimed. Refraction is a live screen-space artistic approximation on shallow relief, not a full mesh or ray-traced volume.

V1 public version 1 was verified at https://shandao-glass-buddha.thescale.chatgpt.site from hosted source `72806439bd1c5c7fdc479341fb480b3f9c7ea037`. Its full post-deployment evidence and byte hashes are preserved in public GitHub commit `928e904`. V2 supersedes its neck, scale, origin and speed; earlier input/rendering evidence remains historical.

## V2 — neck removal and jewel origin

Observable criteria: same face and ears, no neck or straight stump; slightly smaller centered head; spiral converges at the jewel and flows outward, retaining alignment during drag and responsive resize; flow slowed slightly, current refraction and additive taps preserved.

Six Node tests and the production build pass. The added cases check independent image landmarks for retained chin/earlobes and excluded neck, and the jewel's projected screen position across five viewport sizes. The PNG is unchanged.

Primary in-app browser: at 390×844, full image plane is214px high and visible crown-to-chin approximately166px. The complete jaw and earlobes are visible. Runtime origin is UV(0.5049269,0.5122589), or approximately(196.9,411.7) CSS pixels. During actual drag gaze changed to(0.502,-0.382) while both origin coordinates were unchanged, tap count stayed 0 and scroll remained(0,0). At320×568, plane height163.8px, visible head approximately127px, origin UV(0.5045969,0.5139450), complete silhouette and no overflow. Both document dimensions matched their viewports. A 1280×720 desktop inspection also confirmed a complete head, rounded jaw silhouette, intact long earlobes, and the spiral originating at the jewel. The spiral's tight central loops visibly converge at the forehead bead. No warnings/errors returned.

V2 speed is 4.8 rather than 6.5 depth units/second, a 26.15% reduction. Earlier forward ring recycling and retained-wave behavior remain. Independent final review: `QA-INDEPENDENT-V2.md`. Browser emulation does not establish physical-iPhone behavior; prior device, fallback and sustained-performance limitations still apply.

### V2 published entry

Public saved version 2 deployed successfully from hosted source `859a687828ea9d0fc939b62d07bb365da1957c37`. The actual public URL was opened at 390×844 and reported `glass-buddha-v2`, neckMasked=true, speed 4.8, origin UV(0.5049269,0.5122589), and 214px full-plane height. A real click followed by drag produced one ongoing wave (age 0.589s), gaze (0.357,-0.272), unchanged origin, and scroll (0, 0); document dimensions matched viewport. No console warnings/errors. `evidence/published-phone-v2.png` records the updated live composition. Viewport override reset after inspection.

Runtime preview bytes match the hosted build. These publication notes and version metadata were added to the public backup after deployment. Physical iPhone testing is still unverified.
