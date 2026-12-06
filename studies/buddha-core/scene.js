import * as THREE from 'three';
import {ARM_AXES,PANEL_COUNT,PANELS_PER_ARM,PERIOD,panelPose,corePose,viewportSize} from './motion.js';
import {createPulseField} from './pulse-field.js';
import {panelVertex,panelFragment,faceVertex,faceFragment,coreGlowVertex,coreGlowFragment} from './shaders.js';
import {createTapGesture} from './tap-gesture.js';
import {alignedCoreOffset,FACE_SIZE} from './core-layout.js';
import {createBrandMask,MARKED_PANELS,PANEL_MARKS} from './brand-mark.js';

const canvas=document.querySelector('#scene'),status=document.querySelector('#status'),failure=document.querySelector('#failure');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forceStill=new URLSearchParams(location.search).get('motion')==='still';
const isStill=()=>reduced.matches||forceStill;
const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-4,4,4,-4,.1,50);
camera.position.set(8,6.1,8);camera.lookAt(0,0,0);camera.updateMatrixWorld();
const world=new THREE.Group();scene.add(world);
let renderer,panels,panelGeometry,panelMaterial,face,faceGeometry,faceMaterial,texture,brandTexture,cube,cubeGeometry,cubeMaterial,cubeEdges,cubeLineMaterial,cubeGlowMaterial;
let raf=0,time=0,last=0,lastPaint=0,frames=0,pulses=0,dead=false,lost=false,ready=false;
const pulseField=createPulseField();
const dummy=new THREE.Object3D(),normal=new THREE.Vector3(0,0,1),axis=new THREE.Vector3(),turn=new THREE.Quaternion(),euler=new THREE.Euler();
const energy=new Float32Array(PANEL_COUNT),shade=new Float32Array(PANEL_COUNT);
const bases=ARM_AXES.map(v=>new THREE.Quaternion().setFromUnitVectors(normal,new THREE.Vector3(...v)));
const faceAnchor=new THREE.Vector3().copy(camera.position).normalize().multiplyScalar(1.05);
const faceTilt=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-.07);
const coreBaseColor=new THREE.Color(0xa2ad9f),coreLitColor=new THREE.Color(0xf2dfa8);
function paint(){
 if(!ready||dead||lost)return;
 const still=isStill(),t=still?0:time,pulse=pulseField.sample(t,still),core=corePose(t,still);
 // Depth comes from the individual panel sequence, rather than whole-scene sway.
 world.rotation.y=0;world.position.y=0;
 let n=0,openSum=0;
 for(let arm=0;arm<ARM_AXES.length;arm++)for(let i=0;i<PANELS_PER_ARM;i++){
  const p=panelPose(t,arm,i,still,pulse.energy*.22);axis.set(...ARM_AXES[arm]);
  dummy.position.copy(axis).multiplyScalar(p.radius);
  if(arm<2)dummy.position.z+=p.slide;else dummy.position.x+=p.slide;
  turn.setFromEuler(euler.set(p.tiltX,p.tiltY,p.twist));
  dummy.quaternion.copy(bases[arm]).multiply(turn);dummy.scale.setScalar(1);dummy.updateMatrix();panels.setMatrixAt(n,dummy.matrix);
  const wave=pulseField.waveAt(p.radius);
  energy[n]=Math.min(1,wave+.10*p.opening);openSum+=p.opening;n++;
 }
 panels.instanceMatrix.needsUpdate=true;panelGeometry.attributes.energy.needsUpdate=true;
 panelMaterial.uniforms.clock.value=t;
 cube.rotation.set(core.tilt,core.turn,0);
 cubeLineMaterial.opacity=.30+pulse.energy*.55;
 cubeLineMaterial.color.copy(coreBaseColor).lerp(coreLitColor,pulse.energy*.8);
 cubeGlowMaterial.uniforms.charge.value=pulse.energy;
 face.position.copy(faceAnchor);face.position.y+=.015;
 face.quaternion.copy(camera.quaternion).multiply(faceTilt);
 faceMaterial.uniforms.reveal.value=still?1:Math.min(1,time/1.1);
 faceMaterial.uniforms.charge.value=still?0:pulse.energy;
 faceMaterial.uniforms.pulseBands.value=pulse.bands;
 canvas.setAttribute('role',still?'img':'button');canvas.tabIndex=still?-1:0;
 canvas.setAttribute('aria-label',still?'Buddha Core. A complete still view of the illustrated face and six panel stacks.':'Buddha Core. Tap, Enter or Space to add a gentle ripple. Existing ripples keep flowing.');
 renderer.render(scene,camera);frames++;
 Object.assign(canvas.dataset,{version:'buddha-core-v8',mode:still?'still':'playing',time:time.toFixed(3),frames:String(frames),phase:((t%PERIOD)/PERIOD).toFixed(4),opening:(openSum/PANEL_COUNT).toFixed(4),pulses:String(pulses),activePulses:String(pulse.active),oldestPulseAge:pulse.oldestAge.toFixed(3),charge:pulse.energy.toFixed(3),panels:String(PANEL_COUNT),coreTurn:core.turn.toFixed(6),coreTilt:String(core.tilt),coreRest:String(core.turn===0||core.turn===Math.PI*2),markedPanels:MARKED_PANELS.join(','),panelGlyphs:'山,道',sideSymbols:'wheel,yin-yang,mudra,mirrored-mudra',markedFaces:'6',horizontalGlyphTurn:'90deg-ccw'});
}
function resize(){
 if(!renderer||dead)return;
 const s=viewportSize(canvas.clientWidth,canvas.clientHeight,devicePixelRatio||1);
 renderer.setSize(s.width,s.height,false);Object.assign(camera,{left:s.left,right:s.right,top:s.top,bottom:s.bottom});camera.updateProjectionMatrix();paint();
}
function tick(now){
 raf=0;if(dead||lost||document.hidden||isStill())return;
 if(!last)last=now;time+=Math.min((now-last)/1000,.08);last=now;
 if(now-lastPaint>=1000/60){lastPaint=now-((now-lastPaint)%(1000/60));paint();}
 raf=requestAnimationFrame(tick);
}
function start(){if(ready&&!raf&&!dead&&!lost&&!document.hidden&&!isStill()){last=0;raf=requestAnimationFrame(tick);}}
function awaken(){
 if(!ready||dead||lost||isStill()||!pulseField.trigger(time))return;
 pulses++;status.textContent=pulses%2?'A ripple joins the flowing light.':'Another ripple joins without restarting the flow.';paint();
}
const gesture=createTapGesture();
canvas.addEventListener('pointerdown',gesture.down);canvas.addEventListener('pointermove',gesture.move);
canvas.addEventListener('pointerup',e=>{if(gesture.up(e))awaken();});canvas.addEventListener('pointercancel',gesture.cancel);canvas.addEventListener('pointerleave',gesture.cancel);
canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.code==='Space')&&!e.repeat){e.preventDefault();awaken();}});
canvas.addEventListener('click',e=>{if(e.detail===0)awaken();});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;if(!document.hidden)start();});
reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;paint();start();});
window.addEventListener('resize',resize);
function dispose(){if(dead)return;dead=true;cancelAnimationFrame(raf);raf=0;panels?.dispose();panelGeometry?.dispose();panelMaterial?.dispose();faceGeometry?.dispose();faceMaterial?.dispose();texture?.dispose();brandTexture?.dispose();cubeGeometry?.dispose();cubeMaterial?.dispose();cubeEdges?.dispose();cubeLineMaterial?.dispose();cubeGlowMaterial?.dispose();renderer?.dispose();}
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted)dispose();});
window.addEventListener('pageshow',()=>{last=0;start();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;failure.hidden=false;document.body.dataset.status='graphics-lost';});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
async function init(){
 try{
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'default'});renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
  panelGeometry=new THREE.PlaneGeometry(1.36,1.36);
  for(let i=0;i<PANEL_COUNT;i++)shade[i]=(i%6)/5;
  panelGeometry.setAttribute('energy',new THREE.InstancedBufferAttribute(energy,1));
  panelGeometry.setAttribute('shade',new THREE.InstancedBufferAttribute(shade,1));
  const marks=new Float32Array(PANEL_COUNT),horizontal=new Float32Array(PANEL_COUNT);
  for(const mark of PANEL_MARKS){marks[mark.panel]=mark.slot;horizontal[mark.panel]=mark.horizontal;}
  panelGeometry.setAttribute('brand',new THREE.InstancedBufferAttribute(marks,1));
  panelGeometry.setAttribute('brandHorizontal',new THREE.InstancedBufferAttribute(horizontal,1));
  brandTexture=new THREE.CanvasTexture(createBrandMask());brandTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  panelMaterial=new THREE.ShaderMaterial({vertexShader:panelVertex,fragmentShader:panelFragment,side:THREE.DoubleSide,uniforms:{brandMask:{value:brandTexture},clock:{value:0}}});
  panels=new THREE.InstancedMesh(panelGeometry,panelMaterial,PANEL_COUNT);panels.frustumCulled=false;world.add(panels);
  cube=new THREE.Group();cubeGeometry=new THREE.BoxGeometry(1.5,1.5,1.5);
  cubeMaterial=new THREE.MeshBasicMaterial({color:0x080c0a,transparent:true,opacity:.3,depthWrite:false});
  cube.add(new THREE.Mesh(cubeGeometry,cubeMaterial));
  cubeEdges=new THREE.EdgesGeometry(cubeGeometry);cubeLineMaterial=new THREE.LineBasicMaterial({color:0xa2ad9f,transparent:true,opacity:.32});
  cube.add(new THREE.LineSegments(cubeEdges,cubeLineMaterial));world.add(cube);
  cubeGlowMaterial=new THREE.ShaderMaterial({vertexShader:coreGlowVertex,fragmentShader:coreGlowFragment,uniforms:{charge:{value:0}},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
  const cubeGlow=new THREE.Mesh(cubeGeometry,cubeGlowMaterial);cubeGlow.renderOrder=2;cube.add(cubeGlow);
  texture=await new THREE.TextureLoader().loadAsync('./assets/buddha-illustration.jpg');
  if(dead){texture.dispose();return;}
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  faceGeometry=new THREE.PlaneGeometry(FACE_SIZE,FACE_SIZE);
  faceMaterial=new THREE.ShaderMaterial({vertexShader:faceVertex,fragmentShader:faceFragment,uniforms:{artwork:{value:texture},reveal:{value:0},charge:{value:0},pulseBands:{value:pulseField.sample(0).bands}},transparent:true,depthWrite:true,side:THREE.DoubleSide});
  face=new THREE.Mesh(faceGeometry,faceMaterial);face.renderOrder=1;world.add(face);
  const facePosition=faceAnchor.clone();facePosition.y+=.015;
  cube.position.copy(alignedCoreOffset(camera,facePosition,camera.quaternion.clone().multiply(faceTilt)));
  ready=true;resize();document.body.dataset.status='ready';start();
 }catch(error){dispose();failure.hidden=false;canvas.setAttribute('role','img');canvas.tabIndex=-1;canvas.setAttribute('aria-label','Buddha Core could not load.');document.body.dataset.status='failed';console.error('Buddha Core initialization failed',error);}
}
init();
