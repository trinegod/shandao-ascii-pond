import {cameraAt,CELL,PERIOD} from './geometry.js';
const schedule=[.65,3.4,6.2,9.1,12.1,15.2];
export const ARC_SPECS=[...schedule.map((at,i)=>({at,duration:1.25,side:i%4,seed:17+i*13,intro:false})),...[1.5,1.68,1.86,2.04].map((at,i)=>({at,duration:1.4,side:i,seed:99+i*11,intro:true}))];
export function arcState(spec,time,still=false){
 const clock=spec.intro?time:((time%PERIOD)+PERIOD)%PERIOD,age=clock-spec.at;
 if(still||age<0||age>=spec.duration||(!spec.intro&&time<6))return {energy:0,progress:0};
 const p=age/spec.duration,attack=Math.min(1,p/.16),release=Math.min(1,(1-p)/.65);
 return {energy:Math.max(0,attack*release)*(.88+.12*Math.sin(p*15)),progress:Math.min(1,p/.30)};
}
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
export function arcPath(spec){
 const root=Math.floor((cameraAt(spec.at).z-1.7)/CELL)*CELL;
 const starts=[[-1.47,-1.25,root+1.5],[1.47,1.25,root+1.5],[-1.25,-1.47,root+1.5],[1.25,1.47,root+1.5]];
 const ends=[[-1.47,3.8,root-.6],[3.8,1.47,root-.8],[2.8,-1.47,root-1.4],[-3.8,1.47,root-.6]];
 const start=starts[spec.side],end=ends[spec.side],points=[];
 for(let i=0;i<=18;i++){const t=i/18,j=Math.sin(Math.PI*t);points.push(start.map((a,k)=>a+(end[k]-a)*t+(hash(spec.seed+i*7+k*19)-.5)*.35*j));}
 const segments=[];for(let i=1;i<points.length;i++)segments.push({a:points[i-1],b:points[i],travel:i/18,strength:1});
 for(const at of [5,10,14]){let p=points[at];for(let j=1;j<=3;j++){const next=p.map((n,k)=>n+(hash(spec.seed+at*11+j*3+k)-.5)*.48);segments.push({a:p,b:next,travel:Math.min(1,at/18+j*.025),strength:.55-j*.09});p=next;}}
 return {start,segments};
}
