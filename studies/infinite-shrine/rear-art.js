import * as THREE from 'three';
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js';

// Original Western numerals, inspired by the supplied calligraphy's broad
// angular heads, cut counters and tapering terminals. This is not Tibetan text.
// Transparent black pigment only: the plaster itself supplies the background.
export function createPaintedTag(){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=768;
 const c=canvas.getContext('2d');c.fillStyle='#030405';
 const numerals=[
  // 1: rising flag, substantial downstroke and a long cut-brush terminal.
  'M12 157 L124 52 L202 72 L169 116 L160 586 L216 726 L112 644 L88 174 L28 216 Z',
  // 9: an open diamond counter over a descending hooked stem.
  'M17 110 L62 53 L180 52 L218 99 L200 565 L151 641 L65 716 L132 557 L143 316 L73 352 L12 290 L10 153 Z M76 139 L142 119 L144 243 L91 275 L70 239 Z',
  // 8: two distinct angular bowls; counters remain open at phone scale.
  'M47 54 L173 53 L220 115 L201 261 L158 334 L210 420 L211 583 L156 656 L57 649 L8 575 L15 413 L61 334 L15 255 L12 132 Z M82 134 L141 121 L151 218 L110 272 L73 222 Z M93 398 L151 440 L149 551 L103 587 L70 533 L71 447 Z',
  // 3: two right-hand bowls with an open left edge and a blade-like foot.
  'M9 67 L182 51 L218 109 L204 253 L146 325 L211 385 L215 576 L164 638 L217 721 L130 654 L32 651 L5 602 L113 584 L150 534 L141 427 L99 388 L41 407 L49 329 L131 273 L152 219 L148 138 L15 148 L49 112 Z'
 ];
 for(let i=0;i<numerals.length;i++){
  c.save();
  // The right timber occupies texture x749–851. Put 3's open edge beyond
  // that post, so the structural upright cannot turn its silhouette into B.
  c.translate(i===3?858:28+i*242,9);if(i===3)c.scale(.66,1);
  c.fill(new Path2D(numerals[i]),'evenodd');
  // Fine parallel cuts echo a split nib without weakening the black mass.
  c.globalCompositeOperation='destination-out';c.globalAlpha=.34;c.strokeStyle='#000';c.lineWidth=3;
  const cuts=['M143 153 L137 562 L177 660','M179 140 L167 543 L129 613','M182 446 L181 566 L156 601','M179 438 L182 554 L162 591'];
  c.stroke(new Path2D(cuts[i]));c.restore();
 }
 // Two restrained pen-lift diamonds refer to the reference's upper accents.
 c.fill(new Path2D('M121 12 L148 27 L130 48 L103 32 Z M601 9 L630 25 L613 46 L585 30 Z'));
 return canvas;
}

export function removeRearPanel(shrine){
 const body=shrine.getObjectByName('shrine-body');if(!body?.isMesh)throw new Error('Shrine rear body is missing.');
 const source=body.geometry;
 if(source.index?.count!==7602)throw new Error('Unexpected shrine geometry; rear repair requires the inspected original mesh.');
 const geometry=source.clone();
 // These 20 triangles are the inset plaque/reveals/bands, not structural posts.
 const count=source.index?source.index.count:source.attributes.position.count,kept=[];
 for(let i=0;i<count;i++)if(Math.floor(i/3)<632||Math.floor(i/3)>651)kept.push(source.index?source.index.getX(i):i);
 geometry.setIndex(kept);geometry.computeBoundingSphere();body.geometry=geometry;
 const patchGeometry=new THREE.PlaneGeometry(.84,2.15);const color=new Float32Array(patchGeometry.attributes.position.count*3);
 for(let i=0;i<color.length;i+=3){color[i]=.8069522380828857;color[i+1]=.7835378050804138;color[i+2]=.7454041838645935;}
 patchGeometry.setAttribute('color',new THREE.BufferAttribute(color,3));
 const patch=new THREE.Mesh(patchGeometry,body.material);patch.name='rear-plaster-repair';patch.position.set(0,1.675,-1.53);patch.rotation.y=Math.PI;shrine.add(patch);
}

export function addRearTag(shrine){
 const texture=new THREE.CanvasTexture(createPaintedTag());texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
 const material=new THREE.MeshStandardMaterial({map:texture,transparent:true,roughness:.98,metalness:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 shrine.updateMatrixWorld(true);
 const group=new THREE.Group();group.name='painted-1983-tag';
 const center=shrine.localToWorld(new THREE.Vector3(0,1.79,-1.57));
 const orientation=new THREE.Euler(0,Math.PI,0),size=new THREE.Vector3(3.02,2.34,.18),inverse=shrine.matrixWorld.clone().invert();
 // Project onto the actual plaster and raised wooden posts so the paint follows
 // their surfaces through oblique views instead of floating in front of them.
 for(const name of ['shrine-body','rear-plaster-repair']){
  const geometry=new DecalGeometry(shrine.getObjectByName(name),center,orientation,size);geometry.applyMatrix4(inverse);
  group.add(new THREE.Mesh(geometry,material));
 }
 shrine.add(group);return group;
}
