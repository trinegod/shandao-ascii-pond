import test from 'node:test';import assert from 'node:assert/strict';
import {createRitual,JOURNEY_DURATION,clampGround} from '../ritual.js';
import {createSceneGesture} from '../scene-gesture.js';
test('New taps add independent ripples without resetting an ongoing journey',()=>{
 const r=createRitual();assert.equal(r.read(0).active,false);assert.deepEqual(r.trigger(1,[4,8]),{fresh:true,rippleAdded:true});
 assert.deepEqual(r.trigger(3,[-5,9]),{fresh:false,rippleAdded:true});const s=r.read(3);
 assert.equal(s.start,1);assert.deepEqual(s.origin,[4,8]);assert.equal(s.activeRipples,2);
 assert.deepEqual(s.ripples.slice(0,2),[{start:1,origin:[4,8]},{start:3,origin:[-5,9]}]);assert.equal(s.count,1);
 assert.equal(r.read(1+JOURNEY_DURATION).active,false);assert.equal(r.trigger(14,[-2,6]).fresh,true);assert.equal(r.read(14).count,2);
});
test('Ripple saturation preserves every active start and origin; expired slots may be reused',()=>{
 const r=createRitual();for(let i=0;i<8;i++)r.trigger(i*.1,[i,i+1]);const before=r.read(.8);
 assert.equal(r.trigger(.9,[99,99]).rippleAdded,false);assert.deepEqual(r.read(.9).ripples,before.ripples);assert.equal(r.read(.9).count,1);
 assert.equal(r.trigger(5.25,[-8,4]).rippleAdded,true);const next=r.read(5.25);assert.equal(next.start,0);assert.deepEqual(next.ripples[0],{start:5.25,origin:[-8,4]});assert.deepEqual(next.ripples[1],before.ripples[1]);
});
test('Orb energy precedes shrine return and all light energy settles',()=>{const r=createRitual();r.trigger(0,[8,7]);assert.ok(r.read(4.5).orb>.9);assert.equal(r.read(4.5).shrine,0);assert.ok(r.read(8.5).shrine>.9);assert.equal(r.read(13).orb,0);assert.equal(r.read(13).shrine,0);for(let t=-1;t<15;t+=.03){const s=r.read(t);assert.ok(s.orb>=0&&s.orb<=1&&s.shrine>=0&&s.shrine<=1);}});
test('Distant horizon taps remain inside the useful field',()=>{const p=clampGround(300,-400);assert.ok(Math.abs(Math.hypot(...p)-30)<1e-8);assert.deepEqual(clampGround(3,4),[3,4]);});
const event=(x,y,time=0,id=1)=>({button:0,pointerId:id,isPrimary:id===1,clientX:x,clientY:y,timeStamp:time});
test('Horizontal orbit drag never becomes a tap on release',()=>{const g=createSceneGesture();g.down(event(100,200));assert.equal(g.move(event(105,201,20)),0);assert.equal(g.move(event(130,202,50)),25);assert.equal(g.up(event(130,202,100)),null);g.down(event(100,200,200));assert.deepEqual(g.up(event(103,202,250)),{x:103,y:202});});
test('Pinch, holds, cancellation and vertical movement cannot trigger a scene action',()=>{const g=createSceneGesture();g.down(event(100,100));g.down(event(200,100,20,2));assert.equal(g.move(event(130,100,40)),0);assert.equal(g.up(event(130,100,60)),null);assert.equal(g.up(event(200,100,70,2)),null);g.down(event(100,100,100));assert.equal(g.up(event(100,100,700)),null);g.down(event(100,100,800));assert.equal(g.move(event(103,130,820)),0);assert.equal(g.up(event(103,130,850)),null);g.down(event(100,100,900));g.cancel();assert.equal(g.up(event(100,100,950)),null);});
