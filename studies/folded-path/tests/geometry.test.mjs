import test from 'node:test';import assert from 'node:assert/strict';import {mengerCells,cameraAt,PERIOD,CELL,drawingSize,foldAt} from '../geometry.js';
test('recursive chamber has solid side volumes and a clear flight corridor',()=>{const c=mengerCells();assert.equal(c.length,400);for(const[x,y,z,s]of c){assert.ok(Math.max(Math.abs(x),Math.abs(y))>=2);assert.ok(Math.abs(x)+s/2<=CELL/2);assert.ok(Math.abs(y)+s/2<=CELL/2);assert.ok(Math.abs(z)+s/2<=CELL/2);}});
test('camera wraps one identical lattice tile with matching lateral pose',()=>{const a=cameraAt(PERIOD-1e-6),b=cameraAt(PERIOD);assert.ok(Math.abs(a.z+CELL-b.z)<1e-5);for(const k of ['x','y','yaw','pitch','roll'])assert.ok(Math.abs(a[k]-b[k])<1e-5);for(let t=0;t<PERIOD;t+=.02){const p=cameraAt(t);assert.ok(Math.abs(p.x)<.5&&Math.abs(p.y)<.5);}});
test('phone, short and desktop buffers preserve aspect and bounded fill',()=>{for(const[w,h]of [[390,844],[320,400],[844,390],[1920,1080]]){const s=drawingSize(w,h,3);assert.ok(s.width*s.height<1402500);assert.ok(Math.abs(s.width/s.height-w/h)<.01);}});
test('word waits one second after folding, fades smoothly, and completes once',()=>{
 assert.equal(foldAt(0).opacity,0);assert.equal(foldAt(4.7).scale,1);
 assert.equal(foldAt(5.7).latin,0);assert.ok(foldAt(6.75).latin>.49&&foldAt(6.75).latin<.51);
 assert.deepEqual(foldAt(7.8),foldAt(50));assert.equal(foldAt(0,true).scale,1);assert.equal(foldAt(0,true).latin,1);
 let previous=0;for(let t=5.7;t<=7.8;t+=.01){assert.ok(foldAt(t).latin>=previous);previous=foldAt(t).latin;}
});
test('surface topology removes internal voxel faces and shared flat edges',async()=>{const {chamberSurface}=await import('../geometry.js');const s=chamberSurface(2);assert.ok(s.indices.length/6<400*6);assert.equal(s.positions.length/3,s.uvs.length/2);assert.equal(s.positions.length/3,s.edges.length/4);assert.ok(s.edges.some(x=>x===0)&&s.edges.some(x=>x===1));assert.ok(s.indices.every(i=>i>=0&&i<s.positions.length/3));});
