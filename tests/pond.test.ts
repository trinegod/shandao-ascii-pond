import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createFish,resizeFish,stepFish,layout,padContains,spine,bodyWidth,fishSample} from '../src/model.ts';

const near=(a:number,b:number,tolerance=1e-8)=>assert.ok(Math.abs(a-b)<tolerance,`${a} differs from ${b}`);

test('repeated multi-step resize round trips preserve fish size, speed, position and identity',()=>{
 const fish=createFish(1280,800),original=structuredClone(fish),references=[...fish];
 for(let loop=0;loop<20;loop++){
  resizeFish(fish,1280,800,1280,200);
  resizeFish(fish,1280,200,1280,400);
  resizeFish(fish,1280,400,1280,800);
 }
 for(let i=0;i<fish.length;i++){
  assert.equal(fish[i],references[i]);
  for(const key of ['x','y','length','speed'] as const)near(fish[i][key],original[i][key]);
  for(const key of ['id','angle','phase','kind','turn'] as const)assert.equal(fish[i][key],original[i][key]);
 }
});

test('the final viewport determines fish dimensions independently of resize history',()=>{
 const direct=createFish(1280,800),indirect=structuredClone(direct);
 resizeFish(direct,1280,800,390,640);
 resizeFish(indirect,1280,800,1920,1080);resizeFish(indirect,1920,1080,640,200);resizeFish(indirect,640,200,390,640);
 const freshlySized=createFish(390,640);
 for(let i=0;i<direct.length;i++){
  for(const key of ['x','y','length','speed'] as const)near(indirect[i][key],direct[i][key]);
  if(i<freshlySized.length){near(direct[i].length,freshlySized[i].length);near(direct[i].speed,freshlySized[i].speed);}
 }
});

test('pond layouts retain a centered contained entry pad and readable positive grid dimensions',()=>{
 for(const [width,height] of [[320,400],[390,640],[640,320],[1280,800],[1920,1080]]){
  const view=layout(width,height),pad=view.pads.find(p=>p.center)!;
  near(pad.x,width/2);near(pad.y,height/2);assert(padContains(pad,pad.x,pad.y));
  const extentX=Math.hypot(pad.rx*Math.cos(pad.angle),pad.ry*Math.sin(pad.angle));
  const extentY=Math.hypot(pad.rx*Math.sin(pad.angle),pad.ry*Math.cos(pad.angle));
  assert(extentX<=width/2&&extentY<=height/2);
  assert(view.cell>=6&&view.line>view.cell);
  for(const p of view.pads)assert([p.x,p.y,p.rx,p.ry,p.angle].every(Number.isFinite)&&p.rx>0&&p.ry>0);
 }
});

test('zero or negative elapsed time cannot move fish or change their identity',()=>{
 const fish=createFish(390,640),before=structuredClone(fish);
 stepFish(fish,0,100,390,640,{x:100,y:100,born:100,strength:1});
 stepFish(fish,-1,200,390,640,null);assert.deepEqual(fish,before);
});

test('fish remain finite and bounded through ten minutes of turns and temporary corner attraction',()=>{
 for(const [width,height] of [[320,400],[1280,800]]){
  const fish=createFish(width,height),identity=fish.map(({id,kind,phase,length,speed})=>({id,kind,phase,length,speed}));
  for(let tick=0;tick<12000;tick++){
   const time=tick*.05,before=fish.map(f=>({x:f.x,y:f.y,angle:f.angle}));
   const target=tick%1200<140?{x:width*.95,y:height*.05,born:Math.floor(tick/1200)*60,strength:1}:null;
   stepFish(fish,.05,time,width,height,target);
   for(let i=0;i<fish.length;i++){
    const f=fish[i];assert([f.x,f.y,f.angle,f.turn,f.length,f.speed].every(Number.isFinite));
    assert(Math.hypot(f.x-before[i].x,f.y-before[i].y)<=f.speed*.056);
    assert(Math.abs(f.angle-before[i].angle)<.04);
    assert(Math.max(-f.x,f.x-width,-f.y,f.y-height)<f.length*1.6,'Fish should return from a bounded edge excursion');
   }
  }
  assert.deepEqual(fish.map(({id,kind,phase,length,speed})=>({id,kind,phase,length,speed})),identity);
 }
});

test('a delayed frame has bounded displacement rather than teleporting across the pond',()=>{
 const fish=createFish(390,640),before=structuredClone(fish);
 stepFish(fish,30,30,390,640,null);
 for(let i=0;i<fish.length;i++)assert(Math.hypot(fish[i].x-before[i].x,fish[i].y-before[i].y)<fish[i].speed*.056);
});

test('the tail bends continuously and has stronger motion than the head',()=>{
 let tailRange=[Infinity,-Infinity],headRange=[Infinity,-Infinity];
 for(let time=0;time<12;time+=.01){
  const tail=spine(-.7,time,.71,.2),head=spine(.4,time,.71,.2);
  tailRange=[Math.min(tailRange[0],tail),Math.max(tailRange[1],tail)];headRange=[Math.min(headRange[0],head),Math.max(headRange[1],head)];
  assert(Math.abs(spine(-.7,time+.001,.71,.2)-tail)<.002);
  assert(Math.abs(spine(-.4601,time,.71,.2)-spine(-.4599,time,.71,.2))<.001);
 }
 assert(tailRange[1]-tailRange[0]>.04);
 assert(tailRange[1]-tailRange[0]>(headRange[1]-headRange[0])*4);
});

test('fish body markings stay attached to the bent body rather than changing randomly with time',()=>{
 for(const fish of createFish(1280,800))for(const [u,v] of [[-.31,.0237],[-.11,.0273],[.12,.0291],[.32,.0213]]){
  const first=fishSample(u,v+spine(u,0,fish.phase,fish.turn),0,fish);assert(first);
  for(const time of [.13,.77,2.3,9.1]){
   const next=fishSample(u,v+spine(u,time,fish.phase,fish.turn),time,fish);assert(next);
   assert.equal(next.color,first.color);assert.equal(next.glyph,first.glyph);near(next.alpha,first.alpha);
  }
 }
});

test('sampled koi glyphs have finite opacity and palette indices with a bounded silhouette',()=>{
 for(const kind of [0,1,2,3])for(const time of [0,.37,2.4]){
  let occupied=0;
  for(let u=-1;u<=.7;u+=.025)for(let v=-.5;v<=.5;v+=.025){
   assert(Number.isFinite(bodyWidth(u))&&bodyWidth(u)>=0);
   const sample=fishSample(u,v,time,{kind,phase:.7,turn:.3});if(!sample)continue;occupied++;
   assert(sample.alpha>0&&sample.alpha<=1&&Number.isFinite(sample.alpha));
   assert(Number.isInteger(sample.color)&&sample.color>=0&&sample.color<24);
   assert.equal(sample.glyph.length,1);assert(sample.glyph.charCodeAt(0)>=32&&sample.glyph.charCodeAt(0)<=126);
   assert(u>=-.81&&u<=.51&&Math.abs(v)<.46);
  }
  assert(occupied>100,'Each identity should retain a substantial sampled body/tail silhouette');
 }
});
