import * as T from './vendor/three.module.js';
import {cloudGLSL} from './weather.js';

// Static detail is batched by material; more geometry does not mean a draw call
// for every defroster line, light segment, spoke, bolt or tire tread.
function batch(parent){
  const groups=new Map();
  for(const child of [...parent.children])if(child.isMesh&&!child.isInstancedMesh){
    if(!groups.has(child.material))groups.set(child.material,[]);groups.get(child.material).push(child);
  }
  for(const [material,meshes] of groups){
    if(meshes.length<2)continue;
    const positions=[],normals=[],uvs=[];
    for(const mesh of meshes){
      mesh.updateMatrix();const transformed=mesh.geometry.clone().applyMatrix4(mesh.matrix);
      const g=transformed.index?transformed.toNonIndexed():transformed;
      positions.push(...g.attributes.position.array);normals.push(...g.attributes.normal.array);
      if(g.attributes.uv)uvs.push(...g.attributes.uv.array);else for(let i=0;i<g.attributes.position.count;i++)uvs.push(0,0);
      if(g!==transformed)g.dispose();transformed.dispose();mesh.geometry.dispose();parent.remove(mesh);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));parent.add(new T.Mesh(g,material));
  }
}

// An original coupe, modeled as surfaces. No downloaded vehicle or bitmap silhouette.
export function createCar(){
  const group=new T.Group(),body=new T.Group();group.add(body);
  const paint=new T.MeshPhysicalMaterial({color:0x90adc7,roughness:.32,metalness:.24,clearcoat:.7,clearcoatRoughness:.24});
  const upper=new T.MeshPhysicalMaterial({color:0x91acbf,roughness:.44,metalness:.20,clearcoat:.48,clearcoatRoughness:.35});
  const dark=new T.MeshStandardMaterial({color:0x182333,roughness:.85});
  const chrome=new T.MeshStandardMaterial({color:0xb7c9d4,metalness:.18,roughness:.32});
  const satin=new T.MeshStandardMaterial({color:0x526b80,metalness:.30,roughness:.48});
  const weatherUniforms={time:{value:0},flash:{value:0}};
  // Stable brushed grain and narrow wet runnels follow the modeled panels.
  // Lighting and clearcoat still come from the original physical materials.
  for(const material of [paint,upper])material.onBeforeCompile=shader=>{
    shader.uniforms.wetTime=weatherUniforms.time;
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 panelP;').replace('#include <begin_vertex>','#include <begin_vertex>\npanelP=position;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 panelP;uniform float wetTime;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float brushed=.5+.5*sin(panelP.x*220.+sin(panelP.z*27.)*.6);
      float runnel=pow(.5+.5*sin(panelP.x*66.+sin(panelP.z*3.)*.8),28.);
      float bead=pow(1.-fract(panelP.y*12.+wetTime*.19+sin(panelP.x*66.)*2.),14.);
      diffuseColor.rgb*=.95+brushed*.055-runnel*.065;
      diffuseColor.rgb+=vec3(.028,.040,.055)*runnel*bead;`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor*=1.-runnel*.25;');
  };
  const glass=new T.ShaderMaterial({uniforms:weatherUniforms,vertexShader:`varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec3 P;uniform float time;uniform float flash;
    ${cloudGLSL}
    void main(){float n=cloud(vec2(P.x*.35+.5,P.y*.6),1.,time,1.,0.);float streak=pow(.5+.5*sin(P.x*91.+sin(P.y*18.)*.15),20.);
    float moon=exp(-pow(P.x/.40,2.))*exp(-pow((P.y-1.42)/.10,2.));
    vec3 col=vec3(.012,.027,.052)+vec3(.035,.060,.095)*n+vec3(.10,.16,.24)*moon*(1.-n*.7)+vec3(.008,.014,.022)*streak;
    float bead=exp(-pow((fract(P.x*22.)-.5)/.10,2.))*pow(1.-fract(P.y*11.+time*.33+hash(vec2(floor(P.x*22.),5.))),9.);
    float trail=exp(-pow((fract(P.x*22.)-.5)/.065,2.))*pow(1.-fract(P.y*11.+time*.33+hash(vec2(floor(P.x*22.),5.))),2.);
    col+=vec3(.055,.092,.135)*bead+vec3(.009,.018,.029)*trail;
    col+=vec3(.08,.13,.22)*flash*(.4+n);gl_FragColor=vec4(col,1.);}`});
  const red=new T.MeshBasicMaterial({color:new T.Color(1.0,.055,.026)});
  const amber=new T.MeshBasicMaterial({color:new T.Color(.9,.28,.055)});
  const dimRed=new T.MeshBasicMaterial({color:new T.Color(.54,.016,.008)});
  function mesh(geometry,material,parent=body){const m=new T.Mesh(geometry,material);parent.add(m);return m;}
  function box(w,h,d,x,y,z,mat=paint,parent=body){const m=mesh(new T.BoxGeometry(w,h,d),mat,parent);m.position.set(x,y,z);return m;}
  function quad(points,mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();return mesh(g,mat);}
  function tube(points,radius,mat=chrome){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,radius,5,false),mat);}
  function hull(sections,mat,bevel=.045){
    // Each section: z, lower half-width, upper half-width, sill, shoulder.
    const p=[],indices=[];
    for(const [z,lo,hi,y0,y1] of sections){
      const b=Math.min(bevel,(y1-y0)*.20);
      p.push(-lo+b,y0,z,lo-b,y0,z,lo,y0+b,z,hi,y1-b,z,hi-b,y1,z,-hi+b,y1,z,-hi,y1-b,z,-lo,y0+b,z);
    }
    for(let j=0;j<sections.length-1;j++)for(let i=0;i<8;i++){
      const a=j*8+i,b=j*8+(i+1)%8,c=b+8,d=a+8;indices.push(a,b,d,b,c,d);
    }
    for(let i=1;i<7;i++)indices.push(0,i+1,i);
    const e=(sections.length-1)*8;for(let i=1;i<7;i++)indices.push(e,e+i,e+i+1);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices);g.computeVertexNormals();return mesh(g,mat);
  }
  hull([[-2.05,.98,1.04,.40,.80],[-1.55,1.17,1.12,.37,.94],[.8,1.22,1.16,.37,.99],[1.87,1.20,1.13,.42,.94],[2.05,1.07,1.08,.48,.88]],paint);
  // Cabin: a low roof and broad, sloped rear glass.
  hull([[-1.32,.98,.77,.91,1.48],[-.72,1.0,.83,.96,1.57],[.18,1.02,.83,.97,1.56],[1.13,1.08,1.055,.95,1.02]],upper,.025);
  quad([[-.78,1.555,.22],[-1.0,1.035,1.12],[1.0,1.035,1.12],[.78,1.555,.22]],glass);
  // Fine rear-window demister lines and window trim give the glyphs something real to describe.
  for(let i=1;i<8;i++){
    const f=i/9,y=1.555-.52*f,z=.22+.90*f,half=.78+.22*f;
    const bar=box(half*2,.007,.012,0,y+.005,z,satin);bar.rotation.x=-.52;
  }
  // Continuous dark seals separate glass from the moonlit C-pillars instead
  // of letting a row of bright glyphs merge into one white stair-step.
  tube([[-.78,1.555,.22],[-.89,1.30,.67],[-1.,1.04,1.12]],.012,dark);
  tube([[.78,1.555,.22],[.89,1.30,.67],[1.,1.04,1.12]],.012,dark);
  tube([[-.78,1.555,.22],[0,1.555,.22],[.78,1.555,.22]],.009,satin);
  tube([[-1.,1.04,1.12],[0,1.04,1.12],[1.,1.04,1.12]],.012,dark);
  for(const s of [-1,1]){
    quad([[s*.85,1.53,-.68],[s*.99,1.01,-1.22],[s*1.02,1.01,.92],[s*.85,1.53,.15]],new T.MeshStandardMaterial({color:0x152238,side:T.DoubleSide,metalness:.45,roughness:.32}));
    box(.15,.08,1.1,s*1.04,1.005,.01,chrome);
    box(.26,.14,.34,s*1.20,1.10,-.85,paint);
    box(.05,.06,.22,s*1.28,1.10,-.85,dark);
  }
  // Shoulder seams, trunk lip, inset lamps, black bumper, diffuser, and paired exhausts.
  box(2.28,.034,.10,0,.965,1.72,upper);
  tube([[-1.10,.96,1.89],[-.85,.99,1.96],[0,1.005,1.99],[.85,.99,1.96],[1.10,.96,1.89]],.014,chrome);
  box(2.12,.028,.16,0,1.015,1.77,paint);
  for(const s of [-1,1])tube([[s*.86,1.005,1.18],[s*.90,.995,1.48],[s*.97,.98,1.73]],.007,dark);
  for(const x of [-.72,.72])box(.055,.065,.06,x,.986,1.78,dark);
  box(2.18,.26,.09,0,.77,2.04,dark);
  box(2.32,.105,.14,0,.50,2.045,dark);
  box(2.15,.035,.15,0,.575,2.04,chrome);
  box(1.65,.095,.11,0,.37,2.02,dark);
  for(const x of [-.52,-.26,0,.26,.52])box(.018,.080,.09,x,.375,2.07,satin);
  box(.62,.23,.085,0,.715,2.073,dark);
  box(.56,.19,.10,0,.715,2.10,chrome);
  const plateCanvas=document.createElement('canvas');plateCanvas.width=256;plateCanvas.height=80;
  const ctx=plateCanvas.getContext('2d');ctx.fillStyle='#aeb8b5';ctx.fillRect(0,0,256,80);ctx.fillStyle='#172127';ctx.textAlign='center';ctx.font='700 42px "Space Mono"';ctx.fillText('SHANDAO',128,56);
  const plateTexture=new T.CanvasTexture(plateCanvas);plateTexture.colorSpace=T.NoColorSpace;
  const plate=mesh(new T.PlaneGeometry(.48,.145),new T.MeshBasicMaterial({map:plateTexture}));plate.position.set(0,.722,2.157);
  for(const s of [-1,1]){
    tube([[s*1.11,.95,1.83],[s*1.19,.92,1.44],[s*1.21,.91,.77],[s*1.20,.90,.15]],.012,chrome);
    const arch=[];for(let i=0;i<=16;i++){const a=i/16*Math.PI;arch.push([s*1.28,.39+Math.sin(a)*.41,1.32+Math.cos(a)*.42]);}tube(arch,.021,paint);
    for(let i=0;i<4;i++)box(.065,.010,.035,s*.34,.665+i*.029,2.164,dark);
    for(const y of [.66,.80]){const screw=mesh(new T.SphereGeometry(.014,6,4),chrome);screw.position.set(s*.255,y,2.163);}
    box(.71,.205,.055,s*.75,.775,2.106,dimRed);
    for(let row=0;row<3;row++){
      box(.63,.049,.06,s*.75,.716+row*.055,2.14,red);
      box(.10,.049,.062,s*1.03,.716+row*.055,2.142,amber);
    }
    for(let i=0;i<7;i++)box(.012,.19,.065,s*(.45+i*.09),.775,2.148,dimRed);
    box(.16,.055,.06,s*.80,.443,2.12,dimRed);
    const exhaust=mesh(new T.CylinderGeometry(.078,.073,.25,40,1,true),satin);exhaust.rotation.x=Math.PI/2;exhaust.position.set(s*.77,.32,2.08);
    const inner=mesh(new T.CylinderGeometry(.053,.053,.075,40,1,true),dark);inner.rotation.x=Math.PI/2;inner.position.set(s*.77,.32,2.164);
    const lip=mesh(new T.TorusGeometry(.0655,.0125,8,40),chrome);lip.position.set(s*.77,.32,2.1985);
    const hole=mesh(new T.CircleGeometry(.053,40),dark);hole.position.set(s*.77,.32,2.122);
  }
  const wheels=[],treadMaterial=new T.MeshStandardMaterial({color:0x17202b});
  for(const x of [-1.135,1.135])for(const z of [-1.35,1.32]){
    const wheel=new T.Group();wheel.position.set(x,.38,z);group.add(wheel);wheels.push(wheel);
    const tire=mesh(new T.CylinderGeometry(.375,.375,.33,28,1),dark,wheel);tire.rotation.z=Math.PI/2;
    const rim=mesh(new T.CylinderGeometry(.235,.235,.345,16),chrome,wheel);rim.rotation.z=Math.PI/2;
    // Tread bands remain dark; no sparkling wheel particles.
    for(let i=0;i<18;i++){
      const a=i/18*Math.PI*2;
      const tread=box(.32,.013,.035,0,Math.cos(a)*.374,Math.sin(a)*.374,treadMaterial,wheel);tread.rotation.x=a;
    }
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const spoke=box(.35,.025,.23,0,Math.cos(a)*.12,Math.sin(a)*.12,dark,wheel);spoke.rotation.x=a;}
    batch(wheel);
  }
  batch(body);
  return {group,body,wheels,setWeather(time,flash){weatherUniforms.time.value=time;weatherUniforms.flash.value=flash;}};
}
