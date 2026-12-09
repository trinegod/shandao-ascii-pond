import * as T from 'three';
import {vertex,fragment} from './spiral-shader.js';
import {reliefVertex,reliefFragment,displayFragment} from './glass-shader.js';
import {ringAt,bufferSize,createWaves,RING_COUNT,FIRST_RING} from './model.js';
import {flightAt,composition,reliefDepth,easedReveal,SPEED,HEAD_HEIGHT,HEAD_ASPECT} from './flight-model.js';
import {createTapGesture} from './tap-gesture.js';
import {LOGO_WIDTH,LOGO_HEIGHT,LOGO_Y,logoPose,logoBounds} from './logo-model.js';
import {logoVertex,logoFragment,swishFragment,sparkVertex,sparkFragment} from './logo-shader.js';
import {cutAt,splitAmount,BAND_TOP,BAND_BOTTOM} from './laser-model.js';
import {prepareLogoCanvas} from './logo-texture.js';
const canvas=document.querySelector('#scene'),failure=document.querySelector('#failure'),status=document.querySelector('#status');
const media=matchMedia('(prefers-reduced-motion: reduce)'),forced=new URLSearchParams(location.search).get('motion')==='still',isStill=()=>forced||media.matches;
const spiralScene=new T.Scene(),scene=new T.Scene(),screenCamera=new T.Camera(),camera=new T.OrthographicCamera(-3,3,4,-4,.1,20);camera.position.z=8;
const waves=createWaves(),gesture=createTapGesture(),gaze=new T.Vector2(),target=new T.Vector2(),rings=Array.from({length:RING_COUNT},()=>new T.Vector4()),older=Array.from({length:RING_COUNT},()=>new T.Vector4()),waveUniforms=Array.from({length:8},()=>new T.Vector2());
const uniforms={resolution:{value:new T.Vector2()},portalOrigin:{value:new T.Vector2(.5,.5)},travel:{value:0},turn:{value:0},clock:{value:0},gaze:{value:gaze},waves:{value:waveUniforms},rings:{value:rings},olderRings:{value:older},still:{value:0},energy:{value:0}};
let renderer,capture,spiral,backdrop,portrait,portraitTexture,portraitMaterial,raf=0,last=0,lastPaint=0,time=0,lastExposureTime=0,frameInterval=1/60,frames=0,taps=0,ready=false,dead=false,lost=false,headReadyAt=-1,layout;
let logo,logoTexture,logoMaterial,swishMaterial,sparkMaterial,logoReadyAt=-1;
const logoSlices=[];
const pointers=new Set();let multi=false;
function paint(){
 if(!ready||dead||lost)return;const still=isStill(),t=still?0:time,phase=flightAt(t),wave=waves.sample(time,still);const shutter=still?0:frameInterval*.86;
 for(let i=0;i<RING_COUNT;i++){const depth=i+FIRST_RING-phase.travel,r=ringAt(depth,phase.turn),previous=ringAt(depth+SPEED*shutter,flightAt(t-shutter).turn);rings[i].set(r.x,r.y,r.radius,r.angle);older[i].set(previous.x,previous.y,previous.radius,previous.angle);}for(let i=0;i<8;i++)waveUniforms[i].fromArray(wave.bands,i*2);
 uniforms.travel.value=phase.travel;uniforms.turn.value=phase.turn;uniforms.clock.value=t;uniforms.still.value=still?1:0;uniforms.energy.value=wave.energy;
 let reveal=0;if(portraitMaterial){reveal=still?1:easedReveal(time-headReadyAt);portraitMaterial.uniforms.reveal.value=reveal;portraitMaterial.uniforms.energy.value=wave.energy;}
 if(logo){
  const age=time-logoReadyAt,pose=logoPose(age,wave.energy,still);
  logo.visible=pose.visible;logo.position.set(pose.x,LOGO_Y-LOGO_HEIGHT/2+pose.y,1.1);logo.rotation.set(pose.rotationX,0,pose.rotationZ);
  for(const material of [logoMaterial,swishMaterial,sparkMaterial]){material.uniforms.age.value=still?10:age;material.uniforms.energy.value=wave.energy;material.uniforms.slash.value=pose.slash;material.uniforms.still.value=still?1:0;}
  const split=still?0:splitAmount(age);
  for(const slice of logoSlices){
   slice.mesh.position.set(slice.id===1?-.015*split:0,slice.baseY+(slice.id===2?.014:slice.id===0?-.014:.006)*split,slice.id===1?.06*split:0);
   slice.mesh.rotation.y=slice.id===1?-.08*split:0;
  }
  logoMaterial.uniforms.cut.value=pose.cut;swishMaterial.uniforms.impact.value=pose.impact;sparkMaterial.uniforms.pixelRatio.value=canvas.width/canvas.clientWidth;
  const bounds=logoBounds(canvas.clientWidth,canvas.clientHeight,layout);
  Object.assign(canvas.dataset,{logoReady:'true',logoStage:pose.stage,logoAge:age.toFixed(3),logoCut:pose.cut.toFixed(3),cutLeft:cutAt(still?8:age,.2).toFixed(3),cutMiddle:cutAt(still?8:age,.5).toFixed(3),cutRight:cutAt(still?10:age,.8).toFixed(3),bottomCutLeft:cutAt(still?10:age,.2,1).toFixed(3),bottomCutRight:cutAt(still?10:age,.8,1).toFixed(3),splitAmount:split.toFixed(3),laserContacts:'2',logoRotationX:pose.rotationX.toFixed(4),logoBounds:JSON.stringify(bounds)});
 }
 renderer.setRenderTarget(capture);renderer.render(spiralScene,screenCamera);renderer.setRenderTarget(null);renderer.render(scene,camera);frames++;
 Object.assign(canvas.dataset,{ready:portraitMaterial&&reveal>=1?'true':'false',version:'glass-buddha-v6',phase:phase.travel.toFixed(5),mode:still?'still':'playing',time:time.toFixed(3),frames:String(frames),taps:String(taps),activeWaves:String(wave.active),oldestWaveAge:wave.oldest.toFixed(3),gazeX:gaze.x.toFixed(3),gazeY:gaze.y.toFixed(3),buffer:`${canvas.width}x${canvas.height}`,speed:String(SPEED),speedMultiple:String(SPEED*7),headType:'image-derived-relief',capturePrecision:capture.texture.type===T.HalfFloatType?'half-float':'byte',reveal:reveal.toFixed(3),originX:layout?layout.originX.toFixed(7):'0',originY:layout?layout.originY.toFixed(7):'0',neckMasked:'true',foregroundSpiral:'true',cheekBendScale:'0.38',headHeightPixels:layout?(HEAD_HEIGHT/layout.vertical*canvas.clientHeight).toFixed(1):'0'});
}
function resize(){if(!renderer||dead)return;const w=canvas.clientWidth,h=canvas.clientHeight,size=bufferSize(w,h,devicePixelRatio||1);layout=composition(w,h);uniforms.portalOrigin.value.set(layout.originX,layout.originY);if(portrait)portrait.position.set(layout.headX,layout.headY,0);renderer.setPixelRatio(1);renderer.setSize(size.width,size.height,false);capture.setSize(size.width,size.height);uniforms.resolution.value.set(size.width,size.height);camera.left=-layout.horizontal/2;camera.right=layout.horizontal/2;camera.top=layout.vertical/2;camera.bottom=-layout.vertical/2;camera.updateProjectionMatrix();paint();}
function tick(now){raf=0;if(!ready||dead||lost||document.hidden||isStill())return;const dt=last?Math.min((now-last)/1000,.08):0;last=now;time+=dt;gaze.lerp(target,1-Math.exp(-dt*7));if(now-lastPaint>=1000/60-1){lastPaint=now;if(time-lastExposureTime>.001)frameInterval=Math.min(.05,Math.max(1/120,time-lastExposureTime));lastExposureTime=time;paint();}raf=requestAnimationFrame(tick);}
function start(){if(ready&&!dead&&!lost&&!document.hidden&&!isStill()&&!raf){last=0;raf=requestAnimationFrame(tick);}}
function addWave(){if(!ready||dead||lost||isStill())return;if(waves.trigger(time)){taps++;status.textContent=taps%2?'A light wave passes through the glass.':'Another wave joins the moving spiral.';paint();}}
function guide(e){const b=canvas.getBoundingClientRect();target.set(Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1)),Math.max(-1,Math.min(1,1-(e.clientY-b.top)/b.height*2)));if(isStill()){gaze.copy(target);paint();}}
function clearGesture(){gesture.cancel();pointers.clear();multi=false;}
canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;gesture.down(e);pointers.add(e.pointerId);if(pointers.size>1)multi=true;if(!multi)guide(e);canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{gesture.move(e);if(!multi&&(pointers.has(e.pointerId)||e.pointerType==='mouse'&&!pointers.size))guide(e);});
canvas.addEventListener('pointerup',e=>{const tap=gesture.up(e);pointers.delete(e.pointerId);if(!pointers.size)multi=false;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);if(tap)addWave();});canvas.addEventListener('pointercancel',clearGesture);canvas.addEventListener('lostpointercapture',e=>{if(pointers.has(e.pointerId))clearGesture();});canvas.addEventListener('pointerleave',()=>target.set(0,0));
canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.code==='Space')&&!e.repeat){e.preventDefault();addWave();}else if(e.key==='Home'){e.preventDefault();target.set(0,0);gaze.copy(target);paint();status.textContent='Reflected light centered.';}else if(e.key.startsWith('Arrow')){e.preventDefault();if(e.key==='ArrowLeft')target.x-=.16;if(e.key==='ArrowRight')target.x+=.16;if(e.key==='ArrowUp')target.y+=.16;if(e.key==='ArrowDown')target.y-=.16;target.clampScalar(-1,1);if(isStill()){gaze.copy(target);paint();}}});canvas.addEventListener('click',e=>{if(e.detail===0)addWave();});
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);window.addEventListener('blur',()=>{clearGesture();target.set(0,0);});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;clearGesture();if(!document.hidden){paint();start();}});media.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;last=0;paint();start();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;failure.hidden=false;});canvas.addEventListener('webglcontextrestored',()=>location.reload());
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted){dead=true;for(const s of [spiralScene,scene])s.traverse(o=>{if(o.isMesh||o.isPoints){o.geometry.dispose();o.material.dispose();}});portraitTexture?.dispose();logoTexture?.dispose();capture?.dispose();renderer?.dispose();}});window.addEventListener('pageshow',()=>{last=0;paint();start();});
async function init(){try{
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'default'});renderer.setClearColor(0x09070e,1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;
 capture=new T.WebGLRenderTarget(1,1,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,depthBuffer:false,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});capture.texture.colorSpace=T.LinearSRGBColorSpace;
 spiral=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,depthWrite:false,depthTest:false,toneMapped:false}));spiral.frustumCulled=false;spiralScene.add(spiral);
 backdrop=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:displayFragment,uniforms:{environment:{value:capture.texture}},depthWrite:false,depthTest:false,toneMapped:false}));backdrop.frustumCulled=false;backdrop.renderOrder=-10;scene.add(backdrop);ready=true;resize();start();
 portraitTexture=await new T.TextureLoader().loadAsync('./assets/stone-head.png');if(dead){portraitTexture.dispose();return;}portraitTexture.colorSpace=T.SRGBColorSpace;portraitTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
 const geo=new T.PlaneGeometry(HEAD_HEIGHT*HEAD_ASPECT,HEAD_HEIGHT,128,172),pos=geo.attributes.position,uv=geo.attributes.uv;for(let i=0;i<pos.count;i++)pos.setZ(i,reliefDepth(uv.getX(i),uv.getY(i)));geo.computeVertexNormals();
 portraitMaterial=new T.ShaderMaterial({vertexShader:reliefVertex,fragmentShader:reliefFragment,uniforms:{artwork:{value:portraitTexture},environment:{value:capture.texture},resolution:uniforms.resolution,gaze:{value:gaze},energy:{value:0},reveal:{value:0}},transparent:true,depthWrite:true,toneMapped:false});portrait=new T.Mesh(geo,portraitMaterial);portrait.renderOrder=5;scene.add(portrait);portrait.position.set(layout.headX,layout.headY,0);headReadyAt=time;paint();
 logoTexture=await new T.TextureLoader().loadAsync('./assets/shandao-stone-approved.jpg');if(dead){logoTexture.dispose();return;}const originalTexture=logoTexture;logoTexture=new T.CanvasTexture(prepareLogoCanvas(originalTexture.image));originalTexture.dispose();logoTexture.colorSpace=T.SRGBColorSpace;logoTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
 const shared={artwork:{value:logoTexture},environment:{value:capture.texture},resolution:uniforms.resolution,gaze:{value:gaze},age:{value:0},energy:{value:0},cut:{value:0},slash:{value:-1},still:{value:0}};
 logoMaterial=new T.ShaderMaterial({vertexShader:logoVertex,fragmentShader:logoFragment,uniforms:shared,transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
 swishMaterial=new T.ShaderMaterial({vertexShader:logoVertex,fragmentShader:swishFragment,uniforms:{...shared,impact:{value:0}},transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
 logo=new T.Group();logo.visible=false;scene.add(logo);
 // Geometry uses three UV windows into the very same supplied image.
 // No regenerated "before" frame and no replacement letter shapes.
 for(const [id,lo,hi] of [[0,0,BAND_BOTTOM],[1,BAND_BOTTOM,BAND_TOP],[2,BAND_TOP,1]]){
  const geometry=new T.PlaneGeometry(LOGO_WIDTH,LOGO_HEIGHT*(hi-lo));
  const uv=geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,lo+uv.getY(i)*(hi-lo));
  const mesh=new T.Mesh(geometry,logoMaterial),baseY=LOGO_HEIGHT*(lo+hi)/2;
  mesh.position.y=baseY;mesh.renderOrder=id===1?11:10;logo.add(mesh);logoSlices.push({mesh,baseY,id});
 }
 sparkMaterial=new T.ShaderMaterial({vertexShader:sparkVertex,fragmentShader:sparkFragment,uniforms:{...shared,pixelRatio:{value:1}},transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
 const sparkGeometry=new T.BufferGeometry();sparkGeometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(80*3),3));sparkGeometry.setAttribute('particleIndex',new T.Float32BufferAttribute(Array.from({length:80},(_,i)=>i),1));
 const sparks=new T.Points(sparkGeometry,sparkMaterial);sparks.frustumCulled=false;sparks.renderOrder=12;logo.add(sparks);
 const swish=new T.Mesh(new T.PlaneGeometry(LOGO_WIDTH*1.22,LOGO_HEIGHT*1.5),swishMaterial);swish.position.set(0,LOGO_HEIGHT/2,.01);swish.renderOrder=11;logo.add(swish);logoReadyAt=time;paint();
 }catch(error){failure.hidden=false;console.error('Glass Buddha initialization failed',error);}}
init();
