import test from 'node:test';import assert from 'node:assert/strict';
import {logoPulseAt,LOGO_PULSE_START,LOGO_PULSE_PERIOD,LOGO_PULSE_DURATION} from '../logo-pulse.js';
test('logo electricity waits for the entrance and repeats without user input',()=>{
 assert.equal(logoPulseAt(7.8).energy,0);
 const peak=LOGO_PULSE_START+LOGO_PULSE_DURATION/2;
 assert.ok(logoPulseAt(peak).energy>.99);
 assert.ok(logoPulseAt(peak+LOGO_PULSE_PERIOD).energy>.99);
 assert.equal(logoPulseAt(peak+LOGO_PULSE_PERIOD).cycle,1);
 assert.equal(logoPulseAt(LOGO_PULSE_START+2).energy,0);
 for(let t=0;t<100;t+=.02){const p=logoPulseAt(t);assert.ok(p.energy>=0&&p.energy<=1);assert.equal(logoPulseAt(t,true).energy,0);}
});
