import {smooth} from './motion.js';
export const JOURNEY_DURATION=12.4;
export const ORB_POSITION=[0,7.4,0];
// Tap ripples occupy independent slots until their own fade completes.
// A full pool ignores a new ripple instead of replacing an existing effect.
export const RIPPLE_CAPACITY=8;
export const RIPPLE_DURATION=5.2;
export function createRitual(){
 let start=-100,origin=[8,7],count=0,rippleCount=0;
 const ripples=Array.from({length:RIPPLE_CAPACITY},()=>({start:-100,origin:[0,0]}));
 return {
  trigger(t,point){
   const slot=ripples.find(r=>t-r.start>=RIPPLE_DURATION);
   if(slot){slot.start=t;slot.origin=[...point];rippleCount++;}
   const fresh=t-start>=JOURNEY_DURATION;
   if(fresh){start=t;origin=[...point];count++;}
   return {fresh,rippleAdded:Boolean(slot)};
  },
  read(t){const age=t-start,active=age>=0&&age<JOURNEY_DURATION;
   const orb=active?smooth((age-2)/2)*(1-smooth((age-6)/1.4)):0;
   const shrine=active?smooth((age-6.2)/1.3)*(1-smooth((age-9)/1.7)):0;
   return {start,origin,count,age,active,orb,shrine,rippleCount,
    ripples:ripples.map(r=>({start:r.start,origin:[...r.origin]})),
    activeRipples:ripples.filter(r=>t>=r.start&&t-r.start<RIPPLE_DURATION).length};
  }
 };
}
export function clampGround(x,z,max=30){const d=Math.hypot(x,z);if(d>max)return[x/d*max,z/d*max];return[x,z];}
export function seedFor(index){let n=(index+1)*16807%2147483647; n=(n*48271)%2147483647;return n/2147483647;}
export const rippleGLSL=`
uniform vec3 ripples[${RIPPLE_CAPACITY}];
vec4 rippleSample(vec2 p,float t){
 float glow=0.,height=0.;vec2 gradient=vec2(0.);
 for(int i=0;i<${RIPPLE_CAPACITY};i++){
  float age=t-ripples[i].z;if(age<0.||age>5.2)continue;
  vec2 delta=p-ripples[i].xy;float d=length(delta),q=d-age*6.;
  float envelope=smoothstep(0.,.18,age)*(1.-smoothstep(3.3,5.2,age));
  float fine=exp(-q*q/2.3)*envelope;
  glow+=fine*(.34+.66*pow(.5+.5*cos(q*5.),3.));
  // Broad geometric waves resolve on the existing mesh. Fine rings stay in light.
  float band=exp(-q*q/12.)*envelope,wave=sin(q*1.2);
  height+=wave*band*.012;
  gradient+=delta/max(d,.001)*(.012*band*(1.2*cos(q*1.2)-wave*q/6.));
 }
 float denominator=.018+abs(height);
 gradient*=.018*.018/(denominator*denominator);height=.018*height/denominator;
 float r=length(p),u=clamp((r-1.6)/2.2,0.,1.),calm=u*u*(3.-2.*u);
 gradient=gradient*calm+height*(6.*u*(1.-u)/2.2)*p/max(r,.001);
 return vec4(min(glow,1.6),height*calm,gradient);
}
float groundPulse(vec2 p,float t){return rippleSample(p,t).x;}
float rippleHeight(vec2 p,float t){return rippleSample(p,t).y;}
`;
export const ritualGLSL=`
uniform float journeyStart;uniform vec2 journeyOrigin;uniform vec3 orbPosition;
float chosen(vec3 base,float seed){return step(.985,seed)*step(length(base.xz-journeyOrigin),27.)*step(4.8,length(base.xz));}
float localAge(float t,float seed){return t-journeyStart-(fract(seed*97.31)*.65);}
vec3 flightPosition(vec3 base,float seed,float age){
 float s=fract(seed*97.31),side=step(.5,s)*2.-1.;float a=s*6.2831853+age*1.5;
 vec3 around=orbPosition+vec3(cos(a)*(1.12+s*.52),sin(a*.8)*.45,sin(a)*(1.12+s*.52));
 if(age<.65)return base;
 if(age<4.2){float u=smoothstep(.65,4.2,age);return mix(base,around,u)+vec3(sin(a)*1.8,sin(u*3.14159)*1.1,cos(a)*1.8)*sin(u*3.14159);}
 if(age<5.8)return around;
 vec3 arrival=vec3((s-.5)*1.4,1.0+s*.5,3.1);
 if(age<8.8){float u=smoothstep(5.8,8.8,age),v=1.-u;
  vec3 c1=vec3(side*4.5,7.,2.8),c2=vec3(side*4.6,1.5,3.8);
  return v*v*v*around+3.*v*v*u*c1+3.*v*u*u*c2+u*u*u*arrival;
 }
 float u=smoothstep(8.8,11.5,age);return mix(arrival,base,u)+vec3(0.,sin(u*3.14159)*1.1,0.);
}
float flightGlow(float age){return smoothstep(.5,1.1,age)*(1.-smoothstep(10.8,11.5,age));}
`;
