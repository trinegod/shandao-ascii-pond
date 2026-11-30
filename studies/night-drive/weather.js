import * as T from './vendor/three.module.js';
import {random} from './forms.js';
import {selectCloudRoot} from './foreground-cloud.js';

// Three advected cloud fields share one clock. Every layer stays continuous:
// no cloud sprites are teleported back to a screen edge.
export const cloudGLSL=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float n=0.;float a=.55;for(int i=0;i<4;i++){n+=noise(p)*a;p=mat2(.8,-.6,.6,.8)*p*2.03+17.1;a*=.48;}return n;}
float cloud(vec2 uv,float layer,float clock,float aspect,float steer){
  vec2 p=vec2((uv.x-.5)*aspect,uv.y);
  p.x+=steer*.011*(1.+layer);
  p=vec2(p.x*(2.2+layer*.8),p.y*(5.0+layer*1.5));
  p+=vec2(clock*(.020+layer*.013)*(layer==1.?-1.:1.),layer*19.7);
  float n=fbm(p+vec2(fbm(p*.58)*.65,0.));
  // A small coherent billow component reinforces cloud bodies, without an
  // extra cloud sheet or rapidly changing fine-grain character noise.
  n=mix(n,noise(p*1.32+vec2(n*.60,0.)),.12);
  float bands=.55+.45*sin(uv.y*12.+layer*2.1+n*1.4);
  return smoothstep(.36,.69,n)*bands;
}`;

// A single soft strike envelope per event, separated by 15–26 seconds.
// The first arrival is early enough to make the concept visible on first visit.
export function createWeather(){
  const rng=random(6241),segments=Array.from({length:64},()=>new T.Vector4());
  let next=6.5,start=-100,count=0,event=0,origin=.2,peak=.8,strength=0,interactive=false,manualCount=0;
  const impact=new T.Vector2(.2,.46),root=new T.Vector2(.2,.84);
  let guard=null,aspect=1,steer=0,rootDensity=0;
  const add=(a,b)=>{for(const [p,q] of guard?guard.route(a,b):[[a,b]])if(count<segments.length)segments[count++].set(p.x,p.y,q.x,q.y);};
  function strike(t,target=null){
    start=t;next=t+15+rng()*11;event++;count=0;interactive=!!target;
    origin=target?target.x:(event%2?.18:.82)+(rng()-.5)*.10;
    const end=target?target.y:.44+rng()*.06;
    const source=target?selectCloudRoot(t,target,aspect,steer,guard):null;
    const top=source?source.y:target?Math.min(1.04,Math.max(.84,end+.22)):.80+rng()*.10,points=[];
    let x=source?source.x:origin+(target?(rng()-.5)*.10:0);points.push(new T.Vector2(x,top));
    root.copy(points[0]);rootDensity=source?.density||0;
    for(let i=1;i<=12;i++){
      const v=i/12;x=target?origin+(points[0].x-origin)*(1-v)+Math.sin(v*Math.PI)*(rng()-.5)*.075:x+(rng()-.5)*.045;
      points.push(new T.Vector2(x,top-(top-end)*v));add(points[i-1],points[i]);
    }
    impact.copy(points[12]);
    for(const index of [3,6,9]){
      let p=points[index].clone(),direction=rng()>.5?1:-1;
      for(let j=0;j<4;j++){
        const q=p.clone().add(new T.Vector2(direction*(.018+rng()*.025),-(.013+rng()*.028)));
        q.x=Math.max(.005,Math.min(.995,q.x));q.y=Math.max(.005,q.y);add(p,q);p=q;
      }
    }
    peak=.72+rng()*.20;
  }
  function summon(t,x,y,isStill=false){
    if(isStill||!Number.isFinite(t)||!Number.isFinite(x)||!Number.isFinite(y)||(interactive&&t-start<1.25))return false;
    let target={x:Math.max(.005,Math.min(.995,x)),y:Math.max(.005,Math.min(.995,y))};
    if(guard)target=guard.outside(target);
    strike(t,target);manualCount++;return true;
  }
  function update(t,isStill){
    if(!isStill&&t>=next)strike(t);
    const age=t-start;
    strength=!isStill&&age>=0&&age<1.2?peak*Math.min(1,age/.10)*Math.exp(-age*3.7):0;
    return {strength,segments,count,event,origin,age,next,interactive,impact,manualCount,root,rootDensity};
  }
  return {update,summon,setMoonGuard(value){guard=value;},setCloudView(a,s){aspect=a;steer=s;}};
}
