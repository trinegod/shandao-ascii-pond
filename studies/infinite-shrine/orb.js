import * as THREE from 'three';
import {ORB_POSITION} from './ritual.js';
export function createOrb(gltf){
 const root=new THREE.Group(),inner=new THREE.Group();root.add(inner);root.position.fromArray(ORB_POSITION);root.scale.setScalar(8);inner.position.y=-.179;
 const sphere=gltf.scene.getObjectByName('orb'),fragments=gltf.scene.getObjectByName('fragments');
 if(!sphere||!fragments)throw new Error('Divination Orb parts are missing.');inner.add(sphere,fragments);
 const dark=new THREE.MeshPhysicalMaterial({color:0x102c2e,emissive:0x0b3735,emissiveIntensity:.3,metalness:.6,roughness:.24,clearcoat:1,clearcoatRoughness:.12});
 const crystal=new THREE.MeshStandardMaterial({color:0xd1e7c8,emissive:0x79c9b8,emissiveIntensity:.8,metalness:.4,roughness:.2});
 sphere.traverse(n=>{if(n.isMesh)n.material=dark;});fragments.traverse(n=>{if(n.isMesh)n.material=crystal;});
 const rim=new THREE.Mesh(new THREE.SphereGeometry(.0915,48,32),new THREE.ShaderMaterial({uniforms:{charge:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:`varying vec3 normalW;varying vec3 positionW;void main(){vec4 world=modelMatrix*vec4(position,1.);positionW=world.xyz;normalW=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*world;}`,
  fragmentShader:`varying vec3 normalW;varying vec3 positionW;uniform float charge;void main(){vec3 view=normalize(cameraPosition-positionW);float rim=pow(1.-max(0.,dot(normalize(normalW),view)),3.15);vec3 ink=mix(vec3(.25,.64,.57),vec3(.94,.87,.62),charge);gl_FragColor=vec4(ink*(1.+charge*1.1),rim*(.72+charge*.28));}`
 }));sphere.add(rim);
 const mixer=new THREE.AnimationMixer(inner);if(gltf.animations[0])mixer.clipAction(gltf.animations[0]).play();
 return {root,sphere,fragments,update(t,charge){mixer.setTime(t*.7);rim.material.uniforms.charge.value=charge;dark.emissiveIntensity=.2+charge*1.1;crystal.emissiveIntensity=.8+charge*2.1;},dispose(){mixer.stopAllAction();mixer.uncacheRoot(inner);}};
}
