import test from 'node:test';import assert from 'node:assert/strict';
import {LASER_START,LASER_END,cutAt,laserProgress,laserTip,slipAt} from '../laser-model.js';
test('logo is uncut everywhere until the laser arrives',()=>{
 for(const age of [0,.65,2.35,3,LASER_START-.001])for(let x=0;x<=1;x+=.01)assert.equal(cutAt(age,x),0);
});
test('cut exists only behind the moving laser contact and never ahead',()=>{
 for(let age=LASER_START+.05;age<LASER_END-.05;age+=.03){
  const x=laserTip(laserProgress(age));assert.equal(cutAt(age,x-.03),1);assert.equal(cutAt(age,x+.03),0);assert.equal(slipAt(age),0);
 }
 const middle=(LASER_START+LASER_END)/2;assert.equal(cutAt(middle,.2),1);assert.equal(cutAt(middle,.8),0);
});
test('stone separates only after the full cut; completed state remains stable',()=>{
 assert.equal(slipAt(LASER_END),0);assert.equal(slipAt(LASER_END+.6),1);
 for(const age of [LASER_END,5,1000])for(const x of [.05,.2,.5,.8,.95])assert.equal(cutAt(age,x),1);
});
