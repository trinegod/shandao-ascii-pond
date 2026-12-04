import * as T from './vendor/three.module.js';
import {createSkeleton} from './skeleton.js';
import {createRose} from './rose.js';
import {createEnvironment} from './environment.js';
import {createTapGesture} from './tap-gesture.js';
import {createResponse} from './motion.js';

const canvas=document.querySelector('#scene'),fallback=document.querySelector('#fallback'),status=document.querySelector('#response');
const media=matchMedia('(prefers-reduced-motion: reduce)'),still=()=>media.matches||new URLSearchParams(location.search).get('motion')==='still';
const listeners=[],resources=new Set(),keep=r=>(resources.add(r),r);
let renderer,raf=0,disposed=false,failed=false,time=0,last=0,paint=0,frames=0;
const response=createResponse(),gesture=createTapGesture();
function listen(el,type,fn){el.addEventListener(type,fn);listeners.push(()=>el.removeEventListener(type,fn));}
function fail(error){failed=true;cancelAnimationFrame(raf);canvas.hidden=true;fallback.hidden=false;document.body.dataset.state='fallback';console.error(error);}
function atlas(){
  const chars=' .,:;~-=+!il()/?tfxczvnuYJCLQ0ohakbdpqwm*#MW&8%B@$',c=document.createElement('canvas');c.width=chars.length*24;c.height=36;
  const ctx=c.getContext('2d');ctx.font='700 30px "Space Mono"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';[...chars].forEach((s,i)=>ctx.fillText(s,i*24+12,17));
  const texture=keep(new T.CanvasTexture(c));texture.generateMipmaps=false;texture.minFilter=texture.magFilter=T.LinearFilter;texture.colorSpace=T.NoColorSpace;return{texture,count:chars.length};
}
const vertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fragment=`precision highp float;uniform sampler2D source;uniform sampler2D atlas;uniform vec2 grid;uniform float count;uniform float reveal;varying vec2 vUv;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){
    vec2 cell=floor(vUv*grid),uv=(cell+.5)/grid;vec3 col=texture2D(source,uv).rgb;
    float l=dot(col,vec3(.2126,.7152,.0722)),peak=max(col.r,max(col.g,col.b));
    float density=clamp(pow(l,.58)*.90,0.,.999);float index=floor(density*count);if(peak<.009)index=0.;
    vec2 local=fract(vUv*grid),at=vec2((index+local.x)/count,local.y),pad=vec2(.5/(count*24.),.5/36.);
    at=clamp(at,vec2(index/count,0.)+pad,vec2((index+1.)/count,1.)-pad);float ink=texture2D(atlas,at).a;
    vec3 color=pow(max(col,vec3(0.)),vec3(.75))*1.6; color=color/(1.+color*.13);
    float enter=smoothstep(0.,1.,reveal*1.35-hash(cell)*.15);
    gl_FragColor=vec4(vec3(.0015,.0013,.003)+color*ink*enter,1.);
  }`;

