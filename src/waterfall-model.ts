/** Authored world coordinates: y is up; z approaches the viewer. */
export type V3 = readonly [number, number, number];
export type Cascade = {top: V3; foot: V3; width: number; strands: number; speed: number};
export const cascades: readonly Cascade[] = [
  {top:[0.05,9.1,-2.65],foot:[-0.25,5.15,-1.25],width:2.85,strands:92,speed:1.25},
  {top:[-0.8,5.3,-1.15],foot:[-1.15,2.2,0.85],width:1.62,strands:52,speed:1.12},
  {top:[0.65,5.0,-.95],foot:[1.35,2.1,1.0],width:1.08,strands:38,speed:1.08},
  {top:[-0.65,2.6,0.95],foot:[-0.6,0.13,2.4],width:1.92,strands:62,speed:0.97},
  {top:[1.35,2.2,1.15],foot:[1.3,0.12,2.5],width:0.95,strands:35,speed:0.9},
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
  // Portrait crops the outer gorge, never the central fall or impact pool.
  const worldHeight=aspect<.8?15.2:14.3;
  const cellX=width<600?3.6:4.6,cellY=width<600?5.4:6.8;
  return {worldHeight,worldWidth:worldHeight*aspect,columns:Math.ceil(w/cellX),rows:Math.ceil(h/cellY),pixelRatio:Math.min(2,typeof devicePixelRatio==='number'?devicePixelRatio:1)};
}
