import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {vertex,fragment} from './spiral-shader.js';
import {phaseAt,ringAt,bufferSize,createWaves,RING_COUNT,FIRST_RING} from './model.js';
import {createTapGesture} from './tap-gesture.js';
import {framing,knotPose,clampPitch,KNOT_RADIUS,KNOT_TUBE} from './knot-model.js';
const canvas=document.querySelector('#scene'),status=document.querySelector('#status'),failure=document.querySelector('#failure');
const media=matchMedia('(prefers-reduced-motion: reduce)'),forced=new URLSearchParams(location.search).get('motion')==='still',isStill=()=>forced||media.matches;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.1,60),waves=createWaves(),gesture=createTapGesture(),gaze=new T.Vector2(),gazeTarget=new T.Vector2();
const rings=Array.from({length:RING_COUNT},()=>new T.Vector4()),waveUniforms=Array.from({length:8},()=>new T.Vector2());
const uniforms={resolution:{value:new T.Vector2()},travel:{value:0},turn:{value:0},clock:{value:0},gaze:{value:gaze},waves:{value:waveUniforms},rings:{value:rings},still:{value:0}};
let renderer,background,knot,material,environmentTarget,raf=0,last=0,lastPaint=0,time=0,frames=0,taps=0,ready=false,dead=false,lost=false;
let yaw=0,pitch=0,targetYaw=0,targetPitch=0;const pointers=new Map();let primary=null,multi=false;
function paint(){
 if(!ready||dead||lost)return;
 const still=isStill(),t=still?1.6:time,phase=phaseAt(t),wave=waves.sample(time,still),pose=knotPose(still?0:time,yaw,pitch);
 for(let i=0;i<RING_COUNT;i++){const r=ringAt(i+FIRST_RING-phase.travel,phase.turn);rings[i].set(r.x,r.y,r.radius,r.angle);}for(let i=0;i<8;i++)waveUniforms[i].fromArray(wave.bands,i*2);
 uniforms.travel.value=phase.travel;uniforms.turn.value=phase.turn;uniforms.clock.value=t;uniforms.still.value=still?1:0;
 knot.rotation.set(pose.x,pose.y,pose.z);knot.position.y=pose.yPosition;
 material.envMapIntensity=.24+wave.energy*.10;
 renderer.render(scene,camera);frames++;
 Object.assign(canvas.dataset,{ready:'true',version:'glass-knot-v1',mode:still?'still':'playing',time:time.toFixed(3),frames:String(frames),taps:String(taps),activeWaves:String(wave.active),oldestWaveAge:wave.oldest.toFixed(3),yaw:yaw.toFixed(3),pitch:pitch.toFixed(3),buffer:`${canvas.width}x${canvas.height}`,triangles:String(renderer.info.render.triangles),material:'MeshPhysicalMaterial',transmission:String(material.transmission),ior:String(material.ior),captureScale:String(renderer.transmissionResolutionScale)});
}
function resize(){if(!renderer||dead)return;const w=canvas.clientWidth,h=canvas.clientHeight,size=bufferSize(w,h,devicePixelRatio||1),f=framing(w,h);renderer.setPixelRatio(1);renderer.setSize(size.width,size.height,false);uniforms.resolution.value.set(size.width,size.height);camera.aspect=w/h;camera.position.set(0,0,f.cameraZ);camera.updateProjectionMatrix();paint();}
function tick(now){raf=0;if(!ready||dead||lost||document.hidden||isStill())return;const dt=last?Math.min((now-last)/1000,.08):0;last=now;time+=dt;const blend=1-Math.exp(-dt*9);yaw+=(targetYaw-yaw)*blend;pitch+=(targetPitch-pitch)*blend;gaze.lerp(gazeTarget,1-Math.exp(-dt*4));if(now-lastPaint>=1000/40){lastPaint=now;paint();}raf=requestAnimationFrame(tick);}
function start(){if(ready&&!dead&&!lost&&!document.hidden&&!isStill()&&!raf){last=0;raf=requestAnimationFrame(tick);}}
function addWave(){if(!ready||dead||lost||isStill())return;if(waves.trigger(time)){taps++;status.textContent=taps%2?'Light travels through the glass and spiral.':'Another light wave joins the spiral.';paint();}}
function resetGesture(){pointers.clear();primary=null;multi=false;gesture.cancel();}
function commitPose(){if(isStill()){yaw=targetYaw;pitch=targetPitch;paint();}}
canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;gesture.down(e);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,yaw:targetYaw,pitch:targetPitch});if(pointers.size===1&&!multi){primary=e.pointerId;}else{multi=true;primary=null;}canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{gesture.move(e);if(primary===e.pointerId&&!multi){const p=pointers.get(e.pointerId);if(!p)return;targetYaw=p.yaw+(e.clientX-p.x)*.009;targetPitch=clampPitch(p.pitch+(e.clientY-p.y)*.007);commitPose();}else if(!pointers.size&&e.pointerType==='mouse'){const b=canvas.getBoundingClientRect();gazeTarget.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);}});
canvas.addEventListener('pointerup',e=>{const tap=gesture.up(e);pointers.delete(e.pointerId);if(primary===e.pointerId)primary=null;if(!pointers.size)multi=false;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);if(tap)addWave();});
canvas.addEventListener('pointercancel',resetGesture);canvas.addEventListener('lostpointercapture',e=>{if(pointers.has(e.pointerId))resetGesture();});canvas.addEventListener('pointerleave',()=>gazeTarget.set(0,0));
canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.code==='Space')&&!e.repeat){e.preventDefault();addWave();}else if(e.key==='Home'){e.preventDefault();targetYaw=targetPitch=yaw=pitch=0;paint();status.textContent='Glass orientation centered.';}else if(e.key.startsWith('Arrow')){e.preventDefault();if(e.key==='ArrowLeft')targetYaw-=.18;if(e.key==='ArrowRight')targetYaw+=.18;if(e.key==='ArrowUp')targetPitch-=.13;if(e.key==='ArrowDown')targetPitch+=.13;targetPitch=clampPitch(targetPitch);commitPose();}});
canvas.addEventListener('click',e=>{if(e.detail===0)addWave();});window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);window.addEventListener('blur',()=>{resetGesture();gazeTarget.set(0,0);});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;resetGesture();if(!document.hidden){paint();start();}});media.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;last=0;paint();start();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;failure.hidden=false;});canvas.addEventListener('webglcontextrestored',()=>location.reload());
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted){dead=true;scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});environmentTarget?.dispose();renderer?.dispose();}});window.addEventListener('pageshow',()=>{last=0;paint();start();});
try{
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'default'});renderer.setClearColor(0x09070e,1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;renderer.transmissionResolutionScale=.75;
 background=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,depthWrite:false,depthTest:false,toneMapped:false}));background.frustumCulled=false;background.renderOrder=-10;scene.add(background);
 const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);environmentTarget=pmrem.fromScene(room,.035);scene.environment=environmentTarget.texture;room.dispose();pmrem.dispose();
 material=new T.MeshPhysicalMaterial({envMap:environmentTarget.texture,color:0xffffff,metalness:0,roughness:.018,transmission:1,thickness:.62,ior:1.46,dispersion:.30,attenuationColor:0xe0e7ed,attenuationDistance:6.5,clearcoat:.12,clearcoatRoughness:.025,specularIntensity:.75,envMapIntensity:.24});
 knot=new T.Mesh(new T.TorusKnotGeometry(KNOT_RADIUS,KNOT_TUBE,256,32,2,3),material);scene.add(knot);
 const key=new T.DirectionalLight(0xffd9b4,1.7);key.position.set(-3,4,5);scene.add(key);const rim=new T.DirectionalLight(0xa6b9df,2);rim.position.set(3,-1,3);scene.add(rim);
 ready=true;resize();start();
}catch(error){failure.hidden=false;canvas.setAttribute('aria-label','Glass scene unavailable.');console.error('Glass Knot initialization failed',error);}
