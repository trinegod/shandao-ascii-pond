# Asset provenance — Cosmic Ancestral Shrine

Verified and downloaded 2026-12-05 (Arizona). Three selected free low-poly mesh files are included. No procedural `.mjs` sources, HD editions, paid modules, catalog clone, account or new service is used.

## Redistributed mesh credits

- **Ancestral Shrine by Polyfork**, [source page](https://polyfork.dev/asset/ancestral-shrine-de7ed2), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Original mesh at [`assets/ancestral-shrine.glb`](assets/ancestral-shrine.glb). Official download: https://polyfork.dev/cdn/ancestral-shrine-de7ed2.glb. Downloaded file: 311,988 bytes; SHA-256 `b26b80d7cf1cf8d0e6564d446636a3fb07f1917a4b8a4d3b647992dc8994171e`.
- **Stone Lantern by Polyfork**, [source page](https://polyfork.dev/asset/stone-lantern-d56d0a), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Original mesh at [`assets/stone-lantern.glb`](assets/stone-lantern.glb). Official download: https://polyfork.dev/cdn/stone-lantern-d56d0a.glb. Downloaded file: 61,864 bytes; SHA-256 `59fed48e8e24f817814f5f94457e8cde61b372e8b75170dc6e10467a29c0b7d6`.

The official [licensing page](https://polyfork.dev/licensing), updated November 2026, offers free low-poly mesh files under CC BY 4.0 with attribution and change disclosure. This study uses that route so the original meshes can accompany its public source. The Polyfork brand does not endorse the study. The Polyfork site identifies Lucas Martinic as its builder; the asset pages prescribe credit to **Polyfork**.

Source GLB bytes are preserved. Scene-level changes may include scaling, placement, material tint/lighting and door transforms; those modifications belong to the Shandao composition. The shrine door animation, water, geometric surroundings and interaction are authored for this study. Shrine and lantern contain no baked clips; the new orb includes a 24-second rotation/bob clip. Final scene modifications are detailed in the implementation README/DESIGN.

## Inspection of the actual shrine GLB

Inspection read the binary glTF data without executing Polyfork source code. The GLB uses glTF 2.0, exported by `THREE.GLTFExporter r185`; there are no external textures or files. All four mesh primitives use one vertex-colored PBR material (metalness 0, roughness 0.85). Total geometry: 2,706 triangles. Bounds in meters: x −2…2, y 0…5.486, z −2…2. Front steps and door opening face **+Z**.

Named hierarchy:

```text
ancestral-shrine
  shrine-body                 mesh0, 2534 triangles
  door-left                   hinge position (-0.55, 0.6, 0.5)
    door-left-leaf             exported Y rotation +76.5 degrees
      door-left-mesh           mesh1, 54 triangles
  door-right                  hinge position (+0.55, 0.6, 0.5)
    door-right-leaf            exported Y rotation -76.5 degrees
      door-right-mesh          mesh2, 54 triangles
  offering-table
    offering-table-mesh        mesh3, 64 triangles
```

**Door animation caution:** the child leaf nodes are already open in the downloaded default pose. Set `door-left-leaf.rotation.y` and `door-right-leaf.rotation.y` to absolute authored angles, starting at zero for closed. Alternatively remove the child rotation once and drive its parent hinge. Do not simply add an opening angle to the exported leaf orientation. Left-positive/right-negative opens inward; the opposite sign opens outward. The hinge position is already correct.

Closed leaf bounds relative to its hinge: left x .005… .545, right x −.545…−.005; both y .005…2.39 and z 0….05. Doorway spans roughly x ±.55, world y .605…2.99, z .5. Body-only ray/triangle tests at x −.4/0/.4 and y 1…2.4 found no blocking front wall: only the rear wall at z −1.37, with another rear plaque plane at −1.49. A revealed mark can be placed inside the doorway around z −.6, y 1.9–2.2, in front of the back wall. Keep it above or forward of the offering table (bounds x ±.5, y .6…1.55, z −1.17…−.73).

Foundation top is y .6, with some sill geometry reaching .66. The three front treads are .15/.30/.45 high. For shallow submersion, keep water below the first or second tread rather than covering the door threshold. The roof peak at y5.486 must remain within phone framing.

## Inspection of the actual lantern GLB

Two named nodes: `stone-lantern` → `stone-lantern-mesh`. One vertex-colored material, metalness 0, roughness .85. 528 triangles; bounds x/z ±.28, y 0…1.4 meters. No rig or baked clips. The asset embeds its Polyfork source and CC BY credit metadata.

The lamp chamber lies around y .9896. Window aperture y .9181…1.0591, central width roughly .113m. Dark inset faces are present at z ±.115 and x ±.115; a glowing sphere fully inside the cavity would be hidden by those faces. Use a small warm emissive insert plane just in front of each inset (e.g. ±.116), or explicitly recolor those window triangles, plus a restrained PointLight. Do not light the entire stone body as if it were a paper lantern. Its square roof/base fit the shrine's architectural language even though the two assets originate in different kits.

## Scope and limits

The selected shrine is a low-poly Han ancestral hall; the accessory is a carved stone garden lantern. Shared scene lighting/material treatment can visually connect them without claiming identical architectural provenance. Their free GLBs do not expose the website's procedural smoothing/shape sliders at runtime. Mesh normals/materials can be adjusted locally; the supplied geometry remains low-poly. No need to purchase the HD edition for this first study.

## V2 composition update

The same Stone Lantern GLB is instantiated twice, one on each side; no additional asset was downloaded. The original GLB hashes remain unchanged. Both lanterns receive emissive window inserts and matching warm lights. Visible attribution overlays were removed at the owner’s request; attribution and change disclosure remain at `credits.html`, linked from HTML author metadata and the public README.

## V3 Divination Orb

**Divination Orb by Polyfork**, [source](https://polyfork.dev/asset/divination-orb-115d77), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Original `assets/divination-orb.glb`: 103,280 bytes; SHA-256 `9665868ed9da34bf67f2ce99ca96dcf858a070bf2c04c7f1d9643b4fb9ddabdc`. Downloaded from https://polyfork.dev/cdn/divination-orb-115d77.glb.

Runtime uses only `orb` and `fragments`, preserving the original file but omitting cradle, fittings and base gems. It applies an eightfold uniform scale, dark jade sphere/champagne diamond materials, a rim shader, authored light charging and the baked `tick` clip at 0.7 speed. The sphere and diamonds total 216 triangles; the added rim is separate authored geometry. Asset inspection, exact hierarchy and clip evidence: [ORB-ASSET.md](docs/ORB-ASSET.md).

## V4 rear wall and original typography

The original shrine GLB remains unchanged. Runtime body geometry removes zero-based triangles632–651: the dark rear inset, its reveals, and two horizontal bands. These are not the front hinged doors. A .84×2.15m plaster patch fills the original opening at (0,1.675,−1.53), with the exact original plaster vertex RGB. The runtime repair rejects unexpected source index counts. Front hinge meshes and transforms are unchanged.

`rear-art.js` authors the SHAN / DAO lettering as original Bézier strokes, with deterministic wear and paint drips; no font, mood-board image or stock logo is copied. Three.js DecalGeometry projects the paint onto the actual rear wall/posts/patch. This uses the installed Three.js MIT-licensed addon, not a new dependency or external script.

## V5 rear numerals

The previous pale lettering is replaced by original black 1983 numeral contours in `rear-art.js`. The supplied screenshot informs broad angular heads, split-nib cuts and tapered terminals; it is not embedded, traced as a logo, or redistributed. These are Western numerals with a calligraphic treatment, not authentic Tibetan text or a translation. No font or external asset was added. The transparent canvas pigment is #030405. The projection expands to 3.02×2.34m at y1.79, staying within the rear wall bounds. The 3 is narrowed and shifted beyond the right post to prevent its open left edge merging with that timber into a B-like silhouette. Original GLB, repair, front doors, other art and interactions are unchanged.

## V6 plain wall

The rear numeral canvas and decal code have been removed. Only the existing rear geometry repair remains; original GLBs and all other scene elements are unchanged.
