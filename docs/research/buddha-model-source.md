# Buddha model source research

Verified 2026-11-27 for the gold ASCII Buddha study. The supplied reel is <https://www.instagram.com/reel/DgFSDVdtpB5/>. Its exact source code/mesh was not found through bounded public searches of the creator name and visible Python snippets. The selected scan below is a close licensed alternative, not a claim of exact identity.

## Recommended scan

**Seated Buddha, date unknown — Minneapolis Institute of Art, Siam**

- Museum object: <https://collections.artsmia.org/art/12487/seated-buddha-siam>
- Original 3D publication: <https://sketchfab.com/3d-models/seated-buddha-date-unknown-c1c3d5a4878c42778eceded83673dea7>
- Public archival record: <https://zenodo.org/records/10337923>
- Direct GLB: <https://zenodo.org/records/10337923/files/c1c3d5a4878c42778eceded83673dea7.glb?download=1>
- License: **CC0 1.0**, stated by the archive and embedded in the GLB's `asset.extras.license`. Embedded author is Minneapolis Institute of Art; embedded source is the original Sketchfab page above.
- Publication date reported by archive: 2020-10-12. Archive describes its source as Objaverse 1.0 / Sketchfab.

The preview was visually inspected: slender seated figure, right hand lowered over knee, left hand in lap, robe over left shoulder, curls/ushnisha, and a detailed tiered lotus plinth. These align closely with the described reel. Its specific face, robe, pedestal proportions, and sculptural details may differ from that reel.

### Download verification and implementation

- File size: 5,492,196 bytes.
- MD5: `a00f6c35ae853c830faff61404265c5c` — matches the archival record.
- SHA-256: `db486427f36441deb3b1fdc2e972df78a826405e70ea47f4ec8b6e12042a212c`.
- Valid binary glTF 2.0; one indexed triangle mesh, 35,643 vertices, 64,000 triangles.
- Position, normal, tangent, and UV attributes; no Draco or meshopt requirement. Four embedded texture images can be discarded for geometry-driven gold ASCII rendering.
- Root `Sketchfab_model` node converts local Z to world Y and local Y to world -Z. Apply the node transform before sampling or normalizing height. Approximate world dimensions: width 0.446892, height 0.506488, depth 0.252331.
- Geometry can be sampled deterministically by triangle area and barycentric coordinates, retaining interpolated normals for depth-aware glyph brightness. This preserves an actual detailed sculpture rather than approximating the body with primitive shapes.

CC0 does not require attribution; retaining museum and source credit in project notices is appropriate provenance.

## Investigated alternatives

- Stanford Thai statue is a three-sided goddess/elephant/dragon column, not a seated Buddha. The [Stanford scan repository](https://graphics.stanford.edu/data/3Dscanrep/) also requires permission for commercial use. Stanford Happy Buddha has the wrong form and the same commercial-use issue.
- [MIA 10th-century Thai Seated Buddha](https://zenodo.org/records/10242851) is CC0 with a direct 4.8 MB GLB, but visual inspection showed a raised right hand and plain support, unlike the requested pose and plinth.
- [British Museum Seated Lotus Buddha archive](https://zenodo.org/records/20217381) contains an `edm.xml` rights entry of **CC BY-NC-SA 4.0**. Excluded from a commercial tea-site implementation despite the file being freely downloadable.
- [Sitting Buddha on Lotus (fixed)](https://cults3d.com/en/3d-model/art/sitting-buddha-on-lotus-fixed) derives from Mission_3D's outdoor-statue scan. Discovery records conflict between CC BY for the repair and CC BY-SA for the original; a clear original license and direct file were not verified during this bounded search. Prefer the museum CC0 scan.
- The GitHub `Geo-Web-Project/webxr-experiments/buddha.glb` was not established as independently licensed. Repository availability alone is not asset permission.

No tools or packages were installed for this research. No application files were changed by the research agent.

## Reproducible offline bake

Run `node scripts/bake-buddha.mjs`. Use `--dry-run` to validate without changing generated outputs and `--previews=/tmp/buddha-previews` for four temporary shaded mesh previews used to determine orientation. The unchanged verified source is stored in `assets/source/mia-seated-buddha.glb`, with adjacent provenance documentation.

The script reads GLB accessors and scene node transforms, including normal matrices, then normalizes height to 2.6, minimum Y to zero and X/Z to the bounding-box center. Actual front is **+Z**, verified against the source preview and front/back CPU projections. No geometry yaw or pose change is baked in.

### Public geometry contract

| Byte offset | Type | Meaning |
| --- | --- | --- |
| 0 | 4 ASCII bytes | `BUD1` |
| 4 | uint32 LE | vertex count: 35,643 |
| 8 | uint32 LE | index count: 192,000 |
| 12 | float32 LE | position quantization scale: 12,000 |
| 16 | 6 × int16 LE per vertex | position XYZ divided by 12,000; normal XYZ divided by 32,767 |
| 16 + 12 × vertex count | uint32 LE array | triangle indices |

`public/buddha-geometry.bin` is 1,195,732 bytes. SHA-256: `3935857cf98a758931af133841f00ce09a447a277a8cbf2d735ac59a6f0de227`. Maximum component positional error is 0.00004166665; maximum Euclidean positional error is 0.00007141157, both below 0.0001. Maximum normal component error is 0.00001525896. No vertices or triangles are removed.

`public/buddha-still.svg` uses the same triangle mesh, orthographic depth rasterization and upper-left directional lighting. Its 170 × 210 sampling grid maps to 680 × 840 pixels with a black margin. It contains 12,735 text glyphs and an embedded Space Mono Regular font, with no raster image. Initial generated size: 517,265 bytes. SHA-256: `6c86e0b3c61546ab39b00b7b8e2a3e39999a579ef3688ceb2384a2fb7454a727`.

The fallback deliberately approximates the animated shader's lighting and shows one fixed front view. It does not include motion or source texture details; all visible shape and shading come from the actual mesh and its normals. Final browser inspection belongs to the page integration QA.
