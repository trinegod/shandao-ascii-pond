# Glass Buddha verification

Date: December 8, 2026. The original sections below record V1; V2 and the current V3 results follow at the end.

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

V1 public version1 was verified at https://shandao-glass-buddha.thescale.chatgpt.site from hosted source `72806439bd1c5c7fdc479341fb480b3f9c7ea037`. Its full post-deployment evidence and byte hashes are preserved in public GitHub commit `928e904`. V2 supersedes its neck, scale, origin and speed; earlier input/rendering evidence remains historical.

## V2 — neck removal and jewel origin

Observable criteria: same face and ears, no neck or straight stump; slightly smaller centered head; spiral converges at the jewel and flows outward, retaining alignment during drag and responsive resize; flow slowed slightly, current refraction and additive taps preserved.

Six Node tests and the production build pass. The added cases check independent image landmarks for retained chin/earlobes and excluded neck, and the jewel's projected screen position across five viewport sizes. The PNG is unchanged.

Primary in-app browser: at390×844, full image plane is214px high and visible crown-to-chin approximately166px. The complete jaw and earlobes are visible. Runtime origin is UV(0.5049269,0.5122589), or approximately(196.9,411.7) CSS pixels. During actual drag gaze changed to(0.502,-0.382) while both origin coordinates were unchanged, tap count stayed 0 and scroll remained (0, 0). At320×568, plane height163.8px, visible head approximately127px, originUV(0.5045969,0.5139450), complete silhouette and no overflow. Both document dimensions matched their viewports. A1280×720 desktop inspection also confirmed a complete head, rounded jaw silhouette, intact long earlobes, and the spiral originating at the jewel. The spiral's tight central loops visibly converge at the forehead bead. No warnings/errors returned.

V2 speed is4.8 rather than6.5 depth units/second, a26.15% reduction. Earlier forward ring recycling and retained-wave behavior remain. Independent final review: `QA-INDEPENDENT-V2.md`. Browser emulation does not establish physical-iPhone behavior; prior device, fallback and sustained-performance limitations still apply.

## V3 — foreground layering and clean screen

Criteria: approaching spiral visibly crosses in front of the head, cheek refraction is calmer, crown/jewel light remains, flow is slightly slower, no visible Studies control, and jewel alignment/additive input remain intact.

Six existing behavioral tests and the production build pass. Source review confirms the background target RGB remains the environment while its alpha stores bounded foreground filament coverage. The backdrop forces opaque output; the portrait samples only a completed target and blends the foreground without another render pass. This is screen-space depth compositing, not new volumetric head geometry.

Primary in-app browser checks: 390×844 and 320×568 show the complete neck-free head with strands crossing the forehead and upper face, calmer broad cheek areas, and no visible controls. Runtime speed 4.1, foregroundSpiral=true, cheekBendScale=.38. Actual drag changed gaze to (.443,-.315) while origin remained (.5049269,.5122589), tap count stayed 0 and scroll remained (0, 0). Document dimensions match both viewports; no visible links at 320×568. No errors/warnings returned. Viewport override reset.

Independent review is recorded in QA-INDEPENDENT-V3.md. The prior device/performance limitations remain: these are browser viewport and mouse/keyboard checks, not physical iPhone tests or a new sustained-performance benchmark.

## V4 — foreground stone mark

Observable criteria: the selected 山SD道 mark sits below the head at modest size, with open negative spaces and no white rectangle. It hinges upward once, catches a localized slash and recoil, then remains anchored with restrained movement. Live rough-stone relighting follows the spiral; gestures never restart the reveal. Original head silhouette, jewel origin, speed and no-scroll input remain intact.

Nine Node tests pass (six existing scene/input tests and three logo checks covering one-time entrance, bounded idle/tap motion, immediate still-mode completion, and viewport fit). Production build passes. Tests do not establish visual quality by themselves.

Primary local browser evidence, in-app browser at http://127.0.0.1:4325/:

- 390×844: image-plane bounds x95.12–294.88, y577.03–643.65, approximately200×67px. Stone mark is visibly centered below the head with no overlap, transparent negative spaces, no white border or rectangle. Original head plane214px high, originUV(.5049269,.5122589), speed4.1 and foregroundSpiral=true.
- 320×568: bounds x83.54–236.46, y402.69–453.68, approximately153×51px, within viewport with visible separation from the head. Document dimensions exactly320×568, scroll0. After viewport resize settled, the full scene filled the viewport correctly.
- Entry was reloaded and observed at logo age0.782 (folding, rotationX=-1.4546) and2.701 (slash), followed by settled lettering. The image stays opaque during the dimensional hinge; no full logo flashes before the entrance.
- A real tap adds light while logo remains rest/cut1. Subsequent drag changed gaze to(.455,-.678) with origin unchanged, tap count unchanged, no scrolling and logo age increasing22.341→22.908. Very rapid taps within the existing0.42s debounce are intentionally ignored. Independent review checks a spaced pair.
- No browser console warnings or errors in these inspected journeys.

