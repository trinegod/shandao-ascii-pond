# Glass Buddha design contract

## Intended experience

The visitor immediately sees the original spiral moving rapidly toward them, around a small, stable, gray glass face. The visible head occupies roughly a fifth of a portrait phone's height and must never dominate the whole screen. Preserve the crown, brows, narrow eyes, forehead jewel, long pierced ears, curved jawline, and cracked surface of the approved portrait. No new sculpted likeness, glass knot, or black sun disk. V4 adds the explicitly selected foreground stone 山SD道 mark beneath the head.

## Composition and rendering

The original copper, violet, and muted teal spiral fills the viewport without scrolling. Its forward travel is 4.1 depth units per second, 28.7 times the original 1/7 unit per second. The original slow helical turn remains. Travel is approximately 15% slower than V2 (4.8), following its earlier reduction from V1 (6.5). Ring indices recycle continuously, preserving an infinite advance.

A fixed orthographic view preserves the image's proportions. Its transparent silhouette is mapped onto a densely subdivided, shallow relief with authored nose, brow, cheek, jewel, and ear depth. No attempt is made to show unseen sides of the head. A render-time cubic jaw mask removes the neck, with screen-derivative antialiasing along the curved chin. The original PNG is byte-unchanged. The full image plane is 2.25 world units high (V1: 2.45), with the visible head centered using the crown-to-chin midpoint.

The spiral vanishing point is computed from the measured forehead jewel at source pixel (562,535), through the same head size, translation and orthographic framing as the portrait. Pointer guidance never moves this origin. It changes only the glass lighting/refraction.

The spiral is first rendered to a separate offscreen target, then displayed as the background. The portrait samples that same current target with surface-normal distortion, a small RGB separation, and displaced reflected samples. Retained gray image details keep the expression recognizable through the glass. Localized cheek masks reduce refraction displacement to approximately 38% at their centers, reduce displaced reflection intensity, and retain more stone detail. Crown, jewel and silhouette reflections remain stronger. Face highlights are tone-compressed. Transparent ear holes and partial-alpha edges remain open; warm fringe is desaturated only on affected edge pixels.

The same capture target stores approaching-filament coverage in its alpha channel. The opaque background displays its RGB, and the portrait composites undistorted spiral RGB over the face using that coverage. This produces visible foreground strands without an extra target or render pass. Coverage fades continuously toward the far end, and the original exposure integration smooths fast edges. This is artistic screen-space depth layering, not ray-traced geometry.

Half-float capture prevents dark linear-color quantization when supported. Older GPUs use an unsigned-byte fallback. Each buffer is limited to 1.1 million pixels and device pixel ratio to 1.65. Motion is capped at 60 draws per second; this is a cap, not a performance guarantee.

## Motion quality and input

Rapid thin rings require temporal smoothing. The shader integrates its edge profile over the previous scheduled frame interval and suppresses fine ribs when they move farther than a few pixels. Event-driven redraws reuse the scheduled exposure, so taps cannot shorten motion blur. The portrait's first reveal starts transparent and takes 0.65 seconds without restarting the spiral.

Taps add bounded, independent waves. Eight slots, 0.42-second spacing, and a 3.2-second lifetime prevent unbounded growth; an occupied wave is never replaced. Dragging, holding, canceled gestures, or multitouch do not trigger a tap. Light follows pointer movement while the face remains still.

System reduced motion and the explicit still query stop automatic travel. Visibility changes stop background rendering; disposal frees geometry, materials, image and target resources. Context loss presents a concise fallback with a link to Spiral Sanctum.

## Review criteria

Check the entry itself, not just a still image: recognizable small gray face, uninterrupted forward travel, live distorted light, no tap resets, no scrolling, no visible Studies link or scene UI, visible keyboard focus, and no exposed cutout rectangle. Inspect regular and short mobile viewports as well as desktop. Report browser emulation separately from physical iPhone results.

V3 follows the explicit clean-screen request: the Studies anchor and its CSS are removed. Browser Back remains the exit; do not add another visible menu or control. The head framing, original artwork, neck mask and jewel anchor remain unchanged.

## V4: foreground stone mark (historical)

