import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {removeRearPanel} from '../rear-art.js';

test('Rear repair closes the inspected opening and preserves front hinge meshes',async()=>{
 const data=await readFile(new URL('../assets/ancestral-shrine.glb',import.meta.url));
 const gltf=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
 const shrine=gltf.scene,body=shrine.getObjectByName('shrine-body'),source=body.geometry;
 const left=shrine.getObjectByName('door-left-leaf'),right=shrine.getObjectByName('door-right-leaf');
 const hinges=[left.rotation.y,right.rotation.y],children=[...left.children,...right.children];
 removeRearPanel(shrine);shrine.updateMatrixWorld(true);
 assert.equal(body.geometry.index.count,source.index.count-60);assert.equal(source.index.count,7602);
 assert.deepEqual([left.rotation.y,right.rotation.y],hinges);assert.deepEqual([...left.children,...right.children],children);
 const ray=new THREE.Raycaster(new THREE.Vector3(0,1.7,-4),new THREE.Vector3(0,0,1));
 const hit=ray.intersectObject(shrine,true)[0];assert.equal(hit.object.name,'rear-plaster-repair');assert.ok(Math.abs(hit.point.z+1.53)<1e-6);
 assert.throws(()=>removeRearPanel(shrine),/Unexpected shrine geometry/);
});
