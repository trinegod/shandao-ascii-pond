import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {smooth,cameraPose,doorAt,drawingSize,transition,transitionAt} from './motion.js';
import {createPortalMark} from './portal-mark.js';
import {createTapGesture} from './tap-gesture.js';
import {fieldVertex,fieldFragment,waterShader,haloVertex,haloFragment} from './shaders.js';

const canvas=document.querySelector('#scene'),status=document.querySelector('#status');
const media=matchMedia('(prefers-reduced-motion: reduce)'),forcedStill=new URLSearchParams(location.search).get('motion')==='still';
const still=()=>forcedStill||media.matches;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(48,1,.1,120);
scene.background=new THREE.Color('#050b12');scene.fog=new THREE.FogExp2('#050b12',.012);
let renderer,water,field,shrine,leftDoor,rightDoor,mark,markLight,portalHalo;
let raf=0,last=0,time=0,lastPaint=0,frames=0,ready=false,lost=false,disposed=false,closer=false,approach=0,door=0;
let zoomTransition=transition(0,0,0),doorTransition=null,holdUntil=0,autoOrigin=0,activations=0;
const halos=[],lanterns=[],lanternLights=[],lanternHalos=[];

function halo(color,size,position,power=.5){
 const material=new THREE.ShaderMaterial({vertexShader:haloVertex,fragmentShader:haloFragment,uniforms:{ink:{value:new THREE.Color(color)},power:{value:power}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(size,size),material);mesh.position.copy(position);scene.add(mesh);halos.push(mesh);return mesh;
}
function makeEnvironment(){
 const positions=[];
 for(let z=-85;z<=19;z+=.42)for(let x=-70;x<=70;x+=.42)positions.push(x,0,z);
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 field=new THREE.Points(geometry,new THREE.ShaderMaterial({vertexShader:fieldVertex,fragmentShader:fieldFragment,uniforms:{time:{value:0},resolution:{value:900}},transparent:true,depthWrite:false}));
 field.frustumCulled=false;scene.add(field);
 halo('#244255',27,new THREE.Vector3(0,5,-35),.08);
 water=new Reflector(new THREE.PlaneGeometry(220,220,160,160),{textureWidth:768,textureHeight:768,clipBias:.002,multisample:0,shader:waterShader});water.rotation.x=-Math.PI/2;water.position.y=.07;
 // Blend the distant surface into the actual scene background. Draw before
 // transparent points so near-water opacity cannot cover the light field.
 water.material.transparent=true;water.renderOrder=-1;scene.add(water);
 scene.add(new THREE.HemisphereLight(0xc3dfec,0x142432,2.7));
 const key=new THREE.DirectionalLight(0xc5e4fa,3.4);key.position.set(-5,9,6);scene.add(key);
 const rim=new THREE.DirectionalLight(0x81b2b8,2.4);rim.position.set(5,5,-5);scene.add(rim);
 const warm=new THREE.DirectionalLight(0xe1b77d,1.5);warm.position.set(-4,3,4);scene.add(warm);
}
function harmonize(root){
 root.traverse(node=>{if(!node.isMesh)return;
  node.material=node.material.clone();node.material.roughness=.73;node.material.metalness=.14;node.material.color.setHex(0x9ab5b0);
  const c=node.geometry.getAttribute('color');if(c){
   for(let i=0;i<c.count;i++){
    const r=c.getX(i),g=c.getY(i),b=c.getZ(i),lum=r*.2126+g*.7152+b*.0722;
    c.setXYZ(i,r*.38+lum*.55,g*.38+lum*.64,b*.38+lum*.68);
   }c.needsUpdate=true;
  }
 });
}
async function loadModels(){
 const loader=new GLTFLoader();const [s,l]=await Promise.all([loader.loadAsync('assets/ancestral-shrine.glb'),loader.loadAsync('assets/stone-lantern.glb')]);
 shrine=s.scene;shrine.position.y=-.035;harmonize(shrine);scene.add(shrine);
 leftDoor=shrine.getObjectByName('door-left-leaf');rightDoor=shrine.getObjectByName('door-right-leaf');
 if(!leftDoor||!rightDoor)throw new Error('Required shrine hinges are missing.');leftDoor.rotation.y=rightDoor.rotation.y=0;
 const template=l.scene;harmonize(template);
 const paneMat=new THREE.MeshBasicMaterial({color:0xffd28a,toneMapped:false});
 const paneGeometry=new THREE.PlaneGeometry(.106,.135);
 for(const side of [-1,1]){
  const lantern=template.clone(true);lantern.scale.setScalar(1.3);lantern.position.set(side*2.2,-.035,1.05);scene.add(lantern);lanterns.push(lantern);
  for(let i=0;i<4;i++){
   const pane=new THREE.Mesh(paneGeometry,paneMat);pane.position.set(Math.sin(i*Math.PI/2)*.116,.9896,Math.cos(i*Math.PI/2)*.116);pane.rotation.y=i*Math.PI/2;lantern.add(pane);
  }
  const light=new THREE.PointLight(0xffbd6a,12,6.5,2);light.position.copy(lantern.position).add(new THREE.Vector3(0,1.3*.99,0));scene.add(light);lanternLights.push(light);
  lanternHalos.push(halo('#ffbf68',1.3,light.position,.5));
 }
 const markMap=new THREE.CanvasTexture(createPortalMark());markMap.colorSpace=THREE.SRGBColorSpace;
 mark=new THREE.Mesh(new THREE.PlaneGeometry(.76,1.52),new THREE.MeshBasicMaterial({map:markMap,color:0xffe2b5,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));mark.position.set(0,1.78,-.49);scene.add(mark);
 markLight=new THREE.PointLight(0xffd395,0,5,2);markLight.position.set(0,1.78,.25);scene.add(markLight);
 portalHalo=halo('#f5c47a',2.2,new THREE.Vector3(0,1.78,-.51),.12);
 const portal=new THREE.Mesh(new THREE.PlaneGeometry(1.03,2.28),new THREE.MeshBasicMaterial({color:0x060c11}));portal.position.set(0,1.78,-.55);scene.add(portal);
 const border=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(.9,2.12)),new THREE.LineBasicMaterial({color:0x9f8055,transparent:true,opacity:.5}));border.position.set(0,1.78,-.53);scene.add(border);
}
function render(){
 if(!ready||disposed||lost)return;
 const frozen=still(),t=frozen?12:time;approach=transitionAt(zoomTransition,time);
 if(frozen)approach=closer?1:0;
 if(doorTransition&&time<=holdUntil)door=transitionAt(doorTransition,time);else {if(doorTransition){autoOrigin=holdUntil;doorTransition=null;}door=closer?1:doorAt(t-autoOrigin);}
 if(frozen)door=1;
 leftDoor.rotation.y=door*1.42;rightDoor.rotation.y=-door*1.42;
 mark.material.opacity=smooth((door-.2)/.6);markLight.intensity=.2+door*11.8;portalHalo.material.uniforms.power.value=.02+door*.23;
 const pose=cameraPose(camera.aspect,approach);camera.position.set(pose.x,pose.y,pose.z);camera.lookAt(0,pose.targetY,0);camera.updateMatrixWorld();
 for(const h of halos)h.quaternion.copy(camera.quaternion);
 // The portal glow stays on the rear wall, behind the door leaves.
 portalHalo.rotation.set(0,0,0);
 field.material.uniforms.time.value=t;
 water.material.uniforms.time.value=t;water.material.uniforms.energy.value=door;
 lanternLights.forEach((light,i)=>{const flicker=Math.sin(t*2.3+i*.7);light.intensity=12+flicker*.3;lanternHalos[i].material.uniforms.power.value=.39+flicker*.025;});
 renderer.render(scene,camera);frames++;
 const bounds=new THREE.Box3().setFromObject(shrine);let minX=1,minY=1,maxX=-1,maxY=-1;
 for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
  const p=new THREE.Vector3(x,y,z).project(camera);minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minY=Math.min(minY,p.y);maxY=Math.max(maxY,p.y);
 }
 Object.assign(canvas.dataset,{version:'infinite-shrine-v2',mode:frozen?'still':'playing',time:time.toFixed(3),frames:String(frames),door:door.toFixed(3),approach:approach.toFixed(3),activations:String(activations),models:'ancestral-shrine,stone-lantern',environment:'water-bound-point-field',lanterns:'2',markCenterY:'1.78',points:String(field.geometry.attributes.position.count),shrineBounds:[minX,minY,maxX,maxY].map(n=>n.toFixed(3)).join(','),drawCalls:String(renderer.info.render.calls),triangles:String(renderer.info.render.triangles)});
}
function resize(){if(!renderer||disposed)return;const w=canvas.clientWidth,h=canvas.clientHeight,s=drawingSize(w,h,devicePixelRatio||1);renderer.setSize(s.width,s.height,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(field)field.material.uniforms.resolution.value=s.height;render();}
function tick(now){raf=0;if(disposed||lost||document.hidden||!ready)return;if(!last)last=now;time+=Math.min((now-last)/1000,.08);last=now;if(now-lastPaint>=1000/30){lastPaint=now;render();}if(!still())raf=requestAnimationFrame(tick);}
function start(){if(!raf&&!disposed&&!lost&&ready&&!document.hidden&&!still()){last=0;raf=requestAnimationFrame(tick);}}
function activate(){
 if(!ready||disposed||lost)return;closer=!closer;activations++;
 zoomTransition=transition(approach,closer?1:0,time,2.8);doorTransition=transition(door,closer?1:0,time,3.5);holdUntil=closer?Infinity:time+7;
 canvas.setAttribute('aria-label',closer?'Shrine doors open. Tap or press Enter to return to the water.':'Infinite Shrine. Tap or press Enter to approach and open the doors.');
 status.textContent=closer?'Approaching the shrine. The doors reveal 山道, Shandao.':'Returning to the water.';render();start();
}
const gesture=createTapGesture();canvas.addEventListener('pointerdown',gesture.down);canvas.addEventListener('pointermove',gesture.move);canvas.addEventListener('pointerup',e=>{if(gesture.up(e))activate();});canvas.addEventListener('pointercancel',gesture.cancel);canvas.addEventListener('pointerleave',gesture.cancel);
canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.code==='Space')&&!e.repeat){e.preventDefault();activate();}});canvas.addEventListener('click',e=>{if(e.detail===0)activate();});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;if(!document.hidden)start();});
media.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;render();start();});window.addEventListener('resize',resize);
function dispose(){disposed=true;cancelAnimationFrame(raf);raf=0;scene.traverse(o=>{o.geometry?.dispose();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{m.map?.dispose();m.dispose();});}});water?.getRenderTarget().dispose();renderer?.dispose();}
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted)dispose();});window.addEventListener('pageshow',()=>{last=0;start();});
function failure(message){cancelAnimationFrame(raf);raf=0;document.querySelector('#loading').hidden=true;document.querySelector('#failure').hidden=false;canvas.removeAttribute('tabindex');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Shrine visualization unavailable.');document.body.dataset.status='failed';status.textContent=message;}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;failure('Graphics were interrupted. Use Try again to reload the shrine.');});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
async function init(){try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'default'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 makeEnvironment();resize();await loadModels();if(disposed)return;ready=true;document.body.dataset.status='ready';document.querySelector('#loading').hidden=true;resize();start();
 }catch(error){console.error('Infinite Shrine initialization failed',error);failure('The shrine could not load. Use Try again.');}}
init();
