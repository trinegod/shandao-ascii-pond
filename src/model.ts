export const TAU = Math.PI * 2;
export const clamp = (v:number,a:number,b:number) => Math.max(a,Math.min(b,v));
export const angleDelta = (a:number,b:number) => Math.atan2(Math.sin(b-a),Math.cos(b-a));
export interface Fish { id:number; x:number; y:number; angle:number; length:number; speed:number; phase:number; kind:number; turn:number }
export interface Ripple { x:number; y:number; born:number; strength:number }
export interface Pad { x:number; y:number; rx:number; ry:number; angle:number; flower:boolean; center?:boolean }
export interface PondLayout { width:number; height:number; cell:number; line:number; pads:Pad[] }
export function layout(width:number,height:number):PondLayout {
 const compact=width<600, short=height<500;
 const rx=Math.min(compact?148:196,width*.46,short?height*.42:204),ry=Math.min(compact?148:184,height*.42);
 const pads:Pad[]=[{x:width/2,y:height/2,rx,ry,angle:-.32,flower:false,center:true}];
 const small=Math.min(width,height)*.09;
 [[.13,.16,1.0,true],[.22,.12,.6,false],[.88,.22,.9,true],[.94,.13,.55,false],[.09,.79,.8,false],[.86,.85,1.15,true],[.72,.92,.56,false],[.02,.63,.52,false]].forEach(([x,y,s,f])=>pads.push({x:Number(x)*width,y:Number(y)*height,rx:small*Number(s),ry:small*Number(s)*.82,angle:Number(x)*7,flower:Boolean(f)}));
 return {width,height,cell:compact?6.3:7.2,line:compact?9.6:10.8,pads};
}
function fishDimensions(id:number,width:number,height:number){
 const unit=clamp(Math.min(width,height)/650,.78,1.15);
 return {length:(230+(id*37%74))*unit,speed:(20+id%4*3)*unit};
}
export function createFish(width:number,height:number):Fish[] {
 const count=width<600?6:10;
 return Array.from({length:count},(_,i)=>({id:i,x:width*([.18,.78,.25,.86,.45,.65,.04,.96,.52,.15][i]),y:height*([.35,.62,.81,.34,.08,.93,.5,.74,.25,.98][i]),angle:[.7,3.65,-.5,2.2,1.4,4.7,-.4,4,.8,-1.5][i],...fishDimensions(i,width,height),phase:i*2.399,kind:i%4,turn:0}));
}
/** Preserve position and identity; derive size from the new viewport, never from
 * a sequence of prior scaling factors that can accumulate on resize. */
