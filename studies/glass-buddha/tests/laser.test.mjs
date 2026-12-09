import test from 'node:test';import assert from 'node:assert/strict';
import {LASER_START,LASER_END,PASS_DURATION,PASS_DELAY,passStart,BAND_TOP,BAND_BOTTOM,cutAt,laserProgress,laserTip,splitAmount,LIFT_END,SETTLE_END,FLARE_START,FLARE_END,SWAP_AT,handoffAt,presentationAge} from '../laser-model.js';
test('each delayed pass cuts only stone already crossed by its own tip',()=>{
 for(const track of [0,1]){
  const start=passStart(track);
  for(const age of [0,start-.001])for(const x of [.1,.5,.9])assert.equal(cutAt(age,x,track),0);
  for(let age=start+.05;age<start+PASS_DURATION-.05;age+=.03){
   const tip=laserTip(laserProgress(age,track),track),sign=track?1:-1;
   assert.equal(cutAt(age,tip+sign*.03,track),1);assert.equal(cutAt(age,tip-sign*.03,track),0);
  }
 }
 assert.ok(PASS_DELAY>0&&PASS_DELAY<PASS_DURATION);
});
test('original uncut image remains intact through both passes; hard swap occurs under full local flare',()=>{
 assert.ok(FLARE_END-FLARE_START<=.121&&FLARE_END-FLARE_START>=.08);
 assert.equal(handoffAt(LASER_END).after,false);assert.equal(splitAmount(LASER_END),0);
 assert.deepEqual(handoffAt(SWAP_AT-.0001),{after:false,flare:1});
 assert.deepEqual(handoffAt(SWAP_AT),{after:true,flare:1});
 for(const age of [FLARE_START-.01,FLARE_END+.01,100])assert.equal(handoffAt(age).flare,0);
 assert.deepEqual(handoffAt(0,true),{after:true,flare:0});
});
test('two seams bound the belt; pop follows swap and returns exactly to approved registration within three seconds',()=>{
 assert.ok(BAND_TOP-BAND_BOTTOM>.10&&BAND_TOP-BAND_BOTTOM<.15);
 assert.equal(splitAmount(SWAP_AT),0);assert.equal(splitAmount(LIFT_END),1);assert.equal(splitAmount(SETTLE_END),0);assert.ok(SETTLE_END<=3);
 for(const age of [LASER_END,10,1000])for(const x of [.01,.2,.5,.8,.99])for(const track of [0,1])assert.equal(cutAt(age,x,track),1);
});

test('slow frames render the artwork switch at full flare without rewinding later frames',()=>{
 const age=presentationAge(SWAP_AT-.03,SWAP_AT+.05);
 assert.equal(age,SWAP_AT);assert.deepEqual(handoffAt(age),{after:true,flare:1});
 assert.equal(presentationAge(age,age+.08),age+.08);
});
