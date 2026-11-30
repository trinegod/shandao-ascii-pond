import * as T from './vendor/three.module.js';
import {random} from './forms.js';
import {createDistantCity} from './distant-city.js';

const vertex=`varying vec3 P;varying vec3 N;void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;

export function createScenery(world,weatherUniforms){
  const rng=random(150);
  const city=createDistantCity(world,weatherUniforms),mountains=[];
  // Broad mountain shoulders taper into the road's central pass. Real depth
  // separates the ridges and exposes facets to the localized storm light.
  for(let layer=0;layer<3;layer++){
    const positions=[],indices=[],ridgeWeights=[],distance=300-layer*68,heights=[];
    for(let i=0;i<=80;i++){
      const x=(i-40)*14,u=x/distance*300;
      const pass=1.-Math.exp(-Math.pow(u/32.,4));
      const peaks=35*Math.exp(-Math.pow((u+54+layer*5)/25,2))+40*Math.exp(-Math.pow((u-61+layer*4)/29,2))+19*Math.exp(-Math.pow((Math.abs(u)-125)/45,2));
      const rock=4*Math.sin(u*.13+layer*1.8)+2.2*Math.sin(u*.31)+rng()*2;
      heights.push((5+peaks+rock)*pass*distance/300+2);
    }
    for(let j=0;j<6;j++)for(let i=0;i<=80;i++){
      const x=(i-40)*14,fall=Math.pow(1-j/5,1.25);
      positions.push(x,heights[i]*fall-1.5,-distance+j*10+Math.sin(i*.9+layer)*5*fall);
      ridgeWeights.push(1-j/5);
      if(j<5&&i<80){const n=j*81+i;indices.push(n,n+1,n+81,n+1,n+82,n+81);}
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();
    g.setAttribute('ridgeWeight',new T.Float32BufferAttribute(ridgeWeights,1));
    const ridgeVertex='attribute float ridgeWeight;varying float ridge;'+vertex.replace('void main(){','void main(){ridge=ridgeWeight;');
    const material=new T.ShaderMaterial({uniforms:{...weatherUniforms,layer:{value:layer}},vertexShader:ridgeVertex,side:T.DoubleSide,fragmentShader:`precision highp float;varying vec3 P;varying vec3 N;varying float ridge;uniform float layer;uniform float flash;uniform float strikeX;uniform vec3 strikePoint;uniform float strikeRadius;uniform float terrainHit;
      void main(){float strata=sin(P.y*2.1+sin(P.x*.11)*2.4+P.z*.05);float cuts=pow(.5+.5*sin(P.x*.70+sin(P.y*.30)*3.),8.);float contour=.78+.22*sin(P.x*.31+P.y*.7+P.z*.18);contour*=.87+.10*strata-.12*cuts;float slope=.35+.65*abs(dot(normalize(N),normalize(vec3(-.4,.8,.2))));
      vec3 color=mix(vec3(.046,.078,.125),vec3(.014,.029,.049),layer*.35)*contour*(.6+slope*.7);
      float crest=pow(max(0.,ridge),6.);
      float lunarFace=.28+.72*max(0.,dot(normalize(N),normalize(vec3(-P.x*.003,.8,.25))));
      color+=vec3(.043,.072,.110)*crest*lunarFace*(1.-layer*.18);
      float local=exp(-dot(P-strikePoint,P-strikePoint)/(strikeRadius*strikeRadius));
      float storm=mix(exp(-pow((P.x-(strikeX-.5)*200.)/65.,2.))*.35,local,terrainHit);
      color+=vec3(.30,.45,.64)*flash*storm*(.30+slope)*(.82+.18*strata);
      gl_FragColor=vec4(color,1.);}`});
    const mountain=new T.Mesh(g,material);mountain.name='mountain-'+layer;world.add(mountain);mountains.push(mountain);
  }
  const railMaterial=new T.ShaderMaterial({uniforms:weatherUniforms,vertexShader:vertex,fragmentShader:`precision highp float;varying vec3 P;varying vec3 N;uniform float travel;uniform float flash;
    void main(){float z=P.z-travel;float joint=1.-smoothstep(.04,.10,abs(mod(z,8.)-4.));float rib=.6+.4*abs(N.y);vec3 c=vec3(.08,.12,.17)*rib*(1.-joint*.65);c+=vec3(.10,.17,.27)*flash;
    c=mix(vec3(.009,.017,.027),c,exp(-max(0.,-P.z)*.027));gl_FragColor=vec4(c,1.);}`});
  for(const side of [-1,1])for(const y of [.53,.66]){
    const rail=new T.Mesh(new T.BoxGeometry(.08,.055,280),railMaterial);rail.position.set(side*4.98,y,-125);world.add(rail);
  }
  const stones=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:0x182838,roughness:1,flatShading:true}),32);
  const settings=[];
  for(let i=0;i<32;i++)settings.push({x:(i%2?1:-1)*(6.4+rng()*10),z:i*9.1,scale:.30+rng()*1.10,angle:rng()*6.28});
  world.add(stones);const dummy=new T.Object3D();
  function update(distance){
    for(let i=0;i<settings.length;i++){
      const s=settings[i],z=15-((s.z-distance)%300+300)%300;
      dummy.position.set(s.x,s.scale*.25,z);dummy.scale.set(s.scale*1.8,s.scale*.65,s.scale);dummy.rotation.set(.1,s.angle,.17);dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix);
    }
    stones.instanceMatrix.needsUpdate=true;
  }
  return {update,city,hitSurfaces:[...mountains,city]};
}
