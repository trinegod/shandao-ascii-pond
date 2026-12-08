# Glass Buddha design contract

## Intended experience

The visitor immediately sees the original spiral moving rapidly toward them, around a small, stable, gray glass face. The visible head occupies roughly a fifth of a portrait phone's height and must never dominate the whole screen. Preserve the crown, brows, narrow eyes, forehead jewel, long pierced ears, curved jawline, and cracked surface of the approved portrait. No new sculpted likeness, glass knot, black sun disk, typography sculpture, or extra focal object.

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
