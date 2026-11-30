import * as T from './vendor/three.module.js';
import {random} from './forms.js';

// A fixed destination beyond all three mountain ridges. Original low skyline
// geometry, not a near roadside district or a screen-space image.
export function createDistantCity(world,weather){
  const rng=random(2807),parts=[];
  // A clear height hierarchy: a stepped landmark, one secondary tower, then
  // lower buildings. Distances stay fixed beyond the mountain pass.
  const towers=[
    [-50,13,7.5],[-39,21,8.5],[-24,35,10.0],[-10,18,8.5],
    [5,50,11.5],[21,22,9.0],[34,27,9.0],[47,17,8.0],[58,11,6.0]
  ];
  for(let i=0;i<towers.length;i++){
    const [x,height,width]=towers[i],z=-450-rng()*45,depth=4+rng()*4,base=1.5;
    const angle=i===4?-.16:i===2?.15:(i%2?-.08:.08);
    parts.push({x,y:base+height/2,z,w:width,h:height,d:depth,seed:i+1,angle});
    if(i===4||i===2){
      let top=base+height;
      const tiers=i===4?[[.80,6],[.59,5],[.34,4]]:[[.75,4],[.45,3]];
      for(const [scale,h] of tiers){parts.push({x,y:top+h/2,z,w:width*scale,h,d:depth*scale,seed:i+1,angle});top+=h;}
      if(i===4)parts.push({x,y:top+3,z,w:1.05,h:6,d:1.05,seed:99,angle});
    }else if(height>=17){
      const h=i%2?2.5:3.5;
      parts.push({x,y:base+height+h/2,z,w:width*.68,h,d:depth*.68,seed:i+1,angle});
      if(i===3||i===5){
        parts.push({x,y:base+height+h+.6,z,w:width*.30,h:1.2,d:depth*.30,seed:i+1,angle});
        parts.push({x,y:base+height+h+2.7,z,w:.65,h:3,d:.65,seed:96+i,angle});
      }
    }
  }
  // A softer second cluster sits another 45–70 units farther away.
  for(let i=0;i<12;i++){const h=5+rng()*8;parts.push({x:-54+i*9.2,y:1+h/2,z:-520-rng()*20,w:3.5+rng()*3,h,d:5,seed:30+i});}
  const geometry=new T.BoxGeometry(1,1,1),info=new Float32Array(parts.length*4);
  parts.forEach((p,i)=>info.set([p.w,p.h,p.d,p.seed],i*4));
  geometry.setAttribute('buildingInfo',new T.InstancedBufferAttribute(info,4));
  const material=new T.ShaderMaterial({uniforms:{flash:weather.flash,strikeX:weather.strikeX,strikePoint:weather.strikePoint,strikeRadius:weather.strikeRadius,terrainHit:weather.terrainHit},
    vertexShader:`attribute vec4 buildingInfo;varying vec2 facade;varying vec2 faceSize;varying vec3 N;varying vec3 P;varying float seed;
      void main(){vec4 p=instanceMatrix*vec4(position,1.);P=p.xyz;N=normalize(mat3(instanceMatrix)*normal);seed=buildingInfo.w;
      faceSize=vec2(abs(normal.x)>.5?buildingInfo.z:buildingInfo.x,buildingInfo.y);facade=uv*faceSize;
      gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}`,
    fragmentShader:`precision highp float;varying vec2 facade;varying vec2 faceSize;varying vec3 N;varying vec3 P;varying float seed;uniform float flash;uniform float strikeX;uniform vec3 strikePoint;uniform float strikeRadius;uniform float terrainHit;
      float hashCity(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){
        float style=mod(seed,3.);
        vec2 cells=facade/vec2(2.15+style*.35,3.2+style*.45),cell=floor(cells),f=fract(cells);
        float wall=1.-step(.5,abs(N.y));
        float pane=step(.16,f.x)*(1.-step(.84,f.x))*step(.22,f.y)*(1.-step(.78,f.y));
        float lit=step(.24,hashCity(cell+seed*17.))*pane*wall;
        float warm=step(.52,hashCity(vec2(seed,3.1)));
        vec3 window=mix(vec3(.24,.37,.46),vec3(.63,.43,.19),warm);
        float sideShade=1.-abs(N.x)*.38;
        float edge=1.-smoothstep(.50,1.65,min(facade.x,faceSize.x-facade.x));
        float roof=1.-smoothstep(.50,1.65,faceSize.y-facade.y);
        // Continuous frame edges and dark floor divisions make actual towers
        // legible; the scattered windows remain inside their stable facades.
        vec3 color=vec3(.079,.113,.151)*sideShade+window*lit;
        color+=vec3(.100,.145,.205)*max(edge*.72,roof)*wall*sideShade;
        float floorBand=1.-smoothstep(.06,.17,f.y);
        float mullion=1.-smoothstep(.045,.15,min(f.x,1.-f.x));
        color*=1.-floorBand*.22*wall;
        color+=vec3(.018,.029,.043)*mullion*wall*(style<1.?.6:1.);
        // Setback ledges and occasional mechanical floors break the repeated
        // window grid into distinct architecture, without temporal shimmer.
        float mechanical=step(.82,hashCity(vec2(cell.y,seed+62.)));
        color*=1.-mechanical*pane*.23*wall;
        // Haze flattens contrast with distance; the farther cluster is dimmer.
        color=mix(vec3(.018,.030,.045),color,clamp(1.-(-P.z-410.)*.0032,.42,.85));
        float local=exp(-dot(P-strikePoint,P-strikePoint)/(strikeRadius*strikeRadius));
        float storm=flash*mix(exp(-pow((P.x-(strikeX-.5)*160.)/70.,2.))*.35,local,terrainHit);
        color+=vec3(.24,.34,.49)*storm*sideShade*(.65+edge*.25+roof*.15);
        if(seed>90.)color+=vec3(.10,.035,.020)*step(.75,fract(facade.y/3.));
        gl_FragColor=vec4(color,1.);
      }`});
  const city=new T.InstancedMesh(geometry,material,parts.length),dummy=new T.Object3D();
  parts.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.scale.set(p.w,p.h,p.d);dummy.rotation.y=p.angle||0;dummy.updateMatrix();city.setMatrixAt(i,dummy.matrix);});
  city.computeBoundingBox();city.computeBoundingSphere();city.name='distant-city';world.add(city);
  return city;
}
