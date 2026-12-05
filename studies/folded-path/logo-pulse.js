// One brief, continuous sweep every five seconds after the full mark is readable.
export const LOGO_PULSE_START=8.4, LOGO_PULSE_PERIOD=5, LOGO_PULSE_DURATION=1.25;
export function logoPulseAt(time,still=false){
 const elapsed=time-LOGO_PULSE_START;
 if(still||elapsed<0)return {energy:0,progress:0,cycle:0};
 const cycle=Math.floor(elapsed/LOGO_PULSE_PERIOD),age=elapsed-cycle*LOGO_PULSE_PERIOD;
 if(age>=LOGO_PULSE_DURATION)return {energy:0,progress:1,cycle};
 const progress=age/LOGO_PULSE_DURATION;
 // A single smooth envelope: character-sized electricity, no screen flash.
 return {energy:Math.sin(Math.PI*progress)**1.2,progress,cycle};
}
