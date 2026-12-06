import {waterSurfaceGLSL} from './water-surface.js';
export const fieldVertex=`
uniform float time;uniform float resolution;varying float vFade;varying float vLight;varying float vWarm;
${waterSurfaceGLSL}
void main(){vec3 p=position;float a=tidePhase(time);float r=length(p.xz);
p.y=tideHeight(p.xz,a)+.035;
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
gl_PointSize=clamp(.073*resolution/max(1.,-mv.z),.85,11.);
float pool=smoothstep(.72,1.25,length(vec2(p.x/4.,(p.z-4.)/10.)));
float distanceFade=1.-smoothstep(18.,85.,-mv.z);
vFade=pool*smoothstep(3.2,6.3,r)*smoothstep(0.,4.,-mv.z)*distanceFade;
vLight=.48+.38*smoothstep(-.13,.19,p.y-.07);
vWarm=(exp(-length(p.xz-vec2(-2.2,1.05))*.55)+exp(-length(p.xz-vec2(2.2,1.05))*.55))*.28;
}`;
export const fieldFragment=`precision highp float;varying float vFade;varying float vLight;varying float vWarm;
void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float a=(1.-smoothstep(.42,1.,d))*vFade;float sphere=sqrt(max(0.,1.-d*d));vec3 ink=mix(vec3(.27,.48,.52),vec3(.82,.62,.32),vWarm);vec3 c=ink*(.4+sphere*.6)*vLight;
gl_FragColor=vec4(c,a*.57);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export const waterShader={name:'ShandaoWater',uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},time:{value:0},energy:{value:0}},
vertexShader:`uniform mat4 textureMatrix;uniform float time;varying vec4 vReflection;varying vec3 vWorld;
${waterSurfaceGLSL}
void main(){vec4 world=modelMatrix*vec4(position,1.);world.y=tideHeight(world.xz,tidePhase(time));vWorld=world.xyz;vReflection=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*world;}`,
fragmentShader:`precision highp float;uniform sampler2D tDiffuse;uniform float time;uniform float energy;varying vec4 vReflection;varying vec3 vWorld;
${waterSurfaceGLSL}
void main(){vec2 p=vWorld.xz;float a=tidePhase(time);float r=length(p);vec2 slope=tideSlope(p,a);
float fine=sin(p.x*2.7+p.y*3.4-a*5.)*.55+sin(p.y*6.3-p.x*1.7+a*7.)*.2;
float d1=length(p-vec2(-2.2,1.05)),d2=length(p-vec2(2.2,1.05));
float rings=sin(d1*7.-a*7.)*exp(-d1*.42)+sin(d2*7.-a*7.)*exp(-d2*.42);
vec2 uv=vReflection.xy/vReflection.w;
float distortion=.2+.8*smoothstep(1.7,8.,r);
uv+=(slope*vec2(.030,.012)+vec2(fine*.0018,rings*.0013))*distortion;
vec3 reflection=texture2D(tDiffuse,uv).rgb;
float farFade=1.-smoothstep(15.,80.,-p.y);vec3 base=mix(vec3(.0014,.0031,.005),vec3(.006,.022,.029),farFade);
vec3 n=normalize(vec3(-slope.x,1.,-slope.y));vec3 v=normalize(cameraPosition-vWorld);
float fresnel=.12+.30*pow(1.-max(0.,dot(n,v)),3.);
vec3 light=normalize(vec3(-.2,.8,.45));float spec=pow(max(0.,dot(n,normalize(light+v))),70.);
float lace=pow(max(0.,sin(p.y*3.1+p.x*.9+fine*.35-a*4.)),18.);
float sheen=(.010+.016*lace)*(1.-smoothstep(20.,65.,-p.y));
float amber=(exp(-d1*.7)+exp(-d2*.7))*(.025+pow(max(0.,rings*.5),12.)*.06);
vec3 c=base+reflection*(.55+fresnel*.18)*farFade+vec3(.10,.24,.27)*(sheen+spec*.08)+vec3(.44,.24,.065)*amber;
gl_FragColor=vec4(c,1.-smoothstep(22.,82.,length(cameraPosition-vWorld)));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`};
export const haloVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const haloFragment=`varying vec2 vUv;uniform vec3 ink;uniform float power;void main(){float d=length(vUv-.5)*2.;float a=pow(max(0.,1.-d),3.)*power;gl_FragColor=vec4(ink,a);}`;
