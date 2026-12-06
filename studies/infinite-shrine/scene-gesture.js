// Horizontal one-finger drag or mouse drag orbits; short stationary presses tap.
// A second pointer cancels the whole gesture and leaves native pinch zoom alone.
export function createSceneGesture(){
 const pointers=new Set();let press=null,blocked=false;
 return {
  down(e){if(e.button!==0)return;pointers.add(e.pointerId);if(pointers.size!==1||e.isPrimary===false){press=null;blocked=true;return;}blocked=false;press={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,t:e.timeStamp,drag:false};},
  move(e){if(blocked||!press||press.id!==e.pointerId)return 0;const dx=e.clientX-press.x,dy=e.clientY-press.y;
   if(!press.drag&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.15)press.drag=true;
   const delta=press.drag?e.clientX-press.last:0;press.last=e.clientX;return delta;
  },
  up(e){const p=press;press=null;pointers.delete(e.pointerId);if(!pointers.size)blocked=false;
   if(!p||p.id!==e.pointerId||p.drag||pointers.size||e.timeStamp-p.t>500||Math.hypot(e.clientX-p.x,e.clientY-p.y)>10)return null;return{x:e.clientX,y:e.clientY};
  },
  cancel(){press=null;blocked=false;pointers.clear();}
 };
}
