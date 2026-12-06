import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
import {alignedCoreOffset,FACE_SIZE,CORE_HALF,JEWEL_UV} from '../core-layout.js';
import {corePose,PERIOD,viewportSize,panelPose,ARM_AXES} from '../motion.js';
import {MARKED_PANELS,PANEL_MARKS} from '../brand-mark.js';

test('cube completes one smooth full turn across the collective panel turn window',()=>{
 const tau=2*Math.PI;
 for(const t of [0,.1,.195,4.957,5.1,5.599]){const p=corePose(t);assert.equal(p.tilt,0);assert.ok(p.turn===0||p.turn===tau);}
 let previous=0,moving=0;
 for(let t=0;t<PERIOD;t+=.001){
  const p=corePose(t);assert.equal(p.tilt,0);assert.ok(p.turn>=previous&&p.turn<=tau);
  let panelTurns=0,anyMoving=false;
  for(let arm=0;arm<6;arm++)for(let i=0;i<6;i++){
   const angle=Math.abs(panelPose(t,arm,i).twist);panelTurns+=angle;
   anyMoving ||= angle>1e-12&&angle<tau-1e-12;
  }
  assert.ok(Math.abs(p.turn-panelTurns/36)<1e-12,'cube follows the combined progress of the visible panel turns');
  assert.equal(p.turn>1e-12&&p.turn<tau-1e-12,anyMoving,'cube starts with the first sheet and settles with the last');
  if(p.turn>0&&p.turn<tau)moving+=.001;previous=p.turn;
 }
 assert.ok(moving>4.75&&moving<4.77,'full turn spans4.76seconds rather than the old1.232-second event');
 assert.deepEqual(corePose(2,true),{turn:0,tilt:0});
});
test('held front corner meets the jewel and vertical edge tracks nose center on every viewport',()=>{
 for(const[w,h]of[[390,844],[320,400],[844,390],[1440,900],[2560,1440]]){
  const v=viewportSize(w,h,2),camera=new THREE.OrthographicCamera(v.left,v.right,v.top,v.bottom,.1,50);
  camera.position.set(8,6.1,8);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const facePosition=camera.position.clone().normalize().multiplyScalar(1.05);facePosition.y+=.015;
  const q=camera.quaternion.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-.07));
  const offset=alignedCoreOffset(camera,facePosition,q);
  const jewel=new THREE.Vector3((JEWEL_UV[0]-.5)*FACE_SIZE,(JEWEL_UV[1]-.5)*FACE_SIZE,0).applyQuaternion(q).add(facePosition).project(camera);
  const nose=new THREE.Vector3(0,-.25,0).applyQuaternion(q).add(facePosition).project(camera);
  for(const t of[0,.1,5.1,5.59]){
   const e=new THREE.Euler(0,corePose(t).turn,0);
   const corners=[];for(const a of[-CORE_HALF,CORE_HALF])for(const b of[-CORE_HALF,CORE_HALF])corners.push(new THREE.Vector3(a,CORE_HALF,b).applyEuler(e).add(offset));
   const nearest=corners.sort((a,b)=>b.dot(camera.position)-a.dot(camera.position))[0];
   const top=nearest.clone().project(camera),bottom=nearest.clone().add(new THREE.Vector3(0,-2*CORE_HALF,0)).project(camera);
   assert.ok(Math.abs(top.x-jewel.x)*w/2<.001&&Math.abs(top.y-jewel.y)*h/2<.001);
   assert.ok(Math.abs(bottom.x-nose.x)*w/2<.001);
  }
 }
});
test('one camera-facing end sheet per arm carries its intended character or symbol',()=>{
 const camera=new THREE.OrthographicCamera(-4.1,4.1,4.1,-4.1,.1,50);camera.position.set(8,6.1,8);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const expected=[];
 for(let arm=0;arm<6;arm++){
  const candidates=[];
  for(let i=0;i<6;i++){
   const p=new THREE.Vector3(...ARM_AXES[arm]).multiplyScalar(panelPose(0,arm,i).radius);
   candidates.push({index:arm*6+i,depth:p.dot(camera.position),y:p.clone().project(camera).y});
  }
  const front=candidates.sort((a,b)=>b.depth-a.depth)[0];expected.push(front.index);
  const mark=PANEL_MARKS.find(m=>m.panel===front.index);assert.ok(mark,'mark is on the visible end sheet, not buried in the stack');
  const expectedSlot=arm===2?1:arm===3?2:arm===1?3:arm===5?4:arm===4?5:6;
  assert.equal(mark.slot,expectedSlot,'preserve top/bottom; wheel upper-left, yin-yang upper-right, mirrored hands below');
  assert.equal(mark.horizontal,arm===2||arm===3?1:0,'only top/bottom receive the quarter-turn');
 }
 assert.equal(new Set(MARKED_PANELS).size,6);
 assert.deepEqual([...MARKED_PANELS].sort((a,b)=>a-b),expected.sort((a,b)=>a-b));
});
