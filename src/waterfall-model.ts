/** Authored world coordinates: y is up; z approaches the viewer. */
export type V3 = readonly [number, number, number];
export type Cascade = {top: V3; foot: V3; width: number; strands: number; speed: number};
export const cascades: readonly Cascade[] = [
  // Broad curtain enters above the frame, then divides around the exposed shelf.
  {top:[-.6,11.6,-2.8],foot:[-.8,4.25,-.35],width:3.5,strands:112,speed:1.25},
  {top:[-1.8,4.4,-.2],foot:[-1.65,1.8,1.1],width:1.55,strands:54,speed:1.12},
  {top:[.55,4.1,-.05],foot:[.85,1.75,1.35],width:1.25,strands:44,speed:1.08},
  {top:[-.65,1.85,1.55],foot:[-.8,.1,2.75],width:2.6,strands:78,speed:.97},
  {top:[1.15,1.7,1.65],foot:[1.55,.1,2.8],width:.85,strands:32,speed:.9},
];
export function seedRandom(seed:number){let state=seed>>>0;return()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};}
export function streamPoint(c:Cascade,u:number,lane:number,phase:number):[number,number,number]{
  const t=Math.max(0,Math.min(1,u)),bend=t*t;
  return [c.top[0]+(c.foot[0]-c.top[0])*t+lane*c.width*(.82+.18*t)+Math.sin(t*9+phase)*.035*t,
    c.top[1]+(c.foot[1]-c.top[1])*t,
    c.top[2]+(c.foot[2]-c.top[2])*bend+Math.sin(lane*12+phase)*.06];
}
/** Same path as the sheet; advection accelerates toward the receiving ledge. */
export function dropPoint(c:Cascade,age:number,lane:number,phase:number){const t=Math.max(0,Math.min(1,age));return streamPoint(c,.14*t+.86*t*t,lane,phase);}
export function sprayPoint(origin:V3,age:number,angle:number,speed:number,lift:number):[number,number,number]{return [origin[0]+Math.cos(angle)*speed*age,origin[1]+lift*age-3.9*age*age,origin[2]+Math.sin(angle)*speed*age];}
export function sprayLifetime(lift:number){return (lift+Math.sqrt(lift*lift+4*3.9*.06))/(2*3.9);}
export function waterfallViewport(width:number,height:number){
  const w=Math.max(1,width),h=Math.max(1,height),aspect=w/h;
  // Preserve the lower ledges and pool. Cropping the upstream crest is intentional.
  const fov=aspect<.8?62:aspect<1.2?54:49;
  const cellX=width<600?3.2:4.4,cellY=width<600?4.8:6.6;
  return {aspect,fov,columns:Math.ceil(w/cellX),rows:Math.ceil(h/cellY),pixelRatio:Math.min(2,typeof devicePixelRatio==='number'?devicePixelRatio:1)};
}
