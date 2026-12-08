# Assets and provenance

- `assets/stone-head.png`: 1086 × 1448 transparent cutout of the user-supplied isolated gray stone portrait, copied unchanged from the project's approved `stone-head-cutout-v1.png`. The original source was supplied in this conversation. Background removal was performed in the earlier head study; this study does not regenerate the face. Runtime shading supplies the glass treatment.
- `assets/Three-MIT.txt`: Three.js license, included in the distributable. Locked dependency: Three.js 0.186.1.
- Spiral geometry, wave model, and gesture handling derive from this project's original Spiral Sanctum. The fast temporal shader, relief field, and glass shader are project code.
- No Polyfork mesh, external environment map, stock portrait, model-generation service, is used. V4 adds the user-selected logo artwork described below.

The user's public-portfolio authorization covers this study and the supplied portrait. It does not establish a separate stock-art resale license or a claim to exclusive ownership. Reference videos and private conversation attachments are not copied into the public repository.

V2 preserves the PNG byte for byte. `head-mask.js` clips the neck only during scene rendering along an authored curved jawline; the ear alpha, facial pixels and source dimensions are retained. No new bitmap generation was used.

## V4 logo

`assets/shandao-stone-mark.png`: 2171×724 RGBA PNG, a built-in image_gen transparent extraction of the user's supplied stone 山SD道 artwork (Photo 1.jpg, December 8). The source was selected explicitly for this study. The image editor preserves the visible composition and texture but is not a pixel-exact deterministic extraction. Browser inspection checks its negative spaces and edges on the actual dark scene. The original private screenshot and unrelated reference material are not added to the repository.

Built-in image_gen edit prompt:

> EDIT TARGET: the supplied stone logo 山SD道 on white. Make a production transparent PNG cutout of EXACTLY this logo. Remove ONLY the white background, including all white negative spaces within and between glyphs. Preserve original exact 山SD道 letter shapes, proportions, positioning, horizontal sliced band, cracked charcoal stone texture, warm copper rim lighting and subtle teal right edges. Do not redesign, retype, recolor, or add any lettering. Preserve complete logo without clipping. Keep the same very wide aspect ratio and minimal transparent padding. Crisp clean antialiased contours, no white matte, no glow halo, no shadow outside logo, true alpha background. This is an extraction, not a new logo concept.

The runtime alpha threshold removes faint extraction fringe; an extreme-red fringe correction is confined to affected edge-color pixels. The original head PNG remains byte-unchanged. The logo's static baked lighting is supplemented with live screen-space stone relighting; no recovery of unseen surfaces or authentic albedo is claimed.
