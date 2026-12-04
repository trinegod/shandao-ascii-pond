import * as T from './vendor/three.module.js';

/** Original seated figure. Coordinates are metres-ish; front is +Z, ground is Y=0.
 * time is in seconds. `still` returns the composed resting pose and ignores attention.
 * All geometry/materials belong to this instance; no external assets are loaded.
 */
export function createSkeleton() {
  const group = new T.Group();
  group.name = 'melancholy-seated-skeleton';
  const geometries = new Set(), materials = new Set();
  const own = geometry => (geometries.add(geometry), geometry);
  const material = options => {
    const m = new T.MeshStandardMaterial({roughness: .88, metalness: 0, ...options});
    materials.add(m); return m;
  };
  const ivory = material({color: 0xded4bb});
  const jointIvory = material({color: 0xc8bfa9});
  const toothIvory = material({color: 0xe9dfc6, roughness: .78});
  const hollow = new T.MeshBasicMaterial({color: 0x080c0c});
  materials.add(hollow);
  const sphere = own(new T.SphereGeometry(1, 12, 8));
  const cylinder = own(new T.CylinderGeometry(1, 1, 1, 9, 1));
  const yAxis = new T.Vector3(0, 1, 0);
  const vec = a => new T.Vector3(...a);

  function mesh(parent, geometry, mat = ivory) {
    const m = new T.Mesh(geometry, mat);
    m.castShadow = mat !== hollow;
    m.receiveShadow = mat !== hollow;
    parent.add(m); return m;
  }
  function oval(parent, at, size, mat = ivory) {
    const m = mesh(parent, sphere, mat);
    m.position.set(...at); m.scale.set(...size); return m;
  }
  function bone(parent, from, to, radius = .025, ends = true, mat = ivory) {
    const a = vec(from), b = vec(to), delta = b.clone().sub(a);
    const m = mesh(parent, cylinder, mat);
    m.position.copy(a).add(b).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(yAxis, delta.clone().normalize());
    m.scale.set(radius, delta.length(), radius);
    if (ends) {
      oval(parent, from, [radius * 1.30, radius * 1.16, radius * 1.30], mat);
      oval(parent, to, [radius * 1.30, radius * 1.16, radius * 1.30], mat);
    }
  }
  function curve(parent, points, radius, mat = ivory, closed = false, segments = 24) {
    const path = new T.CatmullRomCurve3(points.map(vec), closed, 'centripetal');
    return mesh(parent, own(new T.TubeGeometry(path, segments, radius, 7, closed)), mat);
  }

  // Hip bones form open wings rather than a solid torso-like mass.
  for (const side of [-1, 1]) {
    curve(group, [
      [side * .035, .49, -.065], [side * .16, .51, -.035],
      [side * .225, .445, .015], [side * .185, .335, .075],
      [side * .065, .325, .095], [side * .035, .40, .005],
    ], .029, ivory, true);
    bone(group, [side * .18, .35, .07], [side * .06, .31, .12], .029);
    oval(group, [side * .18, .35, .07], [.058, .052, .058], jointIvory);
  }
  oval(group, [0, .405, -.045], [.055, .10, .048], jointIvory);
  bone(group, [-.065, .315, .10], [.065, .315, .10], .025);

  // One knee is drawn up toward the rose; the other leg folds across the ground.
  const rightHip = [.18, .35, .07], rightKnee = [.385, .65, .40];
  const rightAnkle = [.445, .105, .625];
  const leftHip = [-.18, .35, .07], leftKnee = [-.355, .235, .40];
  const leftAnkle = [-.025, .105, .605];
  bone(group, rightHip, rightKnee, .040);
  bone(group, leftHip, leftKnee, .039);
  for (const [knee, ankle, side] of [[rightKnee, rightAnkle, 1], [leftKnee, leftAnkle, -1]]) {
    bone(group, knee, ankle, .030);
    bone(group, [knee[0] + side * .044, knee[1] - .02, knee[2]],
      [ankle[0] + side * .027, ankle[1], ankle[2]], .014);
    oval(group, [knee[0], knee[1], knee[2] + .033], [.052, .054, .031], toothIvory);
    oval(group, ankle, [.043, .038, .043], jointIvory);
  }
  function foot(x, z, turn = 0) {
    const p = (dx, y, dz) => [x + dx * Math.cos(turn) + dz * Math.sin(turn), y,
      z + dz * Math.cos(turn) - dx * Math.sin(turn)];
    oval(group, p(0, .040, .015), [.049, .034, .058], jointIvory);
    for (let i = 0; i < 5; i++) {
      const spread = (i - 2) * .025, length = .185 - i * .014;
      bone(group, p(spread * .3, .075, .03), p(spread, .045, length), .013, false);
      bone(group, p(spread, .045, length), p(spread * 1.08, .013, length + .047), .011);
    }
  }
  foot(rightAnkle[0], rightAnkle[2], -.09);
  foot(leftAnkle[0], leftAnkle[2], -.34);

  // The upper body is one rigid assembly with a small, non-accumulating lean.
  const upper = new T.Group(); upper.name = 'upper-body'; group.add(upper);
  upper.position.y = .44;
  const local = ([x, y, z]) => [x, y - .44, z];
  for (let i = 0; i < 9; i++) {
    const y = .49 + i * .073;
    oval(upper, local([0, y, -.065]), [.048 - i * .001, .027, .040], jointIvory);
    if (i < 7) bone(upper, local([-.035, y, -.065]), local([.035, y, -.065]), .015, false);
  }
  const widths = [.195, .242, .272, .275, .245, .192];
  widths.forEach((width, i) => {
    const y = 1.075 - i * .067;
    for (const side of [-1, 1]) {
      curve(upper, [
        [side * .033, y + .015, -.073], [side * width * .67, y + .025, -.055],
        [side * width, y - .002, .052], [side * width * .78, y - .033, .166],
        [side * .047, y - .049, .195 - i * .007],
      ].map(local), .0165, ivory, false, 20);
    }
  });
  curve(upper, [[0, 1.075, .18], [0, .95, .205], [0, .78, .17], [0, .72, .14]].map(local), .025);
  for (const side of [-1, 1]) {
    curve(upper, [[0, 1.11, .045], [side * .11, 1.125, .045], [side * .23, 1.10, .01],
      [side * .285, 1.065, .005]].map(local), .024);
    oval(upper, local([side * .28, 1.065, .005]), [.048, .052, .045], jointIvory);
    // Small shoulder-blade ridge is behind the ribcage, leaving the front gaps open.
    curve(upper, [[side * .17, 1.06, -.07], [side * .21, .985, -.095],
      [side * .12, .93, -.085]].map(local), .022, jointIvory);
  }

  const arm = (shoulder, elbow, wrist) => {
    bone(upper, local(shoulder), local(elbow), .029);
    bone(upper, local(elbow), local(wrist), .019);
    bone(upper, local([elbow[0] + .031, elbow[1], elbow[2] - .014]),
      local([wrist[0] + .019, wrist[1], wrist[2] - .01]), .013);
    oval(upper, local(elbow), [.037, .039, .037], jointIvory);
  };
  arm([-.285, 1.065, .005], [-.335, .795, .15], [.30, .73, .39]);
  arm([.285, 1.065, .005], [.435, .865, .16], [.392, .735, .39]);
  function hand(x, y, z, thumbSide) {
    oval(upper, local([x, y, z]), [.032, .022, .028], jointIvory);
    for (let i = 0; i < 4; i++) {
      const dx = (i - 1.5) * .022;
      const knuckle = [x + dx, y - .018, z + .064];
      const middle = [x + dx * 1.12, y - .045 - Math.abs(i - 1.5) * .003, z + .092];
      const end = [x + dx * 1.12, y - .074, z + .079];
      bone(upper, local([x + dx * .35, y, z]), local(knuckle), .010, false);
      bone(upper, local(knuckle), local(middle), .009);
      bone(upper, local(middle), local(end), .008);
    }
    bone(upper, local([x, y, z + .01]), local([x + thumbSide * .055, y - .025, z + .035]), .012);
    bone(upper, local([x + thumbSide * .055, y - .025, z + .035]),
      local([x + thumbSide * .060, y - .055, z + .059]), .010);
  }
  hand(.32, .73, .39, -1);
  hand(.392, .735, .39, 1);

  const head = new T.Group(); head.name = 'bowed-skull'; upper.add(head);
  head.position.set(-.018, .98, .095);
  // Remove the actual front triangles at the eyes and nose. The cavities are
  // recessed inside these openings; they are not dark eyes painted over a sphere.
  const skull = own(new T.SphereGeometry(1, 56, 36));
  skull.scale(.346, .315, .276); skull.translate(0, .045, -.025);
  const positions = skull.getAttribute('position'), index = skull.index.array, kept = [];
  const inOpening = (x, y, z) => {
    if (z < .045) return false;
    const eye = ((Math.abs(x) - .145) / .111) ** 2 + ((y - .012) / .123) ** 2 < 1;
    const nose = y < -.025 && y > -.155 && Math.abs(x) < .045 * ((-.025 - y) / .13);
    return eye || nose || (y < -.145 && Math.abs(x) < .282);
  };
  for (let i = 0; i < index.length; i += 3) {
    let x = 0, y = 0, z = 0;
    for (let j = 0; j < 3; j++) { x += positions.getX(index[i + j]); y += positions.getY(index[i + j]); z += positions.getZ(index[i + j]); }
    if (!inOpening(x / 3, y / 3, z / 3)) kept.push(index[i], index[i + 1], index[i + 2]);
  }
  skull.setIndex(kept); skull.computeVertexNormals(); mesh(head, skull);
  for (const side of [-1, 1]) {
    const x = side * .145;
    oval(head, [x, .012, .124], [.105, .117, .027], hollow);
    const outline = [[-.104,.025],[-.079,.09],[-.023,.115],[.060,.091],
      [.103,.023],[.085,-.068],[.021,-.107],[-.072,-.079]];
    curve(head, outline.map(([dx, dy]) => [x + side * dx, .012 + dy, .233 - Math.abs(dx) * .13]),
      .022, ivory, true, 28);
    // Low upper rims and cheek arches give the empty sockets a gentle bowed expression.
    curve(head, [[side * .045, .105, .243], [side * .145, .142, .247],
      [side * .245, .107, .206]], .029);
    oval(head, [side * .250, -.115, .183], [.067, .049, .060]);
    curve(head, [[side * .287, -.055, .105], [side * .27, -.12, .185],
      [side * .15, -.17, .246]], .023);
  }
  const nose = own(new T.BufferGeometry());
  nose.setAttribute('position', new T.Float32BufferAttribute([-.040,-.145,.188, .040,-.145,.188, 0,-.043,.201], 3));
  nose.computeVertexNormals(); mesh(head, nose, hollow);
  bone(head, [0, .075, .25], [0, -.040, .252], .021, false);
  bone(head, [-.038, -.145, .222], [0, -.046, .25], .010, false);
  bone(head, [.038, -.145, .222], [0, -.046, .25], .010, false);
  curve(head, [[-.19, -.19, .216], [-.10, -.193, .268], [0, -.19, .282],
    [.10, -.193, .268], [.19, -.19, .216]], .027);
  // A separate U-shaped mandible, with an unfilled dark mouth gap above it.
  curve(head, [[-.256,-.10,.078],[-.23,-.255,.13],[-.17,-.322,.214],
    [0,-.345,.264],[.17,-.322,.214],[.23,-.255,.13],[.256,-.10,.078]], .029, ivory, false, 32);
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * .038;
    const m = oval(head, [x, -.232 + Math.abs(x) * .05, .286 - x * x * 1.5],
      [.0155, .030 - Math.abs(x) * .035, .019], toothIvory);
    m.rotation.z = -x * .20;
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * .036;
    oval(head, [x, -.303, .277 - x * x], [.0145, .019, .017], toothIvory);
  }

  // Bake rigid pieces by material. The articulated head/body remain separate,
  // while their many little bones become only a handful of shadow/draw calls.
  function mergeRigid(parent) {
    const batches = new Map();
    for (const child of parent.children) if (child.isMesh) {
      child.updateMatrix();
      if (!batches.has(child.material)) batches.set(child.material, []);
      batches.get(child.material).push(child);
    }
    for (const [mat, parts] of batches) {
      let vertices = 0, indices = 0;
      for (const part of parts) { vertices += part.geometry.attributes.position.count; indices += part.geometry.index?.count ?? part.geometry.attributes.position.count; }
      const p = new Float32Array(vertices * 3), n = new Float32Array(vertices * 3), ix = new Uint32Array(indices);
      let vo = 0, io = 0; const point = new T.Vector3(), normal = new T.Vector3(), nm = new T.Matrix3();
      for (const part of parts) {
        const gp = part.geometry.attributes.position, gn = part.geometry.attributes.normal, gi = part.geometry.index;
        nm.getNormalMatrix(part.matrix);
        for (let i = 0; i < gp.count; i++) {
          point.fromBufferAttribute(gp, i).applyMatrix4(part.matrix).toArray(p, (vo + i) * 3);
          normal.fromBufferAttribute(gn, i).applyNormalMatrix(nm).toArray(n, (vo + i) * 3);
        }
        const count = gi?.count ?? gp.count;
        for (let i = 0; i < count; i++) ix[io++] = vo + (gi ? gi.getX(i) : i);
        vo += gp.count; parent.remove(part);
      }
      const geometry = own(new T.BufferGeometry());
      geometry.setAttribute('position', new T.BufferAttribute(p, 3));
      geometry.setAttribute('normal', new T.BufferAttribute(n, 3));
      geometry.setIndex(new T.BufferAttribute(ix, 1));
      geometry.computeBoundingBox(); geometry.computeBoundingSphere();
      const merged = mesh(parent, geometry, mat); merged.name = `${parent.name || 'seated-legs'}-${mat === hollow ? 'cavities' : 'bone'}`;
    }
  }
  mergeRigid(head); mergeRigid(upper); mergeRigid(group);
  const liveGeometry = new Set(); group.traverse(o => { if (o.isMesh) liveGeometry.add(o.geometry); });
  for (const geometry of geometries) if (!liveGeometry.has(geometry)) { geometry.dispose(); geometries.delete(geometry); }

  let disposed = false;
  function update(time = 0, attention = 0, still = false) {
    if (disposed) return;
    const t = Number.isFinite(time) ? Math.max(0, time) : 0;
    const a = still || !Number.isFinite(attention) ? 0 : T.MathUtils.clamp(attention, 0, 1);
    const phase = still ? 0 : Math.sin(t * Math.PI / 6);
    const lift = still ? 0 : 1 - Math.cos(t * Math.PI / 6);
    upper.position.set(0, .44 + .0025 * lift, 0);
    upper.rotation.set(.025 + .008 * phase, -.035 + .008 * phase, -.035 - .007 * phase);
    head.position.set(-.018, .98, .095);
    head.rotation.set(.14 + .025 * phase - .035 * a, .18 + .022 * phase + .11 * a, .035 + .010 * phase);
    group.updateMatrixWorld(true);
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const geometry of geometries) geometry.dispose();
    for (const mat of materials) mat.dispose();
    geometries.clear(); materials.clear(); group.clear();
  }
  update(0, 0, true);
  return {group, update, dispose};
}
