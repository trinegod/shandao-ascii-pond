import test from 'node:test';
import assert from 'node:assert/strict';
import {createDriveResponse} from './drive-response.js';
import {createWaterResponse} from './water-response.js';
import {createTapGesture} from './tap-gesture.js';

test('burst changes velocity without a road-position jump, then returns to cruise',()=>{
  const drive=createDriveResponse();let state=drive.update(0);
  for(let i=1;i<=300;i++)state=drive.update(i/60);
  assert.ok(Math.abs(state.distance-90)<1e-8);
  const before=state.distance;
  assert.equal(drive.burst(5,0),true);
  assert.equal(drive.update(5).distance,before);
  let peak=1,previous=before;
  for(let i=1;i<=180;i++){
    state=drive.update(5+i/60);const step=state.distance-previous;
    assert.ok(step>=.3-1e-8&&step<=.3*2.08+1e-8);
    peak=Math.max(peak,state.speed);previous=state.distance;
  }
  assert.ok(peak>1.88&&peak<2.0);
  assert.equal(state.speed,1);assert.equal(state.boost,0);
  assert.ok(state.distance>before+54);
  const after=drive.update(8+1/60);assert.ok(Math.abs(after.distance-state.distance-.3)<1e-8);
});

test('individual taps share a bounded cooldown and cannot activate in still mode',()=>{
  const drive=createDriveResponse();drive.update(0);
  assert.equal(drive.burst(0,0),true);
  assert.equal(drive.burst(.1,1),false);
  assert.equal(drive.burst(2.59,1),false);
  assert.equal(drive.burst(2.61,1),true);
  assert.equal(drive.update(2.61).side,1);
  assert.equal(drive.burst(6,0,true),false);
  const still=drive.update(12,true);
  assert.equal(still.speed,1);assert.equal(still.boost,0);assert.equal(still.age,100);
  assert.equal(still.distance,216);assert.equal(still.count,2);
});

test('suspension cancels a burst and resumes without integrating hidden time',()=>{
  const drive=createDriveResponse();drive.update(0);drive.burst(0,1);
  const before=drive.update(.08);drive.reset();
  const after=drive.update(30);
  assert.equal(after.distance,before.distance);assert.equal(after.boost,0);
});

test('accelerated wake births use road distance while lifetime uses seconds',()=>{
  const water=createWaterResponse();water.update(0,0,false,100);
  const a=water.update(.1,.2,false,104);
  assert.equal(a.samples.length,1);assert.equal(a.samples[0].z,1.45-104);
  const first={...a.samples[0]};
  const b=water.update(.2,.4,false,109);
  assert.deepEqual(b.samples[0],first);assert.equal(b.samples[1].z,1.45-109);
  assert.equal(water.update(2,.4,false,150).samples.some(s=>s.birth===first.birth),false);
});

test('shared exhaust/scene gesture rejects drag, hold and a second pointer',()=>{
  const e=(pointerId,x,timeStamp,extra={})=>({pointerId,clientX:x,clientY:10,timeStamp,button:0,isPrimary:true,...extra});
  const g=createTapGesture();
  g.down(e(1,20,0));assert.deepEqual(g.up(e(1,20,90)),{x:20,y:10});
  g.down(e(1,20,100));g.move(e(1,35,150));assert.equal(g.up(e(1,35,200)),null);
  g.down(e(1,20,300));assert.equal(g.up(e(1,20,850)),null);
  g.down(e(1,20,900));g.down(e(2,80,950,{isPrimary:false}));
  assert.equal(g.up(e(1,20,1000)),null);assert.equal(g.up(e(2,80,1030)),null);
  g.down(e(3,80,1100));assert.deepEqual(g.up(e(3,80,1150)),{x:80,y:10});
});
