import {pulseAt} from './motion.js';

export const PULSE_LIFETIME=2.2, PULSE_INTERVAL=.2, MAX_PULSES=12;

// Each accepted tap owns its full lifetime. Reuse only expired slots; repeated
// taps never rewind a live front. The input interval bounds the pool to 12.
export function createPulseField(){
 const starts=new Float64Array(MAX_PULSES).fill(-Infinity);
 const bands=new Float32Array(MAX_PULSES*2);
 const fronts=new Float64Array(MAX_PULSES),levels=new Float64Array(MAX_PULSES);
 const state={energy:0,active:0,oldestAge:0,bands};
 let last=-Infinity;
 return {
  trigger(time){
   if(!Number.isFinite(time)||time-last<PULSE_INTERVAL-1e-9)return false;
   const slot=starts.findIndex(start=>time-start>=PULSE_LIFETIME);
   if(slot<0)return false;
   starts[slot]=time;last=time;return true;
  },
  sample(time,still=false){
   let remaining=1;state.active=0;state.oldestAge=0;
   for(let i=0;i<MAX_PULSES;i++){
    const age=time-starts[i],active=!still&&age>=0&&age<PULSE_LIFETIME;
    const pulse=active?pulseAt(time,starts[i]):{energy:0,front:0};
    levels[i]=pulse.energy;fronts[i]=pulse.front;
    bands[i*2]=active?age/PULSE_LIFETIME:0;bands[i*2+1]=pulse.energy;
    remaining*=1-pulse.energy;
    if(active){state.active++;state.oldestAge=Math.max(state.oldestAge,age);}
   }
   state.energy=1-remaining;return state;
  },
  waveAt(radius){
   let remaining=1;
   for(let i=0;i<MAX_PULSES;i++)if(levels[i]>0)remaining*=1-levels[i]*Math.exp(-Math.pow((radius-fronts[i])/.55,2));
   return 1-remaining;
  }
 };
}
