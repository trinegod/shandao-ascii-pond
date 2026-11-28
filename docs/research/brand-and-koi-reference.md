# Existing Shandao identity and koi rendering reference

November 27, 2026. Scope: the newly approved, independent full-screen ASCII koi-pond landing page. Preserve both the river project and the original tea website. This report supports the pond implementation; no original-site code or infrastructure was changed or run.

## Brand assets verified and prepared

Read-only source root: `/Users/stevenadkins/Documents/ChatGPT/TEA WEBSITE`. Its `git status --short` was empty before and after inspection. Read its `AGENTS.md`, `components/brand-lockup.tsx`, `components/copper-wheel-entrance.tsx`, `lib/copper-wheel.ts`, `lib/flat-brand.ts`, `lib/round-block-paths.ts`, `docs/shan-dao-lettering.md` and relevant asset-manifest records. Visually inspected the source bare-wheel PNG and approved Round Block PNG.

The current entrance pairs the **eight-spoke matte copper wheel** with the **Round Block SHANDAO / 山道 mark**. The older `public/brand/shan-dao-latin.svg` and `shan-dao-hanzi.svg` belong to a historical font study; they are not the current approved Round Block identity. The current header uses only the Chinese crop of the Round Block bitmap, while the entrance uses its smooth vector tracing.

Three assets were prepared inside this pond project's `public/brand/` (the separate flame was added for the subsequent exact-entrance refinement):

| Pond asset | Exact source and handling | Size |
|---|---|---:|
| `shan-dao-bare-wheel.webp` | Byte-for-byte copy of original `public/brand/shan-dao-bare-wheel.webp`; 1254 × 1254, alpha channel, no restyling | 226,338 bytes |
| `shan-dao-round-block.svg` | Export of all nine `roundBlockGlyphPaths` joined exactly as `roundBlockArtwork.path` in original `lib/round-block-paths.ts`; original viewBox `124 324 1029 544`, `evenodd` fill rule, original intro ink `#d8d0bc` | 3,265 bytes |
| `shan-dao-upright-flame.webp` | Byte-for-byte copy of original `public/brand/shan-dao-upright-flame.webp`; 1122 × 1402, alpha channel, shared by all eight flames | 201,470 bytes |

The SVG includes the text title “Shan Dao · 山道” and has no font, image, script or external references. Its fixed bone color works when used as an external `<img>`; CSS `color` does not recolor an external SVG. If another color is needed, inline the exact path or use an explicit mask while preserving its contours. Give the composed brand link one accessible name and hide repeated decorative pieces. Maintain the wordmark aspect ratio (1029:544), including on short mobile screens.

The original also has the older combined wheel/flame image `shan-dao-copper-wheel.webp`. The existing entrance renders the bare wheel and eight separate upright flames, so the combined asset is unnecessary and was not copied. Reusing the React/Next/Three.js entrance component would introduce unnecessary dependencies for this identity treatment; the new page can compose the prepared assets directly, with a stationary wordmark. The later approved refinement requires the original flame deformation as detailed below, rather than a generic CSS wobble.

Source provenance: the original asset manifest describes the wheel as an edit of project-owned generated artwork and the Round Block vector as a project-owned tracing of the selected source. The original source PNG/vector provenance remains there. No historical font-study outlines or upstream Toaster artwork were copied.

### Integrity evidence

- Wheel source and pond copy SHA-256: `1763394620458ca7e13780844c7061bfca1ba8ae602ffdf39a3eecd081201933`.
- Original `lib/round-block-paths.ts` SHA-256: `2b768e09c188e338d7295b39277cc8fe7bb5b0ef07cd48d7c5833f2a62b021c6`.
- Pond SVG SHA-256: `e125e9431baa070fdcb6b3d89ca2cd43ea9441f17a9414c527ed7d6d58537254`.
- Upright flame source and pond copy SHA-256: `9227d67826f5ff67159231044987fdc25fe9b354c894750e3f1a75c32e1d6adf`.
- Export validation parsed the SVG and asserted exact joined path equality, original viewBox, original fill rule, nine glyph paths and byte-identical wheel copy. This validates asset identity, not the yet-to-be-reviewed responsive composition.

## Toaster: source-grounded shape and motion principles

