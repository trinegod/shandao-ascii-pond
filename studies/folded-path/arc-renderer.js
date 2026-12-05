import * as THREE from 'three';
import {ARC_SPECS,arcPath,arcState,branchingPath,strikeDistance} from './arcs.js';
import {CELL,PERIOD} from './geometry.js';

const vertex=`attribute vec3 startPoint;attribute vec3 endPoint;attribute vec2 ribbon;attribute float travel;attribute float strength;uniform vec2 resolution;uniform float progress;uniform float offsetZ;varying float vSide;varying float vStrength;varying float vDepth;
void main(){vec3 offset=vec3(0.,0.,offsetZ);vec4 a=projectionMatrix*viewMatrix*vec4(startPoint+offset,1.),b=projectionMatrix*viewMatrix*vec4(endPoint+offset,1.);vec2 delta=(b.xy/b.w-a.xy/a.w)*resolution;vec2 normal=vec2(-delta.y,delta.x)/max(length(delta),.00001);vec4 p=mix(a,b,ribbon.x);p.xy+=normal*ribbon.y*6.4/resolution*p.w;gl_Position=p;if(min(a.w,b.w)<.08||travel>progress)gl_Position=vec4(2.,2.,2.,1.);vSide=ribbon.y;vStrength=strength;vDepth=p.w;}`;
const fragment=`precision highp float;uniform float energy;varying float vSide;varying float vStrength;varying float vDepth;void main(){float d=abs(vSide),core=1.-smoothstep(.10,.34,d),halo=exp(-d*4.)*.29;float fog=(1.-smoothstep(25.,40.,vDepth));vec3 color=mix(vec3(1.,.30,.025),vec3(1.,.90,.48),core);gl_FragColor=vec4(color*2.0,(core+halo)*energy*vStrength*fog);}`;

export function createArcs(scene){
 const lights=Array.from({length:4},()=>new THREE.Vector4(0,0,0,0));
 const items=[],taps=[],resolution=new THREE.Vector2(1,1);
 const point=new THREE.Vector3(),direction=new THREE.Vector3(),end=new THREE.Vector3();
 const result={count:0,energy:0,tapEnergy:0,x:0,y:0};
 let cursor=0,sequence=0,lastStrike=-Infinity,dead=false;

 function writePath(item,path){
  const a=item.geometry.attributes.startPoint,b=item.geometry.attributes.endPoint;
  let n=0;
  for(const seg of path.segments)for(let i=0;i<6;i++){a.setXYZ(n,...seg.a);b.setXYZ(n,...seg.b);n++;}
  a.needsUpdate=b.needsUpdate=true;item.path=path;
 }
 function make(spec,tap=false){
  const path=tap?branchingPath([0,0,0],[0,1,0],1):arcPath(spec);
  const a=[],b=[],ribbon=[],travel=[],strength=[];
  for(const seg of path.segments)for(const[x,y]of [[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]]){
   a.push(...seg.a);b.push(...seg.b);ribbon.push(x,y);travel.push(seg.travel);strength.push(seg.strength);
  }
  const geometry=new THREE.BufferGeometry();
  // Register allocations immediately so partial construction also cleans up.
  const item={spec,path,geometry,material:null,mesh:null,tap,cycle:0};
  items.push(item);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(a,3));
  geometry.setAttribute('startPoint',new THREE.Float32BufferAttribute(a,3));
  geometry.setAttribute('endPoint',new THREE.Float32BufferAttribute(b,3));
  geometry.setAttribute('ribbon',new THREE.Float32BufferAttribute(ribbon,2));
  geometry.setAttribute('travel',new THREE.Float32BufferAttribute(travel,1));
  geometry.setAttribute('strength',new THREE.Float32BufferAttribute(strength,1));
  item.material=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false,depthTest:true,blending:THREE.AdditiveBlending,uniforms:{resolution:{value:resolution},progress:{value:0},energy:{value:0},offsetZ:{value:0}}});
  item.mesh=new THREE.Mesh(geometry,item.material);
  item.mesh.frustumCulled=false;item.mesh.visible=false;item.mesh.renderOrder=2;scene.add(item.mesh);
  return item;
 }
 function dispose(){
  if(dead)return;dead=true;
  for(const item of items){if(item.mesh)scene.remove(item.mesh);item.geometry.dispose();item.material?.dispose();}
 }
 try{
  for(const spec of ARC_SPECS)make(spec);
  for(let i=0;i<2;i++)taps.push(make({at:-Infinity,duration:1.45,intro:true},true));
 }catch(error){dispose();throw error;}
 return {
  lights,
  resize(w,h){resolution.set(w,h);},
  strike(x,y,camera,time){
   if(dead||time-lastStrike<.16)return false;
   camera.updateMatrixWorld();
   direction.set(x,y,.5).unproject(camera).sub(camera.position).normalize();
   const distance=strikeDistance(camera.position.toArray(),direction.toArray());
   point.copy(camera.position).addScaledVector(direction,distance);
   // Grow away from the finger along the viewing plane, with a short depth tail.
   end.set(x+(x>0?-.32:.32),Math.max(-.9,Math.min(.9,y+(y>0?-.32:.32))),.5).unproject(camera).sub(camera.position).normalize().multiplyScalar(distance).add(camera.position);
   end.z-=.25;
   const item=taps[cursor++%taps.length];
   writePath(item,branchingPath(point.toArray(),end.toArray(),++sequence*31));
   item.spec.at=time-.035;item.cycle=Math.floor(time/PERIOD);
   lastStrike=time;return true;
  },
  update(time,still,camera){
   result.count=0;result.energy=result.tapEnergy=0;result.x=result.y=0;
   for(const light of lights)light.w=0;
   for(const item of items){
    const state=arcState(item.spec,time,still),offset=item.tap?(Math.floor(time/PERIOD)-item.cycle)*CELL:0;
    item.mesh.visible=state.energy>0;
    item.material.uniforms.energy.value=state.energy;
    item.material.uniforms.progress.value=state.progress;
    item.material.uniforms.offsetZ.value=offset;
    if(state.energy<=0)continue;
    result.count++;
    // Keep four strongest sources, including taps, without growing the light budget.
    let weakest=0;
    for(let i=1;i<4;i++)if(lights[i].w<lights[weakest].w)weakest=i;
    if(state.energy>lights[weakest].w)lights[weakest].set(item.path.start[0],item.path.start[1],item.path.start[2]+offset,state.energy);
    if(item.tap)result.tapEnergy=Math.max(result.tapEnergy,state.energy);
    if(state.energy>result.energy){
     result.energy=state.energy;
     point.set(...item.path.start);point.z+=offset;point.project(camera);
     result.x=Math.max(-1,Math.min(1,point.x));result.y=Math.max(-1,Math.min(1,point.y));
    }
   }
   return result;
  },
  dispose
 };
}
