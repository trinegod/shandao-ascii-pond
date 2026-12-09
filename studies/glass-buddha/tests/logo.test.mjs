import test from 'node:test';
import assert from 'node:assert/strict';
import {logoPose,logoBounds,FOLD_START,FOLD_END,SLASH_START,SLASH_END} from '../logo-model.js';
import {composition} from '../flight-model.js';

test('logo waits, hinges up, slashes once, and remains settled as light energy changes',()=>{
 assert.equal(logoPose(0).visible,false);
 assert.ok(logoPose(FOLD_START).rotationX<-1.4);
 assert.ok(Math.abs(logoPose(FOLD_END).rotationX)<1e-12);
 assert.ok(logoPose((SLASH_START+SLASH_END)/2).slash>0);
 for(const age of [8,10,100,10000])for(const energy of [0,.4,1,10]){
  const pose=logoPose(age,energy);assert.equal(pose.stage,'rest');assert.equal(pose.slash,-1);assert.equal(pose.cut,1);assert.ok(Math.abs(pose.rotationX)<1e-12);
  assert.ok(Math.abs(pose.x)<.012&&Math.abs(pose.y)<.016&&Math.abs(pose.rotationZ)<.004);
 }
});
test('reduced motion immediately shows final mark without hinge, slash, or tremor',()=>{
 const p=logoPose(0,1,true);assert.equal(p.visible,true);assert.equal(p.cut,1);assert.equal(p.slash,-1);assert.equal(p.rotationX,0);assert.equal(p.x,0);assert.equal(p.y,0);assert.equal(p.rotationZ,0);
});
test('mark fits below the face at narrow, short, landscape and desktop sizes',()=>{
 for(const [w,h] of [[320,568],[390,844],[430,932],[844,390],[1440,900]]){
  const bounds=logoBounds(w,h,composition(w,h));
  assert.ok(bounds.left>w*.08&&bounds.right<w*.92);assert.ok(bounds.top>h*.64);assert.ok(bounds.bottom<h*.84);assert.ok(bounds.right-bounds.left>100);
 }
});
