import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
import {PERIOD,ARM_AXES,PANELS_PER_ARM,panelPose,corePose,pulseAt,viewportSize} from '../motion.js';

test('all six stacks fold and return to identical transforms at the loop seam',()=>{
 for(let arm=0;arm<6;arm++)for(let i=0;i<PANELS_PER_ARM;i++){
  for(const t of [0,.2,1.7,3.9,7.99]){const a=panelPose(t,arm,i),b=panelPose(t+PERIOD,arm,i);for(const key in a)assert.ok(Math.abs(a[key]-b[key])<1e-10);}
  const peak=Math.max(...Array.from({length:80},(_,n)=>panelPose(n*.1,arm,i).opening));assert.ok(peak>.98);assert.equal(panelPose(2,arm,i,true).opening,0);
 }
});
test('staggered turns reassemble without a geometric jump at the loop boundary',()=>{
 const epsilon=.0001;
 const sheet=p=>[[-.68,-.68],[.68,-.68],[.68,.68],[-.68,.68]].map(([x,y])=>new THREE.Vector3(x,y,0).applyEuler(new THREE.Euler(p.tiltX,p.tiltY,p.twist)));
 const maxNearest=(a,b)=>Math.max(...a.map(p=>Math.min(...b.map(q=>p.distanceTo(q)))));
 for(let arm=0;arm<6;arm++)for(let i=0;i<PANELS_PER_ARM;i++)assert.ok(maxNearest(sheet(panelPose(PERIOD-epsilon,arm,i)),sheet(panelPose(epsilon,arm,i)))<.0001);
 let separation=0;for(let t=0;t<PERIOD;t+=.02)separation=Math.max(separation,Math.abs(panelPose(t,0,0).twist-panelPose(t,0,5).twist));
 assert.ok(separation>1,'inner and outer panels must turn at visibly different phases');
 const cube=time=>{const p=corePose(time),e=new THREE.Euler(p.tilt,p.turn,0),v=[];for(const x of [-.75,.75])for(const y of [-.75,.75])for(const z of [-.75,.75])v.push(new THREE.Vector3(x,y,z).applyEuler(e));return v;};
 assert.ok(maxNearest(cube(PERIOD-epsilon),cube(epsilon))<.0001,'quarter-turn cube must return to the same visible corner set');
});
test('folding panel corners stay inside phone/desktop framing across the complete loop',()=>{
 const camera=new THREE.OrthographicCamera(-4.1,4.1,4.1,-4.1,.1,50);camera.position.set(8,6.1,8);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const obj=new THREE.Object3D(),turn=new THREE.Quaternion(),normal=new THREE.Vector3(0,0,1),point=new THREE.Vector3();let max=0;
 for(let t=0;t<PERIOD;t+=.05)for(let arm=0;arm<6;arm++)for(let i=0;i<PANELS_PER_ARM;i++){
  const p=panelPose(t,arm,i,false,.22),axis=new THREE.Vector3(...ARM_AXES[arm]);obj.position.copy(axis).multiplyScalar(p.radius);
  if(arm<2)obj.position.z+=p.slide;else obj.position.x+=p.slide;
  obj.quaternion.setFromUnitVectors(normal,axis).multiply(turn.setFromEuler(new THREE.Euler(p.tiltX,p.tiltY,p.twist)));obj.updateMatrix();
  for(const x of [-.68,.68])for(const y of [-.68,.68]){point.set(x,y,0).applyMatrix4(obj.matrix).project(camera);max=Math.max(max,Math.abs(point.x),Math.abs(point.y));}
 }
 assert.ok(max<.94,`projected extent ${max}`);
});
test('pulse remains bounded and finishes without accumulating state',()=>{
 assert.equal(pulseAt(0,1).energy,0);assert.equal(pulseAt(5,1).energy,0);
 for(let t=0;t<5;t+=.01){const p=pulseAt(t,0);assert.ok(p.energy>=0&&p.energy<=1);assert.equal(pulseAt(t,0,true).energy,0);}
 assert.equal(pulseAt(1.1,0).energy,1);
});
test('responsive camera preserves geometry and bounds the rendering buffer',()=>{
 for(const[w,h]of[[390,844],[320,400],[844,390],[1440,900],[2560,1440]]){
  const v=viewportSize(w,h,3);assert.ok(v.width*v.height<1403000);assert.ok(Math.abs((v.right-v.left)/(v.top-v.bottom)-w/h)<1e-10);assert.ok(v.right>=3.8&&v.top>=3.8);
 }
});
