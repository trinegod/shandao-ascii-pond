// Art-directed masks live in normalized source-image coordinates, not screen pixels.
export const LOOP_SECONDS = 16;
export const HANZI = '山水道茶心静月风竹石云雨林泉清和天地光影流空春夏秋冬青松莲花宁悠谷香叶龙福悟禅金木火土安人日星海河旅觉缘真善';
export const ASCII = ' .,:;-=+!*iIl/\\()1{}txzYJLCo08#MW@';
export const FIGURE = [[.22,.035],[.36,.055],[.48,.012],[.66,.025],[.78,.085],[.80,.18],[.83,.27],[.78,.37],[.68,.45],[.64,.53],[.65,.61],[.79,.68],[1,.73],[1,1],[0,1],[0,.74],[.21,.67],[.35,.61],[.35,.52],[.29,.45],[.21,.36],[.17,.25],[.17,.15]];
export const clamp = (n,a=0,b=1)=>Math.max(a,Math.min(b,n));
export function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
export function ellipse(x,y,cx,cy,rx,ry){return 1-smooth(.65,1.15,Math.hypot((x-cx)/rx,(y-cy)/ry));}
// Stable, deliberately sparse relief. The supplied face is nearly black; these
// authored contours suggest its planes without sending moving flame into it.
const FACE_LINES=[
  [[.275,.277],[.315,.267],[.376,.277],[.425,.294]],
  [[.575,.294],[.624,.277],[.685,.267],[.725,.277]],
  [[.285,.358],[.32,.397],[.375,.418],[.408,.463],[.474,.497]],
  [[.715,.358],[.68,.397],[.625,.418],[.592,.463],[.526,.497]],
  [[.484,.333],[.471,.389],[.493,.401],[.522,.389]],
  [[.356,.489],[.392,.534],[.46,.552],[.54,.552],[.608,.534],[.644,.489]],
  [[.39,.557],[.4,.617],[.33,.663],[.23,.69]],
  [[.61,.557],[.6,.617],[.67,.663],[.77,.69]],
];
function lineDistance(x,y,line){
  let distance=2;
  for(let i=1;i<line.length;i++){
    const [ax,ay]=line[i-1],[bx,by]=line[i],vx=bx-ax,vy=by-ay;
    const t=clamp(((x-ax)*vx+(y-ay)*vy)/(vx*vx+vy*vy));
    distance=Math.min(distance,Math.hypot(x-ax-t*vx,y-ay-t*vy));
  }return distance;
}
export function fireRelief(x,y){
  const lines=Math.min(...FACE_LINES.map(line=>lineDistance(x,y,line)));
  const structure=Math.exp(-Math.pow(lines/.006,2))*.17+Math.exp(-Math.pow(lines/.022,2))*.045;
  const eyeL=Math.hypot((x-.38)/.057,(y-.31)/.022),eyeR=Math.hypot((x-.61)/.057,(y-.31)/.022);
  const eyes=Math.max(Math.exp(-Math.pow((eyeL-1)/.2,2)),Math.exp(-Math.pow((eyeR-1)/.2,2)))*.33;
  const cheek=Math.max(ellipse(x,y,.34,.38,.043,.056),ellipse(x,y,.66,.38,.043,.056))*.07;
  const mouthRadius=Math.hypot((x-.5)/.052,(y-.456)/.038);
  const mouth=Math.exp(-Math.pow((mouthRadius-1)/.11,2))*.085;
  return clamp(structure+eyes+cheek+mouth);
}
function polygonDistance(x,y,points){
  let inside=false,d=10;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [ax,ay]=points[j],[bx,by]=points[i],vx=bx-ax,vy=by-ay;
    const t=clamp(((x-ax)*vx+(y-ay)*vy)/(vx*vx+vy*vy));d=Math.min(d,Math.hypot(x-ax-t*vx,y-ay-t*vy));
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
  }return inside?-d:d;
}
export function maskAt(mode,x,y){
  if(mode==='fire'){
    const core=1-smooth(-.012,.025,polygonDistance(x,y,FIGURE));
    const eyes=Math.max(ellipse(x,y,.38,.31,.073,.045),ellipse(x,y,.61,.31,.073,.045));
    return [(1-core)*(1-smooth(.62,.78,y)),Math.max(core,eyes),fireRelief(x,y)*core];
  }
  const features=Math.max(ellipse(x,y,.39,.245,.16,.043),ellipse(x,y,.62,.32,.075,.065),ellipse(x,y,.61,.405,.12,.042),ellipse(x,y,.38,.81,.22,.16));
  const right=smooth(.49,.75,x)*(1-smooth(.88,.98,x));
  const crown=ellipse(x,y,.48,.13,.36,.15),jaw=ellipse(x,y,.65,.48,.19,.13);
  const edge=crown*.75+jaw*.85+ellipse(x,y,.30,.55,.24,.16)*.22;
  const dissolve=clamp(right+edge)*(1-features*.94);
  const lanes=clamp(Math.max(right,crown*.78,jaw*.9,ellipse(x,y,.325,.56,.035,.34)*.38));
  return [dissolve,features,lanes];
}
export function maskPixels(mode,w=256,h=512){
  const pixels=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const v=maskAt(mode,(x+.5)/w,(y+.5)/h),i=(y*w+x)*4;v.forEach((n,c)=>pixels[i+c]=Math.round(clamp(n)*255));pixels[i+3]=255;
  }return {pixels,w,h};
}
export function composition(mode,w,h){
  const ratio=mode==='fire'?.5:716/1280;
  const height=Math.min(h*.98,w/ratio),width=height*ratio;
  return {x:(w-width)/2,y:(h-height)/2,width,height};
}
export function phaseAt(seconds){return ((seconds%LOOP_SECONDS)+LOOP_SECONDS)%LOOP_SECONDS/LOOP_SECONDS*Math.PI*2;}
