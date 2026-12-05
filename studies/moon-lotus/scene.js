import * as T from './vendor/three.module.js';
import {moonTexture,createLotus,atlas,random} from './forms.js';

const canvas=document.querySelector('#scene'),mark=document.querySelector('#mark');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const isStill=()=>reduced.matches||new URLSearchParams(location.search).get('motion')==='still';
const config={time:0,frames:0,phase:'loading',ripples:0};
// Intentionally local diagnostics for this disposable study, never imported by the live site.
window.moonLotusStudy=config;
let renderer,raf=0,last=0,elapsed=0,disposed=false,failed=false,logoReady=false,logoImage,logoPoints=[];
const disposables=[],listeners=[],ripples=Array.from({length:5},()=>new T.Vector4(-10,-10,-100,0));
const keep=x=>(disposables.push(x),x);
function listen(target,event,fn){target.addEventListener(event,fn);listeners.push(()=>target.removeEventListener(event,fn));}
function fail(error){if(disposed)return;failed=true;cancelAnimationFrame(raf);canvas.hidden=true;document.querySelector('#fallback').hidden=false;document.body.dataset.state='fallback';console.error(error);}

const vertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fragment=`precision highp float;
uniform sampler2D moonMap;uniform sampler2D lotusMap;uniform sampler2D glyphMap;
uniform vec2 size;uniform vec2 grid;uniform vec3 moon;uniform vec4 lotus;
uniform float baseUV;uniform float time;uniform float reveal;uniform float glyphCount;uniform float horizon;
uniform vec4 ripples[5];varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float waves(vec2 p){return sin(p.x*.86+p.y*1.78-time*.63)*.36+sin(p.x*1.73-p.y*2.12+time*.47)*.19+sin(p.x*4.2+p.y*3.1-time*1.2)*.065+sin(p.x*7.4-p.y*5.6-time*.9)*.025;}
vec2 waveNormal(vec2 p){float e=.024,h=waves(p);return vec2(waves(p+vec2(e,0))-h,waves(p+vec2(0,e))-h)/e;}
vec3 scene(vec2 uv){
  vec2 pixel=uv*size,md=(pixel-moon.xy)/moon.z;float mr=length(md);
  float breathe=.96+.04*sin(time*.42);
  // The atmosphere has a glyph field of its own, separate from the crater relief.
  float aura=exp(-max(0.,mr-1.)*3.2)*.055*breathe*smoothstep(.97,1.08,mr);
  vec3 col=vec3(.28,.40,.46)*aura*.65;
  if(mr<1.){col=texture2D(moonMap,md*.5+.5).rgb;return col*reveal;}
  if(uv.y>horizon)return col*reveal;
  float d=(horizon-uv.y)/horizon;
  vec2 world=vec2((uv.x-.5)*size.x/size.y*13.,1.8/(d+.095));
  vec2 n=waveNormal(world);float h=waves(world);
  float ringLight=0.;
  for(int i=0;i<5;i++){
    float age=time-ripples[i].z;vec2 q=(uv-ripples[i].xy)*vec2(size.x/size.y,2.5);
    float dist=length(q),ring=sin(dist*95.-age*6.)*exp(-pow((dist-age*.12)/.09,2.))*exp(-age*.7);
    if(age>0.&&age<7.){n+=normalize(q+vec2(.00001))*ring*.28;ringLight+=abs(ring)*.09;}
  }
  float lotusGround=lotus.y+lotus.w*baseUV;
  vec2 lq=(uv-vec2(lotus.x+lotus.z*.5,lotusGround))*vec2(size.x/size.y,2.8);
  float ld=length(lq),lr=sin(ld*120.-time*1.7)*exp(-ld*9.)*.08;
  n+=normalize(lq+vec2(.0001))*lr;ringLight+=max(0.,lr)*.2;
  float waveLine=.5+.5*sin(world.y*14.+sin(world.x*.75-time*.24)*1.5+sin(world.x*2.1+time*.17)*.42-time*.9);
  float crest=pow(waveLine,15.);
  float water=.007+.065*crest*(.6+.4*noise(world*.4));
  col=vec3(.12,.25,.23)*water*(.35+.65*d);
  // One shared normal field breaks the moon's reflection, the flower and water highlights.
  float mx=moon.x/size.x,rad=moon.z/size.x;
  float drift=n.x*(.018+.02*d);
  float band=exp(-pow((uv.x-mx+drift)/(rad*(.40+.55*d)),2.));
  float glint=crest*(.38+.62*pow(clamp(.52+n.y*.5+n.x*.1,0.,1.),1.5));
  float reflectionFade=(.4+.6*pow(d,.4))*(1.-smoothstep(.87,1.2,d));
  vec2 moonReflect=vec2((uv.x-mx+drift)/(rad*2.)+.5,fract(.88-d*.74+n.y*.07));
  vec3 reflectedMoon=texture2D(moonMap,clamp(moonReflect,vec2(.01),vec2(.99))).rgb;
  col+=mix(vec3(.45,.58,.63),reflectedMoon,.6)*band*(.012+glint*.88)*reflectionFade;
  col+=vec3(.18,.34,.30)*ringLight;
  // Dim reflected petals only below the same projected water contact as the flower.
  float mirrorY=2.*lotusGround-uv.y;
  vec2 reflectedUV=(vec2(uv.x+n.x*.005,mirrorY+n.y*.006)-lotus.xy)/lotus.zw;
  if(uv.y<lotusGround&&reflectedUV.x>0.&&reflectedUV.x<1.&&reflectedUV.y>0.&&reflectedUV.y<1.){
    vec4 refl=texture2D(lotusMap,reflectedUV);float fade=exp(-(lotusGround-uv.y)*17.);
    col+=refl.rgb*refl.a*fade*(.15+.24*glint);
  }
  // Two submerged fish appear briefly, aligned with the same surface shimmer.
  for(int i=0;i<2;i++){
    float fi=float(i),cycle=time*.035+fi*.53,life=sin(fract(cycle)*3.14159);
    float visible=pow(max(0.,life),9.);
    vec2 center=vec2(.16+fract(cycle+fi*.19)*.68,.105+fi*.13+.018*sin(time*.3+fi));
    vec2 q=(uv-center)*vec2(size.x/size.y,1.);float a=.25+fi*2.7;
    q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
    float body=exp(-pow(q.x/.040,2.)-pow(q.y/.009,2.));
    float tail=exp(-pow((q.x+.049)/.014,2.)-pow((q.y+sin(time*2.+fi)*.005)/.014,2.));
    float scales=.7+.3*sin(q.x*1200.+q.y*600.);
    col+=mix(vec3(.28,.36,.30),vec3(.52,.39,.22),fi)*(body+tail*.35)*visible*scales*.15;
  }
  return col*reveal;
}
void main(){
  vec2 cell=floor(vUv*grid),uv=(cell+.5)/grid;
  vec3 color=scene(uv);
  vec2 local=(uv-lotus.xy)/lotus.zw;
  if(local.x>0.&&local.x<1.&&local.y>0.&&local.y<1.){
    vec4 flower=texture2D(lotusMap,local);
    color=mix(color,flower.rgb*reveal,flower.a);
  }
  float light=max(color.r,max(color.g,color.b));
  float luminance=dot(color,vec3(.2126,.7152,.0722));
  float material=clamp(pow(luminance,.62),0.,.999);
  float density=material*.86+.04;
  // Stable cell variation; change is driven by moving light and geometry, not random frames.
  float index=floor(clamp(density+(hash(cell)-.5)*.065,0.,.999)*glyphCount);
  if(light<.006)index=0.;
  vec2 f=fract(vUv*grid),texel=vec2(.5/(glyphCount*24.),.5/36.);
  vec2 at=vec2((index+f.x)/glyphCount,f.y);
  at=clamp(at,vec2(index/glyphCount,0.)+texel,vec2((index+1.)/glyphCount,1.)-texel);
  float ink=texture2D(glyphMap,at).a;
  vec2 md=(vUv*size-moon.xy)/moon.z;
  float halo=exp(-pow(max(0.,length(md)-.86)*2.8,1.3))*.0028*reveal;
  vec3 ambient=vec3(.0007,.0017,.0018)+vec3(.42,.61,.72)*halo;
  // No source image or solid geometry is composited: every surface is atlas ink.
  vec3 finalColor=ambient+pow(max(color,vec3(0.)),vec3(.76))*1.36*ink;
  gl_FragColor=vec4(finalColor,1.);
}`;

