# Glass Buddha verification

Date: December 8, 2026. Revision: `glass-buddha-v1`.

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

## Published verification

Public version 1 succeeded at https://shandao-glass-buddha.thescale.chatgpt.site, from hosted source commit `72806439bd1c5c7fdc479341fb480b3f9c7ea037`.

The actual public entry was inspected in the in-app browser at 390 × 844. It reported `glass-buddha-v1`, half-float capture, 233px portrait-plane height, and matching document/viewport dimensions. A click added one light wave. Subsequent drag changed gaze to approximately (0.321, -0.275); wave age advanced from 0.184 to 0.550 seconds, time advanced from 11.514 to 11.880, tap count stayed one and scroll stayed (0,0). No console errors or warnings were reported. `evidence/published-phone.png` records the published composition. Viewport override was reset after inspection.

The independent local exact Studies → public library → Back journey passed on the same runtime files. The live library itself was not redeployed to add a new card; this repository's catalog and index provide the new direct link. Source/build files in this backup match the hosted runtime; this post-deployment QA record and retrieval metadata were added afterward.
