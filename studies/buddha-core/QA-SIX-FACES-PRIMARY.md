# Buddha Core V6 — rotated horizontal marks and upright side marks

2026-12-05 Arizona. Baseline source `d3d7fe16a378ec6a75819abe44d4f21ab0977cae` / public backup `3c5cd382fe080d54e6250264fb748e18e4a3ad3b`.

## Requested composition

Top17 山 and bottom18 道 each turn90°counterclockwise relative toV5. Add 山 to upper-left6 and upper-right30; add 道 to lower-left29 and lower-right5. Exactly one visible end sheet per arm carries a mark. These faces are selected by camera depth, so letters remain on the exposed sheet rather than being buried behind other sheets at rest. Four side marks are upright at rest; all marks rotate naturally with their surface during the existing animation.

The shader distinguishes horizontal and vertical surfaces. Horizontal reverse-side V correction is retained, followed by sampling(v,1−u) for the requested visualCCWturn. Vertical reverse faces flip U only, preserving world-Yup and preventing mirrored side text. The two-glyph atlas is unchanged: V5 actual ink bounds[56,56,455,455] within512pxslots, giving equal56pxmargins. Square rotations/reflections preserve those margins. Colors, gleam and pulse behavior are unchanged.

## Verification

All9model tests pass. Revised geometric assignment check independently identifies the camera-facing end sheet for each of six arms and verifies upper山/lower道, unique6faces, and horizontal orientation only on top/bottom. Existing full-revolution/hold/jewel alignment, seam, framing, pulse and collision checks pass.

`motion.js` is byte-identical toV5. Face/cube-lighting shader exports are byte-identical. Glyph path drawing and placement functions are byte-identical. No artwork, cutout, camera, input, layout or timing change.

Primary native in-app browser local entry at726×913 in still mode shows all6faces, correct90°CCW change on both horizontal marks compared toV5, and upright/readable side山/道 with natural surface skew. At390×844 still view all stacks and6marks remain contained. Fresh animated entry reportsV6/markedFaces6, exact390×844canvas/documentbounds, and correct panelindices. Native center click triggers pulse0→1, charge.465, advancingtime7.715 and coreTurn1.781672 with tilt0. Captured errors/warnings empty. Screenshot shows marks attached to rotating panels; inverted phases are physical rotation, not independent screen-space text. Viewport reset after inspection.

Final reviewed HTML563556bytes; SHA-256 `3d9940502d62b7ab6d71092baa18620b4a195af07e7237739fdb1b9b02bf73d7`.

## Limits

Browser viewport emulation is not physical iPhone/Safari testing. The character marks are decorative and rotate with their sheets. Real-device thermals, multitouch and forced graphics failures were not retested in this focused revision. No shrine scene or alternate symbol artwork was introduced.

## Hosted handoff

Saved version6 from source `259367e8a9de36b093b111df6b77362164ad747d`; deployment `appgdep_6b14a85896fc819188885e62cdd86d35` succeeded at https://shandao-buddha-core.thescale.chatgpt.site. Final public IAB entry at390×844 shows six printedfaces in the expected arrangement. Native center click gives pulse1, charge.307, ready/V6, advancingtime8.147/coreTurn3.051485/tilt0. Canvas/documentbounds390×844, no captured errors/warnings. Viewport reset, existing live tab shown. This remains browser emulation rather than physical iPhone testing.