async function prepareLogo(){
  const img=new Image();img.src=window.__STUDY_ASSETS__?.logo||'./assets/shandao.svg';await img.decode();if(disposed)return;logoImage=img;
  const c=document.createElement('canvas');c.width=200;c.height=106;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,200,106);
  const pixels=ctx.getImageData(0,0,200,106).data,rng=random(19);
  for(let y=0;y<106;y+=4)for(let x=0;x<200;x+=3)if(pixels[(y*200+x)*4+3]>90){const phase=rng()*Math.PI*2;logoPoints.push({x:x/200,y:y/106,dx:Math.cos(phase)*(.2+rng()*.6),dy:Math.sin(phase)*(.25+rng()*.5),delay:rng()*.65,char:'<>+*:;x/o'[Math.floor(rng()*9)]});}
  logoReady=true;
}
function drawLogo(t){
  if(!logoReady)return;
  const rect=mark.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);
  if(mark.width!==Math.round(rect.width*dpr)||mark.height!==Math.round(rect.height*dpr)){mark.width=Math.round(rect.width*dpr);mark.height=Math.round(rect.height*dpr);}
  const ctx=mark.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,rect.width,rect.height);
  ctx.font='700 3.7px "Space Mono"';ctx.textAlign='center';ctx.textBaseline='middle';
  const settle=isStill()?1:Math.max(0,Math.min(1,(t-2.1)/1.15));
  for(const p of logoPoints){const a=isStill()?1:Math.max(0,Math.min(1,(t-p.delay)/2.5)),ease=1-(1-a)**3;
    ctx.fillStyle=`rgba(203,212,192,${a*.92*(1-settle)})`;ctx.fillText(p.char,(p.x+p.dx*(1-ease))*rect.width,(p.y+p.dy*(1-ease))*rect.height);
  }
  ctx.globalAlpha=settle*.85;ctx.drawImage(logoImage,0,0,rect.width,rect.height);ctx.globalAlpha=1;
  mark.dataset.settle=settle.toFixed(3);
}

