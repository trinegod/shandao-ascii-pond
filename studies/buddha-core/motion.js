export const PERIOD=5.6, PANEL_COUNT=36, PANELS_PER_ARM=6;
export const ARM_AXES=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const tau=Math.PI*2;
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*x*(x*(x*6-15)+10);};
function panelTurnProgress(phase,arm,index){return smooth((phase-(.035+index*.032+(arm%3)*.025))/.64);}
export function panelPose(time,arm,index,still=false,pulse=0){
 const phase=(still?0:((time/PERIOD)%1+1)%1);
 const progress=still?0:panelTurnProgress(phase,arm,index);
 const opening=still?0:Math.sin(Math.PI*progress)**2;
 // Traveling quarter-turns open each square independently. Rotation about
 // the sheet normal preserves distinct planes, avoiding the old crossings.
 const armPhase=still?0:Math.sin(tau*phase)**2;
 const sign=arm%2?1:-1,radius=1.86+index*.275+armPhase*(.05+index*.018)+pulse*.12;
 return {radius,tiltX:armPhase*sign*.34,tiltY:armPhase*.18,twist:sign*tau*progress,
  slide:armPhase*.10*Math.sin(tau*phase+arm),opening};
}
export function corePose(time,still=false){
 const phase=still?0:((time/PERIOD)%1+1)%1;
 // Follow the combined progress of the staggered panel turns: one full
 // revolution from the first sheet starting to the last sheet settling.
 let progress=0;
 if(!still)for(let arm=0;arm<ARM_AXES.length;arm++)for(let i=0;i<PANELS_PER_ARM;i++)progress+=panelTurnProgress(phase,arm,i);
 return {turn:tau*progress/PANEL_COUNT,tilt:0};
}
export function pulseAt(time,trigger,still=false){
 const age=time-trigger;if(still||age<0||age>2.2)return {energy:0,front:0};
 return {energy:Math.sin(Math.PI*age/2.2),front:age*2.15};
}
export function viewportSize(w,h,dpr){
 const scale=Math.min(dpr,1.7,Math.sqrt(1400000/(w*h)));
 const half=4.1,aspect=w/h;
 return {width:Math.max(1,Math.round(w*scale)),height:Math.max(1,Math.round(h*scale)),left:-half*Math.max(1,aspect),right:half*Math.max(1,aspect),top:half/Math.min(1,aspect),bottom:-half/Math.min(1,aspect)};
}
