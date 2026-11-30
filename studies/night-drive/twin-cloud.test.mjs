import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from './vendor/three.module.js';
import {createExhaust} from './exhaust.js';
import {createDriveResponse} from './drive-response.js';
import {createWeather} from './weather.js';
import {createMoonGuard} from './moon-guard.js';
import {foregroundCloudDensity,selectCloudRoot} from './foreground-cloud.js';

test('either pipe activates two jets in one bounded burst, then both settle',()=>{
  const car={body:new T.Group()},effects=createExhaust(car),drive=createDriveResponse();
  const group=car.body.children[0],jets=group.children.filter(c=>c.isGroup),smoke=group.children.find(c=>c.isMesh);
  assert.equal(jets.length,2);assert.equal(smoke.geometry.instanceCount,12);
  for(const [time,side] of [[0,0],[3,1]]){
    drive.update(time);assert.equal(drive.burst(time,side),true);
    assert.ok(effects.update(drive.update(time+.1))>0);
    assert.ok(jets.every(j=>j.visible));assert.ok(smoke.visible);
    assert.equal(drive.burst(time+.2,1-side),false);
    assert.equal(drive.update(time+.2).count,side+1);
    effects.update(drive.update(time+2.5));
    assert.ok(jets.every(j=>!j.visible));assert.equal(smoke.visible,false);
  }
  const resources=new Set();group.traverse(o=>{if(o.geometry)resources.add(o.geometry);if(o.material)resources.add(o.material);});
  let disposed=0;resources.forEach(r=>r.addEventListener('dispose',()=>disposed++));
  effects.dispose();assert.equal(disposed,4);assert.equal(car.body.children.length,0);
});

test('edge taps find a visible moon-safe cloud, including the former narrow-search miss',()=>{
  for(const [w,h] of [[1280,800],[390,844],[320,400],[844,390]]){
    const radius=Math.min(w*.096,h*.075),moonY=Math.max(radius+20,h*.12);
    const guard=createMoonGuard(w*.5,h-moonY,radius,w,h);
    for(const time of [5,20,80])for(const steer of [-.7,0,.7])for(const x of [.025,.25,.5,.75,.975]){
      const target={x,y:.46},root=selectCloudRoot(time,target,w/h,steer,guard);
      assert.ok(root,`cloud absent: ${w}x${h} t${time} s${steer} x${x}`);
      assert.ok(root.density>.18);assert.deepEqual(guard.outside({x:root.x,y:root.y}),{x:root.x,y:root.y});
      assert.equal(root.density,foregroundCloudDensity(root.x,root.y,time,w/h,steer));
    }
  }
});

test('foreground weather joins a cloud source to the selected endpoint without crossing the moon',()=>{
  const w=390,h=844,r=37.44,cx=195,cy=h-101.28,guard=createMoonGuard(cx,cy,r,w,h);
  const weather=createWeather();weather.setMoonGuard(guard);weather.setCloudView(w/h,0);
  for(const [time,x] of [[5,.975],[20,.025],[80,.5]]){
    assert.equal(weather.summon(time,x,.46),true);
    const storm=weather.update(time+.1,false);
    assert.ok(storm.rootDensity>.18);
    assert.equal(storm.impact.x,x);assert.ok(Math.abs(storm.impact.y-.46)<1e-12);
    assert.equal(storm.rootDensity,foregroundCloudDensity(storm.root.x,storm.root.y,time,w/h,0));
    assert.ok(storm.strength>0);
    for(const s of storm.segments.slice(0,storm.count)){
      const ax=s.x*w,ay=s.y*h,dx=(s.z-s.x)*w,dy=(s.w-s.y)*h;
      const t=Math.max(0,Math.min(1,((cx-ax)*dx+(cy-ay)*dy)/Math.max(dx*dx+dy*dy,.001)));
      assert.ok(Math.hypot(ax+dx*t-cx,ay+dy*t-cy)>=r+10-1e-7);
    }
  }
});
