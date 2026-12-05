import test from 'node:test';import assert from 'node:assert/strict';
import {createBurst,BURST_DURATION} from '../burst.js';
import {brandFrame} from '../brand-motion.js';
test('fire bursts rise smoothly, remain bounded, do not stack, and fully settle',()=>{
  const burst=createBurst();assert.equal(burst.trigger(1,true),false);assert.equal(burst.trigger(NaN),false);assert.equal(burst.trigger(1),true);
  assert.equal(burst.sample(1).heat,0);let max=0,previous=0;
  for(let n=0;n<400;n++){const t=1+n/100,heat=burst.sample(t).heat;assert.ok(heat>=0&&heat<=1);assert.ok(Math.abs(heat-previous)<.1);max=Math.max(max,heat);previous=heat;}
  assert.ok(max>.99);assert.equal(burst.sample(1+BURST_DURATION).heat,0);
  assert.equal(burst.trigger(2),false);assert.equal(burst.sample(2).count,1);assert.equal(burst.trigger(4),true);
  assert.equal(burst.sample(4.2,true).heat,0);burst.reset();assert.equal(burst.sample(4.3).heat,0);
});
test('split halves assemble once, shine recurs gently, and still mode has no shine',()=>{
  assert.equal(brandFrame(0).top,0);assert.equal(brandFrame(0).bottom,0);
  for(const t of [.31,.5,.7,1,1.49,1.7])assert.equal(brandFrame(t).top,brandFrame(t).bottom);assert.equal(brandFrame(2).top,1);assert.equal(brandFrame(2).bottom,1);
  assert.ok(brandFrame(2.5).gleam>.9);assert.ok(brandFrame(1.7).shine>.9);assert.equal(brandFrame(16).shine,0);for(const t of [3,8,16])assert.equal(brandFrame(t).gleam,0);
  assert.ok(brandFrame(4.85).shine>.85);assert.ok(brandFrame(6.07).gleam>.79);assert.equal(brandFrame(8).shine,0);
  for(let t=4;t<50;t+=.1){const f=brandFrame(t);assert.equal(f.top,1);assert.equal(f.bottom,1);assert.ok(f.shine>=0&&f.shine<=.88);}
  assert.deepEqual(brandFrame(0,true),{top:1,bottom:1,seam:1,gleam:0,portrait:1,shine:0,sweep:1});
});