Lighting uses physically based dielectric terms on image-derived normal estimates with screen-space scene sampling. It is not full-volume physical refraction or recovered geometry. The selected image already depicts a cut band; the entrance shifts that band, rather than inventing previously invisible fracture surfaces. Physical iPhone/Safari, multitouch, thermal performance, byte-render-target fallback and formal flash-analysis remain untested.

Independent review: QA-INDEPENDENT-V4.md. Publication evidence is recorded after deployment.

Independent review of final code found no blocker. Chrome extension browser (child IAB access unavailable):390×844,320×568,844×390 and1440×900. Two spaced taps changed active waves1→2 while oldest age advanced0.383→1.351 seconds and logo age16.872→17.840, with stage=rest throughout. Drag retained scroll0 and stable origin; visible keyboard focus, Home/ArrowRight/Space, reduced-motion query, and Back/Forward passed. Fold/slash and warm rough-stone highlights were visually checked, with no white rectangle or console errors/warnings. These are desktop-browser viewport tests, not physical-device tests.

### V4 publication check

Public Sites version4, hosted source `dd2fa4ce2380e49c85d3a490210d72773cde3ebd`, deployed successfully on December8,2026. The actual public URL was opened in the in-app browser at390×844. Entry reached rest with cut1, rotation0 and the complete foreground logo in the expected bounds. A tap followed by a downward drag left logo age11.715, stage rest, one active wave age0.533, gaze(.436,-.664), fixed jewel origin and scroll0. No errors/warnings returned. Clean evidence: `evidence/published-phone-v4.jpg`. Viewport override reset. This was browser emulation, not a physical phone test.

## V5 — intact-to-cut correction

Criteria: same-size mark slightly higher, visibly uncut before the laser, cut appears only behind the contact, tiny local sparks/heat, slight separation only after the full pass, existing head/spiral and tap continuity preserved.

Twelve Node tests and production build pass. New tests independently assert that the cut is zero across the word before arrival, material ahead of the tip remains uncut, material behind it is cut, and lower-fragment movement waits until the entire pass is complete. Previous silhouette, origin, additive-wave, viewport-fit and reduced-motion tests still pass.

Primary in-app browser at390×844, local http://127.0.0.1:4325/:

- Actual natural entry at logo age2.481 seconds: stage intact, rotation0, cutLeft/cutMiddle/cutRight all0. Screenshot visibly shows continuous stone and no baked horizontal split.
- At age3.662: stage laser, overall progress.412, cutLeft1, cutMiddle0, cutRight0. Screenshot shows a localized bright contact over the left/middle lettering, with a new seam behind it and complete stone ahead.
- After completion, the lower half visibly shifts slightly while the upper half holds; the bright contact disappears and leaves a dark seam. It stays below the head, with no clipping or white rectangle.
- New bounds x95.12–294.88,y544.71–611.29 versus V4 y577.03–643.65: approximately32.3px higher, same width. Head plane214px, speed4.1 and jewel origin(.5049269,.5122589) remain unchanged.
- No console errors/warnings in the observed entry and completion. Evidence: evidence/logo-intact-v5.jpg and evidence/logo-cutting-v5.jpg.

Independent review is recorded separately in QA-INDEPENDENT-V5.md. These browser checks do not establish physical iPhone/Safari behavior or thermal performance. The laser is a procedural image effect, not physical material simulation.

Independent final review found no blocker. Actual entry, partial cutting and settled state were inspected at 390×844 and 320×568; short 844×390 and desktop 1440×900 layouts also fit. A real tap during cutting left the clock advancing at age3.974, with cut probes1/1/0. Two later taps accumulated waves1→2 while logo age advanced16.562→17.613 and stage remained rest. Drag, keyboard focus/Home/ArrowRight/Space, still mode and return navigation passed without scrolling. Console was empty. The small contact is visibly localized; individual sparks are tiny, not a prominent spark shower. Source disposal and finite particle lifetimes were reviewed. See QA-INDEPENDENT-V5.md for measurements and limits.

### V5 publication check

Public Sites version5, hosted source `2dc17d3807f5fcc17e337ac1af510a129d9c654f`, deployed successfully December8,2026 at23:28:49UTC. The actual public URL was opened in the in-app browser at390×844. Natural entry was visually intact at age2.430 with all cut probes0. After a reload and a real tap during the laser, age3.781, progress.531 and cut probes1/1/0 showed an uninterrupted progressive cut and one active wave. The screenshot showed the new left-side seam and bright local contact while the right end remained whole. A subsequent drag reached age13.630, stage rest, cut probes1/1/1, gaze(.414,-.658), unchanged origin and scroll0. No errors or warnings returned. Evidence: `evidence/published-phone-v5.jpg`. Viewport override reset; published tab retained. These are browser-emulation checks, not physical iPhone testing.
