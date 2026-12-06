import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {smooth,cameraPose,doorAt,drawingSize,transition,transitionAt} from './motion.js';
import {createPortalMark} from './portal-mark.js';
import {createSceneGesture} from './scene-gesture.js';
import {createRitual,clampGround,seedFor,ORB_POSITION,RIPPLE_CAPACITY} from './ritual.js';
import {createOrb} from './orb.js';
import {removeRearPanel,addRearTag} from './rear-art.js';
import {fieldVertex,fieldFragment,trailVertex,trailFragment,waterShader,haloVertex,haloFragment} from './shaders.js';

const canvas=document.querySelector('#scene'),status=document.querySelector('#status');
const lampButtons=[document.querySelector('#lamp-left'),document.querySelector('#lamp-right')],orbButton=document.querySelector('#orb-action');
const media=matchMedia('(prefers-reduced-motion: reduce)'),forcedStill=new URLSearchParams(location.search).get('motion')==='still';
const still=()=>forcedStill||media.matches;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(48,1,.1,160);
scene.background=new THREE.Color('#050b12');scene.fog=new THREE.FogExp2('#050b12',.012);
let renderer,water,field,trails,shrine,leftDoor,rightDoor,mark,markLight,portalHalo,orb,orbLight,orbHalo,returnLight;
let raf=0,last=0,time=0,lastPaint=0,frames=0,ready=false,lost=false,disposed=false,closer=false,approach=0,door=0,yaw=0,yawTarget=0;
let zoomTransition=transition(0,0,0),doorTransition=null,holdUntil=0,autoOrigin=0,activations=0,staticCharge=false;
const halos=[],lanterns=[],lanternLights=[],lanternHalos=[],paneMaterials=[],lampOn=[true,true],lampTransitions=[transition(1,1,0),transition(1,1,0)],lampValues=[1,1];
const ritual=createRitual(),lampUniform=new THREE.Vector2(1,1);
const raycaster=new THREE.Raycaster(),groundPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-.07);
const uniforms={time:{value:0},resolution:{value:900},lamps:{value:lampUniform},journeyStart:{value:-100},journeyOrigin:{value:new THREE.Vector2(8,7)},ripples:{value:Array.from({length:RIPPLE_CAPACITY},()=>new THREE.Vector3(0,0,-100))},orbPosition:{value:new THREE.Vector3(...ORB_POSITION)}};
function halo(color,size,position,power=.5){
 const material=new THREE.ShaderMaterial({vertexShader:haloVertex,fragmentShader:haloFragment,uniforms:{ink:{value:new THREE.Color(color)},power:{value:power}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(size,size),material);mesh.position.copy(position);scene.add(mesh);halos.push(mesh);return mesh;
}
function makeEnvironment(){
 const positions=[],seeds=[],trailPositions=[],trailSeeds=[],trailOffsets=[];let index=0;
 // A symmetric field covers every azimuth. Fade ends before its finite edge.
 for(let z=-90;z<=90;z+=.5)for(let x=-90;x<=90;x+=.5){if(x*x+z*z>8100)continue;const seed=seedFor(index++);positions.push(x,0,z);seeds.push(seed);
  if(seed>.985&&x*x+z*z<=3249)for(let k=1;k<=7;k++){trailPositions.push(x,0,z);trailSeeds.push(seed);trailOffsets.push(k);}
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('seed',new THREE.Float32BufferAttribute(seeds,1));
 field=new THREE.Points(geometry,new THREE.ShaderMaterial({vertexShader:fieldVertex,fragmentShader:fieldFragment,uniforms,transparent:true,depthWrite:false}));field.frustumCulled=false;scene.add(field);
 const trailGeometry=new THREE.BufferGeometry();trailGeometry.setAttribute('position',new THREE.Float32BufferAttribute(trailPositions,3));trailGeometry.setAttribute('seed',new THREE.Float32BufferAttribute(trailSeeds,1));trailGeometry.setAttribute('trail',new THREE.Float32BufferAttribute(trailOffsets,1));
 trails=new THREE.Points(trailGeometry,new THREE.ShaderMaterial({vertexShader:trailVertex,fragmentShader:trailFragment,uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));trails.frustumCulled=false;scene.add(trails);
 water=new Reflector(new THREE.PlaneGeometry(240,240,176,176),{textureWidth:768,textureHeight:768,clipBias:.002,multisample:0,shader:waterShader});water.rotation.x=-Math.PI/2;water.position.y=.07;water.material.transparent=true;water.renderOrder=-1;scene.add(water);
 for(const name of ['time','lamps','journeyStart','journeyOrigin','ripples','orbPosition'])water.material.uniforms[name]=uniforms[name];
 scene.add(new THREE.HemisphereLight(0xc3dfec,0x142432,2.7));
 const key=new THREE.DirectionalLight(0xc5e4fa,3.4);key.position.set(-5,9,6);scene.add(key);
 const rim=new THREE.DirectionalLight(0x81b2b8,2.4);rim.position.set(5,5,-5);scene.add(rim);
 const warm=new THREE.DirectionalLight(0xe1b77d,1.5);warm.position.set(-4,3,4);scene.add(warm);
 orbLight=new THREE.PointLight(0xb2e7d3,5,23,2);orbLight.position.set(0,6.5,0);scene.add(orbLight);
 orbHalo=halo('#80c5b2',5.2,new THREE.Vector3(...ORB_POSITION),.17);
 returnLight=new THREE.PointLight(0xffdda1,0,14,2);returnLight.position.set(0,2.4,3.2);scene.add(returnLight);
}
function harmonize(root){
 root.traverse(node=>{if(!node.isMesh)return;node.material=node.material.clone();node.material.roughness=.73;node.material.metalness=.14;node.material.color.setHex(0x9ab5b0);
 const c=node.geometry.getAttribute('color');if(c){for(let i=0;i<c.count;i++){const r=c.getX(i),g=c.getY(i),b=c.getZ(i),lum=r*.2126+g*.7152+b*.0722;c.setXYZ(i,r*.38+lum*.55,g*.38+lum*.64,b*.38+lum*.68);}c.needsUpdate=true;}
 });
}
async function loadModels(){
 const loader=new GLTFLoader();const [s,l,o]=await Promise.all([loader.loadAsync('assets/ancestral-shrine.glb'),loader.loadAsync('assets/stone-lantern.glb'),loader.loadAsync('assets/divination-orb.glb')]);
 shrine=s.scene;shrine.position.y=-.035;removeRearPanel(shrine);harmonize(shrine);addRearTag(shrine);scene.add(shrine);
 leftDoor=shrine.getObjectByName('door-left-leaf');rightDoor=shrine.getObjectByName('door-right-leaf');if(!leftDoor||!rightDoor)throw new Error('Required shrine hinges are missing.');leftDoor.rotation.y=rightDoor.rotation.y=0;
 const template=l.scene;harmonize(template);const paneGeometry=new THREE.PlaneGeometry(.106,.135);
 for(const side of [-1,1]){
  const lantern=template.clone(true);lantern.scale.setScalar(1.3);lantern.position.set(side*2.2,-.035,1.05);scene.add(lantern);lanterns.push(lantern);
  const paneMat=new THREE.MeshBasicMaterial({color:0xffd28a,toneMapped:false});paneMaterials.push(paneMat);
  for(let i=0;i<4;i++){const pane=new THREE.Mesh(paneGeometry,paneMat);pane.position.set(Math.sin(i*Math.PI/2)*.116,.9896,Math.cos(i*Math.PI/2)*.116);pane.rotation.y=i*Math.PI/2;lantern.add(pane);}
  const light=new THREE.PointLight(0xffbd6a,12,6.5,2);light.position.copy(lantern.position).add(new THREE.Vector3(0,1.3*.99,0));scene.add(light);lanternLights.push(light);lanternHalos.push(halo('#ffbf68',1.3,light.position,.5));
 }
 orb=createOrb(o);scene.add(orb.root);
 const markMap=new THREE.CanvasTexture(createPortalMark());markMap.colorSpace=THREE.SRGBColorSpace;
 mark=new THREE.Mesh(new THREE.PlaneGeometry(.76,1.52),new THREE.MeshBasicMaterial({map:markMap,color:0xffe2b5,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));mark.position.set(0,1.78,-.49);scene.add(mark);
 markLight=new THREE.PointLight(0xffd395,0,5,2);markLight.position.set(0,1.78,.25);scene.add(markLight);portalHalo=halo('#f5c47a',2.2,new THREE.Vector3(0,1.78,-.51),.12);
 const portal=new THREE.Mesh(new THREE.PlaneGeometry(1.03,2.28),new THREE.MeshBasicMaterial({color:0x060c11}));portal.position.set(0,1.78,-.55);scene.add(portal);
 const border=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(.9,2.12)),new THREE.LineBasicMaterial({color:0x9f8055,transparent:true,opacity:.5}));border.position.set(0,1.78,-.53);scene.add(border);
}
function project(object){
 const bounds=new THREE.Box3().setFromObject(object);let minX=1,minY=1,maxX=-1,maxY=-1;
 for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){const p=new THREE.Vector3(x,y,z).project(camera);minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minY=Math.min(minY,p.y);maxY=Math.max(maxY,p.y);}
 return[minX,minY,maxX,maxY].map(n=>n.toFixed(3)).join(',');
}
function placeHotspot(button,world){
 const p=world.clone().project(camera),x=(p.x*.5+.5)*canvas.clientWidth,y=(-p.y*.5+.5)*canvas.clientHeight;
 raycaster.set(camera.position,world.clone().sub(camera.position).normalize());const hit=raycaster.intersectObject(shrine,true)[0];const occluded=hit&&hit.distance<camera.position.distanceTo(world)-.22;
 const clearance=button===orbButton?36:28;
 button.hidden=p.z>=1||p.z<=-1||x<clearance||x>canvas.clientWidth-clearance||y<clearance||y>canvas.clientHeight-clearance||Boolean(occluded);
 if(!button.hidden){button.style.left=x+'px';button.style.top=y+'px';}
}
function render(){
 if(!ready||disposed||lost)return;const frozen=still(),t=frozen?12:time;approach=frozen?(closer?1:0):transitionAt(zoomTransition,time);
 if(doorTransition&&time<=holdUntil)door=transitionAt(doorTransition,time);else{if(doorTransition){autoOrigin=holdUntil;doorTransition=null;}door=closer?1:doorAt(t-autoOrigin);}if(frozen)door=1;
 const state=ritual.read(time),orbCharge=frozen?(staticCharge?1:0):state.orb,shrineCharge=frozen?(staticCharge?.65:0):state.shrine;
 uniforms.time.value=t;uniforms.journeyStart.value=frozen?-100:state.start;uniforms.journeyOrigin.value.fromArray(state.origin);state.ripples.forEach((r,i)=>uniforms.ripples.value[i].set(r.origin[0],r.origin[1],frozen?-100:r.start));
 trails.visible=!frozen&&state.active;water.material.uniforms.energy.value=shrineCharge;
 leftDoor.rotation.y=door*1.42;rightDoor.rotation.y=-door*1.42;mark.material.opacity=smooth((door-.2)/.6);markLight.intensity=.2+door*(11.8+shrineCharge*10);portalHalo.material.uniforms.power.value=.02+door*(.23+shrineCharge*.18);
 const pose=cameraPose(camera.aspect,approach);camera.position.set(pose.x*Math.cos(yaw)+pose.z*Math.sin(yaw),pose.y,pose.z*Math.cos(yaw)-pose.x*Math.sin(yaw));camera.lookAt(0,pose.targetY,0);camera.updateMatrixWorld();
 for(const h of halos)h.quaternion.copy(camera.quaternion);portalHalo.rotation.set(0,0,0);
 lanternLights.forEach((light,i)=>{const value=frozen?(lampOn[i]?1:0):transitionAt(lampTransitions[i],time);lampValues[i]=value;light.intensity=value*(12+Math.sin(t*2.3+i*.7)*.3);lanternHalos[i].material.uniforms.power.value=value*(.39+Math.sin(t*2.3+i*.7)*.025);paneMaterials[i].color.setRGB(.018,.025,.029).lerp(new THREE.Color(0xffd28a),value);});lampUniform.set(...lampValues);
 orb.update(t,orbCharge);orbLight.intensity=5+orbCharge*95;orbHalo.material.uniforms.power.value=.17+orbCharge*.6;returnLight.intensity=shrineCharge*78;
 renderer.render(scene,camera);frames++;
 lanternLights.forEach((light,i)=>placeHotspot(lampButtons[i],light.position));placeHotspot(orbButton,orb.root.position);
 Object.assign(canvas.dataset,{version:'infinite-shrine-painted-v4',mode:frozen?'still':'playing',time:time.toFixed(3),frames:String(frames),door:door.toFixed(3),approach:approach.toFixed(3),activations:String(activations),models:'ancestral-shrine,stone-lantern,divination-orb',environment:'orb-and-water-bound-point-field',lanterns:lampOn.map(v=>v?'on':'off').join(','),lampPower:lampValues.map(v=>v.toFixed(3)).join(','),journey:String(state.count),journeyStart:state.start.toFixed(3),ripples:String(state.activeRipples),rippleCount:String(state.rippleCount),rippleStarts:state.ripples.map(r=>r.start.toFixed(3)).join(','),journeyAge:state.age.toFixed(2),journeyActive:String(state.active&&!frozen),orbCharge:orbCharge.toFixed(3),shrineCharge:shrineCharge.toFixed(3),yaw:yaw.toFixed(3),points:String(field.geometry.attributes.position.count),trailPoints:String(trails.geometry.attributes.position.count),shrineBounds:project(shrine),orbBounds:project(orb.root),drawCalls:String(renderer.info.render.calls),triangles:String(renderer.info.render.triangles)});
}
function resize(){if(!renderer||disposed)return;const w=canvas.clientWidth,h=canvas.clientHeight,s=drawingSize(w,h,devicePixelRatio||1);renderer.setSize(s.width,s.height,false);camera.aspect=w/h;camera.updateProjectionMatrix();uniforms.resolution.value=s.height;render();}
function tick(now){raf=0;if(disposed||lost||document.hidden||!ready)return;if(!last)last=now;const dt=Math.min((now-last)/1000,.08);time+=dt;yaw+=(yawTarget-yaw)*(1-Math.exp(-dt*10));last=now;if(now-lastPaint>=1000/30){lastPaint=now;render();}if(!still())raf=requestAnimationFrame(tick);}
function start(){if(!raf&&!disposed&&!lost&&ready&&!document.hidden&&!still()){last=0;raf=requestAnimationFrame(tick);}}
function usable(){return ready&&!disposed&&!lost;}
function front(){yawTarget=Math.round(yaw/(Math.PI*2))*Math.PI*2;if(still())yaw=yawTarget;}
function activateShrine(){
 if(!usable())return;closer=!closer;activations++;zoomTransition=transition(approach,closer?1:0,time,2.8);doorTransition=transition(door,closer?1:0,time,3.5);holdUntil=closer?Infinity:time+7;
 status.textContent=closer?'Approaching the shrine. The doors reveal 山道, Shandao.':'Returning to the water.';render();start();
}
function activateField(point=[8,7]){if(!usable())return;const result=ritual.trigger(time,point);if(still())staticCharge=!staticCharge;status.textContent=still()?(staticCharge?'The orb and shrine are illuminated.':'The orb returns to its quiet state.'):(result.fresh?'Light rises from the water to the orb, then returns to the shrine.':result.rippleAdded?'Another ripple joins the water; the light journey continues.':'The existing ripples and light journey continue.');render();start();}
function toggleLamp(i){if(!usable())return;lampOn[i]=!lampOn[i];lampTransitions[i]=transition(lampValues[i],lampOn[i]?1:0,time,.45);lampButtons[i].setAttribute('aria-pressed',String(lampOn[i]));status.textContent=(i?'Right':'Left')+' lantern '+(lampOn[i]?'on.':'off.');render();start();}
function descendant(node,ancestor){for(let n=node;n;n=n.parent)if(n===ancestor)return true;return false;}
function activateAt(point){
 if(!usable())return;const rect=canvas.getBoundingClientRect(),ndc=new THREE.Vector2((point.x-rect.left)/rect.width*2-1,-(point.y-rect.top)/rect.height*2+1);raycaster.setFromCamera(ndc,camera);
 const hit=raycaster.intersectObjects([...lanterns,shrine,orb.root],true)[0];
 if(hit){const lamp=lanterns.findIndex(l=>descendant(hit.object,l));if(lamp>=0){toggleLamp(lamp);return;}if(descendant(hit.object,orb.root)){activateField();return;}}
 const ground=raycaster.ray.intersectPlane(groundPlane,new THREE.Vector3());activateField(ground?clampGround(ground.x,ground.z):[ndc.x*12,7]);
}
const gesture=createSceneGesture();canvas.addEventListener('pointerdown',e=>{gesture.down(e);});canvas.addEventListener('pointermove',e=>{const dx=gesture.move(e);if(dx&&usable()){yawTarget-=dx*.006;if(!canvas.hasPointerCapture(e.pointerId))canvas.setPointerCapture(e.pointerId);if(still()){yaw=yawTarget;render();}start();}});canvas.addEventListener('pointerup',e=>{const tap=gesture.up(e);if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);if(tap)activateAt(tap);});canvas.addEventListener('pointercancel',gesture.cancel);canvas.addEventListener('lostpointercapture',gesture.cancel);
canvas.addEventListener('keydown',e=>{if(e.repeat||!usable())return;const key=e.key.toLowerCase();if(['enter',' ','f','a','l','r','arrowleft','arrowright','home'].includes(key))e.preventDefault();if(key==='enter'||key===' '||key==='f')activateField();else if(key==='a')activateShrine();else if(key==='l'||key==='r')toggleLamp(key==='l'?0:1);else if(key==='home'){front();render();start();}else if(key==='arrowleft'||key==='arrowright'){yawTarget+=(key==='arrowleft'?-1:1)*Math.PI/8;if(still()){yaw=yawTarget;render();}start();}});
canvas.addEventListener('click',e=>{if(e.detail===0)activateField();});lampButtons.forEach((button,i)=>button.addEventListener('click',()=>toggleLamp(i)));orbButton.addEventListener('click',()=>activateField());
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;if(!document.hidden)start();});
media.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;render();start();});window.addEventListener('resize',resize);
function dispose(){disposed=true;cancelAnimationFrame(raf);raf=0;orb?.dispose();const geometries=new Set(),materials=new Set(),textures=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of(Array.isArray(o.material)?o.material:[o.material])){materials.add(m);if(m.map)textures.add(m.map);}});for(const v of[...geometries,...materials,...textures])v.dispose();water?.getRenderTarget().dispose();renderer?.dispose();}
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted)dispose();});window.addEventListener('pageshow',()=>{last=0;start();});
function failure(message){cancelAnimationFrame(raf);raf=0;document.querySelector('#loading').hidden=true;document.querySelector('#failure').hidden=false;for(const b of[...lampButtons,orbButton])b.hidden=true;canvas.removeAttribute('tabindex');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Shrine visualization unavailable.');document.body.dataset.status='failed';status.textContent=message;}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;failure('Graphics were interrupted. Use Try again to reload the shrine.');});canvas.addEventListener('webglcontextrestored',()=>location.reload());
async function init(){try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'default'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;makeEnvironment();resize();await loadModels();if(disposed)return;ready=true;document.body.dataset.status='ready';document.querySelector('#loading').hidden=true;resize();start();}catch(error){console.error('Infinite Shrine initialization failed',error);failure('The shrine could not load. Use Try again.');}}
init();