export function resizeFish(fish:Fish[],oldWidth:number,oldHeight:number,newWidth:number,newHeight:number){
 for(const f of fish){
  f.x*=newWidth/Math.max(1,oldWidth);f.y*=newHeight/Math.max(1,oldHeight);
  Object.assign(f,fishDimensions(f.id,newWidth,newHeight));
 }
}
export function stepFish(fish:Fish[],dt:number,time:number,width:number,height:number,target:Ripple|null) {
 dt=clamp(dt,0,.05);
 const headings=fish.map(f=>{
  let steer=Math.sin(time*.22+f.phase)*.32+Math.sin(time*.077+f.phase*2)*.2;
  const margin=f.length*.8;
  if(f.x < -margin || f.x > width+margin || f.y < -margin || f.y > height+margin) steer+=angleDelta(f.angle,Math.atan2(height/2-f.y,width/2-f.x))*1.3;
  if(target&&time-target.born<7){const dx=target.x-f.x,dy=target.y-f.y,d=Math.hypot(dx,dy);const reach=target.strength<1?Math.max(f.length*1.5,Math.min(width,height)*.5):Math.max(width,height)*.75;if(d<reach&&d>f.length*.5)steer+=angleDelta(f.angle,Math.atan2(dy,dx))*.65*target.strength;}
  for(const other of fish){if(other===f)continue;const dx=f.x-other.x,dy=f.y-other.y,d=Math.hypot(dx,dy);if(d>1&&d<f.length*.42)steer+=angleDelta(f.angle,Math.atan2(dy,dx))*(1-d/(f.length*.42))*.65;}
  return clamp(steer,-.68,.68);
 });
 fish.forEach((f,i)=>{f.turn+=(headings[i]-f.turn)*Math.min(1,dt*2);f.angle+=f.turn*dt;const speed=f.speed*(1+.08*Math.sin(time*.9+f.phase));f.x+=Math.cos(f.angle)*speed*dt;f.y+=Math.sin(f.angle)*speed*dt;});
}
export function spine(u:number,time:number,phase:number,turn=0){return Math.sin(time*3.8+phase-u*5.7)*.045*Math.pow(clamp(.52-u,0,1.35),1.55)-turn*.1*Math.pow(.5-u,2);}
export function bodyWidth(u:number){if(u<-.48||u>.5)return 0;const q=(u+.48)/.98;return .174*Math.pow(Math.sin(Math.PI*Math.pow(q,.64)),.65);}
export function inTriangle(x:number,y:number,a:number[],b:number[],c:number[]){const sign=(p:number[],q:number[],r:number[])=>(p[0]-r[0])*(q[1]-r[1])-(q[0]-r[0])*(p[1]-r[1]);const p=[x,y],d1=sign(p,a,b),d2=sign(p,b,c),d3=sign(p,c,a);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0));}
export function fishSample(u:number,v:number,time:number,fish:Pick<Fish,'phase'|'turn'|'kind'>):{glyph:string;color:number;alpha:number}|null {
 const bend=spine(u,time,fish.phase,fish.turn);v-=bend;
 const width=bodyWidth(u), av=Math.abs(v);
 // The tail widens from its joint and splits into two translucent lobes.
 if(u<-.46&&u>-.8){const q=(-u-.46)/.34;const span=.026+q*.205;const notch=q>.68?(q-.68)*.36:0;if(av<span&&av>notch){const line=Math.floor((v/span+1)*7);return {glyph:line%3===0?'|':v>0?'\\':'/',color:fish.kind===2?13:9,alpha:(.48+.3*(1-q))};}}
 // Paired pectoral fins articulate gently around fixed shoulder joints.
 const flap=.015*Math.sin(time*3.8+fish.phase);
 if(inTriangle(u,av,[.24,.11],[-.09,.14],[.035,.34+flap]))return {glyph:v>0?'/':'\\',color:fish.kind===2?13:9,alpha:.45};
 if(inTriangle(u,av,[-.2,.085],[-.4,.06],[-.32,.22]))return {glyph:v>0?'\\':'/',color:9,alpha:.36};
 if(width===0||av>width)return null;
 const edge=av/width;
 const spot=Math.sin(u*18+fish.phase*.42)+Math.cos(v*39+u*7)+Math.sin(u*31-v*24)*.45;
 let color=8;
 if(fish.kind===0||fish.kind===3){if(spot>.25||u>.28&&u<.43)color=fish.kind===0?10:12;if(fish.kind===3&&spot<-.8)color=15;}
 if(fish.kind===1){if(spot>.2)color=12;if(spot<-.65||u>.25&&v<0)color=15;}
 if(fish.kind===2)color=spot>1?13:12;
 if(edge>.8)color=color===8?9:color===15?9:11;
 const contour=Math.floor((u+.8)*34)+Math.floor(av*80);
 let glyph=edge>.88?':':edge>.65?'+':contour%7===0?'8':contour%3===0?'%':'@';
 if(u>.35&&u<.42&&edge>.56&&edge<.9){glyph='o';color=16;}
 if(av<.018&&u<.28&&u>-.25){glyph=u<-.12?'|':':';color=color===8?17:13;}
 return {glyph,color,alpha:edge>.94?.68:1};
}
export function padContains(p:Pad,x:number,y:number){const dx=x-p.x,dy=y-p.y,c=Math.cos(p.angle),s=Math.sin(p.angle),u=(dx*c+dy*s)/p.rx,v=(-dx*s+dy*c)/p.ry;return u*u+v*v<1;}
