export const vertex=`#version 300 es
layout(location=0) in vec2 position;out vec2 uv;void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
export const field=`#version 300 es
precision highp float;
uniform sampler2D picture;uniform sampler2D mask;
uniform vec2 viewport;uniform vec4 rect;uniform vec2 cell;uniform float phase;uniform float heat;uniform int mode;
in vec2 uv;out vec4 pixel;
float hash(float p){return fract(sin(p*127.1+311.7)*43758.5453);}
float gray(vec2 p){return texture(picture,clamp(p,vec2(0.),vec2(1.))).r;}
void main(){
  vec2 screen=vec2(uv.x,1.-uv.y)*viewport,p=(screen-rect.xy)/rect.zw;
  if(any(lessThan(p,vec2(0.)))||any(greaterThan(p,vec2(1.)))){pixel=vec4(0.);return;}
  vec3 masks=texture(mask,p).rgb;float base=gray(p),light=base,stream=0.,motionWeight=0.;
  if(mode==0){
    float aura=masks.r;
    // All frequencies are integer multiples of phase: the whole choreography closes at 16 seconds.
    float broad=sin(p.y*32.+phase*3.+sin(p.x*13.-phase)*1.8);
    float curl=sin(p.y*67.+phase*5.+sin(p.x*28.+phase*2.)*2.6);
    float filaments=pow(.5+.5*sin(p.y*98.+phase*7.+p.x*47.+curl),3.);
    vec2 drift=vec2(.014*sin(p.y*24.+phase*3.)+.009*curl,.025*broad)*(1.+heat*1.2);
    float carried=gray(p+drift*aura);
    float flame=(carried*.62+base*.38)*(.72+.36*broad+.28*filaments)*(1.+heat*.75);
    flame+=heat*pow(.5+.5*curl,5.)*.22*sqrt(base);
    light=mix(base,flame,aura);motionWeight=aura;
    float column=floor(p.x*61.);float seed=hash(column);
    float sparkY=fract(seed-phase/6.28318530718*(1.+floor(seed*3.)));
    float spark=exp(-pow((p.y-sparkY)/.013,2.))*step(.89,seed)*aura;
    light+=spark*(.44+heat*.5);stream=spark;
  }else{
    float col=floor(screen.x/(cell.x*1.85)),seed=hash(col+18.);
    float lane=step(.34,seed)*masks.b;
    float front=fract(phase/6.28318530718*(1.+floor(seed*2.))+seed)*1.55-.18;
    float behind=front-p.y;
    float trail=exp(-max(0.,behind)*11.)*smoothstep(-.015,.018,behind)*(1.-smoothstep(1.0,1.36,front));
    float weave=.5+.5*sin(p.y*105.-phase*8.+seed*6.2831853);
    float removal=masks.r*lane*(.15+.52*trail)*(.5+.5*weave);
    light=base*(1.-removal);
    float carried=gray(p-vec2(0.,clamp(behind*.28,0.,.105)));
    stream=lane*(.025+.975*trail)*max(carried*.90,.025)*(.50+.50*weave);
    // The eye, nose, mouth and hand retain their original tonal structure.
    stream*=1.-masks.g*.88;motionWeight=masks.r;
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
  float level=f.r;float selection=clamp(pow(level,.63),0.,.999);
  float index=floor(selection*asciiCount);
  // Change character density with the moving field; never scramble anchored anatomy.
  if(mode==1&&cjk==1&&hash(g)>.94&&level>.18)index=asciiCount+floor(hash(g+9.)*(totalCount-asciiCount));
  float ink=letter(index,local)*smoothstep(.016,.045,level);
  float intensity=pow(level,.55)*(mode==0?1.65:1.78);
  vec3 color=mode==0?mix(vec3(.94,.93,.88),vec3(1.,.77,.53),f.b*(.30+heat*.38)):vec3(.70,.88,.84);
  vec3 rgb=color*ink*intensity;
  if(mode==1){
    vec2 rainGrid=viewport/(cell*vec2(1.85,1.5)),rg=floor(pos*rainGrid),rl=fract(pos*rainGrid);
    vec4 rf=texture(field,vec2((rg.x+.5)/rainGrid.x,1.-(rg.y+.5)/rainGrid.y));
    float rainIndex=2.+floor(hash(rg+floor(phase/6.2831853*16.))*(asciiCount-2.));
    if(cjk==1&&hash(vec2(rg.x,rg.y+17.))>.26)rainIndex=asciiCount+floor(hash(rg+3.)*(totalCount-asciiCount));
    float rainInk=letter(rainIndex,rl);
    rgb=max(rgb,vec3(.67,.95,.86)*rainInk*pow(rf.g,.7)*1.24);
  }
  float enter=smoothstep(0.,1.,reveal*1.3-hash(g)*.18);
  pixel=vec4(rgb*enter,1.);
}`;
