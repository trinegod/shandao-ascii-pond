import * as T from './vendor/three.module.js';
export function createEnvironment(world){
  const resources=new Set(),keep=o=>(resources.add(o),o),objects=[];
  const clock={value:0},attention={value:0},age={value:100};
  const floorMat=keep(new T.MeshStandardMaterial({color:0xb7adc0,roughness:1,metalness:0}));
  floorMat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{clock,attention,age});
    s.vertexShader='varying vec3 groundP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundP=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=`varying vec3 groundP;uniform float clock;uniform float attention;uniform float age;
      float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1.,0.)),f.x),mix(gh(i+vec2(0.,1.)),gh(i+1.),f.x),f.y);}
      `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 soil=groundP.xz;float grain=gn(soil*49.);float broad=gn(soil*2.4);
      float vein=pow(1.-abs(sin(soil.x*5.7+sin(soil.y*1.7)*1.8)),25.);
      diffuseColor.rgb*=(.36+.25*broad+.18*grain-.18*vein)*exp(-pow(length(soil-vec2(.1,0.))/2.5,4.));
      diffuseColor.rgb*=1.-.25*exp(-pow(length(soil-vec2(.67,.05))/.22,2.));`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      float r=length(groundP.xz-vec2(.67,.05));
      float ring=exp(-pow((r-age*.90)/.055,2.))*exp(-r*.55)*attention;
      totalEmissiveRadiance+=vec3(.13,.10,.18)*ring;`);
  };
  floorMat.customProgramCacheKey=()=> 'rose-ground-v1';
  const floor=new T.Mesh(keep(new T.PlaneGeometry(30,30)),floorMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;world.add(floor);objects.push(floor);
  const stoneMat=keep(new T.MeshStandardMaterial({color:0x31303b,roughness:1})),stoneGeo=keep(new T.IcosahedronGeometry(1,0));
  const stones=new T.InstancedMesh(stoneGeo,stoneMat,36),dummy=new T.Object3D();
  for(let i=0;i<36;i++){
    const a=i*2.399963,r=.8+(i%9)*.23;
    dummy.position.set(Math.cos(a)*r,.02,Math.sin(a)*r);dummy.scale.set(.025+(i%4)*.012,.016+(i%3)*.008,.04+(i%5)*.008);dummy.rotation.set(i*.73,i*.38,i*.21);dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix);
  }stones.castShadow=true;stones.receiveShadow=true;world.add(stones);objects.push(stones);
  // The physical spotlight paints the same ground that receives real bone shadows.
  const light=new T.SpotLight(0xece7ff,105,16,.48,.8,2);light.position.set(.45,6,1.1);light.target.position.set(.1,0,0);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.00015;light.shadow.normalBias=.025;light.shadow.radius=4;world.add(light,light.target);objects.push(light,light.target);
  const hemi=new T.HemisphereLight(0x8c88ab,0x100d18,.45);world.add(hemi);objects.push(hemi);
  const rim=new T.DirectionalLight(0xa693be,.85);rim.position.set(-2,2,-3);world.add(rim);objects.push(rim);
  const faceFill=new T.DirectionalLight(0xd8cedb,1.8);faceFill.position.set(2.5,2.7,6);world.add(faceFill);objects.push(faceFill);
  const roseRim=new T.PointLight(0xd0a4ca,3.4,5,2);roseRim.position.set(1.1,1.8,-.9);world.add(roseRim);objects.push(roseRim);
  const beamMat=keep(new T.ShaderMaterial({uniforms:{clock,attention},transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec2 q;varying vec3 N;varying vec3 P;void main(){q=uv;P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
    fragmentShader:`precision highp float;varying vec2 q;varying vec3 N;varying vec3 P;uniform float clock;uniform float attention;
    void main(){float facing=pow(abs(dot(normalize(cameraPosition-P),normalize(N))),.7);
      float rays=.82+.12*sin(q.x*94.+sin(q.y*7.+clock*.2617993878))+.06*sin(q.x*181.-clock*.2617993878);
      float ends=smoothstep(0.,.09,q.y)*(1.-smoothstep(.94,1.,q.y));
      float a=facing*ends*rays*(.095+attention*.025);gl_FragColor=vec4(vec3(.68,.65,.78),a);}` }));
  const beam=new T.Mesh(keep(new T.CylinderGeometry(.07,2.62,6,56,1,true)),beamMat);beam.position.set(.25,3,.53);beam.rotation.x=.17;world.add(beam);objects.push(beam);
  const positions=[],seeds=[];
  for(let i=0;i<104;i++){const y=.3+(i%23)*.205,r=(1-y/6)*1.9*Math.sqrt(((i*37)%103)/103),a=i*2.399963;positions.push(Math.cos(a)*r,y,Math.sin(a)*r+.4);seeds.push(i*.817);}
  const dustGeo=keep(new T.BufferGeometry());dustGeo.setAttribute('position',new T.Float32BufferAttribute(positions,3));dustGeo.setAttribute('seed',new T.Float32BufferAttribute(seeds,1));
  const dustMat=keep(new T.ShaderMaterial({uniforms:{clock,attention},transparent:true,depthWrite:false,
    vertexShader:`attribute float seed;uniform float clock;varying float shimmer;void main(){float p=clock*.5235987756+seed;vec3 v=position+vec3(sin(p)*.09,sin(p*.5+seed)*.09,cos(p)*.07);vec4 mv=modelViewMatrix*vec4(v,1.);gl_Position=projectionMatrix*mv;gl_PointSize=1.4;shimmer=.4+.6*pow(.5+.5*sin(p*.5),3.);}`,
    fragmentShader:`varying float shimmer;uniform float attention;void main(){float a=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(.47,.42,.55)*(1.+attention*.5),a*shimmer*.65);}` }));
  const dust=new T.Points(dustGeo,dustMat);world.add(dust);objects.push(dust);
  let disposed=false;
  return {light,update(t,a,elapsed){clock.value=t%24;attention.value=a;age.value=elapsed;light.intensity=105*(1+a*.16);roseRim.intensity=3.4+a*2;},dispose(){if(disposed)return;disposed=true;objects.forEach(o=>o.removeFromParent());stones.dispose();resources.forEach(o=>o.dispose());light.shadow.map?.dispose();}};
}