async function start(){
  await document.fonts.load('700 16px "Space Mono"');if(disposed)return;
  await prepareLogo();if(disposed)return;
  renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true});
  renderer.outputColorSpace=T.LinearSRGBColorSpace;renderer.setClearColor(0x000000,0);
  renderer.debug.onShaderError=(gl,program,vs,fs)=>{fail(new Error(gl.getShaderInfoLog(fs)||'Shader failed'));};
  const moonMap=keep(moonTexture()),glyphs=atlas();keep(glyphs.texture);
  const flower=createLotus();flower.scene.traverse(o=>{if(o.geometry)keep(o.geometry);if(o.material)keep(o.material);});
  const shadowTarget=keep(new T.WebGLRenderTarget(768,768,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true}));
  shadowTarget.depthTexture=keep(new T.DepthTexture(768,768,T.UnsignedIntType));
  const shadowCamera=new T.OrthographicCamera(-2.5,2.5,2.5,-2.5,.1,20);shadowCamera.position.set(3.8,5.2,3.8);shadowCamera.lookAt(0,.6,0);shadowCamera.updateMatrixWorld();
  const shadowMatrix=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(shadowCamera.projectionMatrix).multiply(shadowCamera.matrixWorldInverse);
  flower.shadowUniforms.shadeMap.value=shadowTarget.depthTexture;flower.shadowUniforms.shadeMatrix.value.copy(shadowMatrix);
  const shadowMaterial=keep(new T.MeshDepthMaterial({side:T.DoubleSide}));
  const target=keep(new T.WebGLRenderTarget(512,512,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:true}));
  const uniforms={moonMap:{value:moonMap},lotusMap:{value:target.texture},glyphMap:{value:glyphs.texture},size:{value:new T.Vector2()},grid:{value:new T.Vector2()},moon:{value:new T.Vector3()},lotus:{value:new T.Vector4()},baseUV:{value:flower.baseUV},time:{value:0},reveal:{value:0},glyphCount:{value:glyphs.count},horizon:{value:.49},ripples:{value:ripples}};
  const material=keep(new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,depthTest:false,depthWrite:false}));
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);scene.add(new T.Mesh(keep(new T.PlaneGeometry(2,2)),material));
  let frames=[],lastPaint=0,logoFinished=false;
  function draw(){
    if(failed||disposed)return;
    const t=isStill()?18:elapsed;uniforms.time.value=t;uniforms.reveal.value=isStill()?1:Math.min(1,elapsed/1.7);
    flower.animate(isStill()?0:t);
    const layout=config.layout,driftX=isStill()?0:Math.sin(t*.13)*layout.lotusSize*.009,driftY=isStill()?0:Math.sin(t*.42)*layout.lotusSize*.005;
    uniforms.lotus.value.x=(layout.lotusX+driftX-layout.lotusSize*.5)/layout.width;
    uniforms.lotus.value.y=(layout.lotusY+driftY-layout.lotusSize*.5)/layout.height;
    flower.scene.overrideMaterial=shadowMaterial;renderer.setRenderTarget(shadowTarget);renderer.clear();renderer.render(flower.scene,shadowCamera);flower.scene.overrideMaterial=null;
    renderer.setRenderTarget(target);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(flower.scene,flower.cam);
    renderer.setRenderTarget(null);renderer.render(scene,camera);
    if(!logoFinished||isStill()){drawLogo(t);if(t>3.4&&logoReady)logoFinished=true;}
    config.time=t;config.frames++;config.phase=isStill()?'still':elapsed<3.2?'assembling':'living';
    canvas.dataset.ready='true';canvas.dataset.phase=config.phase;canvas.dataset.elapsed=t.toFixed(3);canvas.dataset.frames=String(config.frames);canvas.dataset.ripples=String(config.ripples);document.body.dataset.state='ready';
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight,portrait=w/h<.85;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);
    const cell=portrait?5.1:6.5,line=portrait?8.1:10.2;
    uniforms.size.value.set(w,h);uniforms.grid.value.set(Math.floor(w/cell),Math.floor(h/line));
    uniforms.horizon.value=portrait?.48:.49;
    const identity=document.querySelector('.identity').getBoundingClientRect();
    const waterTop=h*(1-uniforms.horizon.value),moonBottomLimit=waterTop-h*.015;
    let radius=portrait?Math.min(w*.355,h*.21):Math.min(h*.225,w*.175);
    let moonX,moonY;
    if(portrait){
      radius=Math.min(radius,Math.max(24,(moonBottomLimit-identity.bottom-16)/2));
      const moonTop=Math.max(identity.bottom+16,h*.31-radius);
      moonX=w*.57;moonY=h-moonTop-radius;
    }else{
      moonX=Math.min(w-radius-20,Math.max(w*.66,identity.right+20+radius));moonY=h*.725;
    }
    uniforms.moon.value.set(moonX,moonY,radius);
    const lotusSize=portrait?Math.min(w*.98,h*.63):Math.min(h*.57,w*.48),lotusX=w*(portrait?.47:.43),lotusY=h*(portrait?.285:.30);
    uniforms.lotus.value.set((lotusX-lotusSize*.5)/w,(lotusY-lotusSize*.5)/h,lotusSize/w,lotusSize/h);
    config.layout={width:w,height:h,portrait,moon:{x:moonX,y:h-moonY,radius},lotusSize,lotusX,lotusY,grid:[uniforms.grid.value.x,uniforms.grid.value.y],baseUV:flower.baseUV};
    logoFinished=false;draw();
  }
  function tick(now){
    raf=0;if(disposed||failed||document.hidden)return;
    if(last){const delta=Math.min((now-last)/1000,.08);if(!isStill())elapsed+=delta;}last=now;
    // Cap the ambient scene at 30 fps; the glyph grid needs no 120 Hz redraw.
    if(now-lastPaint>=32||isStill()){if(lastPaint)frames.push(now-lastPaint);lastPaint=now;if(frames.length>180)frames.shift();draw();}
    if(!isStill())raf=requestAnimationFrame(tick);
  }
  function resume(){cancelAnimationFrame(raf);last=0;lastPaint=0;if(!document.hidden&&!disposed&&!failed)raf=requestAnimationFrame(tick);}
  let lastRipple=-10;
  function ripple(event){
    if(isStill())return;const rect=canvas.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width,y=1-(event.clientY-rect.top)/rect.height;
    if(y>uniforms.horizon.value||elapsed-lastRipple<.18)return;
    const r=ripples[config.ripples%ripples.length];r.set(x,y,elapsed,1);config.ripples++;lastRipple=elapsed;
  }
  listen(canvas,'pointerdown',ripple);
  listen(canvas,'pointermove',e=>{if(e.pointerType==='mouse'&&elapsed-lastRipple>.7)ripple(e);});
  listen(document,'visibilitychange',resume);listen(reduced,'change',()=>{logoFinished=false;resume();});
  listen(canvas,'webglcontextlost',e=>{e.preventDefault();fail(new Error('Graphics context lost. Reload the study to resume.'));});
  const observer=new ResizeObserver(resize);observer.observe(canvas);listeners.push(()=>observer.disconnect());
  config.replay=()=>{elapsed=0;logoFinished=false;resume();};
  config.stats=()=>({phase:config.phase,elapsed:config.time,frames:config.frames,meanFrameMs:frames.reduce((a,b)=>a+b,0)/Math.max(1,frames.length),layout:config.layout,reduced:isStill(),hidden:document.hidden,ripples:config.ripples,rendererCalls:renderer.info.render.calls});
  config.setStill=time=>{cancelAnimationFrame(raf);elapsed=time;draw();};
  config.resume=resume;
  resize();resume();
}

listen(window,'pagehide',event=>{if(event.persisted)return;disposed=true;cancelAnimationFrame(raf);listeners.splice(0).forEach(fn=>fn());disposables.forEach(x=>x.dispose());renderer?.dispose();});
listen(window,'pageshow',event=>{if(event.persisted)config.resume?.();});
start().catch(fail);
