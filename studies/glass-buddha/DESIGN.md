# Glass Buddha design contract

## Intended experience

The visitor immediately sees the original spiral moving rapidly toward them, around a small, stable, gray glass face. The head occupies roughly a quarter to a third of a phone's height and must never dominate the whole screen. Preserve the crown, brows, narrow eyes, forehead jewel, long pierced ears, neck, and cracked surface of the approved portrait. No new sculpted likeness, glass knot, black sun disk, typography sculpture, or extra focal object.

## Composition and rendering

The original copper, violet, and muted teal spiral fills the viewport without scrolling. Its forward travel is 6.5 depth units per second, 45.5 times the original 1/7 unit per second. The original slow helical turn remains. Ring indices recycle continuously, preserving an infinite advance.

A fixed orthographic view preserves the image's proportions. Its transparent silhouette is mapped onto a densely subdivided, shallow relief with authored nose, brow, cheek, jewel, and ear depth. No attempt is made to show unseen sides of the head.

The spiral is first rendered to a separate offscreen target, then displayed as the background. The portrait samples that same current target with surface-normal distortion, a small RGB separation, and displaced reflected samples. Retained gray image details keep the expression recognizable through the glass. Face highlights are tone-compressed. Transparent ear holes and partial-alpha edges remain open; warm fringe is desaturated only on affected edge pixels.

Half-float capture prevents dark linear-color quantization when supported. Older GPUs use an unsigned-byte fallback. Each buffer is limited to 1.1 million pixels and device pixel ratio to 1.65. Motion is capped at 60 draws per second; this is a cap, not a performance guarantee.

## Motion quality and input

Rapid thin rings require temporal smoothing. The shader integrates its edge profile over the previous scheduled frame interval and suppresses fine ribs when they move farther than a few pixels. Event-driven redraws reuse the scheduled exposure, so taps cannot shorten motion blur. The portrait's first reveal starts transparent and takes 0.65 seconds without restarting the spiral.

Taps add bounded, independent waves. Eight slots, 0.42-second spacing, and a 3.2-second lifetime prevent unbounded growth; an occupied wave is never replaced. Dragging, holding, canceled gestures, or multitouch do not trigger a tap. Light follows pointer movement while the face remains still.

System reduced motion and the explicit still query stop automatic travel. Visibility changes stop background rendering; disposal frees geometry, materials, image and target resources. Context loss presents a concise fallback with a link to Spiral Sanctum.

## Review criteria

Check the entry itself, not just a still image: recognizable small gray face, uninterrupted forward travel, live distorted light, no tap resets, no scrolling, reachable Studies link, visible keyboard focus, and no exposed cutout rectangle. Inspect regular and short mobile viewports as well as desktop. Report browser emulation separately from physical iPhone results.
