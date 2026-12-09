// One timeline drives the CPU, both artwork states and every contact shader.
export const LASER_START=.96,PASS_DURATION=.76,PASS_DELAY=.54,LASER_END=LASER_START+PASS_DELAY+PASS_DURATION;
export const BAND_TOP=1-230/426,BAND_BOTTOM=1-282/426;
export const FLARE_START=LASER_END,SWAP_AT=FLARE_START+.06,FLARE_END=FLARE_START+.12;
export const LIFT_START=SWAP_AT,LIFT_END=SWAP_AT+.10,SETTLE_START=SWAP_AT+.17,SETTLE_END=2.90;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export const passStart=track=>LASER_START+track*PASS_DELAY;
export const laserProgress=(age,track=0)=>clamp((age-passStart(track))/PASS_DURATION);
export const laserTip=(progress,track=0)=>track===0?-.055+progress*1.11:1.055-progress*1.11;
export const cutLine=track=>track===0?BAND_TOP:BAND_BOTTOM;
export const cutAt=(age,x,track=0)=>{if(age<passStart(track))return 0;const tip=laserTip(laserProgress(age,track),track);return track===0?1-smooth((x-(tip-.008))/.016):smooth((x-(tip-.008))/.016);};
export const splitAmount=age=>smooth((age-LIFT_START)/(LIFT_END-LIFT_START))*(1-smooth((age-SETTLE_START)/(SETTLE_END-SETTLE_START)));
// Even a delayed frame must render the binary switch at peak illumination.
export const presentationAge=(previous,desired)=>previous<SWAP_AT&&desired>=SWAP_AT?SWAP_AT:desired;
export const handoffAt=(age,still=false)=>({after:still||age>=SWAP_AT,flare:still?0:smooth((age-FLARE_START)/.04)*(1-smooth((age-(FLARE_END-.04))/.04))});
export const laserGLSL=`
const float LASER_START=${LASER_START.toFixed(4)},LASER_END=${LASER_END.toFixed(4)},PASS_DURATION=${PASS_DURATION.toFixed(4)},PASS_DELAY=${PASS_DELAY.toFixed(4)};
const float BAND_TOP=${BAND_TOP.toFixed(4)},BAND_BOTTOM=${BAND_BOTTOM.toFixed(4)};
const float FLARE_START=${FLARE_START.toFixed(4)},SWAP_AT=${SWAP_AT.toFixed(4)},FLARE_END=${FLARE_END.toFixed(4)};
float passStart(float track){return LASER_START+track*PASS_DELAY;}
float laserProgress(float t,float track){return clamp((t-passStart(track))/PASS_DURATION,0.,1.);}
float laserTip(float p,float track){return mix(-.055+p*1.11,1.055-p*1.11,track);}
float cutLine(float track){return mix(BAND_TOP,BAND_BOTTOM,track);}
float cutAt(float t,float x,float track){if(t<passStart(track))return 0.;float tip=laserTip(laserProgress(t,track),track);float crossed=smoothstep(tip-.008,tip+.008,x);return mix(1.-crossed,crossed,track);}
float handoffFlare(float t){return smoothstep(FLARE_START,FLARE_START+.04,t)*(1.-smoothstep(FLARE_END-.04,FLARE_END,t));}
float splitAmount(float t){return smoothstep(${LIFT_START.toFixed(4)},${LIFT_END.toFixed(4)},t)*(1.-smoothstep(${SETTLE_START.toFixed(4)},${SETTLE_END.toFixed(4)},t));}
`;
