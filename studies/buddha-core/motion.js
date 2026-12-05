export const PERIOD=8, PANEL_COUNT=36, PANELS_PER_ARM=6;
export const ARM_AXES=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const tau=Math.PI*2;
export function panelPose(time,arm,index,still=false,pulse=0){
 // One hinge phase per arm keeps neighboring sheets parallel. Independent
 // alternating tilts made closely spaced panels physically intersect.
 const phase=(still?0:time/PERIOD)%1,offset=(arm%3)*.058;
 const opening=still?0:Math.max(0,Math.sin(tau*(phase-offset)))**2;
 const sign=arm%2?1:-1,radius=1.86+index*.275+opening*.14+pulse*.12;
 return {radius,tiltX:opening*sign*.75,tiltY:opening*.25,twist:opening*sign*.78,
  slide:opening*.15*Math.sin(tau*phase+arm),opening};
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
