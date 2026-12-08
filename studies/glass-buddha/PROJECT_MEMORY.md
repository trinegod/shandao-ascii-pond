# Glass Buddha project memory

## December 8, 2026

The user rejected Glass Knot and the oversized Eclipse head direction. The current request is the original spiral moving very fast toward the viewer indefinitely, with the same gray head much smaller, centered, and glass-like, catching and refracting the spiral's light. They authorized finishing while away. Earlier explicit public portfolio and GitHub backup authorization remains applicable.

Implemented an independent scene, `glass-buddha-v1`, with 6.5-unit/second forward travel, a fixed small image-derived relief, live offscreen spiral refraction/reflection, preserved stone-gray features, and additive tap light. No changes were made to the original Spiral Sanctum or other hosted studies.

The original PNG is not a rotatable mesh. This is a shallow relief with authored depth, not reconstructed 360-degree anatomy. Avoid saying the head is a full sculpture or that the material simulates physical multiple light bounces.

Initial browser inspection exposed banding in an 8-bit linear capture. Half-float capture corrected it on the inspected GPU. Independent review identified event-triggered changes to motion-blur exposure; exposure is now updated only by scheduled animation draws, and tap/resize draws reuse it.

Tests cover scale, continuous depth recycling, finite relief and first reveal, and independent wave ages. Build and browser evidence are in `QA.md` and the independent report. Physical iPhone touch, pinch, sustained GPU performance, and the byte-target fallback remain unverified.

Retrieval names: Glass Buddha, fast spiral head, glass head, velocity spiral. Keep Glass Knot as its own archived direction. The source index and catalog will include this scene; the earlier live visual library is not redeployed merely to add a card.

## V2: jewel-origin refinement

The user liked the current glass scene and requested the same head without its neck, ears intact, slightly farther back, with the infinite outward spiral aligned exactly to the forehead jewel. They asked to slow the flow slightly to read reflected light more clearly. No logo is requested yet.

Implemented render-time jaw clipping without changing the PNG, image-plane height 2.45→2.25, optical centering of the remaining head, and speed 6.5→4.8 (about 26% slower). A shared anatomical projection anchors the spiral at source pixel (562,535). Pointer movement only affects glass light/refraction, never the spiral's vanishing point. V1 remains in hosted source `72806439bd1c5c7fdc479341fb480b3f9c7ea037` and public GitHub commit `928e904`.

Six tests pass, including neck/ear/chin landmarks and responsive jewel projection. Main browser checks at 390×844 and 320×568 confirm a complete floating head, no scroll, and unchanged spiral-origin coordinates during drag. Independent review and final live verification are recorded in QA.

V2 is public at the same URL. Public version 2, final phone-sized browser input and independent review passed. `STUDY.json` includes V1 metadata as a preserved checkpoint. The code and runtime PNG remain separate from all other studies.
