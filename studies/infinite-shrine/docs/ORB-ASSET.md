# Divination Orb — inspected source asset

Downloaded after opening the existing shrine source at `8178e6f99e35ec3ab623fe46efcf4c8f91dd3761`. User direction: keep a floating orb and its diamond fragments; omit its cradle, base and fittings. This note covers mesh inspection only; runtime integration belongs to the main implementation.

## Source and credit

**Divination Orb by Polyfork**, [official asset page](https://polyfork.dev/asset/divination-orb-115d77), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- Official free mesh URL: https://polyfork.dev/cdn/divination-orb-115d77.glb
- Local original: [`assets/divination-orb.glb`](../assets/divination-orb.glb)
- Size: **103,280 bytes**
- SHA-256: `9665868ed9da34bf67f2ce99ca96dcf858a070bf2c04c7f1d9643b4fb9ddabdc`
- GLB metadata embeds the same source, Polyfork credit and `CC-BY-4.0 OR LicenseRef-Polyfork`. This public study uses the CC BY 4.0 option. Original bytes remain unchanged.
- Scene changes: omit cradle/fittings/base gems, reframe and scale the retained orb/fragments, and author scene lighting, animation and interaction. Actual runtime modifications should also be described in the main README/ASSETS.

Only the selected free GLB was downloaded. No `.mjs` module, HD edition, procedural source, account or paid asset was used. The binary inspection did not execute remote code. No texture files or external buffer dependencies are present.

## Exact GLB hierarchy

```text
divination-orb                    extras.tickLoop = 24
  cradle                         mesh 0; OMIT
  fittings                       mesh 1; OMIT
  gems                           mesh 2; OMIT (these belong to the base)
  orb                            translation (0, 0.179, 0)
    orb-crystal                  mesh 3; KEEP
  fragments                      translation (0, 0.179, 0)
    shards                       mesh 4; KEEP
```

Both retained parent groups have identity rotation and scale in the initial GLB pose. Do not keep `gems` by mistake: the desired floating diamonds are in `fragments` → `shards`.

| Mesh | Material | Vertices / triangles | Local bounds |
| --- | --- | --- | --- |
| `orb-crystal` | crystal | 504 / 168 | x/z ±0.0869333; y ±0.0900000 |
| `shards` | glow | 144 / 48 | x ±0.152009; y −0.0186123…0.0509490; z −0.110079…0.112202 |
| cradle | matte | 720 / 240 | x/z ±0.113883; y 0…0.071 |
| fittings | metal | 648 / 216 | x/z ±0.122900; y 0…0.164346 |
| base gems | glow | 48 / 16 | x/z ±0.128900; y 0.0035…0.0225 |

All five primitives are non-indexed triangle geometry with position, normal and vertex-color attributes. The retained geometry totals only 216 triangles.

## Centering, scale and fragment geometry

The orb's geometric center is local `(0, 0.179, 0)` in the original root. To make a floating group centered at a chosen world point while preserving its baked clip, put the two retained groups in a child group translated by `(0, −0.179, 0)`, then uniformly scale/place the outer group. The child offset is scaled along with the retained meshes. Alternatively subtract 0.179 from their positions and author all subsequent motion without the original translation tracks.

A scale of 6 produces a sphere approximately 1.08m in diameter and a total fragment span of 1.824m. A scale of 8 gives 1.44m and 2.432m respectively. Choose the actual scale from phone framing relative to the shrine's 4m width; these are geometric recommendations, not a tested final composition.

The shard mesh contains six closed diamond/octahedral fragments, each with six unique vertices and eight triangles (24 non-indexed vertices). They are already arranged in mirrored pairs. Their local centers are approximately:

- `(±0.0831143, 0.0288000, 0.1063815)`
- `(±0.1457112, −0.0045000, −0.0050883)`
- `(±0.0808979, 0.0360000, −0.1035446)`

Each contiguous block of 24 vertices is one diamond if individual rotation is ever needed. A single rotating `fragments` group is sufficient for an orbital ring and retains the supplied geometry without generating replacement diamonds.

## Materials

The original has four named materials:

- `matte`: metalness 0, roughness .85.
- `metal`: metalness .25, roughness .25.
- `glow`: metalness 0, roughness .15; emissive RGB `(0.109462, 0.822786, 1)`, strength .55; clearcoat 1 / clearcoat roughness .05.
- `crystal`: metalness 0, roughness .15; clearcoat 1 / roughness .05; alpha mode BLEND. Vertex colors carry alpha from .3 to 1, with blue/purple/cyan coloration.

The sphere and fragments are separate meshes and can receive cloned scene-specific materials. Preserve the sphere's faceted geometry if its low-poly identity is desired. Transparent geometry and glow should be visually checked against the point field and water; those integration checks are outside this asset-only inspection.

## Included animation — actual file evidence

Unlike the shrine and lantern meshes, this GLB **does contain one baked clip**, named `tick`, lasting **24 seconds**. Each track has 241 samples at .1-second spacing:

- `orb.translation`: Y .176… .182, centered at .179 (±.003 bob); X/Z zero.
- `orb.rotation`: one full Y revolution over the clip.
- `fragments.translation`: the same ±.003 Y bob.
- `fragments.rotation`: two full Y revolutions over the clip.

First/last translations match. Ending quaternions represent the same spatial orientations as the opening; the orb's quaternion changes sign at the complete turn, which is equivalent rotation. Names/pivots can be preserved and the clip played with a Three.js AnimationMixer; alternatively use the study's own bounded continuous phase. Do not combine baked translation with recentering that the animation immediately overwrites. Avoid double rotation if authored and baked motion are mixed.

## Verification boundary

Confirmed local GLB header/JSON, hierarchy, geometry bounds, material metadata and animation accessors. No browser rendering or visual fit was performed for this asset-only task. Final scene scale, color, transparency sorting, mobile framing and interaction require the main browser QA pass.
