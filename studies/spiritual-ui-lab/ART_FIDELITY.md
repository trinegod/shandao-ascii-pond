# Artwork fidelity contract

Latest user instruction: keep each head as close to the original artwork as possible, sculpted into a 3D-looking form. The user responded positively to the generated sculptural direction. That is approval of the direction, not a claim that every generated contour exactly matches the original.

## Reference hierarchy

1. Original user artwork defines identity, facial anatomy, expression, proportions, hair silhouette and symbolic details.
2. Explicit requested edits: isolated head, sculpted depth, SHANDAO cheek wordmark, and the jade Buddha's restrained crown graffiti.
3. Generated PNGs demonstrate dimensional materials and lighting. Where their geometry drifts, restore the original artwork's proportions.

Do not redesign the face to match a generic statue, realistic stranger, or different spiritual character. Do not enlarge the hair, sharpen the jaw, widen the eyes or change the mouth merely to make the result look more dramatic. Use depth, lighting, surface curvature and material response for the transformation.

## Three head assets

| Head | Original reference | Generated concept | Preserve |
|---|---|---|---|
| Jade Buddha | assets/buddha-reference-original.jpeg | assets/buddha-jade-concept.png | Half-lidded eyes, gentle mouth, sage jade, black oval forehead jewel, gold wear, rounded curls, long pierced lobes. |
| Three-faced SHANDAO | assets/three-faced-reference-original.webp | assets/shandao-three-faced-concept.png | Central face plus two outward profiles, shared curled hair, round forehead jewel, original facial structure, stone fractures and elongated lobes. |
| Third-eye SHANDAO | assets/third-eye-reference-original.webp | assets/shandao-third-eye-concept.png | Single angular face, diamond-framed third eye, swept wavy hair, composed expression, stone fractures and pierced lobes. |

The two latter original references show full figures. The requested assets are their heads only; preserve the three faces of the first character as one connected head assembly. No torso, arms, shirt or pedestal is needed for the head assets.

## Branding and graffiti

The requested cheek wordmark is SHANDAO, placed directly below the subject's anatomical LEFT eye. In a frontal image this is the VIEWER RIGHT cheek. For the three-faced assembly this refers to the central face. Keep it small, sleek, condensed and rectangular. Generated lettering is a concept wordmark, not an official supplied vector logo.

The jade Buddha's crown graffiti says STILL HERE. The phrase was an assistant-selected response to the user's open graffiti request and remains editable. It should not become a required slogan for the whole project. The other two heads do not need graffiti.

For a future 3D mesh, map the cheek mark to the anatomical left surface, not a fixed screen corner: it must move naturally with the head. Use an editable decal/texture layer so lettering can be refined without remodeling.

## What exists now

Three original raster references and three generated RGBA concept PNGs are included. All concept PNGs have actual transparency and were inspected visually. They are not GLB/glTF files, depth maps, meshes or rigs. The generation prompts are in references/IMAGE_PROMPTS.md; dimensions, hashes and provenance are in assets/ASSET_MANIFEST.json.

The PNGs can be used immediately as the image source for glass refraction and image-based ASCII. A plane with tilt or a parallax shader is still a 2D/2.5D presentation. A fully rotatable head needs real geometry and visual iteration against the references. Reconstructing unseen side/back anatomy involves interpretation; do not claim exact reconstruction from one picture.

## Review before calling a new model faithful

Compare a front render with the original at matching scale. Check eye spacing and lids, brow angle, nose width/length, lip shape, chin/jaw contour, ear length, forehead details, hair height and overall silhouette. For the three-faced head, inspect both side profiles as well. Review neutral lighting before using dramatic light to hide mismatches.
