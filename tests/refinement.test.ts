import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as Three from 'three';
import {createCopperWheel,copperWheelLayout} from '../src/copper-wheel.ts';
import {respondPads} from '../src/interaction.ts';
import {layout,stepFish,type Fish,type Pad} from '../src/model.ts';
import {Pond} from '../src/pond.ts';

const near=(actual:number,expected:number,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<tolerance,`${actual} differs from ${expected}`);

test('the actual copper scene keeps all eight flames upright through the full clockwise orbit',()=>{
 const art=createCopperWheel(Three,new Three.Texture(),new Three.Texture());
 try{
  const wheel=art.scene.getObjectByName('copper-wheel')!;
  const flames=Array.from({length:8},(_,i)=>art.scene.getObjectByName(`upright-flame-${i}`)!);
  assert.equal(art.scene.children.length,9);
  const first=flames.map(f=>f.position.clone());
  const up=new Three.Vector3(0,1,0),quaternion=new Three.Quaternion();
  for(const seconds of [0,12,24,48]){
   art.update(seconds*1000);
   near(wheel.rotation.z,-Math.PI*2*seconds/48);
   for(let i=0;i<flames.length;i++){
    const flame=flames[i],world=flame.getWorldPosition(new Three.Vector3());
    near(world.length(),copperWheelLayout.radius);near(world.z,0);
    flame.getWorldQuaternion(quaternion);
    near(quaternion.angleTo(new Three.Quaternion()),0);
    near(up.clone().applyQuaternion(quaternion).distanceTo(up),0);
    near(world.distanceTo(flames[(i+1)%8].getWorldPosition(new Three.Vector3())),2*copperWheelLayout.radius*Math.sin(Math.PI/8));
    if(seconds===48)near(world.distanceTo(first[i]),0);
   }
   if(seconds===12){near(flames[0].position.x,copperWheelLayout.radius);near(flames[0].position.y,0);}
   if(seconds===24){near(flames[0].position.x,0);near(flames[0].position.y,-copperWheelLayout.radius);}
  }
 }finally{art.dispose();}
});

test('wheel updates retain geometry, scale and camera and dispose shared resources exactly once',()=>{
 const art=createCopperWheel(Three,new Three.Texture(),new Three.Texture());
 const meshes=art.scene.children as Three.Mesh[];
 const geometries=[...new Set(meshes.map(m=>m.geometry))],materials=[...new Set(meshes.map(m=>m.material as Three.Material))];
 const positions=geometries.map(g=>Array.from(g.getAttribute('position').array));
 const projection=art.camera.projectionMatrix.clone(),camera=art.camera.matrixWorld.clone();
 assert.equal(geometries.length,2);assert.equal(materials.length,2);
 for(const t of [0,12000,24000,48000,48000.001]){
  art.update(t);
  for(let i=0;i<geometries.length;i++)assert.deepEqual(Array.from(geometries[i].getAttribute('position').array),positions[i]);
  for(const mesh of meshes)assert.deepEqual(mesh.scale.toArray(),[1,1,1]);
  assert(art.camera.projectionMatrix.equals(projection));assert(art.camera.matrixWorld.equals(camera));
 }
 let disposed=0;
 for(const resource of [...geometries,...materials])resource.addEventListener('dispose',()=>disposed++);
 art.dispose();art.dispose();art.update(50000);
 assert.equal(disposed,4);assert.equal(art.scene.children.length,0);
});

test('pad response leaves its source and central navigation island fixed while outer motion stays bounded',()=>{
 for(const [width,height] of [[320,400],[390,640],[640,320],[1280,800]]){
  const pads=layout(width,height).pads,before=structuredClone(pads),center=pads.find(p=>p.center)!;
  let outerMoved=false;
  for(const p of pads)for(const [dx,dy] of [[0,0],[5,3],[-15,12],[300,300]])for(let time=0;time<=3;time+=.05){
   const moved=respondPads(pads,{x:p.x+dx,y:p.y+dy,born:0},time);
   assert.deepEqual(moved.find(p=>p.center),center);
   for(let i=0;i<pads.length;i++){
    const a=moved[i],b=pads[i];
    assert([a.x,a.y,a.angle].every(Number.isFinite));
    assert(Math.abs(a.x-b.x)<=3+1e-9);assert(Math.abs(a.y-b.y)<=2+1e-9);assert(Math.abs(a.angle-b.angle)<=.055+1e-9);
    assert.equal(a.rx,b.rx);assert.equal(a.ry,b.ry);assert.equal(a.flower,b.flower);
    outerMoved ||= !b.center&&Math.hypot(a.x-b.x,a.y-b.y)>.1;
   }
  }
  assert(outerMoved,'A nearby pointer should produce a measurable outer-pad response');
  assert.deepEqual(pads,before,'Repeated response sampling must not accumulate drift into the base layout');
 }
});

