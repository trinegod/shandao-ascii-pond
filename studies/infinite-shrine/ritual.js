import {smooth} from './motion.js';
export const JOURNEY_DURATION=12.4;
export const ORB_POSITION=[0,7.4,0];
// A new tap always gets a fresh ground pulse. It never teleports an in-flight
// journey back to its origin. One bounded journey can run at a time.
export function createRitual(){
 let start=-100,pulseStart=-100,origin=[8,7],pulseOrigin=[8,7],count=0;
 return {
  trigger(t,point){pulseStart=t;pulseOrigin=[...point];const fresh=t-start>=JOURNEY_DURATION;if(fresh){start=t;origin=[...point];count++;}return fresh;},
  read(t){const age=t-start,active=age>=0&&age<JOURNEY_DURATION;
   const orb=active?smooth((age-2)/2)*(1-smooth((age-6)/1.4)):0;
   const shrine=active?smooth((age-6.2)/1.3)*(1-smooth((age-9)/1.7)):0;
   return {start,pulseStart,origin,pulseOrigin,count,age,active,orb,shrine};
  }
 };
}
export function clampGround(x,z,max=30){const d=Math.hypot(x,z);if(d>max)return[x/d*max,z/d*max];return[x,z];}
export function seedFor(index){let n=(index+1)*16807%2147483647; n=(n*48271)%2147483647;return n/2147483647;}
export const ritualGLSL=`
uniform float journeyStart;uniform float pulseStart;uniform vec2 journeyOrigin;uniform vec2 pulseOrigin;uniform vec3 orbPosition;
float groundPulse(vec2 p,float t){float age=t-pulseStart;float d=length(p-pulseOrigin);float ring=exp(-pow((d-age*8.)/1.7,2.));return ring*smoothstep(-.04,.12,age)*(1.-smoothstep(2.8,5.2,age));}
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