The user selected the supplied cracked stone 山SD道 lettering. A transparent cutout is layered below the head, centered at y=-1.98 with a width of 2.10 world units. On a 390×844 viewport its image plane is approximately 200×67 CSS pixels, beneath the face and inside the marked open region. It renders in front of the spiral; the spiral is not globally displaced to make a gap.

One image supplies three horizontal panels. The bottom-hinged entrance starts 0.65 seconds after the asset is ready and finishes at 2.35 seconds. A 0.42-second localized slash begins at 2.65 seconds, with a slight shift of the existing cut band and damped recoil. The picture already depicts a sliced stone mark; this animation does not reconstruct a seamless uncut volume or newly exposed fracture surfaces. Afterward, slow subpixel drift and bounded pressure traces hold it in place. The reveal age is separate from interaction energy; taps never restart it.

The mark samples the same completed spiral capture as the head. Relighting uses dielectric Cook–Torrance response (GGX, Schlick Fresnel, Smith visibility), broad roughness on the stone and sharper response near contours. Approximate normals come from image detail and alpha gradients. Live sampled radiance carries the spiral's copper, violet and teal, including tap waves. The source already contains baked lighting, and the capture is a screen-space approximation rather than a spherical light probe; this is not physically exact, newly sculpted or ray-traced geometry. Three thin image panels plus one localized accent plane add four draw calls, with no new capture target.

Reduced motion shows the fully assembled mark immediately with no fold, slash, drift or pressure traces. The existing gesture model, head artwork and jaw mask, speed, camera and jewel-origin projection remain unchanged.

## V5: intact stone and progressive laser (historical)

The user found the baked-in split in V4 unconvincing and asked for an intact starting mark and visible laser cutting it in real time. The new approved-direction asset `shandao-stone-intact.png` repairs the raised band and fracture lines while retaining the stone palette and 山SD道 layout. The old V4 asset stays in source history; it is no longer deployed.

The width remains2.10 world units. Center y moves from-1.98 to-1.64, approximately32CSS pixels higher at390×844. The head, spiral origin, speed and interaction model remain unchanged. The mark still sits below the head, foreground to the passing strands.

It hinges up as before, stays visibly intact from2.35 to3.25 seconds, then a compact cutting contact travels left to right from3.25 to4.25. A shared `laser-model.js` defines timing and cut progress for the CPU diagnostics and all shaders. The alpha kerf and char/heat appear only behind the contact. Before laser arrival, the actual artwork and shader both have no horizontal split. After the full pass, the lower half moves slightly right and down; a short damped recoil settles it. Heat cools to a dark seam.

The laser is localized to the mark. A forty-slot Three.js Points burst emits tiny, short-lived sparks from actual opaque contact positions; glyph holes suppress emission. No new full-screen effect, audio, distant beam, or unrelated environmental object is introduced. Existing moving rough-stone reflections and bounded idle/tap pressure remain. A single logo plane, one small glow plane and one point draw replace V4's four logo-related draws.

The image-derived rough-surface lighting remains an artistic screen-space approximation with physically based shading terms. The procedural cut does not claim to simulate stone fracture thermodynamics or unseen geometry. Still mode presents the finished cut mark immediately with no laser or particles.

## V6: exact revised artwork and two-seam animation (historical)

The user rejected the V5 single slit, smoother replacement and weak reflected light. They then rejected an unpublished regenerated D that read as B, supplied a corrected image, and prioritized that exact artwork over inventing an intact-to-cut transformation. This supersedes the V5 before-frame requirement. Never redraw, regenerate or bridge the D counter.

`assets/shandao-stone-approved.jpg` is copied byte-for-byte from the revised 1280×426 attachment. Runtime Canvas processing removes only its near-white presentation matte before GPU mipmapping, with local edge unmatting. Opaque dark stone pixels are retained; the original JPG on disk remains unchanged. This prevents the white-background bleed seen when thresholding an already-downsampled JPG in a fragment shader.

