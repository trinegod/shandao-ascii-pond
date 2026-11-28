import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as Three from 'three';
import {cascades,dropPoint,seedRandom,sprayPoint,sprayLifetime,streamPoint,waterfallViewport} from '../src/waterfall-model.ts';
import {createWaterfallWorld} from '../src/waterfall-scene.ts';

const near=(actual:number,expected:number,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<tolerance,`${actual} differs from ${expected}`);

test('authored scenery randomness is repeatable and bounded',()=>{
 const a=seedRandom(701083),b=seedRandom(701083),other=seedRandom(701084);
 let differs=false;
 for(let i=0;i<5000;i++){
  const value=a();assert(value>=0&&value<1);assert.equal(value,b());differs ||= value!==other();
 }
 assert(differs);
});

test('every falling drop stays on the authored sheet trajectory and reaches its receiving ledge',()=>{
 for(const c of cascades){
  assert(c.top[1]>c.foot[1]&&c.width>0&&c.speed>0&&c.strands>0);
  for(const lane of [-.54,-.25,0,.25,.54])for(const phase of [0,.8,2.3,5.7]){
   assert.deepEqual(dropPoint(c,0,lane,phase),streamPoint(c,0,lane,phase));
   assert.deepEqual(dropPoint(c,1,lane,phase),streamPoint(c,1,lane,phase));
   assert.deepEqual(dropPoint(c,-.4,lane,phase),dropPoint(c,0,lane,phase));
   assert.deepEqual(dropPoint(c,1.5,lane,phase),dropPoint(c,1,lane,phase));
   let previous=dropPoint(c,0,lane,phase),lastDescent=0;
   for(let step=1;step<=100;step++){
    const p=dropPoint(c,step/100,lane,phase);
    assert(p.every(Number.isFinite));assert(p[1]<=previous[1]);
    const descent=previous[1]-p[1];assert(descent+1e-10>=lastDescent,'Gravity should accelerate descent toward the ledge');
    const sheetParameter=(c.top[1]-p[1])/(c.top[1]-c.foot[1]);
    const sheet=streamPoint(c,sheetParameter,lane,phase);
    for(let axis=0;axis<3;axis++)near(p[axis],sheet[axis]);
    assert(p[0]>=Math.min(c.top[0],c.foot[0])-.54*c.width-.036);
    assert(p[0]<=Math.max(c.top[0],c.foot[0])+.54*c.width+.036);
    assert(p[2]>=Math.min(c.top[2],c.foot[2])-.061&&p[2]<=Math.max(c.top[2],c.foot[2])+.061);
    previous=p;lastDescent=descent;
   }
   near(previous[1],c.foot[1]);
  }
 }
});

test('spray has finite radial travel, a continuous apex and descending motion after its apex',()=>{
 for(const c of cascades)for(const lift of [.7,1.8,2.9,3.8])for(const speed of [.25,1.5,2.5,3.5])for(const angle of [0,Math.PI/3,Math.PI,Math.PI*1.7]){
  const origin:[number,number,number]=[c.foot[0],c.foot[1]+.06,c.foot[2]],apex=lift/(2*3.9);
  assert.deepEqual(sprayPoint(origin,0,angle,speed,lift),origin);
  const peak=sprayPoint(origin,apex,angle,speed,lift);
  assert(peak[1]>=origin[1]);
  const before=sprayPoint(origin,apex-.001,angle,speed,lift),after=sprayPoint(origin,apex+.001,angle,speed,lift);
  near(before[1],after[1]);assert(after[1]<peak[1]);
  for(let age=0;age<=1;age+=.025){
   const p=sprayPoint(origin,age,angle,speed,lift);assert(p.every(Number.isFinite));
   near(Math.hypot(p[0]-origin[0],p[2]-origin[2]),speed*age);
   if(age>apex)assert(sprayPoint(origin,age+.001,angle,speed,lift)[1]<p[1]);
  }
 }
});

test('each spray lifetime reaches its ledge before reset, including the highest lift',()=>{
 for(const c of cascades)for(const lift of [.7,1.1,1.8,2.4,2.9,3.8])for(const lane of [-.54,0,.54]){
  const origin:[number,number,number]=[c.foot[0]+lane*c.width,c.foot[1]+.06,c.foot[2]],lifetime=sprayLifetime(lift);
  assert(Number.isFinite(lifetime)&&lifetime>0&&lifetime<1);
  const landing=sprayPoint(origin,lifetime,1.3,2.5,lift);
  near(landing[1],c.foot[1]);
  assert(sprayPoint(origin,lifetime-.001,1.3,2.5,lift)[1]>c.foot[1]);
  assert(sprayPoint(origin,lifetime+.001,1.3,2.5,lift)[1]<c.foot[1]);
  for(let step=0;step<100;step++)assert(sprayPoint(origin,lifetime*step/100,1.3,2.5,lift)[1]>=c.foot[1]);
 }
});

test('responsive glyph targets stay finite and bounded at narrow, desktop and empty layout sizes',()=>{
 for(const [width,height] of [[0,0],[1,1],[320,400],[390,640],[640,320],[932,430],[1280,500],[1280,800],[1920,1080]]){
  const view=waterfallViewport(width,height);
  assert(view.aspect>0&&Number.isFinite(view.aspect));
  assert(Number.isFinite(view.fov)&&view.fov>0&&view.fov<180);
  assert(Number.isInteger(view.columns)&&view.columns>0);assert(Number.isInteger(view.rows)&&view.rows>0);
  assert(view.columns<=Math.max(1,width));assert(view.rows<=Math.max(1,height));
  assert(view.pixelRatio>0&&view.pixelRatio<=2);
  near(view.aspect,Math.max(1,width)/Math.max(1,height));
 }
});

