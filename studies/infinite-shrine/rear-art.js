import * as THREE from 'three';
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js';

// Original hand-lettered paths. No font, stock logo or reference image is used.
export function createPaintedTag(){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=768;
 const c=canvas.getContext('2d');c.lineCap='round';c.lineJoin='round';
 const letters={
  S:'M130 18 C99 -2 50 0 31 29 C8 62 54 78 88 83 C130 90 121 132 85 146 C57 159 22 153 7 136',
  H:'M38 5 L7 153 M137 0 L108 153 M17 82 Q72 67 120 71',
  A:'M-3 154 Q41 52 91 4 L117 155 M27 99 L111 88',
  N:'M1 151 L34 7 L108 143 L142 0',
  D:'M31 9 L1 155 M21 10 C172 -18 177 143 12 153',
  O:'M115 10 C42 -14 -10 57 8 117 C26 179 121 160 140 88 C152 42 151 14 115 10'
 };
 const row=(word,x,y,scale,advance)=>{
  for(let i=0;i<word.length;i++){
   c.save();c.translate(x+i*advance,y-(i%2)*12);c.transform(scale,-.13*scale,-.06*scale,scale,0,0);
   const path=new Path2D(letters[word[i]]);
   c.strokeStyle='rgba(13,30,26,.75)';c.lineWidth=33;c.stroke(path);
   c.strokeStyle='#d2d7b9';c.lineWidth=23;c.stroke(path);
   c.strokeStyle='rgba(240,236,202,.44)';c.lineWidth=5;c.translate(-3,-3);c.stroke(path);c.restore();
  }
 };
 row('SHAN',94,118,1.46,210);row('DAO',183,416,1.70,245);
 c.strokeStyle='#c2caaa';c.lineWidth=16;c.beginPath();c.moveTo(156,688);c.bezierCurveTo(374,622,674,678,885,611);c.stroke();
 // A few tapered drips make this paint attached to plaster, not a luminous sign.
 for(const [x,y,len,w] of [[117,327,47,5],[352,332,29,4],[595,316,58,4],[837,318,33,5],[210,655,38,4],[685,651,30,3]]){
  c.fillStyle='#c5cfad';c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x+w,y+len*.6,x,y+len);c.quadraticCurveTo(x-w,y+len*.6,x+w,y);c.fill();
 }
 let seed=917;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 c.globalCompositeOperation='destination-out';
 for(let i=0;i<1900;i++){c.globalAlpha=.10+random()*.30;c.fillRect(random()*1024,random()*768,1+random()*3,.5+random()*2);}
 c.globalCompositeOperation='source-over';c.globalAlpha=.22;c.fillStyle='#cdd3b4';
 for(let i=0;i<115;i++){const x=80+random()*850,y=95+random()*610;c.beginPath();c.arc(x,y,.4+random()*1.9,0,Math.PI*2);c.fill();}
 c.globalAlpha=1;return canvas;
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
 const group=new THREE.Group();group.name='painted-shandao-tag';
 const center=shrine.localToWorld(new THREE.Vector3(0,1.85,-1.57));
 const orientation=new THREE.Euler(0,Math.PI,0),size=new THREE.Vector3(2.68,2.02,.18),inverse=shrine.matrixWorld.clone().invert();
 // Project onto the actual plaster and raised wooden posts so the paint follows
 // their surfaces through oblique views instead of floating in front of them.
 for(const name of ['shrine-body','rear-plaster-repair']){
  const geometry=new DecalGeometry(shrine.getObjectByName(name),center,orientation,size);geometry.applyMatrix4(inverse);
  group.add(new THREE.Mesh(geometry,material));
 }
 shrine.add(group);return group;
}
