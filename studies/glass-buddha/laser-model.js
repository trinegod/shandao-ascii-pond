// Two independent kerfs bound the original projecting stone belt.
// The shared clock is never restarted by pointer input.
export const LASER_START=3.25,LASER_END=5.05;
export const BAND_TOP=1-230/426,BAND_BOTTOM=1-282/426;
export const LIFT_START=LASER_END+.08,LIFT_END=LASER_END+.65;
export const SETTLE_START=LASER_END+1.05,SETTLE_END=LASER_END+1.85;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export const laserProgress=age=>clamp((age-LASER_START)/(LASER_END-LASER_START));
// Upper contact travels right; lower travels left. Both finish before extrusion.
export const laserTip=(progress,track=0)=>track===0?-.055+progress*1.11:1.055-progress*1.11;
export const cutLine=track=>track===0?BAND_TOP:BAND_BOTTOM;
export const cutAt=(age,x,track=0)=>{
 if(age<LASER_START)return 0;
 const tip=laserTip(laserProgress(age),track);
 return track===0?1-smooth((x-(tip-.008))/.016):smooth((x-(tip-.008))/.016);
};
export const splitAmount=age=>smooth((age-LIFT_START)/(LIFT_END-LIFT_START))*(1-smooth((age-SETTLE_START)/(SETTLE_END-SETTLE_START)));
export const laserGLSL=`
const float LASER_START=${LASER_START.toFixed(4)},LASER_END=${LASER_END.toFixed(4)};
const float BAND_TOP=${BAND_TOP.toFixed(4)},BAND_BOTTOM=${BAND_BOTTOM.toFixed(4)};
float laserProgress(float t){return clamp((t-LASER_START)/(LASER_END-LASER_START),0.,1.);}
float laserTip(float p,float track){return mix(-.055+p*1.11,1.055-p*1.11,track);}
float cutLine(float track){return mix(BAND_TOP,BAND_BOTTOM,track);}
float cutAt(float t,float x,float track){if(t<LASER_START)return 0.;float tip=laserTip(laserProgress(t),track);float crossed=smoothstep(tip-.008,tip+.008,x);return mix(1.-crossed,crossed,track);}
float splitAmount(float t){return smoothstep(${LIFT_START.toFixed(4)},${LIFT_END.toFixed(4)},t)*(1.-smoothstep(${SETTLE_START.toFixed(4)},${SETTLE_END.toFixed(4)},t));}
`;