User reference: [@colin.jpeg's koi reel](https://www.instagram.com/reel/DezOL30xmh1/), originally shared as [this Instagram link](https://www.instagram.com/share/BABUdTToV9). The parent observed independently moving white/red and gold koi, directional gray tail strokes, green pads, lilac flowers and clear negative space. The official [Toaster homepage](https://toaster.locust.lol/) links to [StopBanning/toaster](https://github.com/StopBanning/toaster). This review uses the previously read primary source pinned at `d0b95f9987380e4f5f9482827ab8086ac7c4940c`; nothing upstream was installed or executed.

1. **Give each fish one coherent body.** The [simulation](https://github.com/StopBanning/toaster/blob/d0b95f9987380e4f5f9482827ab8086ac7c4940c/renderer/scenery.js#L6284) keeps independent heading, speed, phase, fin state and a jointed spine. Its ten simulated joints feed a thirteen-point rendering spine. The head leads, joints constrain bends and the wave grows toward the tail. For this pond, use that principle with a broad tapering silhouette and a few stable red/white/gold patches attached to body coordinates. Do not animate every patch or character independently.
2. **Smooth steering before drawing.** [The update](https://github.com/StopBanning/toaster/blob/d0b95f9987380e4f5f9482827ab8086ac7c4940c/renderer/scenery.js#L6410) combines slowly changing wander, space between fish, pad/edge avoidance and temporary feeding targets; it limits turn rate and eases speed. That gives recognizable swimming arcs instead of rotation snaps or fish sliding sideways. Pointer interaction can use a short-lived attractor with a calm return to cruising. Navigation targets need stable, reachable hit areas regardless of simulation.
3. **Select stroke directions in glyph space.** [The koi shader](https://github.com/StopBanning/toaster/blob/d0b95f9987380e4f5f9482827ab8086ac7c4940c/renderer/scenery.js#L3446) chooses dash/slash/bar/backslash after correcting direction for cell width and height. Its cell-centered and additional subcell samples help narrow fins survive sampling. For an all-glyph pond, keep tail and fin strokes aligned with the spine and leave intentional blank cells around contours; avoid a uniform dense texture over every surface.
4. **Use real readable character dimensions.** [The atlas](https://github.com/StopBanning/toaster/blob/d0b95f9987380e4f5f9482827ab8086ac7c4940c/renderer/scenery.js#L6712) measures font advance, clips each glyph to its slot and uses exact cell lookup. Normal upstream cells are 10 CSS pixels tall, with smaller cells for short windows. This is evidence for maintaining a readable CSS glyph pitch, not a mandated Shandao size. Fit fish composition and count to the available cell grid; test actual Space Mono legibility on desktop and mobile before increasing detail.
5. **Keep water and pads distinct from fish.** The source has separate floor/caustic geometry, pad geometry, fish state and paint order. Shandao should likewise keep sparse water strokes behind fish, pads above them and a few small flowers as color accents. Body shadows, wakes and ripples should follow fish positions rather than shimmer randomly over the whole scene.

**Important limitation:** [Toaster's current final paint pass](https://github.com/StopBanning/toaster/blob/d0b95f9987380e4f5f9482827ab8086ac7c4940c/renderer/scenery.js#L4328) paints koi as pixel art above glyph water and below pads; its own source notes readability issues with a glyph-only fish skin. The exact version used in the Instagram reel was not established. A fully ASCII Shandao pond therefore needs its own glyph silhouette design and visual validation; copying the upstream final paint pass would not satisfy that requirement.

The [upstream license](https://github.com/StopBanning/toaster/blob/d0b95f9987380e4f5f9482827ab8086ac7c4940c/LICENSE) is MIT, copyright 2026 Colin. Any eventual code reuse must retain its copyright/permission notice and account for applicable third-party notices. This report recommends design and simulation principles; no Toaster code or assets are present in the three prepared brand files.

## Exact original entrance refinement

The user subsequently requested the original loading-screen wheel **enclosing** the SHANDAO mark, rotating continuously with the original flame animation. Re-read the original `lib/copper-wheel.ts`, `components/copper-wheel-entrance.tsx`, `components/intro.tsx`, `components/brand-lockup.tsx` and the final effective rules in `app/globals.css`. Inspected the stored `docs/screenshots/shan-dao-upright-mobile.jpg` as historical visual evidence. The original application was not launched or tested in this pass, and the new pond composition remains for parent browser verification.

### Geometry and stacking

Let **S** be the square emblem's CSS width and height. The original orthographic camera spans six world units in each axis (−3..3). Preserve the source images' transparent margins; all sizes below describe texture boxes, not their alpha silhouettes.

| Piece | Exact original placement |
|---|---|
| Bare wheel image | Centered; width/height `4.5/6 × S = 75% S` |
| Eight flame images | Each `1.088/6 × S = 18.1333% S` wide and `1.36/6 × S = 22.6667% S` high; no vertical lift |
| Flame orbit | Radius `1.84/6 × S = 30.6667% S`; evenly spaced 45° apart |
| Stationary hub | Centered circle, diameter `38% S`; fill `#171d19`; `1.5px solid #af7655` border |
| Stationary wordmark | Centered, width `32% S`, proportional height from the exact vector viewBox; fill `#d8d0bc` |
| Stacking | Wheel/flames container z-index 1 (flames over wheel); hub z-index 2; wordmark z-index 3 |

The effective original emblem width is `min(96vw, 540px, calc(100svh - 150px))`; short landscape (max-height 520px) uses `min(74vw, 340px, calc(100svh - 96px))`. Both hub and mark use `left:50%; top:50%; transform:translate(-50%,-50%)`. The current original Round Block mark has no metallic light sweep (`.brand-lockup--flat::after { content:none }`). Matching the source means retaining its quiet colors rather than adding brightness filters, glow, saturation or a moving logo.

### Rotation and upright flames

Use one elapsed time **t** in seconds. The source wheel angle is `rotation = -2πt/48` in the y-up WebGL coordinate system: one clockwise revolution per **48 seconds**, linear. The visual CSS equivalent is `rotate(+360deg)` over 48 seconds.

For flame index **i** from 0 to 7:

```text
angle = π/2 + i·π/4 - 2πt/48
left  = S·(0.5 + cos(angle)·1.84/6)
top   = S·(0.5 - sin(angle)·1.84/6)
```

Each flame remains upright in screen space. The original achieves this by translating independent meshes, never rotating them. If using a rotating DOM orbit instead, counterrotate every flame by the exact opposite angle so its net orientation is zero. The top flame starts at twelve o'clock, reaches three o'clock at 12 seconds, six at 24 seconds and nine at 36 seconds. All eight share the same flame-deformation phase.

### Original flame deformation

The source subdivides each flame plane into 24 × 40 segments. It deforms only x; the base stays fixed while the tip bends smoothly. For vertical UV **v** (0 at the image bottom, 1 at the top):

```text
tip = v²·(3 - 2v)
dxWorld = 0.025·tip·[0.65·sin(1.1t + 3v) + 0.35·sin(0.73t - 5v)]
dxPixels = (S/240)·tip·[0.65·sin(1.1t + 3v) + 0.35·sin(0.73t - 5v)]
dy = 0
```

Maximum horizontal displacement is `S/240` (0.41667% of the emblem width). The two periods are approximately 5.712 and 8.607 seconds. There is **no opacity pulse, color flicker, whole-sprite scale/rotation, independent per-flame phase or wheel deformation**. A matching small GPU mesh or carefully sampled Canvas2D horizontal strip warp can reproduce this equation; a CSS skew/sway of the whole image is only an approximation. Check strip seams/alpha edges if using Canvas2D. Do not reset the shared animation clock every 48 seconds: the wheel repeats then, but the two flame oscillations do not.

Original rendering uses transparent unlit textures, sRGB input/output, linear texture minification, no mipmaps, no tone mapping, no depth writes and no artificial lighting. The source GPU renderer uses DPR 2; that is a historical setting, not a performance requirement for the new pond.

The source freezes elapsed animation for reduced motion and hidden documents, and clamps active-frame elapsed increments to 50ms. It exposes the identical static image composition until textures/GPU are ready and restores it on context loss. The new continuous display should retain the pond's pause/reduced-motion controls. The user's request for continuous rotation replaces the old seven-second intro/dissolve/session gating; it does not require importing that old modal lifecycle.

### Refinement asset verification

Copied the upright flame only after this refinement was approved. Asserted complete byte equality with the original, checked 1122 × 1402 dimensions and alpha, and recorded its hash above. The original `git status --short` remained empty after inspection/copy. Only the new pond flame asset and this research addendum changed in this pass.
