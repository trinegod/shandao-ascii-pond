import * as THREE from 'three';
import {createArcs} from './arc-renderer.js';
import {CELL,PERIOD,chamberSurface,cameraAt,drawingSize,foldAt} from './geometry.js';
import {createTapGesture} from './tap-gesture.js';
import {vertex,fragment,postVertex,postFragment} from './shaders.js';
import {foldedPathMarkup,FOLDED_PATH_BOUNDS} from './brand-direction-assets.js';
const canvas=document.querySelector('#scene'),brand=document.querySelector('#brand'),hint=document.querySelector('#hint'),status=document.querySelector('#status');
brand.innerHTML=foldedPathMarkup();
const tones={white:'#fffdf5',silver:'#c9c6bd',champagne:'#e3c993'},tone=new URLSearchParams(location.search).get('markTone');
if(Object.hasOwn(tones,tone))brand.style.setProperty('--mark-ink',tones[tone]);
const left=brand.querySelector('.fold-left'),right=brand.querySelector('.fold-right'),latin=brand.querySelector('.fold-latin');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),forcedStill=new URLSearchParams(location.search).get('motion')==='still';
let renderer,target,material,postMaterial,geometry,postGeometry,chambers,arcs,raf=0,time=0,last=0,lastPaint=0,paused=false,disposed=false,lost=false,frames=0;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(86,1,.06,64),postScene=new THREE.Scene(),postCamera=new THREE.Camera();
const roots=[],frustum=new THREE.Frustum(),viewProjection=new THREE.Matrix4();
const still=()=>forcedStill||reduced.matches;
function mark(){const f=foldAt(time,still()),h=FOLDED_PATH_BOUNDS.hingeX;
 left.setAttribute('transform',`translate(${h} ${f.lift}) scale(${f.scale} 1) skewY(${-(1-f.scale)*26}) translate(${-h} 0)`);
 right.setAttribute('transform',`translate(${h} ${f.lift}) scale(${f.scale} 1) skewY(${(1-f.scale)*26}) translate(${-h} 0)`);
 left.style.opacity=right.style.opacity=String(f.opacity);latin.style.opacity=String(f.latin*.85);brand.dataset.assembly=f.scale===1?'complete':'unfolding';
}
function resize(){if(disposed||!renderer)return;const w=canvas.clientWidth,h=canvas.clientHeight,s=drawingSize(w,h,devicePixelRatio||1);renderer.setSize(s.width,s.height,false);target.setSize(s.width,s.height);postMaterial.uniforms.texel.value.set(1/s.width,1/s.height);arcs?.resize(s.width,s.height);camera.aspect=w/h;camera.updateProjectionMatrix();paint();}
function paint(){if(disposed||lost||!renderer)return;const frozen=still();canvas.setAttribute('role',frozen?'img':'button');canvas.setAttribute('tabindex',frozen?'-1':'0');if(frozen)canvas.removeAttribute('aria-pressed');else canvas.setAttribute('aria-pressed',String(paused));canvas.setAttribute('aria-label',frozen?'Amber wireframe chambers. A complete still view with motion reduced.':`Amber wireframe chambers. Tap, Enter or Space to ${paused?'resume':'pause'}.`);const pose=cameraAt(still()?4:time);camera.position.set(pose.x,pose.y,pose.z);camera.rotation.set(pose.pitch,pose.yaw,pose.roll);material.uniforms.phase.value=(time%PERIOD)/PERIOD*Math.PI*2;
 camera.updateMatrixWorld();viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(viewProjection);let visible=0;for(const root of roots)if(frustum.intersectsBox(root.bounds))chambers.setMatrixAt(visible++,root.matrix);chambers.count=visible;chambers.instanceMatrix.needsUpdate=true;canvas.dataset.visibleChambers=String(visible);canvas.dataset.triangles=String(geometry.index.count/3*visible);
 canvas.dataset.arcs=String(arcs.update(time,still()));renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(postScene,postCamera);mark();frames++;
 Object.assign(canvas.dataset,{version:'folded-path-voltage-v2',frames:String(frames),time:time.toFixed(3),phase:((time%PERIOD)/PERIOD).toFixed(5),mode:still()?'still':paused?'paused':'playing'});
}
function tick(now){raf=0;if(disposed||lost||document.hidden)return;if(!last)last=now;const delta=Math.min((now-last)/1000,.1);last=now;if(!paused&&!still())time+=delta;
 if(!paused&&!still()&&now-lastPaint>=1000/30){lastPaint=now;paint();}if(!paused&&!still())raf=requestAnimationFrame(tick);
}
function start(){if(!raf&&!disposed&&!lost&&!document.hidden&&!paused&&!still()){last=0;raf=requestAnimationFrame(tick);}}
function toggle(){if(disposed||lost)return;if(still()){status.textContent='Reduced motion is on. The complete scene is shown as a still.';return;}paused=!paused;canvas.setAttribute('aria-pressed',String(paused));canvas.setAttribute('aria-label',`Amber wireframe chambers. Tap, Enter or Space to ${paused?'resume':'pause'}.`);status.textContent=paused?'Animation paused.':'Animation resumed.';hint.textContent=paused?'Tap to resume':'Tap to pause';hint.classList.toggle('visible',paused);if(paused){cancelAnimationFrame(raf);raf=0;paint();}else start();}
const gesture=createTapGesture();
canvas.addEventListener('pointerdown',gesture.down);canvas.addEventListener('pointermove',gesture.move);canvas.addEventListener('pointerup',e=>{if(gesture.up(e))toggle();});canvas.addEventListener('pointercancel',gesture.cancel);canvas.addEventListener('pointerleave',gesture.cancel);
canvas.addEventListener('keydown',e=>{if((e.code==='Space'||e.key==='Enter')&&!e.repeat){e.preventDefault();toggle();}});
canvas.addEventListener('focus',()=>{hint.classList.add('visible');});canvas.addEventListener('blur',()=>{if(!paused)hint.classList.remove('visible');});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;if(!document.hidden)start();});
reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;paint();start();});
window.addEventListener('resize',resize);
function dispose(){disposed=true;cancelAnimationFrame(raf);raf=0;arcs?.dispose();chambers?.dispose();geometry?.dispose();material?.dispose();postGeometry?.dispose();postMaterial?.dispose();target?.dispose();renderer?.dispose();}
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted)dispose();});
window.addEventListener('pageshow',()=>{last=0;start();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);document.querySelector('#failure').hidden=false;brand.style.opacity='1';left.removeAttribute('transform');right.removeAttribute('transform');left.style.opacity=right.style.opacity='1';latin.style.opacity='.85';});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'default'});renderer.setClearColor(0x050200,1);renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
 target=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
 const surface=chamberSurface(3);geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(surface.positions,3));geometry.setAttribute('normal',new THREE.Float32BufferAttribute(surface.normals,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(surface.uvs,2));geometry.setAttribute('edgeMask',new THREE.Float32BufferAttribute(surface.edges,4));geometry.setIndex(surface.indices);
 arcs=createArcs(scene);material=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:{phase:{value:0},arcLights:{value:arcs.lights}}});
 chambers=new THREE.InstancedMesh(geometry,material,9*8);const matrix=new THREE.Matrix4();let n=0;
 for(let z=-6;z<=1;z++)for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){matrix.makeTranslation(x*CELL,y*CELL,z*CELL);chambers.setMatrixAt(n++,matrix);const center=new THREE.Vector3(x*CELL,y*CELL,z*CELL);roots.push({matrix:matrix.clone(),bounds:new THREE.Box3(center.clone().addScalar(-CELL/2),center.clone().addScalar(CELL/2))});}
 chambers.instanceMatrix.needsUpdate=true;chambers.frustumCulled=false;scene.add(chambers);canvas.dataset.instances=String(n);canvas.dataset.triangles=String(surface.indices.length/3*n);
 postMaterial=new THREE.ShaderMaterial({vertexShader:postVertex,fragmentShader:postFragment,uniforms:{sceneTex:{value:target.texture},texel:{value:new THREE.Vector2(1,1)}}});postGeometry=new THREE.PlaneGeometry(2,2);postScene.add(new THREE.Mesh(postGeometry,postMaterial));
 resize();document.body.dataset.status='ready';start();
}catch(error){dispose();console.error('Folded Path initialization failed',error);document.querySelector('#failure').hidden=false;left.style.opacity=right.style.opacity='1';latin.style.opacity='.85';document.body.dataset.status='failed';}
