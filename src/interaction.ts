import {clamp,type Pad} from './model.ts';
export interface Hover {x:number;y:number;born:number}
/** A bounded surface response; the central navigation island never moves. */
export function respondPads(pads:Pad[],hover:Hover|null,time:number):Pad[]{
 return pads.map(p=>{
  if(!hover||p.center)return {...p};
  const dx=p.x-hover.x,dy=p.y-hover.y,d=Math.hypot(dx,dy),radius=Math.max(p.rx,p.ry)*2.8;
  const proximity=clamp(1-d/radius,0,1);const fade=clamp(1-Math.max(0,time-hover.born-1)/2,0,1);const influence=proximity*proximity*fade;
  const wave=Math.sin(time*2.4+p.x*.013+p.y*.009);return {...p,x:p.x+(d?dx/d:0)*3*influence*wave,y:p.y+(d?dy/d:0)*2*influence*wave,angle:p.angle+.055*influence*wave};
 });
}
