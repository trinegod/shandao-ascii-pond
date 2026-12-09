// The entrance has its own monotonic age. Interaction energy never restarts it.
import {LASER_START,LASER_END,SETTLE_END,SWAP_AT,FLARE_START,FLARE_END,laserProgress} from './laser-model.js';
export const LOGO_WIDTH=2.10,LOGO_HEIGHT=LOGO_WIDTH/3,LOGO_Y=-1.64;
export const FOLD_START=.08,FOLD_END=.82,SLASH_START=LASER_START,SLASH_END=LASER_END;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function logoPose(age,energy=0,still=false){
 if(still)return {visible:true,fold:1,rotationX:0,cut:1,slash:-1,impact:0,x:0,y:0,rotationZ:0,stage:'rest'};
 const fold=smooth((age-FOLD_START)/(FOLD_END-FOLD_START));
 const cut=laserProgress(age);
 const after=Math.max(0,age-SETTLE_END);
 const impact=0;
 const rest=smooth((age-SETTLE_END)/.6);
 const pressure=Math.min(1,Math.max(0,energy));
 return {visible:age>=FOLD_START,fold,rotationX:-1.48*(1-fold),cut,
  slash:age>=SLASH_START&&age<SLASH_END?(age-SLASH_START)/(SLASH_END-SLASH_START):-1,
  impact,x:impact*.017+rest*(Math.sin(age*1.4)*.004+Math.sin(age*6.2)*pressure*.006),
  y:-.10*(1-fold)+rest*(Math.sin(age*1.9)*.006+pressure*.009),rotationZ:rest*Math.sin(age*1.2)*.002+impact*.006,
  stage:age<FOLD_START?'waiting':age<FOLD_END?'folding':age<SLASH_START?'assembled':age<SLASH_END?'laser':age<FLARE_END?'handoff':age<SETTLE_END?'extruding':'rest'};
}
export function logoBounds(w,h,frame){
 return {left:w*(.5-LOGO_WIDTH/2/frame.horizontal),right:w*(.5+LOGO_WIDTH/2/frame.horizontal),top:h*(.5-(LOGO_Y+LOGO_HEIGHT/2)/frame.vertical),bottom:h*(.5-(LOGO_Y-LOGO_HEIGHT/2)/frame.vertical)};
}