The same image is divided into three contiguous UV windows at original rows230 and282. Width2.10 and y=-1.64 stay as approved. After the upward hinge, both pre-existing seams are visible in the supplied artwork. Two compact laser tips trace those seams in opposite directions from3.25–5.05 seconds. Contact glow and up to80 finite spark slots are alpha-gated to actual stone, so holes remain empty and contact extinguishes while passing through them. No new crossbar is synthesized. Only after both passes, the band offsets approximately1.4px and tilts slightly, while adjacent slices separate by about1.3px each at390×844. The slices return to original registration by6.90 seconds. Reduced motion immediately shows the original assembled image with no laser or separation.

The original copper, teal and gray baked light is retained. The current spiral capture also supplies broader reflected illumination with increased exposure and rough dielectric shading, plus authored belt-bevel normals. This is deliberate image relighting from a display-referred screen capture, not recovered HDR illumination, transparent stone or physical refraction. The scene, head, origin, speed, gesture model and monotonic entrance clock are preserved. Five logo draw calls (three strips, local glow, bounded points) share one texture and existing capture.

Validation must specifically establish D readability throughout, clean matte/counters, two separate seam contacts, original registration after settling, visible light variation without tapping, responsive fit and tap continuity. Do not infer visual fidelity from unit-test totals or claim new fracture surfaces: this version animates existing seams in the exact supplied picture.

## V7: supplied before/after and concealed handoff — historical

The user now supplied the solid BEFORE counterpart and approved a two-state illusion. Preserve V6 at `/v6/` and its source checkpoints. The final personal clarification requests folding up, so retain a rigid bottom-hinged upward arrival with smooth deceleration, not bent or elastic glyphs. Both 1280×426 originals use identity registration: measured stable 山/S/crown/baseline landmarks already match within 1–2 px; D counter differs by about 4 px, 道 locally 20–22 px. A global rescale would worsen the stable letters. No local warp or newly generated image is allowed.

Both textures are preloaded, unmatted before mipmaps, and uploaded before starting the logo clock. All panels share one parent, UV frame and timing. Fold .08–.82s, upper laser .96–1.72s, lower 1.50–2.26s, local flare 2.26–2.38s, binary artwork switch 2.32s, approved registration restored by 2.90s. Delayed frames clamp once to the swap timestamp to ensure at least one full-flare frame. There is no BEFORE/AFTER crossfade. A tiny same-state blur operates only during the flare. The optical bloom uses the union of both alpha silhouettes, expanded by a few pixels, so it covers the small local differences without drawing a rectangular image plane. The D opening remains a single counter.

Eighty finite spark slots plus 24 restrained stone-dust slots emit only at actual stone contact. Lower and upper laser timing are independent. Cut heat and dark kerfs trail each contact on BEFORE. Small panel displacement occurs only after swapping to AFTER and returns to zero. Existing reflection exposure, head, spiral, camera and gesture model stay unchanged.

Replay cut is the user-requested review control: 44px minimum height, 14px label, bottom-right safe-area placement. It uses aria-disabled during playback to retain keyboard focus and ignore repeated activation. It resets only the logo clock. Normal taps still add independent waves. Reduced motion presents AFTER immediately and hides Replay. No external effect packages, services, or analytics were added.

## V8: clean screen and matte edge refinement — current

The user approved V7 and reported pale underside flecks and a faint outline when viewing the logo enlarged. They explicitly requested removal of Replay cut. Remove the element, styles, event handler and screen-reader replay instructions. The automatic one-time sequence and additive light taps remain unchanged.

Source pixel analysis identified JPEG white-matte mixtures below the old165 intensity threshold: the D baseline had neutral161 between charcoal9/8/6 above and exterior243/253 below. These were treated as opaque stone and amplified by live relighting. A narrow second matte pass now corrects neutral boundary pixels touching a bright exterior, using nearby charcoal without sampling across white counters. Dark pixels below48 and chromatic edges with RGB spread above24 are protected. No source JPG, geometry, lettering, timing, shader lighting or scene composition is changed.

There is no authored resting rectangle around the logo: the local glow plane evaluates to zero alpha at rest, and texture canvas borders are transparent. A separate persistent rectangle was not independently reproduced; the verified fix addresses the surviving matte fringe, not an invented frame. Preserve V7 in hosted source07efc8c0671a4e1dd7dc510c550d4ddeaea965fd and public commit90db33b. V6 remains available unchanged at /v6/.
