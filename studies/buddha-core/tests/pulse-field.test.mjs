import test from 'node:test';
import assert from 'node:assert/strict';
import {createPulseField,MAX_PULSES,PULSE_LIFETIME,PULSE_INTERVAL} from '../pulse-field.js';
import {pulseAt} from '../motion.js';
const close=(a,b,epsilon=1e-6)=>assert.ok(Math.abs(a-b)<epsilon,`${a} != ${b}`);

test('one tap preserves the approved single-pulse envelope, speed and spatial light',()=>{
 const field=createPulseField();assert.equal(field.trigger(5),true);
 for(let age=0;age<3;age+=.017){
  const expected=pulseAt(5+age,5),actual=field.sample(5+age);
  close(actual.energy,expected.energy);
  for(const radius of [1.86,2.4,3.235])close(field.waveAt(radius),expected.energy*Math.exp(-Math.pow((radius-expected.front)/.55,2)));
 }
});

test('a second tap cannot rewind or extinguish an existing ripple or highlight',()=>{
 const field=createPulseField();field.trigger(0);
 const before=structuredClone(field.sample(.8)),lightBefore=field.waveAt(2.2);
 assert.equal(field.trigger(.8),true);
 const after=field.sample(.8);
 assert.equal(after.active,2);close(after.energy,before.energy);close(field.waveAt(2.2),lightBefore);
 close(after.oldestAge,.8);close(after.bands[0],before.bands[0]);close(after.bands[1],before.bands[1]);
 const later=field.sample(1.1);
 close(later.bands[0],1.1/PULSE_LIFETIME);close(later.bands[2],.3/PULSE_LIFETIME);
 assert.ok(later.bands[1]>0&&later.bands[3]>0,'both light sweeps remain independently live');
 assert.equal(field.trigger(1.1),true);field.sample(1.1);
 assert.equal(field.trigger(1.11),false,'duplicate/very rapid activations are bounded');
 close(field.sample(1.11).oldestAge,1.11);
});

test('ten minutes of continuous taps retain every live wave with fixed memory and bounded light',()=>{
 const field=createPulseField(),storage=field.sample(0).bands;
 for(let tap=0;tap<3000;tap++){
  const now=tap*PULSE_INTERVAL;
  assert.equal(field.trigger(now),true,`tap ${tap} accepted`);
  const state=field.sample(now+.05);
  assert.equal(state.bands,storage);assert.equal(state.bands.length,MAX_PULSES*2);
  assert.ok(state.active<=MAX_PULSES);assert.ok(state.energy>=0&&state.energy<=1);
  for(let previous=Math.max(0,tap-12);previous<=tap;previous++){
   const age=now+.05-previous*PULSE_INTERVAL;
   if(age>=PULSE_LIFETIME)continue;
   assert.ok(Array.from({length:MAX_PULSES},(_,i)=>state.bands[i*2]).some(phase=>Math.abs(phase-age/PULSE_LIFETIME)<1e-6),'no live ripple replaced');
  }
  for(const radius of [0,1.86,2.4,3.235,5])assert.ok(field.waveAt(radius)>=0&&field.waveAt(radius)<=1);
 }
 assert.equal(field.sample(610).active,0);assert.equal(field.sample(610).energy,0);assert.equal(field.waveAt(2),0);
 assert.equal(field.trigger(611),true,'new taps work after the prior sequence settles');
});

test('still mode suppresses all ripple channels and resuming does not rewrite their origins',()=>{
 const field=createPulseField();field.trigger(0);field.trigger(.4);
 const before=structuredClone(field.sample(.7));
 const still=field.sample(.7,true);
 assert.equal(still.energy,0);assert.equal(still.active,0);assert.ok(still.bands.every(v=>v===0));assert.equal(field.waveAt(2),0);
 const resumed=field.sample(.7);assert.deepEqual(resumed,before);
});
