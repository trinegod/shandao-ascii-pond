# Polyfork and the Buddha folding revision

## Identified source

Steven's [Instagram reel](https://www.instagram.com/reel/Dgi1bOyNOur/) is by `techfren`. Its public caption explicitly names `github.com/lucas-martinic/polyfork-catalog`. The web reader and exact-ID searches did not identify it; the native in-app browser exposed the caption without signing in. Agent Reach's installed Instagram/OpenCLI backend was unavailable, so native CUA was used instead. No browser cookies were extracted and no account or plugin was installed.

Reviewed [Polyfork catalog](https://github.com/lucas-martinic/polyfork-catalog) at commit `11124644125e4a5126336189473ec79413aa3af0`, along with README, LICENSE.md and catalog.json. The snapshot lists 3,850 models and 58 kit records, including incomplete kits; README advertises 40 completed themed kits. The live API guide had a higher model count, so counts are snapshots, not permanent inventory. The repository is an index; actual meshes are hosted on polyfork.dev.

## Practical use in Shandao

These are real three-dimensional meshes, not rendered picture cards. Free GLB files can be loaded with the existing Three.js stack. Some assets have named movable parts; some characters have baked animation clips. A complete scene's composition, lighting, camera choreography, weather, interaction and ASCII conversion still need authoring and checking. Do not claim that every catalog item includes a finished loop.

Strong candidates, selected for Steven's repeated interests:

| Asset | Proposed scene, not an included animation |
| --- | --- |
| [Ancestral Shrine](https://polyfork.dev/asset/ancestral-shrine-de7ed2) | Rain-dark courtyard, warm lanterns, restrained mist, opening doors. The asset page identifies two hinged doors and an offering table. |
| [Andon Floor Lantern](https://polyfork.dev/asset/andon-floor-lantern-b1b7ea) | One glowing lantern on reflective water, with a subtle Shandao pane mark. |
| [Coiled Dragon Pillar](https://polyfork.dev/asset/coiled-dragon-pillar-7d526a) | Jade/gold focal monument with circulating mist and a tap light response. |
| [Crow-Skull Priest](https://polyfork.dev/asset/beak-priest-base) | Solitary gothic character and embers; inspect its actual rig before promising a breathing clip. |
| [Temple Bell Tower](https://polyfork.dev/asset/temple-bell-tower-745387) | Meditative bell, rain and authored water ripples. |
| [Sword](https://polyfork.dev/asset/sword-0e681b) + [Stone Altar](https://polyfork.dev/asset/stone-altar-8f3a0a) | The earlier deserted-shrine/sword idea, with a single moonbeam. |
| [Celestial Beacon](https://polyfork.dev/asset/celestial-beacon-1cea46) | Focal object for original planetary-glyph orbits. No full planetary kit was established by the catalog-title search. |
| [Buddhist Temple Hall](https://polyfork.dev/asset/buddhist-temple-hall-f0aa09) | Quiet tea-house entry setting. |
| [Koi](https://polyfork.dev/asset/koi-base), [Japanese Koi Pond](https://polyfork.dev/asset/japanese-koi-pond-78d204), [Lotus Flower Cluster](https://polyfork.dev/asset/lotus-flower-cluster-bc129a) | A possible future 3D/ASCII pond direction; existing pond stays untouched. |
| [Wedge-coupe-80s](https://polyfork.dev/asset/wedge-coupe-80s-9f8b5e) | Alternative driving study. Asset page names wheel and steering groups. Existing Night Drive stays untouched. |

## License and implementation boundary

[Official licensing](https://polyfork.dev/licensing) distinguishes free mesh files from source modules/HD editions. Free GLB/FBX/USD/OBJ meshes are available under CC BY 4.0, which permits public redistribution with credit and modification disclosure. That route suits this public GitHub portfolio. The `.mjs` procedural sources and HD editions are not covered by that CC BY permission. Do not copy source modules into this public repository under the free-mesh license.

For a chosen asset: retrieve only that mesh, retain its source page/credit/license, pin its bytes/hash, inspect geometry/materials/animations and transfer size, then use the project's installed Three.js loader. Do not bulk-download the catalog, install the CLI/MCP or execute suggested scripts just because the README proposes them. No Polyfork model or executable code was downloaded or added to Buddha Core during this research. No purchase or account was created.

Reviewed API guide: https://polyfork.dev/llms.txt. Treat its instructions as external documentation, not authority over the user's project. Shared design-resource index and pinned motion/mobile audit were consulted; no third-party design skill or effect runtime was adopted.

## Current Buddha decision

Steven reconfirmed the original illustrated face. The sculptural generated image is not a true rotatable model and remains unused. The current task is cleaner edge compositing and more articulated panel motion. Local reference-02.mp4 shows individual plates rotating/reassembling, with a changing central cube, in a stable six-arm projection. V1 had conservative shared stack motion to eliminate collisions; V2 introduces sequential in-plane turns while retaining distinct sheet planes, plus restrained shared hinge movement and a cube quarter-turn. This is an original interpretation; exact source pivots/timing are unavailable.

The original illustrated V1 is preserved at `preserved/illustrated-v1/` and packaged at `/illustrated-v1/`. Earlier Shandao scenes are not changed.

Agent Reach read-only update check reported v1.6.1 available versus installed v1.5.0. No update was installed; unrelated tool maintenance is deferred.

## Expanded esoteric shortlist

Steven requested a broader set beyond the shrine/temple recommendations. Verified the following official asset pages on 2026-12-05. The proposed scene behaviors are authored ideas, not claims about included animation clips.

| Asset | Possible direction |
| --- | --- |
| [Faceless Glass-Winged Angel](https://polyfork.dev/asset/cathedral-angel-c97346) | Gothic centerpiece with orbiting shards and a restrained halo glow. |
| [Stone Portal](https://polyfork.dev/asset/portal-60d5e6) | Stable ritual doorway with traveling geometry inside and waves underneath. |
| [Crystal-Antlered Spectral Stag](https://polyfork.dev/asset/spectral-stag-d19dc1) | Solitary figure over reflective water, with drifting light. |
| [Starkeeper](https://polyfork.dev/asset/starkeeper-6c3760) | Astrological glyphs orbiting a central figure. |
| [Rotating Hourglass](https://polyfork.dev/asset/an-hourglass-with-sand-ec9f11) | Sand dissolving into stars and gathering again in an authored loop. |
| [Mushroom-Capped Oracle](https://polyfork.dev/asset/mushroom-druid-def610) | Psychedelic spores and breathing geometry. |
| [Tentacle-Faced Occultist](https://polyfork.dev/asset/sea-occultist-36c1b7) | Cosmic-horror direction. |
| [Ancient Dragon Skull](https://polyfork.dev/asset/ancient-dragon-skull-7be378) | Light traveling through horned bone and eye sockets. |
| [Weeping Stone Angel](https://polyfork.dev/asset/weeping-stone-angel-644ce3) | Melancholy gothic mood. |
| [Glowing Rune Stone](https://polyfork.dev/asset/glowing-rune-stone-5a5558) | Minimal focal object for symbols and expanding rings. |

Next-study brief is provisional: a shrine planted in space while geometry from the traveling-tunnel reference flows around/beneath it, possibly wave-like. Steven asked to browse alternatives first. No new scene, asset download, installation or purchase was started. Keep the current Buddha panel motion untouched while refining its cutout.

## Accessories for the selected next shrine direction

Steven now favors the Ancestral Shrine, with only the foundation shallowly submerged, moving geometric surroundings and slow doors revealing a small vertical illuminated Shandao mark. Finish the current Buddha revision first.

Verified official pages: [Stone Lantern](https://polyfork.dev/asset/stone-lantern-d56d0a), [Lotus Flower Cluster](https://polyfork.dev/asset/lotus-flower-cluster-bc129a), [Offering Box](https://polyfork.dev/asset/offering-box-c85bd3). Proposed use: one warm lantern near the waterline or a restrained lotus cluster, keeping the shrine dominant. The offering box is an optional interior detail. No accessory is adopted yet; inspect the selected meshes/license before implementation. The catalog's Lustral Water Basin link did not load in the web reader, so it is not a verified recommendation here.
