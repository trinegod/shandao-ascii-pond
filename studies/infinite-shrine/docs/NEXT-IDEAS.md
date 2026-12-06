# Optional electrical field and celestial focal point

Discussed December 5, 2026. The sections below preserve the original proposal. The orb, light journey, independent lantern switches and horizontal camera orbit were subsequently approved and implemented in V3. See README.md, DESIGN.md and QA-RITUAL-PRIMARY.md for current behavior and verification.

## Recommended interaction direction

Tap the water to send a restrained traveling light pulse through the ordered dots. A more elaborate variant lifts a limited set of dots into curved streams, gathers them around one sky focal point, then returns them toward the shrine and back to their exact original grid positions. Keep the shrine legible and the water reflection coherent; most dots should remain grounded. The dark resting state is the default. Energy moving to the shrine can briefly illuminate its wood, doorway and water before fading. Build these effects procedurally; no new mesh is needed for pulse timing, glow, arcs, particles or a custom eclipse-like halo.

Input proposal: ground activates the field; either lantern toggles its own window emission, halo, point light and water contribution (starts on); the shrine/door retains approach and return. Current code routes every tap to approach, so raycast-based target separation is necessary before adding these interactions. Preserve accessible keyboard equivalents without visible artwork controls. Reduced-motion handling and a bounded number of particles/pulses need implementation and QA.

## Verified optional Polyfork object

[Divination Orb](https://polyfork.dev/asset/divination-orb-115d77) was checked directly through the official catalog. Its page lists a faceted sphere above a small cradle, a detachable orb, named orb/fragments pivots, 688 total triangles and a roughly 0.3 m model. Core variants include a luminous globe; a levitation ring is a support option. This is a candidate to restyle and enlarge as a distant celestial orb. No asset was downloaded or installed. A real glow, illumination, reflection and interactive particle sequence would still be authored in this scene; named pivots do not establish a ready-made animation in the GLB.

The initial official sun search returned broad matches such as sun hats and loungers, not a suitable celestial sun. This is limited search evidence, not a claim that no sun asset exists anywhere in the catalog. A custom dark disk with a restrained corona is likely a closer aesthetic fit than a huge continuously bright sun, because it preserves the empty dark sky.

Sources: https://polyfork.dev/api/assets?q=orb&free=1 and the specific model page above, checked December 5, 2026. No third-party effect scripts were executed.

## Rotation question

The scene uses a uniform background color, so darkness exists in all directions. The shrine and water are actual 3D geometry. The current points span x=-70..70 and z=-85..19, so their extent is asymmetric and the lighting/camera/mark are authored for the front. A clean full orbit would require extending/recentering the field and inspecting rear geometry, light and reflection behavior. Rotating only the shrine would keep the same environment behind it but reveal the model's rear. Rotation has not been added or browser-tested.
