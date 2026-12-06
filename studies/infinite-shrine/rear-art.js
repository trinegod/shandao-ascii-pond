import * as THREE from 'three';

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
