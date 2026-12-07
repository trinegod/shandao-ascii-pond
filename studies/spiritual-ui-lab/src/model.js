export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function fitRect(width,height,aspect=1){const side=Math.min(width-16,height-16,800);const w=Math.max(1,Math.min(side,side*aspect));const h=w/aspect;return {x:(width-w)/2,y:(height-h)/2,w,h};}
export function bufferSize(width,height,dpr=1){const ratio=Math.min(dpr,1.75,Math.sqrt(1800000/(width*height)));return {w:Math.max(1,Math.round(width*ratio)),h:Math.max(1,Math.round(height*ratio)),ratio};}
export function lensRadius(w,h,scale=1){return Math.min(115,w*.21,h*.28)*scale;}
export function boundedPoint(x,y,w,h,r){const m=Math.min(r*.35,w*.15,h*.15);return {x:clamp(x,m,w-m),y:clamp(y,m,h-m)};}
// Same radial mapping as renderer.js. The center is invariant; positive refraction
// increases curvature near the rim without displacing the sampled anatomical center.
export function lensSample(point,center,radius,zoom,refraction){const dx=point.x-center.x,dy=point.y-center.y;const q=Math.min(1,Math.hypot(dx,dy)/radius);const scale=1/zoom-refraction*.12*q*q;return {x:center.x+dx*scale,y:center.y+dy*scale};}
export const cellSize=density=>13-9*clamp(density/100,0,1);
export function effectiveMix(state){return state.ascii?clamp(state.mix/100,0,1):0;}
export function defaultState(id){return {id,lens:id!=='third',ascii:id==='third',mix:100,density:100,contrast:1.1,zoom:1.8,size:100,refraction:35,reveal:false,paused:false,phrase:'STILLNESS',panX:0,panY:0,tiltX:0,tiltY:0};}

export function panFromDrag(start,dx,dy,size){return {panX:clamp(start.panX+dx/size,-.18,.18),panY:clamp(start.panY+dy/size,-.18,.18)};}
export function tiltFromDrag(start,dx,dy,size){return {tiltX:clamp(start.tiltX-dy/size*160,-72,72),tiltY:clamp(start.tiltY+dx/size*160,-65,65)};}
