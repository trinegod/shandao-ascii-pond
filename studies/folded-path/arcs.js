import {cameraAt,PERIOD} from './geometry.js';

const schedule=[.45,1.55,2.75,3.9,5.1,6.3,7.45,8.65,9.8,10.95,12.1,13.25,14.4,15.5];
export const ARC_SPECS=[
 ...schedule.map((at,i)=>({at,duration:.95,side:i%4,depth:[2.2,4.5,7,3.1,9][i%5],seed:17+i*13,intro:false})),
 ...[1.5,1.68,1.86,2.04].map((at,i)=>({at,duration:1.4,side:i,depth:4,seed:99+i*11,intro:true}))
];

export function arcState(spec,time,still=false){
 const clock=spec.intro?time:((time%PERIOD)+PERIOD)%PERIOD,age=clock-spec.at;
 if(still||age<0||age>=spec.duration||(!spec.intro&&time<6))return {energy:0,progress:0};
 const p=age/spec.duration,attack=Math.min(1,p/.16),release=Math.min(1,(1-p)/.65);
 // Smooth attack/release, not repeated on/off flashing.
 const envelope=Math.max(0,attack*release);
 return {energy:envelope*envelope*(3-2*envelope),progress:Math.min(1,p/.30)};
}
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
export function branchingPath(start,end,seed,wallAxis=-1){
 const points=[];
 const constrain=p=>p.map((n,k)=>k<2&&wallAxis>=0?Math.max(-1.47,Math.min(1.47,n)):n);
 for(let i=0;i<=18;i++){
  const t=i/18,j=Math.sin(Math.PI*t);
  points.push(constrain(start.map((a,k)=>a+(end[k]-a)*t+(k===wallAxis?0:(hash(seed+i*7+k*19)-.5)*.36*j))));
 }
 const segments=[];
 for(let i=1;i<points.length;i++)segments.push({a:points[i-1],b:points[i],travel:i/18,strength:1});
 for(const at of [5,10,14]){let p=points[at];for(let j=1;j<=3;j++){
  const next=constrain(p.map((n,k)=>n+(k===wallAxis?0:(hash(seed+at*11+j*3+k)-.5)*.48)));
  segments.push({a:p,b:next,travel:Math.min(1,at/18+j*.025),strength:.55-j*.09});p=next;
 }}
 return {start,segments};
}
export function arcPath(spec){
 const z=cameraAt(spec.at).z-spec.depth;
 const starts=[[-1.46,-.9,z],[1.46,.8,z],[-.8,-1.46,z],[.85,1.46,z]];
 const ends=[[-1.46,1.35,z-2],[1.46,-1.3,z-2.7],[1.3,-1.46,z-2],[-1.35,1.46,z-3]];
 return branchingPath(starts[spec.side],ends[spec.side],spec.seed,spec.side<2?0:1);
}
// Rays meet the inner wall, or a near plane when looking down the corridor.
// Keeping the hit inside the wall prevents solid geometry hiding the response.
export function strikeDistance(origin,direction){
 let distance=3.2;
 for(let axis=0;axis<2;axis++)if(Math.abs(direction[axis])>.00001){
  const wall=direction[axis]>0?1.455:-1.455;
  const d=(wall-origin[axis])/direction[axis];
  if(d>.1)distance=Math.min(distance,d);
 }
 return Math.max(.25,distance);
}
