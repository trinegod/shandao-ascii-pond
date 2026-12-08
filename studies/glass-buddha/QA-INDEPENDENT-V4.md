# Glass Buddha V4 independent review

Reviewed December 8, 2026 against the current source and built local preview at `http://127.0.0.1:4325/`. This was an independent source and browser journey review, not physical iPhone testing. The child review session could not access the primary agent's in-app browser, so it used a new Chrome extension-controlled tab, then closed that tab and reset the viewport override.

## Result

No confirmed blocking defects in the reviewed journey. The stone `山SD道` mark fits beneath the head, visibly hinges upward, catches a brief narrow slash, and remains in the foreground with restrained motion and changing light. No white image rectangle or obvious white cutout fringe was visible at the inspected sizes. The head, its jewel-aligned spiral origin, and the original scene speed remained unchanged.

The typography remains subordinate to the head and spiral. The reflections read as restrained warm illumination across rough stone rather than a separate neon glow; this is consistent with the supplied charcoal stone artwork. The source uses GGX distribution, Schlick Fresnel, Smith visibility, and live spiral samples. Because its surface detail is derived from already-shaded artwork and screen-space samples, this is approximate relighting, not recovered physical geometry or physically exact ray-traced reflections.

## Actual browser journey

- **390 × 844:** reloaded the actual entry. Observed folding at logo age 1.191 seconds and rotation X −1.1261 radians. Waited for the `slash` stage and visibly observed the short bright sweep at the left of the stone mark. Final mark bounds were approximately x95–295, y577–644 CSS pixels. The logo was clear of the face, with transparent gaps and complete glyph contours.
- **Two taps while already settled:** first sample had active waves 1, oldest age .383 seconds, logo age 16.872 seconds, scene time 17.049 seconds. After another tap separated by more than .42 seconds, active waves became 2, oldest age advanced to 1.351 seconds, logo age advanced to 17.840 seconds, scene time advanced to 18.017 seconds, and the logo remained in `rest`. Existing motion did not reset.
- **Drag:** dragged from (190,570) to (308,762). Gaze changed to (.542,−.777); taps remained 2; active waves remained 2; the oldest age advanced to 1.918 seconds. The logo remained settled and the origin stayed at (.5049269,.5122589). Scroll stayed (0,0), with document dimensions equal to the 390 × 844 viewport.
- **320 × 568:** reloaded after the final screen-reader copy update. Full head and logo remained visible with no document overflow. Final logo bounds were x83.5–236.5, y402.7–453.7. Lettering remains readable but necessarily smaller at this viewport. No visible menu or scene text was introduced.
- **844 × 390:** complete scene and logo remained in bounds; logo x369.5–474.5, y276.5–311.5. The short landscape composition is deliberately compact. Document and viewport both measured 844 × 390.
- **Keyboard:** Tab focused `#scene`, and a visible solid focus outline appeared. Home, ArrowRight, and Space were exercised. ArrowRight changed gaze X toward .16, Space added one light wave, the logo stayed settled, and scroll remained zero.
- **1440 × 900:** logo bounds x598.8–841.2, y638.1–718.9, with the head and logo optically centered. No clipping or document overflow. The buffer was capped at 1326 × 829, consistent with the existing rendering budget.
- **Still mode:** navigated to `?motion=still`. The head and final logo appeared with logo cut 1, rotation X 0, stage `rest`, time 0, and no entrance or automatic motion. Clicking changed guided light but left time and taps at 0. This verifies the explicit still query; a physical device's OS reduced-motion toggle was not exercised.
- **Return navigation:** Browser Back returned from the still URL to the animated URL with mode `playing`; Forward restored the still URL with mode `still`; Back returned to the animation again. This verifies the tested browser-history path, not every browser's bfcache behavior.
- Console inspection returned no warnings or errors in the tested final journey.

## Source observations and limits

The logo uses a distinct monotonic age initialized when its texture loads. Tap handling never changes that timestamp. The hinge is geometric rotation around the lower edge; the cut motion uses three strips of one transparent artwork. It does not synthesize a genuinely uncut alternate sculpture or reveal newly modeled internal fracture surfaces. Its pre-existing sculpted seam is part of the selected image.

The new work adds three small logo strips and a transparent swish plane, sharing one loaded texture and the completed spiral capture. It does not add another full-screen offscreen target. No formal performance benchmark was performed in this review. Native Safari touch and pinch, physical-device thermal behavior, fallback texture precision, network/image-load failures, and context-loss recovery remain untested here.

Evidence: `evidence/independent-logo-phone-v4.jpg`. The Chrome screenshot includes an unrelated installed browser-extension badge and the keyboard focus outline from the test. The badge is not part of this site's source; use a clean in-app-browser screenshot for presentation.
