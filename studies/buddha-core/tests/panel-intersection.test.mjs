import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { ARM_AXES, PANELS_PER_ARM, PERIOD, panelPose } from '../motion.js';

// Exercise the actual pose model as finite physical sheets. Equal loop endpoints
// and bounded corners alone do not prevent adjacent sheets cutting through one another.
function panelCorners(time, arm, index, pulse) {
  const p = panelPose(time, arm, index, false, pulse);
  const axis = new THREE.Vector3(...ARM_AXES[arm]);
  const object = new THREE.Object3D();
  object.position.copy(axis).multiplyScalar(p.radius);
  if (arm < 2) object.position.z += p.slide;
  else object.position.x += p.slide;
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), axis)
    .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(p.tiltX, p.tiltY, p.twist)));
  object.updateMatrix();
  return [[-.68, -.68], [.68, -.68], [.68, .68], [-.68, .68]]
    .map(([x, y]) => new THREE.Vector3(x, y, 0).applyMatrix4(object.matrix));
}

function sheetCrosses(a, b) {
  const plane = new THREE.Plane().setFromCoplanarPoints(b[0], b[1], b[2]);
  const triangles = [new THREE.Triangle(b[0], b[1], b[2]), new THREE.Triangle(b[0], b[2], b[3])];
  const hit = new THREE.Vector3();
  for (let edge = 0; edge < 4; edge++) {
    const start = a[edge], end = a[(edge + 1) % 4];
    if (plane.distanceToPoint(start) * plane.distanceToPoint(end) >= -1e-10) continue;
    if (plane.intersectLine(new THREE.Line3(start, end), hit) && triangles.some(t => t.containsPoint(hit))) return true;
  }
  return false;
}

test('adjacent folding sheets never cross during a full loop, including maximum pulse expansion', () => {
  for (const pulse of [0, .22]) {
    for (let step = 0; step <= 400; step++) {
      const time = step * PERIOD / 400;
      for (let arm = 0; arm < ARM_AXES.length; arm++) {
        for (let index = 0; index < PANELS_PER_ARM - 1; index++) {
          const a = panelCorners(time, arm, index, pulse);
          const b = panelCorners(time, arm, index + 1, pulse);
          assert.equal(sheetCrosses(a, b) || sheetCrosses(b, a), false,
            `sheet intersection: time=${time}, arm=${arm}, pair=${index}/${index + 1}, pulse=${pulse}`);
          const normal = new THREE.Vector3().subVectors(a[1], a[0])
            .cross(new THREE.Vector3().subVectors(a[2], a[0])).normalize();
          // A coherent parallel stack must retain positive visible thickness.
          const gap = Math.abs(normal.dot(new THREE.Vector3().subVectors(b[0], a[0])));
          assert.ok(gap > .04, `collapsed sheet separation: ${gap} at ${time}/${arm}/${index}`);
        }
      }
    }
  }
});
