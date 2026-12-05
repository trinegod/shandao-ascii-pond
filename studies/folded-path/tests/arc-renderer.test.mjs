import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
import {createArcs} from '../arc-renderer.js';import {cameraAt,PERIOD} from '../geometry.js';
test('tap burst pool stays bounded, respects cooldown, crosses the repeat seam, and disposes',()=>{
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(86,1,.06,64),arcs=createArcs(scene),count=scene.children.length;
 const time=PERIOD-.15,pose=cameraAt(time);camera.position.set(pose.x,pose.y,pose.z);camera.updateMatrixWorld();
 assert.equal(arcs.strike(.2,.3,camera,time),true);assert.equal(arcs.strike(.2,.3,camera,time+.01),false);
 let state=arcs.update(time+.1,false,camera);assert.ok(state.tapEnergy>0);
 state=arcs.update(time+.3,false,camera);assert.ok(state.tapEnergy>0);assert.ok(arcs.lights.every(l=>l.toArray().every(Number.isFinite)));
 for(let i=0;i<100;i++)arcs.strike((i%3-1)*.8,.2,camera,time+i*.2);
 assert.equal(scene.children.length,count);assert.equal(arcs.update(time+30,true,camera).count,0);
 assert.equal(arcs.update(time+30,false,camera).tapEnergy,0);
 let disposed=0;for(const item of scene.children){item.geometry.addEventListener('dispose',()=>disposed++);item.material.addEventListener('dispose',()=>disposed++);}
 arcs.dispose();arcs.dispose();assert.equal(scene.children.length,0);assert.equal(disposed,count*2);
});