test('pad response is local and returns exactly to rest when the pointer fades',()=>{
 const pads=layout(1280,800).pads,p=pads[1],hover={x:p.x+8,y:p.y+3,born:2};
 assert.deepEqual(respondPads(pads,null,2),pads);
 assert.deepEqual(respondPads(pads,{x:-10000,y:-10000,born:2},2),pads);
 for(const time of [5,8,50])assert.deepEqual(respondPads(pads,hover,time),pads);
 const justBefore=respondPads(pads,hover,4.999);
 for(let i=0;i<pads.length;i++)assert(Math.hypot(justBefore[i].x-pads[i].x,justBefore[i].y-pads[i].y)<.002);
});

const sampleFish=():Fish=>({id:0,x:300,y:300,angle:0,length:200,speed:24,phase:0,kind:0,turn:0});
const advance=(x:number,y:number,strength:number,born=1)=>{
 const fish=[sampleFish()];stepFish(fish,.05,1,1280,800,{x,y,born,strength});return fish[0];
};

test('hover gently steers nearby koi while distant, expired and zero-strength targets do not alter swimming',()=>{
 const baseline=[sampleFish()];stepFish(baseline,.05,1,1280,800,null);
 const nearHover=advance(450,450,.35),nearClick=advance(450,450,1);
 assert(nearHover.turn>baseline[0].turn);assert(nearClick.turn>nearHover.turn);
 assert.deepEqual(advance(900,400,.35),baseline[0],'Hover must not attract a fish across the distant pond');
 assert(advance(900,400,1).turn>baseline[0].turn,'Existing deliberate tap attraction should retain its larger reach');
 assert.deepEqual(advance(450,450,0),baseline[0]);
 assert.deepEqual(advance(450,450,.35,-7),baseline[0]);
});

test('pointer handling bounds ripple work and a paused or failed pond ignores hover',()=>{
 // Exercise the real input methods without creating a DOM or GPU context.
 const pond=Object.assign(Object.create(Pond.prototype) as Pond,{time:1,paused:false,failed:false,hover:null,target:null,ripples:[],lastHoverRipple:-1});
 for(let i=0;i<1000;i++)pond.hoverAt(i%390,i%640);
 assert.equal(pond.ripples.length,1,'Pointer event frequency must not drive one ripple per event');
 for(let i=0;i<20;i++){pond.time+=.5;pond.hoverAt(30,40);}
 assert.equal(pond.ripples.length,8);
 const before=structuredClone({hover:pond.hover,target:pond.target,ripples:pond.ripples});
 pond.paused=true;pond.hoverAt(200,200);
 assert.deepEqual({hover:pond.hover,target:pond.target,ripples:pond.ripples},before);
 pond.paused=false;pond.failed=true;pond.hoverAt(200,200);
 assert.deepEqual({hover:pond.hover,target:pond.target,ripples:pond.ripples},before);
 pond.failed=false;pond.leavePointer();assert.equal(pond.target,null);
 assert(pond.hover&&pond.hover.born<=pond.time-1);
});

test('rendered plants and fish occlusion receive the same moving pad pose and both settle',()=>{
 const view=layout(390,640),basePads=structuredClone(view.pads);
 let masked:Pad[]|undefined,painted:Pad[]|undefined;
 const pond=Object.assign(Object.create(Pond.prototype) as Pond,{
  view,basePads,time:1,hover:{x:basePads[1].x+5,y:basePads[1].y+3,born:1},plantsActive:false,lastPlants:-1,lastWater:-1,
  ctx:[{}, {setPads:(pads:Pad[])=>{masked=structuredClone(pads);}}],
  drawPlants:()=>{painted=structuredClone(pond.view.pads);},drawWater:()=>{},drawFish:()=>{}
 });
 pond.render(true);assert.deepEqual(masked,painted);assert.notDeepEqual(masked,basePads);
 pond.time=4.1;pond.render();
 assert.deepEqual(masked,basePads);assert.deepEqual(painted,basePads);assert.equal(pond.hover,null);
 assert.equal(pond.plantsActive,false);
});
