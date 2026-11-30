# Standalone repository checkpoint

## Subsequent lighting revision

The later `midtone-lift-v12` update adds only a bounded final glyph-color lift and version label to the runtime. The standalone preview was rebuilt successfully at907,445bytes (SHA256 `32b9c8606eb764631c2f356082fc029a48283411968ec8ca6e120226c8a62b02`). Runtime source matches the hosted revision; current QA is in QA-LIGHTING.md and QA-LIGHTING-INDEPENDENT.md. Package, lockfile, assets, interaction code and main pond/Buddha application remain unchanged. This update is confined to the study folder. The original packaging evidence below records the prior checkpoint, not the current preview checksum.

## Original import checkpoint

November29,2026. User requested that the approved car scene be saved as a separate working study in the same GitHub repository as the Shandao koi pond and Matrix Buddha, without integrating it into the website.

## Contents and isolation

The study lives under `studies/night-drive/`, outside the pond's `src`, `public` and Vite entrypoints. The only existing tracked file changed is the root README, adding a link to this folder. Pond/Buddha runtime source, routes, dependencies, build configuration and hosting manifest remain unchanged. No Site deployment was requested or performed for this repository checkpoint. The already published independent study remains separately hosted.

All31 comparable renderer/style/asset/vendor files match the approved Night Drive source byte-for-byte. The folder includes the source, Space Mono fonts and OFL notice, existing Shandao mark, vendored Three.js and its license, two focused test files, current design/QA records, a self-contained preview, and an independent package/lockfile. No `.git`, `.openai`, hosting manifest, environment file, access credential, local dependency directory or obsolete deployment archive was copied into the tracked study. An independent bounded scan found no credential-pattern matches.

The standalone package uses pinned esbuild0.28.2. `npm ci` completed from the lockfile; `npm test` passed8/8. `npm run build` completed from this study folder without the original sibling checkout. Its explicit ES module package changes generated strict-mode emission and minified identifiers, so the rebuilt artifact has its own checksum rather than claiming historical byte identity. Both hashes and the approved source commit are recorded in STUDY.json.

Current preview:907,184bytes, SHA256 `6bea7774973d0213a423d4fb5acb123d936b9f7ec72b5ef7068e2ea825927e42`.

## Main site preservation

The pond repository's `npm test` passed36/36; `npm run build` succeeded with its existing large-chunk advisory. All30 existing production files were hashed before and after: no added, removed or modified files. The study is not emitted in the pond/Buddha production build. Unrelated pre-existing untracked research notes were excluded from the commit.

## Packaged-preview browser check

Served the exact documented preview directory at `http://127.0.0.1:5191/` and used native in-app browser input. At1280×800, the scene reached `twin-cloud-v11`/driving with advancing frames and correctly positioned48px pipe controls. A native left-pipe click produced one burst, two active jets, speed1.879 and no lightning. The actual animated composition was inspected.

At390×844, both48px pipe buttons and the88×51 logo remained inside the viewport without overflow. Tab then Return focused the right-pipe control and produced burst2 with both jets and speed1.801. A following native scenery tap at(80,400) produced one manual strike from cloud root(.205128,.92), density.997. Console error/warning log was empty. Temporary browser tab closed and viewport override reset.

These are desktop-browser viewport checks, not physical iPhone/Safari or touch-device validation. The original four-layout visual/interaction review remains documented in QA-TWIN-CLOUD.md and QA-TWIN-CLOUD-INDEPENDENT.md; those records identify their original artifact separately.

## Independent review

A separate agent reviewed the copied tree, source identity,31 comparable files,33 relative imports, test results, package/lockfile, licenses, lack of external preview asset references, isolation from the main application and bounded credential scan. The initial checksum claim was corrected after the portable build produced a distinct artifact. No remaining package/runtime blocker was reported. This record completes the documentation link identified by that review.
