# Infinite Shrine — direction and completion criteria

A separate non-ASCII study, preserving Buddha Core V7 and all existing scenes. Steven selected Polyfork’s Ancestral Shrine and the undulating point-grid terrain reference, with shallow water, matching stone lanterns, and opening doors revealing a vertical Shandao mark.

Use a midnight-indigo and desaturated jade world, restrained antique-gold light, dark stone and wood. A stable centered shrine is the focal anchor; ordered rows of softly shaded points ride low swells on the same reflective water surface. The distant water and points fade into the actual dark scene background, without a hard horizon edge. Keep a clear envelope around the roof and door. No realistic galaxy photograph or arbitrary mixed illustration overlay. The scene is true 3D with authored lighting/material adjustments.

Interaction: the shrine doors gradually open and close in a continuous loop; tap/Enter/Space smoothly opens them and moves the camera closer, then tapping again returns to the wide composition. Keep the full site one viewport, phone and desktop, without scrolling. The full-screen canvas is the accessible action target, with its name and status explaining approach/return to assistive technology and a visible keyboard focus outline. Per Steven’s request, no text controls or Credits link overlay the scene. Attribution remains in credits.html, source documentation and HTML author metadata. Respect reduced motion, hidden-tab suspension, context failure and back navigation.

Acceptance: real selected GLBs render; identifiable shrine silhouette; stable waterline only at the base; point-grid loop fills the frame without covering the architecture; doorway reveal and return work by keyboard and touch; both desktop and 390px/320px narrow layouts fit; no console errors; independent browser and code review. No physical-device claim from emulation.

Shared UX review sequence read and applied: goal, entry/action/return, hierarchy, response, boundaries, evidence. The shared design-resource index and motion/mobile audit were consulted; no external effect package is being adopted. Existing owned Three.js motion code may be reused, with provenance recorded.

Latest MOV analysis in docs/REFERENCE.md supersedes the older similarly named tunnel clip. The main animation is a continuous regular dot field with perspective and rolling hills. Use that direction, never the recommendation thumbnail below it.

Historical V2 point field: 82,832 points, a regular 0.42m grid displaced by the exact same GLSL height function as the 160 × 160 water mesh. Both wave phases repeat every 32 seconds. Independent lantern flicker means the full scene is continuous rather than a guaranteed frame-identical video-export loop. A soft elliptical suppression region reserves the central water and reflection for the shrine. Perspective point size produces larger near dots and tightly spaced distant rows. No new characters or architecture added.

V2 camera approach was deliberately restrained (16% distance reduction), reversible, and optically centered. Manual door return now restarts the automatic cycle from a closed phase; it does not jump back to an already-open phase. The source GLB is low-poly. Material tint and smooth lighting connect the models, but no high-resolution remeshing or website smoothing sliders are claimed.

V2 polish: the mark’s plane is centered at doorway y=1.78, with closer character spacing. Two lantern instances use the same original GLB at x=±2.2, with separate warm lights and reflected light patches. Dots are dimmer and smaller than V1. Water uses broad low swells, fine traveling ripples and a calm architectural pool. Far water alpha fades into the real background; it renders before transparent dots to preserve their visibility. Reflection is planar with authored slope distortion, not a physically exact reflection from every wave. No new environment assets or shrine rotation added.

## V3 — celestial light journey

User-approved extension: a centered dark floating Divination Orb with six orbiting diamonds and no base; ground dots send light upward then back to the shrine; two independent lantern switches; full horizontal camera orbit where feasible. Keep the calm dark resting state, authored water, original shrine and no text controls.

The field is now a symmetric 90m-radius disk at 0.5m spacing (101,765 points), over 240m-square reflective water with 176×176 subdivisions. View-distance alpha fade ends before the finite edge. The same shared height/slope functions bind the water and resting points. The camera stays at a fixed orbit height; default distance 16.8m, expanded for portrait framing, with a 12% approach. This includes the entire shrine and sky orb on phone and short layouts. A complete orbit exposes the asset's actual side/rear geometry.