test('the perspective view retains lower falls, receiving ledges and the impact pool while allowing a cropped crest',()=>{
 // Use the actual authored camera. Three's projection tests containment; it
 // does not restate waterfallViewport's responsive-frame calculation.
 const world=createWaterfallWorld(),camera=world.camera;
 try{
  assert(camera instanceof Three.PerspectiveCamera);
  for(const [width,height] of [[320,400],[390,640],[640,320],[932,430],[1280,500],[1280,800],[1920,1080]]){
   const view=waterfallViewport(width,height);
   camera.aspect=view.aspect;camera.fov=view.fov;
   camera.updateProjectionMatrix();camera.updateMatrixWorld();
   const contained=(point:readonly number[],label:string)=>{
    const p=new Three.Vector3(point[0],point[1],point[2]).project(camera);
    assert(p.toArray().every(Number.isFinite)&&Math.abs(p.x)<1&&Math.abs(p.y)<1&&Math.abs(p.z)<1,`${label} clips at ${width}×${height}: ${p.toArray()}`);
   };
   // The upstream curtain intentionally enters above the frame. Its receiving
   // shelf and the downstream paths remain part of the composition contract.
   cascades.forEach((c,index)=>{
    for(const t of index===0?[1]:[0,.25,.5,.75,1])for(const lane of [-.54,0,.54])for(const phase of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
     contained(streamPoint(c,t,lane,phase),'Lower fall / receiving ledge');
    }
   });
   // Check the receiving patch and nearby water, not the entire large pond
   // plane: the near banks are intentionally cropped by the close viewpoint.
   const poolLevel=Math.min(...cascades.map(c=>c.foot[1]));
   for(const c of cascades.filter(c=>c.foot[1]<=poolLevel+.1))for(const lane of [-.54,0,.54])for(const downstream of [0,.75,1.5]){
    contained([c.foot[0]+lane*c.width,-.05,c.foot[2]+downstream],'Impact pool');
   }
  }
 }finally{world.disposables.forEach(resource=>resource.dispose());}
});

test('actual spray resets are transparent while rocks, foliage and authored sheets keep their geometry',()=>{
 const world=createWaterfallWorld();
 try{
  const points=world.scene.children.find(object=>object instanceof Three.Points) as Three.Points;
  assert(points);
  const positions=points.geometry.getAttribute('position'),colors=points.geometry.getAttribute('color');
  assert.equal(colors.itemSize,4,'Spray fade must change alpha rather than leave black opaque points');
  const staticMeshes=world.scene.children.filter(object=>object instanceof Three.Mesh) as Three.Mesh[];
  const beforeGeometry=staticMeshes.map(mesh=>mesh.geometry.getAttribute('position').array.slice());
  world.updateDrops(0);
  let previousPositions=positions.array.slice(),previousColors=colors.array.slice(),observedResets=0;
  for(let step=1;step<=80;step++){
   world.updateDrops(step*.025);
   for(let i=0;i<positions.count;i++){
    const alpha=colors.getW(i);assert(Number.isFinite(alpha)&&alpha>=0&&alpha<=1);
    const p=[positions.getX(i),positions.getY(i),positions.getZ(i)];assert(p.every(Number.isFinite));
    const distance=Math.hypot(...p.map((value,axis)=>value-previousPositions[i*3+axis]));
    const oldAlpha=previousColors[i*4+3];
    if(distance>.4&&Math.abs(alpha-oldAlpha)>1e-7){
     // Constant-alpha falling drops also wrap, so identify the fading spray.
     assert(alpha<.1&&oldAlpha<.1,'A spray reset must happen while both frames are almost transparent');
     observedResets++;
    }
   }
   previousPositions=positions.array.slice();previousColors=colors.array.slice();
  }
  assert(observedResets>100,'Exercise a substantial range of actual randomized spray loops');
  staticMeshes.forEach((mesh,i)=>assert.deepEqual(mesh.geometry.getAttribute('position').array,beforeGeometry[i]));
 }finally{world.disposables.forEach(resource=>resource.dispose());}
});

test('failed world construction releases already-created materials and temporary geometry',t=>{
 const computed=new Set<Three.BufferGeometry>(),releasedGeometry=new Map<Three.BufferGeometry,number>(),releasedMaterials=new Set<Three.Material>();
 const normal=Three.BufferGeometry.prototype.computeVertexNormals;
 const disposeGeometry=Three.BufferGeometry.prototype.dispose,disposeMaterial=Three.Material.prototype.dispose;
 const injected=new Error('Injected geometry construction failure');
 t.mock.method(Three.BufferGeometry.prototype,'computeVertexNormals',function(this:Three.BufferGeometry){
  computed.add(this);
  if(computed.size===3)throw injected;
  normal.call(this);
 });
 t.mock.method(Three.BufferGeometry.prototype,'dispose',function(this:Three.BufferGeometry){
  releasedGeometry.set(this,(releasedGeometry.get(this)??0)+1);disposeGeometry.call(this);
 });
 t.mock.method(Three.Material.prototype,'dispose',function(this:Three.Material){
  releasedMaterials.add(this);disposeMaterial.call(this);
 });
 assert.throws(()=>createWaterfallWorld(),error=>error===injected);
 assert.equal(computed.size,3,'The injected failure should occur after several resources exist');
 for(const geometry of computed)assert.equal(releasedGeometry.get(geometry),1,'Partially constructed geometry must be disposed exactly once');
 assert.equal(releasedMaterials.size,2,'Both terrain materials must be released without a returned world');
});
