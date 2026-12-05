import {splitPhaseMarkup} from './brand-marks.js';
import {forwardLeanMarkup} from './brand-direction-assets.js';
import {smooth} from './field.js';

export function brandFrame(time,still=false){
  if(still)return {top:1,bottom:1,seam:1,gleam:0,portrait:1,shine:0,sweep:1};
  return {top:smooth(.30,1.50,time),bottom:smooth(.30,1.50,time),seam:smooth(1.10,1.72,time),gleam:time<2.05||time>2.95?0:Math.pow(Math.sin((time-2.05)/.90*Math.PI),2),portrait:smooth(.35,1.65,time),shine:time<.90||time>2.45?0:Math.pow(Math.sin((time-.90)/1.55*Math.PI),2),sweep:smooth(.90,2.45,time)};
}
export function createBrand(element,mode){
  element.innerHTML=mode==='fire'?splitPhaseMarkup():forwardLeanMarkup();
  const top=element.querySelector('.split-top'),bottom=element.querySelector('.split-bottom'),seam=element.querySelector('.split-seam'),gleam=element.querySelector('.split-gleam'),gradient=element.querySelector('.split-shine-gradient'),sheens=element.querySelectorAll('.split-sheen');
  return {update(time,still,heat=0){
    const f=brandFrame(time,still);
    element.style.opacity=mode==='fire'?'1':String(f.portrait);
    if(mode==='fire'){
      top.setAttribute('transform',`translate(${-92*(1-f.top)} 0)`);top.style.opacity=String(f.top);
      bottom.setAttribute('transform',`translate(${92*(1-f.bottom)} 0)`);bottom.style.opacity=String(f.bottom);
      seam.style.opacity=String(f.seam);gleam.style.opacity=String(f.gleam);
      gradient.setAttribute('gradientTransform',`translate(${-125+850*f.sweep} 0)`);sheens.forEach(el=>el.style.opacity=String(f.shine));
      element.style.setProperty('--brand-heat',heat.toFixed(3));
    }
    element.dataset.assembly=still||time>=2.95?'complete':'assembling';
    element.dataset.gleam=f.gleam.toFixed(3);element.dataset.shine=f.shine.toFixed(3);
  }};
}
