# Provenance

- Original Spiral Sanctum `model.js` and `tap-gesture.js` reused unchanged from this project.
- Original spiral fragment shader adapted for Three.js: screen UV replaces framebuffer-position sampling so reduced-resolution transmission sees matching framing. Display colors are converted to linear before Three's output color-space conversion. Original pattern, palette and timing are retained.
- TorusKnotGeometry is generated at runtime with p=2, q=3, radius .60, tube .165, 256 longitudinal and 32 radial segments. No downloaded model or supplied head image is used.
- Three.js 0.186.1 supplies MeshPhysicalMaterial transmission and its RoomEnvironment/PMREM studio-light reflection map. MIT notice is in `assets/Three-MIT.txt`. RoomEnvironment's upstream model-viewer inspiration is retained in the installed source; no third-party HDR image is downloaded.
- esbuild 0.28.2 bundles the runtime.

Prior project research on Drei transmission informed the effect choice; no Drei/React/third-party shader or design skill runtime was copied or installed. The installed Three.js source was inspected to verify transmission capture, resolution scale and material-versus-scene environment intensity. Shared design-resource audits were used as review guidance only.
