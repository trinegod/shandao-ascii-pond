export const LOOP_SECONDS=12;
export function createResponse(){
  let started=-100,last=-100,count=0;
  return {tap(time,still=false){if(still||!Number.isFinite(time)||time-last<2.4)return false;started=last=time;count++;return true;},
    sample(time,still=false){const age=time-started;return {age,attention:!still&&age>=0&&age<3.2?Math.sin(Math.PI*Math.min(1,age/.55)/2)*Math.pow(Math.max(0,1-age/3.2),1.7):0,count};},
    reset(){started=-100;last=-100;}};
}
