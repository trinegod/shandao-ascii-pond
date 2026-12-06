export const fieldVertex=`
uniform float time;uniform float resolution;varying float vFade;varying float vLight;varying float vWarm;
void main(){vec3 p=position;float a=mod(time,32.)/32.*6.2831853;float r=length(p.xz);float quiet=smoothstep(3.6,8.,r);float behind=1.-smoothstep(-3.,5.,p.z);
float f=sin(p.x*.20+p.z*.11-a)*.95+sin(p.z*.24-p.x*.08+a*2.)*.65+sin(p.x*.45-p.z*.15-a*2.)*.27;
float hills=pow(max(0.,1.1+f),1.7)*1.5;
p.y=.13+quiet*(hills*(.16+.84*behind)+max(0.,-p.z-14.)*.37);
p.x+=quiet*sin(p.z*.16+a)*.34;p.z+=quiet*sin(p.x*.12-a)*.19;
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
gl_PointSize=clamp(.082*resolution/max(1.,-mv.z),1.,14.);
float pool=smoothstep(.72,1.25,length(vec2(p.x/4.,(p.z-4.)/10.)));vFade=pool*smoothstep(3.2,6.3,r)*smoothstep(0.,4.,-mv.z)*(1.-smoothstep(78.,110.,-mv.z));
vLight=.55+.45*smoothstep(-.5,2.,f);vWarm=exp(-length(p.xz-vec2(-2.35,1.05))*.14)*.3;
}`;
export const fieldFragment=`precision highp float;varying float vFade;varying float vLight;varying float vWarm;
void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float a=(1.-smoothstep(.6,1.,d))*vFade;float sphere=sqrt(max(0.,1.-d*d));vec3 ink=mix(vec3(.52,.72,.77),vec3(.92,.71,.39),vWarm);vec3 c=ink*(.45+sphere*.55)*vLight;
gl_FragColor=vec4(c,a*.87);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export const waterShader={name:'ShandaoWater',uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},time:{value:0},energy:{value:0}},
vertexShader:`uniform mat4 textureMatrix;varying vec4 vReflection;varying vec3 vWorld;void main(){vReflection=textureMatrix*vec4(position,1.);vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`precision highp float;uniform sampler2D tDiffuse;uniform float time;uniform float energy;varying vec4 vReflection;varying vec3 vWorld;
void main(){vec2 p=vWorld.xz;float r=length(p);float wave=sin(p.x*2.1+sin(p.y*.7-time*.36)*1.5+time*.48)*.5+sin(p.y*3.1-p.x*.8-time*.61)*.27;
float rings=sin(r*7.-time*1.6)*exp(-r*.24);vec2 uv=vReflection.xy/vReflection.w;uv+=vec2(wave*.0045,rings*.0018+wave*.001)*min(1.,r*.2);
vec3 reflection=texture2D(tDiffuse,uv).rgb;float horizon=exp(-max(0.,-p.y)*.055);vec3 base=mix(vec3(.0015,.0033,.006),vec3(.008,.025,.035),smoothstep(-32.,3.,p.y));
float glint=pow(max(0.,sin(p.x*3.+time*.23)*sin(p.y*9.-time*.58)),20.)*.012;float ripple=pow(max(0.,rings),18.)*.016;
vec3 c=base+reflection*.65*horizon+vec3(.16,.31,.31)*(glint+ripple)+vec3(.21,.15,.065)*pow(max(0.,rings),22.)*energy*.07;
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`};
export const haloVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const haloFragment=`varying vec2 vUv;uniform vec3 ink;uniform float power;void main(){float d=length(vUv-.5)*2.;float a=pow(max(0.,1.-d),3.)*power;gl_FragColor=vec4(ink,a);}`;
