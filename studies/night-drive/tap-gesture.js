// A short, stationary primary press is a tap. Dragging, holding, cancellation,
// and a second finger all cancel the tap without taking over native pinch zoom.
export function createTapGesture(){
  const pointers=new Set();let candidate=null,blocked=false;
  return {
    down(e){
      if(e.button!==0)return;
      pointers.add(e.pointerId);
      if(pointers.size!==1||e.isPrimary===false){candidate=null;blocked=true;return;}
      blocked=false;candidate={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
    },
    move(e){if(candidate?.id===e.pointerId&&Math.hypot(e.clientX-candidate.x,e.clientY-candidate.y)>10)candidate=null;return !blocked&&pointers.size===1&&pointers.has(e.pointerId)&&!candidate;},
    up(e){
      const c=blocked?null:candidate;candidate=null;pointers.delete(e.pointerId);if(!pointers.size)blocked=false;
      if(!c||c.id!==e.pointerId||pointers.size||e.timeStamp-c.time>500||Math.hypot(e.clientX-c.x,e.clientY-c.y)>10)return null;
      return {x:e.clientX,y:e.clientY};
    },
    cancel(){candidate=null;blocked=false;pointers.clear();}
  };
}
