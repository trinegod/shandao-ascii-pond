// One clock integrates distance; changing speed never changes the road phase.
// Exhaust pulses are discrete user actions, not automatic or held boosters.
export function createDriveResponse(){
  let last=null,distance=0,start=-100,side=-1,count=0;
  function envelope(time){const age=time-start;return age>=0&&age<2.4?Math.sin(Math.PI*Math.min(1,age/.32)/2)*Math.pow(Math.max(0,1-age/2.4),1.35):0;}
  function burst(time,index,isStill=false){
    if(isStill||!Number.isFinite(time)||!Number.isInteger(index)||index<0||index>1||time-start<2.6)return false;
    start=time;side=index;count++;return true;
  }
  function update(time,isStill=false){
    if(isStill){last=null;start=-100;return {distance:time*18,speed:1,boost:0,age:100,side,count};}
    if(last!==null&&time>=last){
      const dt=Math.min(.1,time-last);
      distance+=dt*18*(1+1.08*(envelope(last)+envelope(time))*.5);
    }
    last=time;const boost=envelope(time);
    return {distance,speed:1+1.08*boost,boost,age:time-start,side,count};
  }
  return {burst,update,reset(){last=null;start=-100;}};
}
