import {splitPhaseMarkup,perspectiveMarkup} from './brand-marks.js';
import {smooth} from './field.js';

export function brandFrame(time,still=false){
  if(still)return {top:1,bottom:1,seam:1,gleam:0,portrait:1};
  return {top:smooth(.30,1.50,time),bottom:smooth(.52,1.82,time),seam:smooth(1.10,1.95,time),gleam:time<2.05||time>2.95?0:Math.pow(Math.sin((time-2.05)/.90*Math.PI),2),portrait:smooth(.35,1.65,time)};
}
export function createBrand(element,mode){
  element.innerHTML=mode==='fire'?splitPhaseMarkup():perspectiveMarkup();
  const top=element.querySelector('.split-top'),bottom=element.querySelector('.split-bottom'),seam=element.querySelector('.split-seam'),gleam=element.querySelector('.split-gleam');
  return {update(time,still,heat=0){
    const f=brandFrame(time,still);
    element.style.opacity=mode==='fire'?'1':String(f.portrait);
    if(mode==='fire'){
      top.setAttribute('transform',`translate(${-92*(1-f.top)} 0)`);top.style.opacity=String(f.top);
      bottom.setAttribute('transform',`translate(${92*(1-f.bottom)} 0)`);bottom.style.opacity=String(f.bottom);
      seam.style.opacity=String(f.seam);gleam.style.opacity=String(f.gleam);
      element.style.setProperty('--brand-heat',heat.toFixed(3));
    }
    element.dataset.assembly=still||time>=2.95?'complete':'assembling';
    element.dataset.gleam=f.gleam.toFixed(3);
  }};
}