A 12.4s bounded journey lights a traveling ground pulse, lifts about 1.5% of eligible nearby dots, gathers them around the orb, curves around the roof toward the entrance, then restores each original grid location. Heads and delayed trail samples use the same binary selection and position function. Extra taps refresh the ground pulse without resetting flight. Orb and return point lights affect the actual architecture and planar reflection. No full-screen strobe or unbounded particle spawning.

Target routing: shrine=approach/return, water/orb=light journey, lamp=its own toggle. Lamp pane, halo, point light and water patch transition together; both start on. Horizontal drag=orbit, never a release tap. A second pointer, vertical movement or long press cannot activate a tap. Accessible native transparent targets are 48px for lamps and 64px for orb, hidden when occluded/offscreen with focus clearance. Keyboard equivalents and status are visually clipped. Reduced motion uses instant views and steady charge; normal scene stays continuous without a visible pause control.

Acceptance: each target must respond independently; rising dots, gathered orb light and returning shrine illumination must be visually evident; no trail shader errors after activation; orbit must not activate a tap or reveal field edges; all targets and focus rings must fit tested phone/desktop sizes; independent code/browser review before publication.

## V4 — uninterrupted taps and painted rear wall

Latest user direction supersedes V3 tap routing. Any scene tap adds a ripple while preserving orbit, approach and the current particle journey; lamps remain independently switchable. Enter/Space/F match the scene action. Deliberate approach/return remains on A and no longer recenters yaw; Home is the explicit front reset. Automatic door and orb animation remain uninterrupted. No extra visible UI.

Eight independent ripple slots retain their origin/start until their 5.2s fade completes. A full pool declines another ripple instead of overwriting an existing wave. Each accepted tap emits layered traveling light rings and a broad, low-amplitude wave shared by dots/water. Geometric wavelength is about5.24m over the existing1.36m mesh spacing; summed height is softly bounded below1.8cm. Fine ring detail stays in light. A single analytic ripple sample supplies the fragment normal slope, avoiding four repeated finite-difference ripple loops.

Orb change is limited to its existing edge shader: resting rim alpha .55→.72, exponent3.4→3.15. Core material and charge peak remain dark/unchanged; no new bloom layer.

Rear artwork: filter only the20 inspected dark inset/reveal/band triangles from a runtime clone of shrine-body. Fill the central hole with matching plaster color; leave front door hinges and original asset bytes untouched. Original brush-path typography spells SHAN / DAO in pale mineral paint with a dark outline, paint wear and small drips. DecalGeometry from the already installed Three.js package projects it onto the real rear plaster and raised posts. It must read correctly from behind and stay attached in oblique views/reflections, with no billboard or bright glowing sign.

Completion criteria: repeated taps preserve all prior active ripple origins/start times, journey start and camera orientation; no hidden reset on shrine taps; independent lamps and deliberate approach remain functional; repair is closed; front silhouette/doors remain unchanged; rear lettering is readable on phone and desktop; reduced motion remains static; independent review and public backup before handoff.

## V5 — black 1983 calligraphy only

Replace only the rear pale SHAN / DAO paint with bold black 1983, almost filling the rear wall square. Use the supplied calligraphy reference's broad angled heads, sharp counters and tapering terminals while retaining readable Western digits. Keep pigment black, with no pale outline, glow or added slogan. Fit the last numeral clear of the structural post. All V4 interaction, lighting, water, orb, camera, front doors and framing remain unchanged. Verify front→rear orbit, straight/oblique readable numerals, phone/desktop fit and continued non-resetting taps.

## V6 — final plain rear wall

Remove the 1983 painting entirely. Preserve the matching-plaster rear repair and all other visuals and controls. Previous typographic directions remain historical checkpoints, not current artwork.
