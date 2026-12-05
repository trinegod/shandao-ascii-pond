export const vertex=`#version 300 es
layout(location=0) in vec2 position;out vec2 uv;void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
export const field=`#version 300 es
precision highp float;
uniform sampler2D picture;uniform sampler2D mask;
uniform vec2 viewport;uniform vec4 rect;uniform vec2 cell;uniform float phase;uniform float heat;uniform int mode;
in vec2 uv;out vec4 pixel;
const float TAU=6.28318530718;
float hash(float p){return fract(sin(p*127.1+311.7)*43758.5453);}
float h2(vec2 q){q=mod(q,32.);return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.)),f.x),f.y);}
float gray(vec2 p){return texture(picture,clamp(p,vec2(0.),vec2(1.))).r;}
float edgeWindow(vec2 p){return smoothstep(-.035,.02,p.x)*(1.-smoothstep(.98,1.035,p.x))*smoothstep(-.02,.02,p.y)*(1.-smoothstep(.98,1.02,p.y));}
void main(){
  vec2 screen=vec2(uv.x,1.-uv.y)*viewport,p=(screen-rect.xy)/rect.zw;
  vec3 masks=texture(mask,clamp(p,vec2(0.),vec2(1.))).rgb;
  float sourceWindow=edgeWindow(p),base=gray(p)*sourceWindow,light=base,stream=0.,motionWeight=0.;
  if(mode==0){
    // The procedural field continues beyond the portrait; its anatomical core
    // keeps the source's aspect ratio and never inherits flame displacement.
    float outside=max(max(-p.x,p.x-1.),0.);
    float aura=mix(masks.r,1.,smoothstep(0.,.18,outside));
    float screenEdge=pow(max(0.,sin(screen.x/viewport.x*3.14159265)),.25);
    float heightEdge=smoothstep(-.04,.035,p.y)*(1.-smoothstep(.87,1.12,p.y));
    float envelope=screenEdge*heightEdge;
    float sway=sin(p.y*9.+phase*2.)*.62+sin(p.y*19.+phase*3.)*.26;
    float shaft=p.x*28.+sway*2.3+sin(p.x*7.-phase)*.8;
    float tongues=pow(max(0.,.5+.5*sin(shaft)),3.2);
    float rising=.5+.5*sin(p.y*31.+phase*4.+sin(shaft)*1.8);
    float curl=sin(p.y*62.+phase*7.+p.x*19.+sway*2.);
    float lace=pow(.5+.5*sin(shaft*2.4+curl*1.8+p.y*27.+phase*3.),5.);
    vec2 flow=vec2(p.x*9.+sway*.7,p.y*6.+phase/TAU*32.);
    float bodyNoise=noise(flow)*.68+noise(flow*2.+vec2(3.,7.))*.32;
    float ribs=pow(smoothstep(.25,.82,bodyNoise),1.25)*(.32+.68*tongues);
    ribs=max(ribs,tongues*pow(rising,3.)*.55);
    float fine=lace*(.26+.74*rising);
    vec2 drift=vec2(.014*sway+.006*curl,.017*sin(p.y*25.+phase*4.))*(1.+heat*.9);
    float carried=gray(p+drift*aura)*sourceWindow;
    float flame=(carried*.22+base*.10+(.055+.94*ribs+.15*fine)*envelope)*(1.+heat*.55);
    flame*=.78+.24*curl;
    light=mix(base*1.18,flame,aura);
    // Authored relief remains stationary; its brightness and eye shape do not
    // pulse with the boost. This adds legibility without inventing moving pixels.
    light=max(light,masks.b*sourceWindow*1.4);
    float column=floor(p.x*83.),seed=hash(column);
    float sparkY=fract(seed-phase/TAU*(1.+floor(seed*3.)));
    float spark=exp(-pow((p.y-sparkY)/.009,2.))*step(.91,seed)*aura*envelope;
    light+=spark*(.30+heat*.35);stream=spark;motionWeight=aura;
  }else{
    if(any(lessThan(p,vec2(0.)))||any(greaterThan(p,vec2(1.)))){pixel=vec4(0.);return;}
    float col=floor(screen.x/(cell.x*1.55)),seed=hash(col+18.);
    float lane=masks.b*(.28+.72*step(.25,seed));
    // Two complementary advection phases cross-fade at their reset points.
    // There is always a descending sample, with no long wait for a single front.
    float a=fract(phase/TAU*(2.+floor(seed*2.))+seed),b=fract(a+.5);
    float wa=1.-abs(2.*a-1.),wb=1.-abs(2.*b-1.);
    float travel=.07+.10*seed;
    float carried=gray(p-vec2(.002*sin(p.y*31.+seed*7.)*a,a*travel))*wa;
    carried+=gray(p-vec2(.002*sin(p.y*31.+seed*7.)*b,b*travel))*wb;
    float drops=pow(.5+.5*sin(p.y*84.-phase*8.+seed*TAU),6.);
    float thread=.5+.5*sin(p.y*38.-phase*4.+seed*TAU);
    float removal=masks.r*(.13+.27*thread)*lane;
    light=base*(1.-removal)*1.13;
    stream=lane*(carried*(.38+.34*thread)+drops*max(carried*.65,.07));
    stream*=1.-masks.g*.94;motionWeight=masks.r;
    // The stronger trails must fade inside the reference boundary too; otherwise
    // their residual ink reveals a rectangular panel against the black page.
    float feather=smoothstep(0.,.045,p.x)*(1.-smoothstep(.955,1.,p.x))*smoothstep(0.,.045,p.y)*(1.-smoothstep(.965,1.,p.y));
    light*=feather;stream*=feather;
  }
  pixel=vec4(clamp(light,0.,1.),clamp(stream,0.,1.),motionWeight,1.);
}`;
export const glyph=`#version 300 es
precision highp float;
uniform sampler2D field;uniform sampler2D atlas;
uniform vec2 grid;uniform vec2 viewport;uniform vec2 cell;uniform float phase;uniform float reveal;uniform float heat;
uniform float asciiCount;uniform float totalCount;uniform int mode;uniform int cjk;
in vec2 uv;out vec4 pixel;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float letter(float index,vec2 local){
  vec2 a=vec2((index+clamp(local.x,.015,.985))/totalCount,clamp(local.y,.015,.985));
  return texture(atlas,a).a;
}
void main(){
  vec2 pos=vec2(uv.x,1.-uv.y),g=floor(pos*grid),local=fract(pos*grid);
  vec4 f=texture(field,vec2((g.x+.5)/grid.x,1.-(g.y+.5)/grid.y));
  float level=f.r;float selection=clamp(pow(level,.68),0.,.999);
  float index=floor(selection*asciiCount);
  if(mode==1&&cjk==1&&hash(g)>.965&&level>.18)index=asciiCount+floor(hash(g+9.)*(totalCount-asciiCount));
  float ink=letter(index,local)*smoothstep(.008,.032,level);
  float intensity=pow(level,.46)*(mode==0?2.15:2.28);
  vec3 color;
  if(mode==0){
    vec3 flame=mix(vec3(1.,.24,.035),vec3(1.,.70,.15),smoothstep(.10,.53,level));
    flame=mix(flame,vec3(1.,.88,.48),smoothstep(.54,.95,level)*.8);
    color=mix(vec3(.96,.81,.64),flame,f.b);
  }else color=mix(vec3(.27,.72,.42),vec3(.70,1.,.78),smoothstep(.12,.8,level));
  vec3 rgb=color*ink*intensity;
  if(mode==1){
    vec2 rainGrid=viewport/(cell*vec2(1.55,1.35)),rg=floor(pos*rainGrid),rl=fract(pos*rainGrid);
    vec4 rf=texture(field,vec2((rg.x+.5)/rainGrid.x,1.-(rg.y+.5)/rainGrid.y));
    float rainIndex=2.+floor(hash(rg+floor(phase/6.2831853*16.))*(asciiCount-2.));
    if(cjk==1&&hash(vec2(rg.x,rg.y+17.))>.22)rainIndex=asciiCount+floor(hash(rg+3.)*(totalCount-asciiCount));
    float rainInk=letter(rainIndex,rl);
    rgb=max(rgb,vec3(.38,1.,.59)*rainInk*pow(rf.g,.62)*2.05);
  }
  float enter=smoothstep(0.,1.,reveal*1.3-hash(g)*.18);
  pixel=vec4(rgb*enter,1.);
}`;
