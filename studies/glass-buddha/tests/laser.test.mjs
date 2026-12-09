import test from 'node:test';import assert from 'node:assert/strict';
import {LASER_START,LASER_END,BAND_TOP,BAND_BOTTOM,cutAt,laserProgress,laserTip,splitAmount,LIFT_END,SETTLE_END} from '../laser-model.js';
test('both laser traces stay absent throughout the assembled hold',()=>{
 for(const age of [0,.65,2.35,3,LASER_START-.001])for(let x=0;x<=1;x+=.01)for(const track of [0,1])assert.equal(cutAt(age,x,track),0);
});
test('opposite laser tips create only their own completed portions, with the belt still flush',()=>{
 for(let age=LASER_START+.05;age<LASER_END-.05;age+=.03){
  const p=laserProgress(age),upper=laserTip(p,0),lower=laserTip(p,1);
  assert.equal(cutAt(age,upper-.03,0),1);assert.equal(cutAt(age,upper+.03,0),0);
  assert.equal(cutAt(age,lower+.03,1),1);assert.equal(cutAt(age,lower-.03,1),0);
  assert.equal(splitAmount(age),0);
 }
});
test('two traces bound the belt; separation follows the pass and returns to the original registration',()=>{
 assert.ok(BAND_TOP-BAND_BOTTOM>.10&&BAND_TOP-BAND_BOTTOM<.15);
 assert.equal(splitAmount(LASER_END),0);assert.equal(splitAmount(LIFT_END),1);assert.equal(splitAmount(SETTLE_END),0);assert.equal(splitAmount(1000),0);
 for(const age of [LASER_END,10,1000])for(const x of [.01,.2,.5,.8,.99])for(const track of [0,1])assert.equal(cutAt(age,x,track),1);
});
