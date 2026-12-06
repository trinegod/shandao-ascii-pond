export const LOOP=32;
export const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*t*(t*(t*6-15)+10);};
export const mod=(a,n)=>((a%n)+n)%n;
export function doorAt(time){const t=mod(time,LOOP);return smooth((t-3)/6)*(1-smooth((t-19)/7));}
export function cameraPose(aspect,approach=0){
 const distance=Math.max(13.8,8.0/Math.max(.25,aspect));
 return {x:1.4*(1-approach*.68),y:5.8-approach*.95,z:distance*(1-approach*.16),targetY:2.25-approach*.10};
}
export function drawingSize(w,h,dpr){const s=Math.min(dpr,1.65,Math.sqrt(1200000/(w*h)));return {width:Math.max(1,Math.round(w*s)),height:Math.max(1,Math.round(h*s))};}
// Reversal starts from the visible state; opening never jumps on repeated taps.
export function transition(from,to,start,duration=2.6){return {from,to,start,duration};}
export function transitionAt(t,time){return t.from+(t.to-t.from)*smooth((time-t.start)/t.duration);}
