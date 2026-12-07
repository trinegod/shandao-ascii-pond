import {panFromDrag,tiltFromDrag} from './model.js';

// Only the artwork owns touch gestures. The settings panel and library keep
// their native scrolling; the host app's own sheet recognizer is outside the DOM.
export function bindSceneGestures(canvas,{getState,getCenter,getRadius,getSize,onPose,onLens}) {
 const pointers=new Map(); let gesture=null;
 const point=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
 const midpoint=()=>{const [a,b]=[...pointers.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2};};
 function cancel(){gesture=null;const ids=[...pointers.keys()];pointers.clear();for(const id of ids)if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);}
 canvas.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
 canvas.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  const p=point(e),s=getState();pointers.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId);
  if(pointers.size>2){gesture=null;return;}
  if(pointers.size===2){
   gesture=s.id==='third'?{kind:'pan',start:midpoint(),panX:s.panX,panY:s.panY}:null;return;
  }
  const c=getCenter();
  if(s.id==='third'&&(!s.lens||Math.hypot(p.x-c.x,p.y-c.y)>getRadius())){
   gesture={kind:'tilt',id:e.pointerId,start:p,tiltX:s.tiltX,tiltY:s.tiltY};
  }else if(s.lens&&!s.paused){gesture={kind:'lens',id:e.pointerId};onLens(p,e.pointerType!=='mouse');}
  else gesture=null;
 });
 canvas.addEventListener('pointermove',e=>{
  const p=point(e),s=getState();if(pointers.has(e.pointerId))pointers.set(e.pointerId,p);
  if(gesture?.kind==='pan'&&pointers.size===2){const m=midpoint();onPose(panFromDrag(gesture,m.x-gesture.start.x,m.y-gesture.start.y,getSize()));return;}
  if(pointers.size>1)return;
  if(gesture?.kind==='tilt'&&gesture.id===e.pointerId){onPose(tiltFromDrag(gesture,p.x-gesture.start.x,p.y-gesture.start.y,getSize()));return;}
  if(!s.lens||s.paused)return;
  if((gesture?.kind==='lens'&&gesture.id===e.pointerId)||(e.pointerType==='mouse'&&s.id!=='third'))onLens(p,e.pointerType!=='mouse');
 });
 const end=e=>{pointers.delete(e.pointerId);gesture=null;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);};
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,end);
 return cancel;
}
