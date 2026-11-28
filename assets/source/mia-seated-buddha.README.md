# Seated Buddha source scan

`mia-seated-buddha.glb` is the Minneapolis Institute of Art's **Seated Buddha, date unknown**, a gilt-bronze sculpture from Siam. This copy was downloaded from its public Zenodo archive on 2026-11-27.

- Museum: <https://collections.artsmia.org/art/12487/seated-buddha-siam>
- Original model: <https://sketchfab.com/3d-models/seated-buddha-date-unknown-c1c3d5a4878c42778eceded83673dea7>
- Archive: <https://zenodo.org/records/10337923>
- Direct source file: <https://zenodo.org/records/10337923/files/c1c3d5a4878c42778eceded83673dea7.glb?download=1>
- License: **Creative Commons CC0 1.0 Universal**, <https://creativecommons.org/publicdomain/zero/1.0/>. This is stated in the archive and embedded model metadata. It permits reuse and adaptation, including commercially.
- Credit retained for provenance: **Minneapolis Institute of Art**. No museum endorsement is implied.
- SHA-256: `db486427f36441deb3b1fdc2e972df78a826405e70ea47f4ec8b6e12042a212c`.
- Original archive MD5, verified on download: `a00f6c35ae853c830faff61404265c5c`.
- Bytes: 5,492,196.

The original source is retained unchanged. `node scripts/bake-buddha.mjs` derives the public position/normal/index binary and golden character SVG. The bake applies the glTF scene hierarchy, centers X/Z, sets minimum Y to zero and height to 2.6, and quantizes positions and normals. It does not change the pose or add invented sculptural details. Source textures are omitted from the runtime geometry. The SVG is made of text glyphs sampled from the mesh with a depth buffer; it contains no image overlay.

The mesh faces **+Z** after glTF node transforms. Local CPU previews verified the face, hand positions, robe, and front pedestal. The model is a licensed close visual match for the reel; it is not verified as the reel's original asset.

The source scan and its derived geometry remain available under CC0. The SVG embeds the project's existing Space Mono font; that font retains its own existing font license.
