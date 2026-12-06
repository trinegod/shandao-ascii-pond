import test from 'node:test';import assert from 'node:assert/strict';
import {LOOP,FLOW,RING_COUNT,FIRST_RING,phaseAt,ringAt,bufferSize,createWaves,MAX_WAVES,WAVE_LIFE,TAP_INTERVAL} from '../model.js';
import {createTapGesture} from '../tap-gesture.js';
const close=(a,b,epsilon=1e-6)=>assert.ok(Math.abs(a-b)<epsilon,`${a} != ${b}`);

test('the complete phase and each rendered ring close across the full loop',()=>{
 for(const t of [0,.17,4.2,9.9,17.1,27.99]){
  const a=phaseAt(t),b=phaseAt(t+LOOP);close(a.travel,b.travel);close(a.turn,b.turn);
  for(let i=0;i<RING_COUNT;i++){const r=ringAt(i+FIRST_RING-a.travel,a.turn),s=ringAt(i+FIRST_RING-b.travel,b.turn);for(const k in r)close(r[k],s[k]);}
 }
});
test('recycled tunnel rings continue geometrically across each travel seam',()=>{
 for(const seam of [FLOW,FLOW*2,FLOW*3,LOOP]){
  const before=phaseAt(seam-1e-7),after=phaseAt(seam+1e-7);
  // Recycling relabels the sheets, rather than resetting their positions.
  for(let i=1;i<RING_COUNT;i++){
   const a=ringAt(i+FIRST_RING-before.travel,before.turn),b=ringAt(i-1+FIRST_RING-after.travel,after.turn);
   for(const k in a)close(a[k],b[k],2e-6);
  }
 }
});
test('portrait, short, landscape and high-DPI buffers remain bounded without changing aspect',()=>{
 for(const [w,h] of [[390,844],[320,400],[844,390],[1440,900],[2560,1440],[320,1100]]){
  const s=bufferSize(w,h,3);assert.ok(s.width*s.height<=1100000);assert.ok(Math.abs(s.width/s.height-w/h)<.006);
 }
});
test('repeated input keeps existing light origins and remains bounded over ten simulated minutes',()=>{
 const w=createWaves();w.trigger(0);const old=structuredClone(w.sample(.9));w.trigger(.9);const next=w.sample(.9);close(next.energy,old.energy);close(next.oldest,.9);assert.equal(next.active,2);
 const field=createWaves(),bands=field.sample(0).bands;
 for(let i=0;i<1500;i++){const t=i*TAP_INTERVAL;assert.equal(field.trigger(t),true);const s=field.sample(t+.01);assert.equal(s.bands,bands);assert.ok(s.active<=MAX_WAVES&&s.energy>=0&&s.energy<=1);for(let j=Math.max(0,i-8);j<=i;j++){const age=t+.01-j*TAP_INTERVAL;if(age<WAVE_LIFE)assert.ok(Array.from({length:MAX_WAVES},(_,k)=>s.bands[k*2]).some(a=>Math.abs(a-age)<1e-5));}}
 const still=field.sample(640,true);assert.equal(still.active,0);assert.equal(still.energy,0);assert.ok(still.bands.every(v=>v===0));assert.equal(field.sample(650).active,0);
});
test('short stationary taps activate; holds, drags and multitouch cannot emit accidental light',()=>{
 const g=createTapGesture(),event=(id,x,t,primary=true)=>({button:0,pointerId:id,clientX:x,clientY:20,timeStamp:t,isPrimary:primary});
 g.down(event(1,20,0));assert.ok(g.up(event(1,20,200)));
 g.down(event(1,20,1000));assert.equal(g.up(event(1,20,1700)),null);
 g.down(event(1,20,2000));g.move(event(1,50,2050));assert.equal(g.up(event(1,50,2100)),null);
 g.down(event(1,20,3000));g.down(event(2,30,3020,false));assert.equal(g.up(event(1,20,3100)),null);assert.equal(g.up(event(2,30,3110,false)),null);
 g.down(event(1,20,4000));g.cancel();assert.equal(g.up(event(1,20,4100)),null);
});
