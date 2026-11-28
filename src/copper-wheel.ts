import type * as Three from "three";

/** Shared artwork placement keeps the no-WebGL composition identical. */
export const copperWheelLayout = {
  wheelSize: 4.5,
  radius: 1.84,
  flameWidth: 1.088,
  flameHeight: 1.36,
  flameLift: 0,
  count: 8,
} as const;

/** The wheel turns; flame centers orbit it with a fixed world-space up vector. */
export function createCopperWheel(
  T: typeof import("three"),
  wheelTexture: Three.Texture,
  flameTexture: Three.Texture,
) {
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 20);
  camera.position.set(0, 0, 8);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const L = copperWheelLayout;
  const wheelGeometry = new T.PlaneGeometry(L.wheelSize, L.wheelSize);
  const wheelMaterial = new T.MeshBasicMaterial({
    map: wheelTexture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const wheel = new T.Mesh(wheelGeometry, wheelMaterial);
  wheel.name = "copper-wheel";
  wheel.renderOrder = 0;
  scene.add(wheel);

  const flameGeometry = new T.PlaneGeometry(
    L.flameWidth,
    L.flameHeight,
    24,
    40,
  );
  flameGeometry.translate(0, L.flameLift, 0);
  const uniforms = { uTime: { value: 0 }, uAmplitude: { value: 0.025 } };
  const flameMaterial = new T.MeshBasicMaterial({
    map: flameTexture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  flameMaterial.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader =
      `uniform float uTime; uniform float uAmplitude;\n${shader.vertexShader}`.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      float tip = smoothstep(0.0, 1.0, uv.y);
      transformed.x += uAmplitude * tip * (0.65 * sin(uTime * 1.1 + uv.y * 3.0) + 0.35 * sin(uTime * 0.73 - uv.y * 5.0));
    `,
      );
  };
  flameMaterial.customProgramCacheKey = () => "upright-copper-flame-v1";
  const flames = Array.from({ length: L.count }, (_, i) => {
    const flame = new T.Mesh(flameGeometry, flameMaterial);
    flame.name = `upright-flame-${i}`;
    flame.renderOrder = 1;
    scene.add(flame);
    return flame;
  });

  let disposed = false;
  function update(elapsedMs: number) {
    if (disposed) return;
    const seconds = Number.isFinite(elapsedMs)
      ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, elapsedMs)) / 1000
      : 0;
    uniforms.uTime.value = seconds;
    const rotation = (-2 * Math.PI * seconds) / 48;
    wheel.rotation.z = rotation;
    flames.forEach((flame, i) => {
      const angle = Math.PI / 2 + (i * 2 * Math.PI) / L.count + rotation;
      // Only translate the flames. Their bases follow the rim; their tips stay up.
      flame.position.set(
        Math.cos(angle) * L.radius,
        Math.sin(angle) * L.radius,
        0,
      );
    });
    scene.updateMatrixWorld(true);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    wheelGeometry.dispose();
    flameGeometry.dispose();
    wheelMaterial.dispose();
    flameMaterial.dispose();
    scene.clear();
  }
  update(0);
  return { scene, camera, update, dispose };
}
