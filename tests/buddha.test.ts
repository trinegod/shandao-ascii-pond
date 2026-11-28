import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {BUDDHA_HEIGHT,REVEAL_END,TURN_END,buddhaPose,buddhaViewport,decodeBuddha,ease,revealAt} from '../src/buddha-model.ts';

const near=(actual:number,expected:number,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<tolerance,`${actual} differs from ${expected}`);
function fixture(){
 const buffer=new ArrayBuffer(64),v=new DataView(buffer);
 v.setUint32(0,0x42554431,false);v.setUint32(4,3,true);v.setUint32(8,3,true);v.setFloat32(12,12000,true);
 [[0,0,0],[.5,0,0],[0,1,0]].forEach((p,i)=>{
  p.forEach((value,axis)=>v.setInt16(16+i*12+axis*2,value*12000,true));v.setInt16(26+i*12,32767,true);
 });
 [0,1,2].forEach((index,i)=>v.setUint32(52+i*4,index,true));return buffer;
}
function actualScan(){
 const bytes=readFileSync(new URL('../public/buddha-geometry.bin',import.meta.url));
 return decodeBuddha(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
}

test('the intro makes one smooth bounded turn and then retains its resting orientation',()=>{
 assert.deepEqual(buddhaPose(-5),buddhaPose(0));near(ease(-1),0);near(ease(2),1);
 const start=buddhaPose(0),end=buddhaPose(TURN_END);
 assert.equal(start.phase,'forming');assert.equal(buddhaPose(REVEAL_END).phase,'turning');assert.equal(end.phase,'resting');
 near(end.yaw-start.yaw,2*Math.PI);
 let previous=start.yaw;
 for(let t=.01;t<=TURN_END+.01;t+=.01){
  const pose=buddhaPose(t);assert(Number.isFinite(pose.yaw));assert(pose.yaw>=previous-1e-12);
  assert(pose.yaw-previous<.007,'A normal time step should not jump the rotation');previous=pose.yaw;
 }
 near(buddhaPose(TURN_END+.001).yaw,end.yaw);near(buddhaPose(100000).yaw,end.yaw);
 assert(Math.abs(end.yaw-buddhaPose(TURN_END-.001).yaw)<1e-7,'Angular motion should settle smoothly');
});

test('the resting hover remains small and continuous instead of continuing to rotate',()=>{
 let low=Infinity,high=-Infinity;
 for(let t=TURN_END;t<200;t+=.025){
  const pose=buddhaPose(t);assert.equal(pose.phase,'resting');
  assert(Math.abs(pose.hover)<=.01700001);
  assert(Math.abs(buddhaPose(t+.001).hover-pose.hover)<.000013);
  low=Math.min(low,pose.hover);high=Math.max(high,pose.hover);
 }
 assert(high-low>.03,'The intended quiet hover should still be present');
});

test('reduced motion immediately shows a fully revealed, fixed resting pose',()=>{
 const still=buddhaPose(0,true);
 for(const t of [0,1,REVEAL_END,TURN_END,100000])assert.deepEqual(buddhaPose(t,true),still);
 assert.equal(still.phase,'resting');assert.equal(still.hover,0);
 near(Math.sin(still.yaw),Math.sin(buddhaPose(TURN_END).yaw));near(Math.cos(still.yaw),Math.cos(buddhaPose(TURN_END).yaw));
 for(const angle of [-Math.PI,-1,0,1,Math.PI]){
  let previous=-Infinity;
  for(let y=0;y<=BUDDHA_HEIGHT+.001;y+=.01){
   const birth=revealAt(y,angle);assert(Number.isFinite(birth)&&birth>=0);assert(birth>=previous);
   assert(birth+.22<still.reveal,'The full surface and its temporary bright seam must finish before the still pose');previous=birth;
  }
 }
});

test('the packed geometry decoder preserves positions, normals and triangle order',()=>{
 const data=decodeBuddha(fixture());
 assert.equal(data.vertexCount,3);assert.equal(data.indexCount,3);
 assert.deepEqual(Array.from(data.positions),[0,0,0,.5,0,0,0,1,0]);
 assert.deepEqual(Array.from(data.normals),[0,0,1,0,0,1,0,0,1]);assert.deepEqual(Array.from(data.indices),[0,1,2]);
});

test('damaged packed geometry is rejected before unsafe values reach rendering',()=>{
 assert.throws(()=>decodeBuddha(new ArrayBuffer(12)));
 assert.throws(()=>decodeBuddha(fixture().slice(0,-1)));
 for(const mutate of [
  (v:DataView)=>v.setUint32(0,0,false),
  (v:DataView)=>v.setUint32(4,2,true),
  (v:DataView)=>v.setUint32(4,200001,true),
  (v:DataView)=>v.setUint32(8,4,true),
  (v:DataView)=>v.setUint32(52,3,true),
  ...[0,-1,NaN,Infinity,1e-40,11000].map(scale=>(v:DataView)=>v.setFloat32(12,scale,true)),
 ]){
  const buffer=fixture();mutate(new DataView(buffer));assert.throws(()=>decodeBuddha(buffer));
 }
});

test('the actual museum-derived binary retains a detailed finite scan with normalized normals',()=>{
 const scan=actualScan();assert(scan.vertexCount>10000&&scan.indexCount>50000);
 let low=Infinity,high=-Infinity;
 for(let i=0;i<scan.vertexCount;i++){
  const p=scan.positions.subarray(i*3,i*3+3),n=scan.normals.subarray(i*3,i*3+3);
  assert(p.every(Number.isFinite)&&n.every(Number.isFinite));near(Math.hypot(...n),1,.0001);
  low=Math.min(low,p[1]);high=Math.max(high,p[1]);
 }
 near(low,0,.0001);near(high,BUDDHA_HEIGHT,.0001);
 assert(scan.indices.every(index=>index<scan.vertexCount));
});

test('the complete actual statue and plinth fit every yaw and hover at the required viewports',()=>{
 const scan=actualScan();let radius=0,low=Infinity,high=-Infinity;
 for(let i=0;i<scan.vertexCount;i++){
  radius=Math.max(radius,Math.hypot(scan.positions[i*3],scan.positions[i*3+2]));
  low=Math.min(low,scan.positions[i*3+1]);high=Math.max(high,scan.positions[i*3+1]);
 }
 for(const [width,height] of [[320,400],[390,640],[640,320],[932,430],[1280,500],[1280,800],[1920,1080]]){
  const view=buddhaViewport(width,height,3);
  assert(view.columns>0&&view.rows>0&&Number.isInteger(view.columns)&&Number.isInteger(view.rows));
  assert(view.pixelRatio<=2);near(view.spanX/view.spanY,width/height);
  // A radial bound covers every rotation, rather than a few sampled angles.
  assert(radius<view.spanX/2,`Plinth clips horizontally at ${width}×${height}`);
  assert(low-.017>view.centerY-view.spanY/2&&high+.017<view.centerY+view.spanY/2,`Hover clips vertically at ${width}×${height}`);
 }
});