async function start(){
  await document.fonts.load('700 16px "Space Mono"');if(disposed)return;
  renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'low-power'});renderer.outputColorSpace=T.LinearSRGBColorSpace;renderer.setClearColor(0x000000,1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
  renderer.debug.onShaderError=(gl,program,vs,fs)=>fail(new Error(gl.getShaderInfoLog(fs)||'Shader failed'));
  const world=new T.Scene();world.fog=new T.FogExp2(0x030208,.055);
  const skeleton=keep(createSkeleton());skeleton.group.position.set(-.70,0,.08);skeleton.group.rotation.y=.24;world.add(skeleton.group);
  const rose=keep(createRose());rose.group.position.set(.68,0,.03);world.add(rose.group);
  const environment=keep(createEnvironment(world));
  const camera=new T.OrthographicCamera(-3,3,2.5,-2.5,.1,40);camera.position.set(3,4.65,8);camera.lookAt(0,1.45,0);
  const target=keep(new T.WebGLRenderTarget(300,300,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true}));
  const glyph=atlas(),uniforms={source:{value:target.texture},atlas:{value:glyph.texture},grid:{value:new T.Vector2()},count:{value:glyph.count},reveal:{value:0}};
  const post=new T.Scene(),quad=keep(new T.PlaneGeometry(2,2)),mat=keep(new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,depthTest:false,depthWrite:false}));post.add(new T.Mesh(quad,mat));const postCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const subjectBox=new T.Box3();
  function bounds(group){subjectBox.setFromObject(group);let x0=1,y0=1,x1=0,y1=0;for(const x of [subjectBox.min.x,subjectBox.max.x])for(const y of [subjectBox.min.y,subjectBox.max.y])for(const z of [subjectBox.min.z,subjectBox.max.z]){const p=new T.Vector3(x,y,z).project(camera);x0=Math.min(x0,(p.x+1)/2);x1=Math.max(x1,(p.x+1)/2);y0=Math.min(y0,(1-p.y)/2);y1=Math.max(y1,(1-p.y)/2);}return{left:x0,right:x1,top:y0,bottom:y1};}
  function draw(){
    if(failed||disposed)return;
    const frozen=still(),t=frozen?0:time,state=response.sample(t,frozen);
    skeleton.update(t,state.attention,frozen);rose.update(t,state.attention,frozen);environment.update(t,state.attention,state.age);
    uniforms.reveal.value=frozen?1:Math.min(1,t/1.4);
    renderer.setRenderTarget(target);renderer.clear();renderer.render(world,camera);const calls=renderer.info.render.calls;
    renderer.setRenderTarget(null);renderer.clear();renderer.render(post,postCam);frames++;
    Object.assign(canvas.dataset,{ready:'true',version:'black-rose-v1',frames:String(frames),elapsed:t.toFixed(3),phase:frozen?'still':t<1.6?'assembling':'living',attention:state.attention.toFixed(3),taps:String(state.count),drawCalls:String(calls+1)});
    if(frames%15===0||frames<4){canvas.dataset.skeletonBounds=JSON.stringify(bounds(skeleton.group));canvas.dataset.roseBounds=JSON.stringify(bounds(rose.group));}
    canvas.setAttribute('aria-disabled',String(frozen));document.body.dataset.state='ready';
  }
  function resize(){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight),aspect=w/h,height=Math.max(4.35,3.65/aspect);
    camera.left=-height*aspect/2;camera.right=height*aspect/2;camera.top=height/2;camera.bottom=-height/2;camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);
    uniforms.grid.value.set(Math.floor(w/(w<600?4.2:5.2)),Math.floor(h/(w<600?6.6:8.0)));
    target.setSize(Math.max(3,Math.floor(uniforms.grid.value.x*3)),Math.max(3,Math.floor(uniforms.grid.value.y*3)));
    canvas.dataset.viewport=`${w}x${h}`;canvas.dataset.grid=`${uniforms.grid.value.x}x${uniforms.grid.value.y}`;gesture.cancel();draw();canvas.dataset.skeletonBounds=JSON.stringify(bounds(skeleton.group));canvas.dataset.roseBounds=JSON.stringify(bounds(rose.group));
  }
  function frame(stamp){
    if(disposed||failed||document.hidden||still())return;
    if(last)time+=Math.min(.06,(stamp-last)/1000);last=stamp;
    if(stamp-paint>=1000/30-1){paint=stamp;draw();}raf=requestAnimationFrame(frame);
  }
  function resume(){cancelAnimationFrame(raf);last=paint=0;response.reset();gesture.cancel();draw();if(!document.hidden&&!still())raf=requestAnimationFrame(frame);}
  function tap(){if(response.tap(time,still())){status.textContent='A small ripple of light reaches the rose.';draw();}}
  listen(canvas,'pointerdown',e=>gesture.down(e));listen(canvas,'pointermove',e=>gesture.move(e));listen(canvas,'pointerup',e=>{if(gesture.up(e))tap();});listen(canvas,'pointercancel',()=>gesture.cancel());
  listen(canvas,'keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();tap();}});
  listen(window,'resize',resize);listen(document,'visibilitychange',resume);listen(media,'change',resume);listen(window,'blur',()=>gesture.cancel());
  listen(window,'pageshow',e=>{if(e.persisted)resume();});
  listen(canvas,'webglcontextlost',e=>{e.preventDefault();fail(new Error('WebGL context lost'));});
  resize();resume();
}
function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);listeners.forEach(fn=>fn());resources.forEach(r=>r.dispose());renderer?.dispose();}
window.addEventListener('pagehide',e=>{if(e.persisted){cancelAnimationFrame(raf);last=paint=0;response.reset();gesture.cancel();}else dispose();});
start().catch(fail);
