import test from 'node:test';import assert from 'node:assert/strict';import {ARC_SPECS,arcState,arcPath,strikeDistance} from '../arcs.js';
test('bounded arc envelopes leave dark pauses, do not accumulate, and reject still motion',()=>{let max=0;for(let t=0;t<120;t+=.025){let active=0;for(const spec of ARC_SPECS){const s=arcState(spec,t);assert.ok(s.energy>=0&&s.energy<=1);assert.ok(s.progress>=0&&s.progress<=1);assert.equal(arcState(spec,t,true).energy,0);if(s.energy>0)active++;}max=Math.max(max,active);}assert.ok(max<=4&&max>=3);assert.ok(ARC_SPECS.every(s=>arcState(s,5).energy===0));});
test('arcs stay inside corridor surfaces with deterministic finite branches',()=>{for(const spec of ARC_SPECS){const p=arcPath(spec);assert.deepEqual(p,arcPath(spec));assert.equal(p.segments.length,27);assert.ok(Math.max(Math.abs(p.start[0]),Math.abs(p.start[1]))>=1.45);for(const s of p.segments){assert.ok([...s.a,...s.b].every(Number.isFinite));assert.ok([...s.a.slice(0,2),...s.b.slice(0,2)].every(n=>Math.abs(n)<=1.47));assert.ok(s.travel>=0&&s.travel<=1);}}});
test('tap ray hits the nearest visible wall and remains finite down the center',()=>{
 assert.equal(strikeDistance([0,0,4],[0,0,-1]),3.2);
 assert.equal(strikeDistance([0,0,4],[1,0,0]),1.455);
 assert.equal(strikeDistance([.3,0,4],[1,0,0]),1.155);
 for(const x of [-1,0,1])for(const y of [-1,0,1])assert.ok(Number.isFinite(strikeDistance([0,0,4],[x,y,-1])));
});
