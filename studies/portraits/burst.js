import {smooth} from './field.js';
export const BURST_DURATION=2.6;
export const BURST_COOLDOWN=2.8;
export function burstEnvelope(age){
  if(!Number.isFinite(age)||age<0||age>=BURST_DURATION)return 0;
  return smooth(0,.22,age)*(1-smooth(.22,BURST_DURATION,age));
}
export function createBurst(){
  let start=-Infinity,last=-Infinity,count=0;
  return {
    trigger(time,still=false){if(still||!Number.isFinite(time)||time-last<BURST_COOLDOWN)return false;start=last=time;count++;return true;},
    sample(time,still=false){return {heat:still?0:burstEnvelope(time-start),count};},
    reset(){start=last=-Infinity;}
  };
}
