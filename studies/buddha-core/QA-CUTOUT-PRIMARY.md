# Buddha Core V3 — cutout-only verification

2026-12-05. User asked to remove white near the ears and make the contours smooth while leaving the panel motion and all other visual behavior unchanged.

## Cause and focused fix

The V2 shader's rectangular face protection included source-background pockets between the jaw and inner ears. Those pixels were forced opaque, bypassing the white key. V3 retains the upper protected region and replaces the lower corners with a rounded interior ellipse centered at UV (0.5, 0.30), radii (0.19, 0.23). The existing smooth alpha key and edge color decontamination apply outside this interior. This is a code-native compositing correction; no image generation or bitmap redrawing was performed.

Only the face mask and diagnostic version label changed in runtime source. `motion.js`, `tap-gesture.js`, `style.css`, `index.html`, `package-preview.mjs` and the original JPEG are byte-identical to baseline `8795fd0d67787f2df7ce58e128cc76bef75681b0`. Face placement, lighting, palette, camera, square motion, timing, interaction and layout are unchanged.

## Pixel and visual evidence

- Original JPEG SHA-256 remains `5359741705cb35a5949b0ffea48240a87db29eec9d0c2c38097b8d4559e086af`.
- Actual V2 and V3 shader programs were rendered into 1254×1254 WebGL targets using the same source texture, camera and reveal/charge uniforms. GPU readback changed 2238 pixels, all inside x380–873 / y992–1052, the two ear/jaw pockets. There were zero changed pixels outside the ear areas, including the face, eyes, hair and forehead jewel. 2143 formerly opaque pixels became transparent; remaining affected pixels form the partial-coverage edge.
- Example white background pixels at source coordinates (395,1020) and (867,1030) changed from RGBA(255,255,255,255) to (0,0,0,0). Interior face and eye samples were unchanged.
- A first, wider lower ellipse left thin white slivers. Independent review caught them before publication; the final narrower ellipse removed them. Enlarged final GPU comparison showed clean dark separation between jaw and both ears, no white pockets, no new blurred facial features or rough clipping.
- Final HTML: 550522 bytes, SHA-256 `d0bb01d59d12d5a888e4b1750d9f526a8ae288489c49bbd884967dbad6abc376`.
- All six existing model tests passed during this change. Motion input files remained unchanged after that run. Independent final review records additional checks separately.

## Primary browser journey

Using the native in-app browser at local `http://127.0.0.1:5197/`, entered from the actual page, verified V3/ready, Tab focus on the named scene and Enter pulse 0→1. At 390×844, a native center pointer click produced pulse 2 while frames/time continued, with document dimensions exactly 390×844 and scroll(0,0). The scene was also visually inspected at normal 726×913 and short 320×400; the head and six panel arms stayed visible. Captured error/warning logs were empty. A separate enlarged comparison was inspected at 1440×900, and the viewport override was reset afterward.

## Limits

These are native desktop browser checks at emulated sizes, not physical iPhone/touch or Safari certification. The source remains an illustrated image on a plane; its intentional light highlights and outline are retained. Exact subpixel appearance can vary by display and GPU. No new shrine/portal study or third-party model was added. Older studies remain intact.

## Published check

Saved version 3 from source `2b00637ae14d3151a3be3c9bd4ec4bf8eb88977a` deployed successfully at https://shandao-buddha-core.thescale.chatgpt.site. The primary reviewer opened that exact public URL, confirmed V3/ready at 390×844 with matching document dimensions, and performed a native center pointer click: pulse 0→1, frame499/time8.668/phase.5479, with the cleaned head and unchanged folding panels visibly active. Captured warning/error logs were empty. The viewport override was reset and the existing live tab was shown and marked as the deliverable. No physical-device claim is made.
