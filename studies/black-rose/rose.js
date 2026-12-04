import * as T from './vendor/three.module.js';

export function createRose(){
  const group=new T.Group(),resources=new Set(),keep=o=>(resources.add(o),o);
  const stemMat=keep(new T.MeshStandardMaterial({color:0x26302b,roughness:.8}));
  const petalMat=keep(new T.MeshStandardMaterial({color:0x453344,roughness:.62,metalness:.12,side:T.DoubleSide,emissive:0x140b1c,emissiveIntensity:.13}));
  petalMat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 petalUV;\n'+shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\npetalUV=uv;');
    shader.fragmentShader='varying vec2 petalUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float vein=pow(.5+.5*sin(petalUV.x*51.+sin(petalUV.y*8.)*2.),14.);
      float rim=smoothstep(.83,.99,petalUV.y)+pow(abs(petalUV.x-.5)*2.,14.)*.4;
      diffuseColor.rgb*=.60+.19*vein+rim*.70;`);
  };
  petalMat.customProgramCacheKey=()=> 'black-rose-petal-v1';
  const edgeMat=keep(new T.MeshBasicMaterial({color:0xb2a0b8}));
  function mesh(geo,mat,parent=group){keep(geo);const m=new T.Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
  function tube(points,r,mat,parent=group){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),20,r,6,false),mat,parent);}
  const stem=new T.Group();group.add(stem);
  tube([[0,0,0],[-.055,.35,.015],[.035,.71,0],[0,1.04,0]],.019,stemMat,stem);
  const bloom=new T.Group();bloom.position.y=1.;bloom.rotation.x=.68;bloom.scale.setScalar(1.2);stem.add(bloom);
  function petalGeometry(){
    const pos=[],uv=[],idx=[],nx=14,ny=18;
    for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
      const u=x/nx,v=y/ny,w=.23*Math.pow(Math.sin(v*Math.PI*.92),.65)+.012;
      const px=(u-.5)*2*w,py=v*.39+.075*Math.sin(u*Math.PI)*Math.pow(v,4);
      const pz=.018+.35*v*v+.06*Math.pow(Math.abs(u-.5)*2,2)*v-.035*Math.sin(v*Math.PI);
      pos.push(px,py,pz);uv.push(u,v);
      if(x<nx&&y<ny){const a=y*(nx+1)+x,b=a+nx+1;idx.push(a,b,a+1,a+1,b,b+1);}
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return keep(g);
  }
  const petal=petalGeometry();
  for(const [ring,count,size,base] of [[0,8,1,0],[1,7,.82,.12],[2,6,.61,.25],[3,5,.40,.34],[4,3,.23,.41]]){
    for(let i=0;i<count;i++){
      const p=new T.Group();p.rotation.y=i/count*Math.PI*2+ring*.55;p.rotation.x=-.10+ring*.08;p.position.y=base;p.scale.setScalar(size);bloom.add(p);
      const m=new T.Mesh(petal,petalMat);m.castShadow=true;m.receiveShadow=true;p.add(m);
      // Fine raised petal lips catch light while the body remains charcoal.
      const points=[];for(let j=0;j<=12;j++){const u=j/12,w=.23*Math.pow(Math.sin(Math.PI*.92),.65)+.012;points.push([(u-.5)*2*w,.39+.075*Math.sin(u*Math.PI),.368+.06*Math.pow(Math.abs(u-.5)*2,2)]);}
      tube(points,.012,edgeMat,p);
    }
  }
  const leafMat=keep(new T.MeshStandardMaterial({color:0x30483d,roughness:.72,side:T.DoubleSide}));
  function leaf(x,y,z,angle,scale){
    const g=new T.BufferGeometry(),p=[],ix=[];
    for(let j=0;j<=14;j++){const t=j/14,width=Math.sin(Math.PI*t)*.095*(1+.05*Math.sin(t*90));for(const s of [-1,0,1])p.push(s*width,t*.32,.035*Math.sin(t*Math.PI)*(1-Math.abs(s))+.025*t*t);if(j<14){const a=j*3;ix.push(a,a+3,a+1,a+1,a+3,a+4,a+1,a+4,a+2,a+2,a+4,a+5);}}
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const l=mesh(g,leafMat,stem);l.position.set(x,y,z);l.rotation.z=angle;l.rotation.y=.3;l.scale.setScalar(scale);
  }
  leaf(-.02,.45,.01,.95,1);leaf(.02,.64,0,-1.08,.85);
  for(const [y,side] of [[.25,1],[.53,-1],[.78,1]]){const t=mesh(new T.ConeGeometry(.017,.075,5),stemMat,stem);t.position.set(side*.025,y,.005);t.rotation.z=-side*1.1;}
  let disposed=false;
  return {group,update(time,attention,still){const phase=still?0:time*Math.PI/6;stem.rotation.z=Math.sin(phase)*.022+(still?0:attention*.045);stem.rotation.x=Math.sin(phase+.6)*.012;bloom.rotation.y=Math.sin(phase)*.035;},dispose(){if(disposed)return;disposed=true;group.removeFromParent();resources.forEach(r=>r.dispose());}};
}
