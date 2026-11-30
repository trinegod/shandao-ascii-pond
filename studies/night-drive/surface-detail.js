import * as T from './vendor/three.module.js';

// Merge each rigid car component once. The body and four wheel transforms
// remain independent, matching their actual animation without rebuilding.
function silhouetteGeometry(group){
  const positions=[];
  for(const child of group.children)if(child.isMesh){
    child.updateMatrix();const transformed=child.geometry.clone().applyMatrix4(child.matrix);
    const g=transformed.index?transformed.toNonIndexed():transformed;
    positions.push(...g.attributes.position.array);
    if(g!==transformed)g.dispose();transformed.dispose();
  }
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.computeBoundingSphere();return geometry;
}

// Red marks visible city surfaces; green marks the car. Main-scene depth keeps
// both selections behind their real occluders, with no screen-space rectangle.
export function createSurfaceDetail(renderer,city,car,sceneDepth){
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  const maskSize={value:new T.Vector2(1,1)};
  const material=new T.ShaderMaterial({
    uniforms:{sceneDepth:{value:sceneDepth},maskSize,tag:{value:new T.Vector3(1,0,0)}},
    vertexShader:`void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}`,
    fragmentShader:`precision highp float;uniform sampler2D sceneDepth;uniform vec2 maskSize;uniform vec3 tag;
      void main(){float front=texture2D(sceneDepth,gl_FragCoord.xy/maskSize).r;
      if(gl_FragCoord.z>front+.0000001)discard;gl_FragColor=vec4(tag,1.);}`,
    depthTest:false,depthWrite:false
  });
  const mesh=new T.InstancedMesh(city.geometry,material,city.count);
  mesh.instanceMatrix=city.instanceMatrix;
  mesh.boundingBox=city.boundingBox.clone();mesh.boundingSphere=city.boundingSphere.clone();
  const scene=new T.Scene();scene.add(mesh);
  const carMaterial=material.clone();carMaterial.uniforms.sceneDepth.value=sceneDepth;carMaterial.uniforms.maskSize=maskSize;carMaterial.uniforms.tag.value.set(0,1,0);
  const root=new T.Group();root.matrixAutoUpdate=false;scene.add(root);
  const pieces=[car.body,...car.wheels].map(source=>{
    const mesh=new T.Mesh(silhouetteGeometry(source),carMaterial);mesh.matrixAutoUpdate=false;root.add(mesh);return {source,mesh};
  });
  return {
    texture:target.texture,
    setSize(w,h){target.setSize(w,h);maskSize.value.set(w,h);},
    render(camera){
      root.matrix.copy(car.group.matrixWorld);root.matrixWorldNeedsUpdate=true;
      for(const {source,mesh} of pieces){mesh.matrix.copy(source.matrix);mesh.matrixWorldNeedsUpdate=true;}
      renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,camera);
    },
    dispose(){target.dispose();material.dispose();carMaterial.dispose();for(const {mesh} of pieces)mesh.geometry.dispose();}
  };
}
