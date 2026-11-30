import {cloudGLSL} from './weather.js';
import {rainGLSL} from './rain.js';
import {foregroundCloudGLSL} from './foreground-cloud.js';

// This field runs once per character cell, rather than recalculating cloud
// octaves and branched lightning at every display pixel.
export const atmosphereFragment=`precision highp float;
uniform sampler2D sceneMap;uniform sampler2D moonMap;uniform sampler2D depthMap;
uniform sampler2D surfaceMask;
uniform vec2 size;uniform vec2 grid;uniform vec3 moon;uniform vec4 tires;uniform vec2 impact;uniform vec2 boltRoot;uniform float interactive;
uniform float time;uniform float driveTime;uniform float boost;uniform float steer;uniform float turn;uniform float flash;uniform float strikeX;
uniform vec4 bolts[64];uniform int boltCount;varying vec2 vUv;
${cloudGLSL}
${foregroundCloudGLSL}
float segmentDistance(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float t=clamp(dot(p-a,d)/max(.00001,dot(d,d)),0.,1.);return length(p-a-d*t);}
vec3 boltLight(vec2 uv){
  vec3 light=vec3(0.);float aspect=size.x/size.y;
  if(flash>.001){
    float d=1.;vec2 q=uv*vec2(aspect,1.);
    for(int i=0;i<64;i++){if(i<boltCount)d=min(d,segmentDistance(q,bolts[i].xy*vec2(aspect,1.),bolts[i].zw*vec2(aspect,1.)));}
    float width=.60/grid.y;
    float core=1.-smoothstep(width*.2,width*1.4,d),aura=exp(-d/max(width*4.,.005));
    light+=vec3(.72,.86,1.)*flash*(core*3.2+aura*.06);

  }
  return light*smoothstep(moon.z+5.,moon.z+10.,length(uv*size-moon.xy));
}
${rainGLSL}
vec3 sky(vec2 uv){
  float aspect=size.x/size.y;vec2 p=(uv*size-moon.xy)/moon.z;float r=length(p);
  vec3 color=vec3(.001,.002,.005)+vec3(.014,.025,.044)*exp(-pow((uv.y-.57)*7.,2.));
  if(r<1.)color=texture2D(moonMap,p*.5+.5).rgb*1.04;
  else color+=vec3(.24,.35,.53)*exp(-max(0.,r-1.)*1.45)*.112;
  float star=hash(floor(uv*grid));
  if(uv.y>.64&&star>.9985&&r>1.25)color+=vec3(.18,.23,.31)*(.8+.08*sin(time*.2+star*200.));
  float localFlash=flash*exp(-pow((uv.x-strikeX)*aspect*3.2,2.)-pow((uv.y-.73)*4.,2.));
  vec2 lightDirection=normalize(vec2((moon.x/size.x-uv.x)*aspect,moon.y/size.y-uv.y)+vec2(.0001));
  for(int i=0;i<3;i++){
    float l=float(i),density=cloud(uv,l,time,aspect,steer);
    float upper=cloud(uv+vec2(lightDirection.x/aspect,lightDirection.y)*.012,l,time,aspect,steer);
    float mask=smoothstep(.56,.69,uv.y)*(1.-smoothstep(1.02,1.18,uv.y));
    if(i==2)mask*=1.-smoothstep(.80,1.,uv.y);
    float opacity=clamp(density*(i==0?.62:1.24)*mask,0.,.67);
    opacity*=mix(.40,1.,smoothstep(.75,1.55,r));
    float rim=clamp((density-upper)*8.+.38,0.,1.);
    float moonlight=.30+.70*exp(-r*.40);
    vec3 silver=mix(vec3(.020,.034,.061),vec3(.17,.235,.325),rim*moonlight);
    silver*=1.-smoothstep(.30,.80,density)*.12;
    silver*=1.-l*.10;
    silver+=vec3(.28,.36,.53)*localFlash*(.35+rim);
    color=mix(color,silver,opacity);
  }
  if(interactive<.5)color+=boltLight(uv);
  return color;
}
void main(){
  vec4 surface=texture2D(sceneMap,vUv);vec3 col=mix(sky(vUv),surface.rgb,surface.a);
  float depth=.1*650./(650.-texture2D(depthMap,vUv).r*649.9);
  col=rainAndMist(vUv,col,depth);
  // This closer bank crosses the distant sky and moon, but real scene depth
  // keeps it off the car. Partial lunar opacity preserves crater readability.
  float aspect=size.x/size.y,density=foregroundCloud(vUv,time,aspect,steer);
  vec2 moonDirection=normalize(vec2((moon.x/size.x-vUv.x)*aspect,moon.y/size.y-vUv.y)+vec2(.0001));
  float edgeCloud=foregroundCloud(vUv+vec2(moonDirection.x/aspect,moonDirection.y)*.015,time,aspect,steer);
  float rim=clamp(.32+(density-edgeCloud)*5.,0.,1.);
  float moonDistance=length((vUv*size-moon.xy)/moon.z);
  float opacity=density*.46*smoothstep(12.,30.,depth)*mix(.56,1.,smoothstep(.85,1.35,moonDistance));
  vec2 rootDistance=(vUv-boltRoot)*vec2(aspect,1.);
  float sourceGlow=flash*exp(-dot(rootDistance,rootDistance)/.016)*interactive;
  vec3 nearColor=mix(vec3(.022,.035,.058),vec3(.12,.18,.265),rim);
  nearColor+=vec3(.24,.35,.53)*sourceGlow*(.45+rim);
  col=mix(col,nearColor,opacity);
  if(interactive>.5){
    float headVeil=(1.-smoothstep(.02,.14,length(rootDistance)))*smoothstep(.18,.65,density);
    col+=boltLight(vUv)*(1.-headVeil*.88);
    vec2 p=(vUv-impact)*vec2(size.x/size.y,1.);
    col+=vec3(.10,.16,.24)*flash*exp(-dot(p,p)/.0012)*smoothstep(moon.z+5.,moon.z+10.,length(vUv*size-moon.xy));
  }
  vec2 selection=texture2D(surfaceMask,vUv).rg;
  gl_FragColor=vec4(col,max(selection.r,selection.g*.5));
}
`;
