import test from 'node:test';
import assert from 'node:assert/strict';
import {createRose} from '../rose.js';
import {createResponse} from '../motion.js';
import {createTapGesture} from '../tap-gesture.js';
import {createSkeleton} from '../skeleton.js';
import {createEnvironment} from '../environment.js';
import * as T from '../vendor/three.module.js';

test('environment releases instanced attributes and owned resources exactly once',()=>{
  const world=new T.Scene(),environment=createEnvironment(world),resources=new Set();let instanceDisposals=0;
  world.traverse(o=>{if(o.isInstancedMesh)o.addEventListener('dispose',()=>instanceDisposals++);if(o.geometry)resources.add(o.geometry);if(o.material)resources.add(o.material);});
  let disposals=0;resources.forEach(r=>r.addEventListener('dispose',()=>disposals++));
  assert.ok(world.children.some(o=>o.isInstancedMesh));environment.dispose();environment.dispose();
  assert.equal(instanceDisposals,1);assert.equal(disposals,resources.size);assert.equal(world.children.length,0);
});

test('light response is bounded, cools down, settles, and respects still mode',()=>{
  const r=createResponse();assert.equal(r.tap(0,true),false);assert.equal(r.tap(0),true);assert.equal(r.tap(.1),false);
  let max=0;for(let i=0;i<=400;i++){const a=r.sample(i/100).attention;assert.ok(a>=0&&a<=1);max=Math.max(max,a);}
  assert.ok(max>.6);assert.equal(r.sample(4).attention,0);assert.equal(r.sample(1,true).attention,0);
  assert.equal(r.tap(2.4),true);r.reset();assert.equal(r.sample(2.5).attention,0);assert.equal(r.sample(2.5).count,2);
  assert.equal(r.tap(NaN),false);
});

test('rose geometry is finite, motion loops without drift, and resources release',()=>{
  const rose=createRose(),geos=new Set(),mats=new Set();
  rose.group.traverse(o=>{if(o.geometry){geos.add(o.geometry);for(const a of Object.values(o.geometry.attributes))assert.ok([...a.array].every(Number.isFinite));}if(o.material)mats.add(o.material);});
  assert.ok(geos.size>10);rose.update(0,0,false);rose.group.updateMatrixWorld(true);
  const matrices=[];rose.group.traverse(o=>matrices.push([...o.matrixWorld.elements]));
  for(let t=1;t<=120;t++)rose.update(t,0,false);rose.group.updateMatrixWorld(true);
  let i=0;rose.group.traverse(o=>{o.matrixWorld.elements.forEach((v,j)=>assert.ok(Math.abs(v-matrices[i][j])<1e-8));i++;});
  let disposed=0;[...geos,...mats].forEach(o=>o.addEventListener('dispose',()=>disposed++));rose.dispose();assert.equal(disposed,geos.size+mats.size);
});

test('only a short stationary primary gesture counts as a tap',()=>{
  const g=createTapGesture(),e=(id,x,t,extra={})=>({pointerId:id,clientX:x,clientY:0,timeStamp:t,button:0,isPrimary:true,...extra});
  g.down(e(1,10,0));assert.deepEqual(g.up(e(1,10,100)),{x:10,y:0});
  g.down(e(1,10,200));g.move(e(1,30,250));assert.equal(g.up(e(1,30,300)),null);
  g.down(e(1,10,400));assert.equal(g.up(e(1,10,1000)),null);
  g.down(e(1,10,1100));g.down(e(2,60,1150,{isPrimary:false}));assert.equal(g.up(e(1,10,1200)),null);
  g.cancel();g.down(e(3,10,1300));assert.deepEqual(g.up(e(3,10,1400)),{x:10,y:0});
});

test('skeleton repeats its pose, remains finite and releases every owned mesh resource once',()=>{
  const skeleton=createSkeleton(),resources=new Set();
  skeleton.group.traverse(o=>{if(o.geometry){resources.add(o.geometry);for(const a of Object.values(o.geometry.attributes))assert.ok([...a.array].every(Number.isFinite));}if(o.material)resources.add(o.material);});
  const pose=t=>{skeleton.update(t,0,false);skeleton.group.updateMatrixWorld(true);const out=[];skeleton.group.traverse(o=>out.push(...o.matrixWorld.elements));return out;};
  const first=pose(1.3),repeat=pose(13.3);repeat.forEach((n,i)=>assert.ok(Math.abs(n-first[i])<1e-8));
  skeleton.update(1,1,true);skeleton.group.updateMatrixWorld(true);const fixed=skeleton.group.children.map(o=>[...o.matrixWorld.elements]);skeleton.update(10,0,true);skeleton.group.updateMatrixWorld(true);skeleton.group.children.forEach((o,i)=>assert.deepEqual([...o.matrixWorld.elements],fixed[i]));
  let count=0;resources.forEach(r=>r.addEventListener('dispose',()=>count++));skeleton.dispose();skeleton.dispose();assert.equal(count,resources.size);
});

test('both full subject bounds fit the actual camera at desktop, portrait and short sizes',()=>{
  const skeleton=createSkeleton(),rose=createRose(),world=new T.Scene();skeleton.group.position.set(-.70,0,.08);skeleton.group.rotation.y=.24;rose.group.position.set(.68,0,.03);world.add(skeleton.group,rose.group);
  const camera=new T.OrthographicCamera(-3,3,2.5,-2.5,.1,40);camera.position.set(3,4.65,8);camera.lookAt(0,1.45,0);camera.updateMatrixWorld();
  for(const [w,h] of [[1280,800],[390,844],[320,400],[844,390]]){
    const aspect=w/h,height=Math.max(4.35,3.65/aspect);Object.assign(camera,{left:-height*aspect/2,right:height*aspect/2,top:height/2,bottom:-height/2});camera.updateProjectionMatrix();
    for(const t of [0,3,6,9,12])for(const attention of [0,1]){
      skeleton.update(t,attention,false);rose.update(t,attention,false);world.updateMatrixWorld(true);
      for(const g of [skeleton.group,rose.group]){
        const b=new T.Box3().setFromObject(g);for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){
          const p=new T.Vector3(x,y,z).project(camera);assert.ok(p.x>-.98&&p.x<.98&&p.y>-.98&&p.y<.98,`${w}x${h} t${t} a${attention} ${p.toArray()}`);
        }
      }
    }
  }
  skeleton.dispose();rose.dispose();
});
