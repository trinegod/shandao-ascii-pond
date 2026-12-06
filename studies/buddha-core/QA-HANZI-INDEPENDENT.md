# V5 Hanzi panels and synchronized cube — independent review

Reviewed December 5, 2026 by the independent review agent. Scope: the two Chinese panel marks, their orientation and ink margins, the full inner-cube turn and held alignment, and the affected responsive interaction journey. No runtime files were changed by this reviewer.

Artifact reviewed: `dist/index.html`, 562,687 bytes; SHA-256 `87d24522266337a57765ee60dc9367206101af89fb5eab72b94b99fe94cd5165`.

## Result

No confirmed blocking findings in the final candidate. Upper panel 17 displays 山; lower panel 18 displays 道. Both read correctly at rest, follow their panel surfaces through the loop, and have balanced clearance. The inner cube completes a full revolution, holds its aligned rest without wobble, and retains the existing pulse response. All nine repository tests pass independently.

## Glyph construction and visual review

- Independently compared `shanPath` and `daoPath` with the existing Folded Path `brand-direction-assets.js`: both contour strings match exactly. The retained OFL license and provenance are present.
- The two atlas slots are selected only by instance 17 → slot 1 and instance 18 → slot 2; the remaining 34 sheets have zero brand flag.
- Ran the actual `createBrandMask()` in a temporary browser QA harness outside the deployed source. Tested every alpha pixel in both 512 × 512 slots. Both glyphs have inclusive ink bounds **[56, 56, 455, 455]**, so left, right, top and bottom clearance are **56 pixels each**. 山 has 65,115 nontransparent pixels and 道 has 83,577. This confirms actual rasterized ink spacing, including the stroke, rather than merely equal CSS containers.
- The 78% square ink region matches the large, snug treatment requested. The original character contours are independently scaled to a square ink box; there is no added perspective distortion in the atlas. Perspective comes from the moving sheet.
- Desktop still view and moving phone/short views show correct 山 and 道 structure, open 道 counters, no atlas bleed, and no detached screen-space marks. Reverse-side vertical UV correction is retained. Natural rotation during a sheet turn can temporarily turn the glyph sideways or upside down; at the aligned rest, both read in the intended surface orientation.

## Motion and regression evidence

- Reviewed `corePose`: it uses the mean of the same 36 staggered panel-turn progress values, then multiplies by 2π. The full turn spans phase .035–.885, **4.76 seconds of the 5.6-second cycle**, with exact aligned holds before and after. Tilt is zero. This is a longer turning event than V4's brief quarter-turn; it does not imply that every instant has a lower angular velocity than V4.
- Observed live intermediate turn values, including 1.288111, 3.978892 and 6.157761 radians, followed by `coreTurn=6.283185`, `coreRest=true`, `coreTilt=0` and closed outer stacks. No visible snap at the loop seam.
- The independent test run covers a full monotonic turn, the active window shared with the outer sheets, exact rest orientation, jewel/nose projection at five viewports, correct marked panel geometry, loop seams, framing, bounded pulses and sheet separation: **9 passed, 0 failed**.
- Independently compared 28,872 old/new `panelPose` samples, across the full loop, all arms and sheet indices, at pulse 0 and 1: **maximum numeric delta 0**. Surrounding panel movement is unchanged.
- Face shader section is byte-identical to V4, including the clean-cutout alpha mask. Visual inspection shows the preserved ear edges and warm face/pulse treatment. This task introduced no image edits.

## Browser journey

Reviewed the actual local entry `http://127.0.0.1:5197/` in native desktop Chrome with temporary viewport overrides. This is browser layout testing, not physical iPhone testing.

| Viewport | Observed result |
| --- | --- |
| 1440 × 900 | Scene centered; both marks clear at held rest; full canvas inside viewport; no overflow. |
| 390 × 844 | Both marks stay on their sheets; face and all stacks visible; coordinate click produces one pulse; no overflow. |
| 320 × 400 | Compact scene and keyboard hint remain visible; no clipped interaction target or scrolling. |
| 844 × 390 | Landscape framing retains all stacks and marks; canvas equals viewport; no overflow. |

Actual actions and outcomes:

1. Opened the normal animated route from the still entry. Tab focused the scene with its visible 1px outline and accessible action label. Enter increased pulse count 0 → 1; Space increased it 1 → 2 without scrolling.
2. At 390 × 844, clicked the visible center of the scene: pulse count 2 → 3 and cube/panel/face highlights were visible. A 700 ms hold and 60 px drag did not create additional pulses.
3. Opened `?motion=still`; click and Enter left time 0, turn 0, pulse count 0 and frame count 2 unchanged. Still rendering remained stable.
4. Navigated to the existing illustrated checkpoint URL, then browser Back to V5 still and Back again to the animated route. V5 still state and then active animation were restored. The visible scene remained reachable throughout; no locator auto-scrolling was needed.
5. Read the inspected tab's console logs: no errors or warnings. A single browser input dispatch timed out while entering the still view; inspecting the current state and repeating the action completed normally. No application error accompanied it.

Temporary Chrome viewport overrides were reset and the review tab closed. The temporary glyph harness is `/tmp/shandao-cutout-qa/hanzi-independent.html`; it is not part of the published website.

## Remaining limits

No physical iPhone, iOS Safari, thermal/battery endurance or hosted-publication verification was performed by this reviewer. The Chinese marks are decorative artwork, not navigation controls. During physical sheet rotation they rotate with the surface; they are not screen-upright labels. The existing face remains the supplied illustrated cutout on a plane, rather than a newly sculpted 3D head.
