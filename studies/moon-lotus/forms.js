import * as T from './vendor/three.module.js';

export function random(seed=41){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function hash(x,y){let h=Math.imul(x,374761393)+Math.imul(y,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295;}
function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),a=smooth(x-ix),b=smooth(y-iy);return lerp(lerp(hash(ix,iy),hash(ix+1,iy),a),lerp(hash(ix,iy+1),hash(ix+1,iy+1),a),b);}

/** Original lunar relief, deliberately authored as maria, crater bowls and raised rims.
 * This is an illustrative moon, not a cartographically accurate lunar map. */
export function moonTexture(){
  const size=640, heights=new Float32Array(size*size),albedo=new Float32Array(size*size);
  const seas=[[-.35,.35,.34,.25,.29],[-.13,.54,.22,.20,.24],[.24,.42,.27,.29,.33],[.50,.09,.18,.23,.31],[.13,.05,.24,.22,.30],[-.44,-.03,.29,.35,.27],[-.62,.21,.15,.28,.22],[-.2,-.28,.24,.17,.14]];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const px=(x/(size-1)*2-1),py=1-y/(size-1)*2,i=y*size+x;
    const broad=noise(px*5+35,py*5+17),grain=noise(px*74+80,py*74+90);
    let sea=0;for(const [sx,sy,rx,ry,d] of seas){const q=((px-sx)/rx)**2+((py-sy)/ry)**2;sea+=Math.exp(-q*2.5)*(d+.08*(broad-.5));}
    albedo[i]=.79-sea*1.7+(broad-.5)*.09+(grain-.5)*.024;
    heights[i]=(noise(px*18+6,py*18+9)-.5)*.014+(grain-.5)*.004;
  }
  const rng=random(707),craters=[[-.24,-.58,.12],[.47,-.45,.12],[-.55,-.33,.09],[.31,.70,.065],[.60,.46,.065],[-.06,-.08,.065]];
  for(let i=0;i<290;i++){const a=rng()*Math.PI*2,r=Math.sqrt(rng())*.97;craters.push([Math.cos(a)*r,Math.sin(a)*r,.009+Math.pow(rng(),3)*.082]);}
  for(const [cx,cy,rad] of craters){
    const mx=(cx+1)*.5*(size-1),my=(1-cy)*.5*(size-1),rx=rad*size*.5,ry=rx*(.62+.38*Math.sqrt(Math.max(0,1-cx*cx-cy*cy)));
    for(let y=Math.max(1,Math.floor(my-ry*1.35));y<Math.min(size-1,my+ry*1.35);y++)for(let x=Math.max(1,Math.floor(mx-rx*1.35));x<Math.min(size-1,mx+rx*1.35);x++){
      const q=Math.hypot((x-mx)/rx,(y-my)/ry);if(q>1.35)continue;
      const rim=Math.exp(-(((q-.91)/.12)**2)),bowl=Math.max(0,1-q*q),ejecta=Math.exp(-(((q-1.05)/.25)**2));
      heights[y*size+x]+=rad*(.19*rim-.19*bowl);
      albedo[y*size+x]+=.055*ejecta-.05*bowl;
    }
  }
  const c=document.createElement('canvas');c.width=c.height=size;const ctx=c.getContext('2d'),img=ctx.createImageData(size,size);
  for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){
    const px=x/(size-1)*2-1,py=1-y/(size-1)*2,q=px*px+py*py;if(q>=1)continue;
    const i=y*size+x,z=Math.sqrt(1-q),dx=(heights[i+1]-heights[i-1])*size*.6,dy=(heights[i-size]-heights[i+size])*size*.6;
    const nx=px*.43-dx,ny=py*.43-dy,nz=z*.65+.35,len=Math.hypot(nx,ny,nz);
    const diffuse=Math.max(0,(-.30*nx+.4*ny+.87*nz)/len);
    const light=Math.max(.09,Math.min(1,albedo[i]*(.23+.95*diffuse)))*(.66+.34*Math.pow(z,.3));
    img.data.set([Math.round(light*242),Math.round(light*248),Math.round(light*255),255],i*4);
  }
  ctx.putImageData(img,0,0);const texture=new T.CanvasTexture(c);texture.colorSpace=T.NoColorSpace;return texture;
}

