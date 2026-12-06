# Infinite Shrine V3 — primary verification

December 5, 2026 (Arizona). Existing V2 quiet-entry source opened at `8178e6f99e35ec3ab623fe46efcf4c8f91dd3761`. Scope: approved floating orb/diamonds, ground-to-sky-to-shrine light journey, two independent lantern switches, and horizontal camera orbit. Other studies are outside this change.

## Observable completion criteria

- Orb has no cradle or base, fits above the roof, and retains visible floating diamond fragments.
- Water taps visibly pulse the ordered field, lift selected points, light the orb, return light to the shrine, then restore the calm field. Repeated taps cannot teleport in-flight particles.
- Each lantern starts on and toggles only its own panes, halo, light and water contribution.
- Horizontal dragging or arrow keys orbit the actual camera and 3D scene. No visible field edge from tested azimuths. Dragging must not accidentally activate a tap.
- Shrine approach and return remain usable, with the whole shrine and orb inside the tested viewports; native keyboard targets and focus must be reachable without scrolling.
- No visible loading caption or text control overlay. Reduced motion stays static but interactive.

## Checks performed

`npm test`: 10 passing tests for door timing, reversible camera motion, GPU drawing size, bounded journey/charge phases, repeated pulse behavior, ground clamping, drag-vs-tap separation, hold/cancel/pinch/vertical rejection. `npm run build` succeeds. These unit tests do not compile GLSL.

Primary browser: ChatGPT in-app browser, local `http://127.0.0.1:5199/`, real native pointer/keyboard interaction through CUA. Responsive viewport overrides: 390×844, 1440×900, 320×568 and short landscape 844×390. These are browser emulation, not physical iPhone tests.

390×844: initial shrine and orb framed correctly, both lamps on, no overflow. Tapped water at (330,710), observed expanding water glow, gathering orb illumination and returning arcs/wood/water illumination; later field restored. Separate journey count increments on a later tap. Toggled left off/on and right off/on with the actual native targets; lamp powers reached `0,1` and `1,0`, with changed panes/reflections and no approach activation. Center shrine tap reached approach1/door1; a second tap returned to approach0/door0. Full near-view orb bounds remained inside NDC and native lamp/orb targets inside the viewport.

Dragged (65,680)→(325,680) twice; yaw moved about −1.5 then −3.0 radians, showing side and rear geometry/reflection. Journey/approach counts did not change. Field continued around both views without a visible finite edge. Home returned toward the front. A later16-arrow sequence completed a full revolution at yaw6.283, returned to the same front framing, and left approach/journey counts unchanged. Desktop1440×900 inspection retained the full field, sky orb, shrine and reflection; ground tap produced a new sequence and visible return illumination.

320×568 with `?motion=still`: rendered complete shrine/mark and orb; no continuous frames between actions. Tab from entry focused canvas, then left lantern, right lantern, orb. Space toggled each lamp; Enter on orb produced a steady lit composition. Targets were 48×48/64×64 fully inside viewport, focus ring visible, no overflow. 844×390 still: full composition and targets fit, Enter approach also remained in frame.

## Findings corrected before handoff

- Independent code review found fractional point selection moving particle heads only partway while trails took the full path. Selection is now binary and shared; both reach the same orb/return destinations.
- Orb target edge clearance increased to36px (lamp28px), including focus outline. Trail-source extent increased to57m to cover the maximum selectable field.
- Drag rendering now respects the normal30fps scheduler rather than rendering every pointermove.
- Visual gathering initially aggregated into heavy solid streaks; selected density reduced to1.5% and trail size/opacity refined.
- Runtime activation exposed reserved GLSL variable `active` in the trail shader. Renamed to `flightStrength`, rebuilt and re-triggered the journey. The final activation showed trails and generated no new error/warning entries; earlier captured shader errors remain in that tab's historical log. Independent final browser review verifies a fresh context.

## Limits

The circular field is finite (90m radius), faded to imply endless space. Orbit is horizontal at a fixed elevation, not a free-flight camera. The shrine and orb retain low-poly geometry; smooth shader lighting is not remeshing. Water is a planar scene reflection with authored wave distortion, not a fluid solver or ray tracing. One bounded12.4s journey runs at a time, with additional taps refreshing only the ground pulse. Source GLB/clip cycles are continuous, but this is not yet a frame-identical video export.

No physical iPhone/Safari, screen-reader device, battery/thermal endurance or forced GPU/network failure testing in this revision. Drawing budget1.2million pixels, reflection768×768, normal animation paints at most30fps. Browser-render counter observations are not a device performance guarantee.

Final runtime HTML: 671,126 bytes; SHA-256 `a5985cd507fc18b17ceb5a579f64fd37b4477447ed4e9231854a654f4e1a68cd`.

## Published verification

Sites saved version4 deployed successfully from source `0b153dd50bfac3af76b77ddc52a08ad232aa56fb` to https://shandao-infinite-shrine.thescale.chatgpt.site. Public entry in the in-app browser at390×844 loaded `infinite-shrine-ritual-v3` and all three local models; document and canvas exactly matched the viewport. Native water tap started journey1 without approach activation. Observed return phase at age9.40 with shrine charge.914 and visible returning dots/trails plus reflected shrine illumination. Journey subsequently settled inactive. Left native lamp target reached power0 while right stayed1; restored it afterward. Native horizontal drag changed yaw to−1.422 with approach count0 and journey count1; Home restored toward front. No captured warnings/errors for the public URL after activation. Viewport override reset and the existing public tab marked deliverable. Physical-device limits still apply.
