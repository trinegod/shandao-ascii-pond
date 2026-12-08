// One shared clock drives the moving contact, newly cut seam and particles.
export const LASER_START=3.25,LASER_END=4.25;
export const SLIP_START=LASER_END+.06,SLIP_END=LASER_END+.48;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export const laserProgress=age=>clamp((age-LASER_START)/(LASER_END-LASER_START));
export const laserTip=progress=>-.06+progress*1.12;
export const cutLine=x=>.47+(x-.5)*.025;
export const cutAt=(age,x)=>age<LASER_START?0:1-smooth((x-(laserTip(laserProgress(age))-.008))/.016);
export const slipAt=age=>smooth((age-SLIP_START)/(SLIP_END-SLIP_START));
export const laserGLSL=`
const float LASER_START=${LASER_START.toFixed(4)},LASER_END=${LASER_END.toFixed(4)};
float laserProgress(float t){return clamp((t-LASER_START)/(LASER_END-LASER_START),0.,1.);}
float laserTip(float p){return -.06+p*1.12;}
float cutLine(float x){return .47+(x-.5)*.025;}
float cutAt(float t,float x){if(t<LASER_START)return 0.;return 1.-smoothstep(laserTip(laserProgress(t))-.008,laserTip(laserProgress(t))+.008,x);}
float slipAt(float t){return smoothstep(${SLIP_START.toFixed(4)},${SLIP_END.toFixed(4)},t);}
`;
