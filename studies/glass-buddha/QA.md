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

## V6 — exact supplied image, two lasers and rough light

Observable criteria: the revised D stays D throughout, one open counter, exact original texture/letter arrangement at entry and rest, no white rectangle or fringe; two local seam contacts; brief strip separation after both passes; visible live light without tapping; no reset; clean mobile framing.

The source JPG SHA-256 matches the supplied revised attachment exactly:`571cd031e45afdaf6118cae3ec093109ce9056471ae2f8e4f45f5e004d8abddb`. No regenerated logo texture is loaded. Fourteen Node checks pass, including separate contact progress/direction, post-pass separation and return to original registration, white-matte removal, preservation of opaque stone RGB and edge unmatting. Production build passes.

Primary in-app browser, local http://127.0.0.1:4325/:

- At390×844 the exact revised D and its single open counter are readable, the original projecting belt and cracked charcoal surface are retained. Initial JPG thresholding showed a pale outline; it was fixed by removing/unmatting white before mipmap generation. Final inspected edges no longer showed that bright outline.
- The fold completes into the supplied arrangement. Unlike V5, the reference’s existing seams intentionally remain visible before the lasers. Upper and lower contacts are visibly separated and traverse opposite directions. Actual tap during the pass at logo age3.998 left stage laser, progress.415, upper cutLeft1/right0, lower cutLeft0/right1, splitAmount0 and one wave age.168; no reset.
- At age6.062 the strip was visibly separated, splitAmount1, stage extruding. On completion it returned to splitAmount0 and the supplied arrangement.
- At320×568 the complete head/logo remained visible; mark bounds x83.54–236.46,y377.94–428.91, document320×568 and scroll0. D opening remains clear at this narrower size. At rest age18.876, all seam probes1 and splitAmount0. Original speed4.1 and jewel-origin projection unchanged.
- Console returned no errors or warnings. Evidence uses the approved-prefixed V6 images; earlier unapproved work screenshots are not release evidence.

Independent review is recorded in QA-INDEPENDENT-V6.md. These are desktop browser viewport checks, not a physical iPhone/Safari test. Source image layers and artistic relighting do not recover a solid 3D stone mesh or simulate physical material fracture.

Independent final browser review found no blocking defect at390×844,320×568,844×390 and1440×900. The original D remained open and the matte/counters clean. Both compact tips were visible on separate seams at390px. At rest with no taps, age20.708→28.892, warm copper illumination visibly moved across S/D and the belt; teal/violet remained faint. This is readable restrained rough-stone illumination, not dramatic multicolor reflection. Tap during the laser, additive taps after completion, drag/no scrolling, keyboard focus and controls, still mode and Back passed. The reviewer reset viewport and closed their tab; see the separate report for exact observations.

## V7 paired-image cut — primary local checks, December 8, 2026

- `npm test`: 15/15 passed. `npm run build`:passed, no new dependencies.
- Asset registration independently inspected: stable 山/S/baseline within 1–2 source pixels; D counter ~4px difference, local 道 ~20–22px. Identity alignment is intentional; no whole-logo stretch. At 390px viewport, Dao mismatch is ~3.3CSSpx.
- IAB at 390×844 and 1440×900: ran actual entry and Replay cut, captured live screenshots across laser/handoff/settle. BEFORE remains until the local flare; AFTER appears during it and returns to original registration. No duplicate-letter crossfade or D crossbar. Dynamic reflected light remains visible.
- Found a rectangle-shaped flare in initial capture, replaced with a stable dilated union of artwork alpha silhouettes. Final phone and desktop captures show a stone-shaped flash with open D, then the supplied finished belt.
- 320×568: logo bounds x83.54–236.46,y377.94–428.91. Replay rect x185.71–304,y508–552, 44px high, fully visible without auto-scroll. Canvas→Tab reaches Replay with visible focus; Enter starts the sequence. A follow-up change retains Replay focus with aria-disabled while preventing retrigger; final independent/live retest follows.
- Normal scene click after Replay adds a wave while logo remains at rest and world time advances; scroll remains0,0, document exactly 320×568. `?motion=still` immediately selects AFTER, no flare/laser/hinge, Replay hidden. Browser Back returns to animated route.
- Browser console: no reported shader or JavaScript errors in inspected local route. Emulated dimensions are not a physical iPhone test, and brief browser samples are not sustained GPU profiling.
- Evidence is local under evidence/v7 (ignored by Git). Early phone/handoff captures predate flare correction; phone-final and desktop captures show corrected silhouette bloom. Snapshot reads precede screenshot capture, so trace timestamps are approximate capture labels, not exact frame synchronization.

Final independent review found no blockers. It verified the updated focus-preserving Replay behavior, ordinary taps during cutting, world/wave continuity across Replay, peak-flare binary swap, all three viewport sizes, still route, functional V6 rollback and Back. Fifteen tests passed independently. See QA-INDEPENDENT-V7.md. Physical iPhone/Safari and sustained device performance remain untested.

## V8 edge cleanup and no Replay — primary checks

- Real source D-baseline fixture reproduced the bug: neutral161 JPEG-matte pixels remained fully opaque under the old165 threshold. An isolated243 background speck also remained opaque. Both new regression tests failed before the change and pass afterward. Full suite17/17 passes; production build passes.
- AFTER runtime comparison:5,851 of545,280 pixels affected, all in eligible neutral exterior boundaries;0 changes to protected dark source pixels(minRGB<48),0 changes to chromatic rims(RGBspread>24). Pale-bottom metric(minRGB>160,alpha>25,y>350)128→1. Both original JPG SHA256 hashes match V7 exactly.
- No authored persistent border found: canvas-border alpha is zero, resting swish alpha zero. A distinct persistent rectangle from the user’s screenshot was not independently reproduced. Do not claim a separate removed border; surviving JPEG fringe is the established defect.
- IAB390×844 actual fresh entry: no Replay element, original BEFORE laser phase; tap at age1.377 preserved that phase. At age2.999 AFTER/rest, Enter added a second wave without restart. Focus visible on canvas. No scroll or console errors. Still query shows finished logo immediately. The clean-screen composition was inspected visually; evidence/v8/phone.jpg.
- The exact physical iPhone/pinch-zoom state in the supplied screenshot has not been recreated. Browser viewport checks are not physical-device testing. Independent source and320/desktop review follows in QA-INDEPENDENT-V8.md.

### Published V8 verification

Version8 deployed successfully2026-12-09T00:46:38UTC, source5fa60f7781ceee7b658e1087d8732d14fa741c3b, saved versionappgver_34965c9d9e9c819184257e3895eb9d0b. Actual public390×844 entry and finished hold inspected: Replay absent, no scroll, D open, cleaned underside visible. A real scene click at age3.324 added light while AFTER/rest remained. Console errors/warnings empty. Viewport override reset and live tab retained. Physical iPhone pinch zoom remains untested. Public preview SHA256 metadata matches current dist, and the V6 checkpoint is unchanged.
