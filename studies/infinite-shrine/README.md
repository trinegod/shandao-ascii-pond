# Shandao — Infinite Shrine

[Open the live study](https://shandao-infinite-shrine.thescale.chatgpt.site). This scene is preserved independently within the Shandao portfolio.

An independent non-ASCII, single-screen motion study. A three-dimensional ancestral shrine and two warm stone lanterns sit in shallow reflective water. A dark jade orb and six floating diamond fragments hover above the roof. Ordered points follow the same water surface, fading into empty darkness in the distance. The supplied MOV’s main dot-field animation is the reference; the corridor thumbnail beneath it is not used.

The doors open and close on their own. Press A on the focused canvas to approach the illuminated vertical 山道 mark; press A again to return. Scene taps preserve the camera view. Tap anywhere, or press Enter/Space/F, to add a ripple and send a light pulse across the grid: selected dots rise, gather around the orb, curve back toward the shrine, and settle into their original rows. Each lantern switches independently. Drag horizontally for a full camera orbit. The artwork has no visible text controls. No commerce, account or audio.

## Run

```sh
npm ci
npm test
npm run build
python3 -m http.server 5199 --bind 127.0.0.1 --directory preview
```

Open http://127.0.0.1:5199/. The build is HTML plus three local GLB models and credit/license files. The running scene makes no external font, API or analytics requests. `?motion=still` or system reduced motion shows a completed still composition; approach/return changes the view immediately, lamp switches remain available, and field activation toggles a steady illuminated state. Hidden tabs stop the animation clock.

## Implementation and scope

- Three.js 0.186.1 with GLTFLoader and Reflector; esbuild 0.28.2 bundles locally.
- Original Polyfork GLBs retain their original bytes. Runtime colors are desaturated/tinted, materials adjusted, doors animated at their real hinges, and emissive windows added to the lantern.
- A single GPU point field contains 101,765 regularly spaced points across a circular field. A bounded set of selected dots and 4,403 delayed trail samples supports one 12.4-second light journey at a time. Extra taps add independent ripples without replacing older ones or restarting the current flight. Eight ripple slots are bounded; when all are active, further taps leave the existing effects intact. One shared height function moves the points and the subdivided water mesh in a 32-second wave cycle. A soft mask preserves the central pool; slope-driven reflections, fine ripples and amber light patches connect the water to the architecture.
- Real planar reflected scene, sampled with authored wave distortion. This is not a fluid simulation or ray-traced water.
- A 1.2-million-pixel drawing budget and 768 × 768 reflection target. Animation paints at up to 30 fps; no real-phone performance guarantee.
- Raycast-based tap targets, full horizontal camera orbit, visible keyboard focus, context/load failure recovery, and a separate attribution page with ordinary return navigation. The credits are linked here and through the HTML author metadata rather than displayed over the artwork.

See [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md), [reference analysis](docs/REFERENCE.md) and QA reports for evidence and limitations. This is a separate portfolio study; Buddha Core V7, Folded Path, Dissolution and the original site remain unchanged.

## Controls

| Action | Touch / pointer | Keyboard with canvas focused |
| --- | --- | --- |
| Add ripples / send light to orb | Tap the scene or orb | Enter / Space / F |
| Approach / return | — | A |
| Switch lanterns | Tap either lamp | L / R |
| Orbit camera | Horizontal drag | Left / Right arrows |
| Return to front | — | Home |

Tab also reaches the two lantern switches and orb as native controls with visible focus. Pinch, vertical movement, holds and orbit drags do not count as taps. Orbit is horizontal at a fixed height, not free flight. The surrounding finite field fades out before its edge to suggest infinite space.

The rear door-like inset has been removed at runtime and repaired with matching plaster. An original bold black 1983 mark nearly fills the rear wall, using angular broad-nib heads, open counters and long tapered terminals inspired by the supplied calligraphy reference. These are Western numerals, not a Tibetan translation. It is projected onto the actual rear wall and posts, with the 3 inset beyond the right timber so its open edge remains readable. It follows their surfaces and appears in the water reflection. The original GLB bytes are still preserved.

The orb uses the original Polyfork sphere and diamonds without its cradle, fittings or base gems. Its original 24-second clip plays at 0.7 speed; authored dark jade materials, a view-dependent rim, light charging, reflected energy and particle choreography integrate it with the shrine. See [orb inspection](docs/ORB-ASSET.md).

## Attribution

Ancestral Shrine, Stone Lantern and Divination Orb by [Polyfork](https://polyfork.dev), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Sources and modifications are linked in ASSETS.md and the [separate credits page](https://shandao-infinite-shrine.thescale.chatgpt.site/credits.html). 山道 contours derive from the existing Noto Sans SC outline export (SIL OFL 1.1). Three.js is MIT licensed. No reference recording is redistributed.