const petalVertex=`varying vec3 N;varying vec3 P;varying vec2 V;
void main(){N=normalize(mat3(modelMatrix)*normal);P=(modelMatrix*vec4(position,1.)).xyz;V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const petalFragment=`varying vec3 N;varying vec3 P;varying vec2 V;uniform float variation;uniform sampler2D shadeMap;uniform mat4 shadeMatrix;
void main(){vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
vec3 key=normalize(vec3(3.8,5.2,3.8)),fill=normalize(vec3(-.8,1.1,2.));
float diffuse=max(0.,dot(n,key)),front=max(0.,dot(n,fill));
vec4 shadowP=shadeMatrix*vec4(P,1.);vec3 sp=shadowP.xyz/shadowP.w;
float shade=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float depth=texture2D(shadeMap,sp.xy+vec2(float(x),float(y))/768.).r;shade+=step(sp.z-.0025,depth);}
shade/=9.;
float edge=pow(1.-abs(dot(n,normalize(vec3(0.,2.6,6.)-P))),2.5);
float u=V.x*2.-1.,v=V.y;
float veins=pow(.5+.5*cos(u*(20.+v*20.)+sin(v*5.)*.5),18.)*.08*sin(v*3.14159);
vec3 root=vec3(.20,.09,.145),ivory=vec3(.84,.72,.67),pink=vec3(.73,.32,.44);
vec3 base=mix(root,ivory,smoothstep(0.,.82,v));
base=mix(base,pink,pow(abs(u),3.)*.36+smoothstep(.82,1.,v)*.33);
float light=.10+diffuse*.90*(.20+.80*shade)+front*.25+edge*.13;
base*=light*(1.-veins)*(1.+variation*.05);
base+=vec3(.20,.19,.16)*edge*smoothstep(.2,.9,v);
gl_FragColor=vec4(base,1.);}`;

function petalGeometry(length,width,rise,cup,base,angle){
  const rows=34,cols=18,p=[],uv=[],indices=[];
  for(let j=0;j<=rows;j++){const v=j/rows;for(let i=0;i<=cols;i++){
    const u=i/cols*2-1,shape=Math.pow(Math.sin(Math.PI*v),.78),w=width*shape;
    const radial=base+length*Math.sin(v*Math.PI*.49),side=u*w;
    const y=rise*Math.pow(v,1.15)+cup*Math.sin(v*Math.PI)*(1-u*u)+.15*u*u*shape;
    p.push(Math.sin(angle)*radial+Math.cos(angle)*side,y,Math.cos(angle)*radial-Math.sin(angle)*side);uv.push(i/cols,v);
    if(j<rows&&i<cols){const k=j*(cols+1)+i;indices.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);}
  }}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

export function createLotus(){
  const scene=new T.Scene(),flower=new T.Group();scene.add(flower);
  const shadowUniforms={shadeMap:{value:null},shadeMatrix:{value:new T.Matrix4()}};
  const rings=[{n:9,len:1.55,width:.57,rise:.42,cup:.19,base:.12,offset:0,y:.04},{n:8,len:1.18,width:.52,rise:.92,cup:.16,base:.10,offset:.32,y:.09},{n:7,len:.80,width:.39,rise:1.34,cup:.10,base:.07,offset:.05,y:.13},{n:5,len:.45,width:.28,rise:1.46,cup:.05,base:.05,offset:.5,y:.15}];
  const petals=[];
  for(let r=0;r<rings.length;r++){const ring=rings[r];for(let i=0;i<ring.n;i++){
    const angle=i/ring.n*Math.PI*2+ring.offset;
    const geo=petalGeometry(ring.len*(1+.025*Math.sin(i*8)),ring.width,ring.rise*(1+.035*Math.cos(i*5)),ring.cup,ring.base,angle);
    const material=new T.ShaderMaterial({vertexShader:petalVertex,fragmentShader:petalFragment,side:T.DoubleSide,uniforms:{variation:{value:Math.sin(i*4+r)},...shadowUniforms}});
    const petal=new T.Mesh(geo,material);petal.position.y=ring.y;petal.userData={base:ring.y,phase:angle,ring:r};petals.push(petal);flower.add(petal);
  }}
  // Dark, veined sepals seat the flower on the water without introducing a second subject.
  for(let i=0;i<7;i++){
    const geo=petalGeometry(1.3,.38,-.08,.04,.06,i/7*Math.PI*2+.4);
    const mat=new T.ShaderMaterial({vertexShader:petalVertex,side:T.DoubleSide,fragmentShader:`varying vec3 N;varying vec3 P;varying vec2 V;void main(){float light=.16+.30*abs(dot(normalize(N),normalize(vec3(1.,2.,1.))));float vein=pow(.5+.5*cos(V.x*45.),14.)*.16;gl_FragColor=vec4(vec3(.09,.25,.19)*(light+vein),1.);}`});
    const leaf=new T.Mesh(geo,mat);leaf.position.y=-.035;flower.add(leaf);
  }
  const cam=new T.OrthographicCamera(-2.15,2.15,2.15,-2.15,.1,30);cam.position.set(0,2.8,7);cam.lookAt(0,.60,0);cam.updateMatrixWorld();
  const base=new T.Vector3(0,0,0).project(cam);const baseUV=(base.y+1)/2;
  const animate=t=>{flower.rotation.y=.06+Math.sin(t*.11)*.025;flower.rotation.z=Math.sin(t*.24)*.012;flower.position.y=Math.sin(t*.42)*.025;for(const p of petals)p.position.y=p.userData.base+Math.sin(t*.27+p.userData.phase)*.009;};
  return {scene,flower,cam,baseUV,animate,petals,shadowUniforms};
}

export function atlas(){
  const chars=' .,:;-~=+!il()/?xtzvcnufYJCLOQ0oahkbdpqwm*#MW&8%B@$';
  const c=document.createElement('canvas');c.width=chars.length*24;c.height=36;
  const ctx=c.getContext('2d');ctx.font='700 30px "Space Mono"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';
  [...chars].forEach((ch,i)=>ctx.fillText(ch,i*24+12,17));
  const texture=new T.CanvasTexture(c);texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;texture.colorSpace=T.NoColorSpace;return {texture,count:chars.length};
}
