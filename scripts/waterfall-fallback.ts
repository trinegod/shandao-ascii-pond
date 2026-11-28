/**
 * Rebuild the no-WebGL fallback from the real authored waterfall world.
 * Run: node --experimental-strip-types scripts/waterfall-fallback.ts
 * Add --dry-run to exercise rendering without replacing the public SVG.
 * This intentionally approximates GPU lighting/shaders; geometry, camera,
 * seeded plants, cascades and particles come from createWaterfallWorld().
 */
import * as T from 'three';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createWaterfallWorld} from '../src/waterfall-scene.ts';
import {waterfallViewport} from '../src/waterfall-model.ts';

const columns=240,rows=150,width=1440,height=900,time=1.75;
const world=createWaterfallWorld();
const view=waterfallViewport(width,height);
const {scene,camera}=world;
camera.aspect=view.aspect;camera.fov=view.fov;
camera.updateProjectionMatrix();scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
world.time.value=time;world.updateDrops(time);
const projection=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
const count=columns*rows,depth=new Float64Array(count).fill(Infinity),colors=new Float32Array(count*3);
const background=new T.Color('#050810');
for(let i=0;i<count;i++)colors.set([background.r,background.g,background.b],i*3);

type Vertex={x:number;y:number;z:number;hx:number;hy:number;hz:number;hw:number;invW:number;wx:number;wy:number;wz:number;nx:number;ny:number;nz:number;r:number;g:number;b:number;u:number;v:number};
type Kind='rock'|'leaf'|'pool'|'sheet'|'mist';
const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v));
const fract=(v:number)=>v-Math.floor(v);
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const hash=(x:number,y:number)=>fract(Math.sin(x*127.1+y*311.7)*43758.5453);
function noise(x:number,y:number){const ix=Math.floor(x),iy=Math.floor(y),fx=fract(x),fy=fract(y),u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return mix(mix(hash(ix,iy),hash(ix+1,iy),u),mix(hash(ix,iy+1),hash(ix+1,iy+1),u),v);}
const fbm=(x:number,y:number)=>.57*noise(x,y)+.28*noise(x*2.03,y*2.03)+.15*noise(x*4.13,y*4.13);
const lights:Array<{direction:T.Vector3;color:T.Color;intensity:number}>=[];
const hemispheres:Array<{direction:T.Vector3;sky:T.Color;ground:T.Color;intensity:number}>=[];
scene.traverse(object=>{
  if(object instanceof T.DirectionalLight)lights.push({direction:object.getWorldPosition(new T.Vector3()).sub(object.target.getWorldPosition(new T.Vector3())).normalize(),color:object.color,intensity:object.intensity});
  if(object instanceof T.HemisphereLight)hemispheres.push({direction:object.getWorldPosition(new T.Vector3()).normalize(),sky:object.color,ground:object.groundColor,intensity:object.intensity});
});
const p=new T.Vector3(),n=new T.Vector3(),clip=new T.Vector3(),homogeneous=new T.Vector4(),eye=new T.Vector3();
let triangles=0,fragments=0;

function project(v:Vertex){
  v.invW=1/v.hw;v.x=(v.hx*v.invW*.5+.5)*columns;v.y=(.5-v.hy*v.invW*.5)*rows;v.z=v.hz*v.invW;
  return v;
}

// Homogeneous clipping is essential for the pool plane: it extends beyond
// the camera. Never divide those behind-camera vertices into screen space.
const clipPlanes=[(v:Vertex)=>v.hx+v.hw,(v:Vertex)=>v.hw-v.hx,(v:Vertex)=>v.hy+v.hw,(v:Vertex)=>v.hw-v.hy,(v:Vertex)=>v.hz+v.hw,(v:Vertex)=>v.hw-v.hz];
function clipTriangle(a:Vertex,b:Vertex,c:Vertex){
  let polygon=[a,b,c];
  for(const plane of clipPlanes){
    if(!polygon.length)break;
    const next:Vertex[]=[];
    for(let i=0;i<polygon.length;i++){
      const current=polygon[i],previous=polygon[(i+polygon.length-1)%polygon.length],dc=plane(current),dp=plane(previous),inside=dc>=0,wasInside=dp>=0;
      if(inside!==wasInside){
        const t=dp/(dp-dc),intersection={} as Vertex;
        for(const key of Object.keys(current) as Array<keyof Vertex>)intersection[key]=mix(previous[key],current[key],t);
        next.push(project(intersection));
      }
      if(inside)next.push(current);
    }
    polygon=next;
  }
  return polygon;
}

function vertices(mesh:T.Mesh){
  const g=mesh.geometry,position=g.getAttribute('position'),normal=g.getAttribute('normal'),color=g.getAttribute('color'),uv=g.getAttribute('uv');
  const normalMatrix=new T.Matrix3().getNormalMatrix(mesh.matrixWorld),result:Vertex[]=[];
  for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);homogeneous.set(p.x,p.y,p.z,1).applyMatrix4(projection);
    if(normal)n.fromBufferAttribute(normal,i).applyMatrix3(normalMatrix).normalize();else n.set(0,1,0);
    result.push(project({x:0,y:0,z:0,hx:homogeneous.x,hy:homogeneous.y,hz:homogeneous.z,hw:homogeneous.w,invW:0,wx:p.x,wy:p.y,wz:p.z,nx:n.x,ny:n.y,nz:n.z,r:color?.getX(i)??.5,g:color?.getY(i)??.5,b:color?.getZ(i)??.5,u:uv?.getX(i)??0,v:uv?.getY(i)??0}));
  }
  return result;
}

function shade(kind:Kind,v:Vertex,phase:number,emissive:T.Color):[number,number,number,number]{
  const x=v.wx,y=v.wy,z=v.wz;
  if(kind==='pool'){
    const waves=fbm(x*2.8,z*6.5-time*.18),fine=noise(x*9+Math.sin(z*3-time)*.15,z*20-time*.9);
    const reflection=Math.exp(-((x*.45)**2))*smooth(.38,.88,waves)*(.6+.4*Math.sin(z*17+time*.75));
    const dist=Math.hypot((x+.1)*.8,z-2.78),ring=(.5+.5*Math.sin(dist*13-time*3.2))**22*Math.exp(-dist*.44);
    const foam=Math.exp(-(((z-2.78)*1.9)**2)-x*x*.21)*smooth(.35,.7,noise(x*15+time*.3,z*18-time*.7));
    void fine;
    return [mix(.009,.032,waves)+.22*reflection*.6+.31*ring*.22+.52*foam*.8,mix(.017,.054,waves)+.29*reflection*.6+.4*ring*.22+.61*foam*.8,mix(.028,.074,waves)+.42*reflection*.6+.55*ring*.22+.77*foam*.8,1];
  }
  if(kind==='sheet'){
    const edge=Math.max(0,Math.sin(v.u*Math.PI))**.35,streak=noise(v.u*5+x*11,v.v*17-time*2.3),fine=noise(x*42,v.v*49-time*8),foam=smooth(.18,.92,streak*.65+fine*.35),t=.45+foam*.55;
    return [mix(.23,.77,t),mix(.30,.85,t),mix(.47,1,t),edge*(.20+.72*foam)*smooth(0,.035,v.v)];
  }
  if(kind==='mist'){
    const dx=(v.u-.5)*2.5,dy=(v.v-.5)*3.1,shape=Math.exp(-(dx*dx+dy*dy)*2),grain=fbm(v.u*5+time*.12+phase,v.v*5-time*.08);
    return [.75,.82,.94,Math.min(.82,shape*smooth(.15,.68,grain)*1.8)];
  }
  n.set(v.nx,v.ny,v.nz).normalize();
  // Double-sided leaves flip toward the viewer, matching face orientation;
  // do not illuminate their backs from every light using abs(dot(...)).
  eye.copy(camera.position).sub(p.set(x,y,z));if(kind==='leaf'&&n.dot(eye)<0)n.negate();
  const light=[0,0,0];
  for(const source of lights){const amount=Math.max(0,n.dot(source.direction))*source.intensity/Math.PI;light[0]+=source.color.r*amount;light[1]+=source.color.g*amount;light[2]+=source.color.b*amount;}
  for(const source of hemispheres){const amount=n.dot(source.direction)*.5+.5;light[0]+=mix(source.ground.r,source.sky.r,amount)*source.intensity;light[1]+=mix(source.ground.g,source.sky.g,amount)*source.intensity;light[2]+=mix(source.ground.b,source.sky.b,amount)*source.intensity;}
  let texture=1;
  if(kind==='rock'){
    const grain=fbm(x*7+z*2,y*7+z*2),seam=smooth(.025,.13,Math.abs(noise(x*1.3+z*.6,y*1.3+z*.6)-.49));
    texture=mix(.42,1.48,grain)*mix(.55,1,seam);
  }
  const density=scene.fog instanceof T.FogExp2?scene.fog.density:0,fog=Math.exp(-((v.hw*density)**2));
  return [mix(background.r,v.r*light[0]*texture+emissive.r,fog),mix(background.g,v.g*light[1]*texture+emissive.g,fog),mix(background.b,v.b*light[2]*texture+emissive.b,fog),1];
}

function raster(mesh:T.Mesh,kind:Kind){
  const verts=vertices(mesh),index=mesh.geometry.index,indices=index?.count??verts.length;
  const phase=(mesh.material as T.ShaderMaterial).uniforms?.phase?.value??0;
  const emissive=(mesh.material as T.MeshStandardMaterial).emissive??new T.Color(0);
  const opaque=kind==='rock'||kind==='leaf'||kind==='pool';
  for(let i=0;i<indices;i+=3){
    const polygon=clipTriangle(verts[index?index.getX(i):i],verts[index?index.getX(i+1):i+1],verts[index?index.getX(i+2):i+2]);
    for(let triangle=1;triangle<polygon.length-1;triangle++){
    const a=polygon[0],b=polygon[triangle],c=polygon[triangle+1];
    const denominator=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);if(Math.abs(denominator)<1e-10)continue;
    const left=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),right=Math.min(columns-1,Math.ceil(Math.max(a.x,b.x,c.x))),top=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),bottom=Math.min(rows-1,Math.ceil(Math.max(a.y,b.y,c.y)));
    if(right<left||bottom<top)continue;triangles++;
    for(let iy=top;iy<=bottom;iy++)for(let ix=left;ix<=right;ix++){
      const sx=ix+.5,sy=iy+.5,wa=((b.y-c.y)*(sx-c.x)+(c.x-b.x)*(sy-c.y))/denominator,wb=((c.y-a.y)*(sx-c.x)+(a.x-c.x)*(sy-c.y))/denominator,wc=1-wa-wb;
      if(wa<0||wb<0||wc<0)continue;
      const z=wa*a.z+wb*b.z+wc*c.z,k=iy*columns+ix;if(z>depth[k]+1e-7)continue;
      // Depth is affine in screen space; world coordinates, normals, color and
      // UVs must be interpolated with reciprocal clip W under perspective.
      const reciprocal=wa*a.invW+wb*b.invW+wc*c.invW;
      if(reciprocal<=0||!Number.isFinite(reciprocal))continue;
      const interp=(key:keyof Vertex)=>(wa*a[key]*a.invW+wb*b[key]*b.invW+wc*c[key]*c.invW)/reciprocal;
      const v={x:sx,y:sy,z,hx:0,hy:0,hz:0,hw:1/reciprocal,invW:reciprocal,wx:interp('wx'),wy:interp('wy'),wz:interp('wz'),nx:interp('nx'),ny:interp('ny'),nz:interp('nz'),r:interp('r'),g:interp('g'),b:interp('b'),u:interp('u'),v:interp('v')};
      const rgba=shade(kind,v,phase,emissive),alpha=rgba[3];if(alpha<.005)continue;
      for(let channel=0;channel<3;channel++)colors[k*3+channel]=mix(colors[k*3+channel],rgba[channel],alpha);
      if(opaque)depth[k]=z;fragments++;
    }
    }
  }
}

try{
  const opaque:Array<[T.Mesh,Kind]>=[],transparent:Array<[T.Mesh,Kind]>=[];
  scene.traverse(object=>{
    if(!(object instanceof T.Mesh))return;
    const material=object.material as T.Material;
    if(material instanceof T.MeshStandardMaterial)opaque.push([object,material.side===T.DoubleSide?'leaf':'rock']);
    else if(material instanceof T.ShaderMaterial){
      const kind:Kind=material.uniforms.phase?'mist':material.transparent?'sheet':'pool';
      (material.transparent?transparent:opaque).push([object,kind]);
    }
  });
  opaque.forEach(([mesh,kind])=>raster(mesh,kind));
  transparent.filter(([,kind])=>kind==='sheet').forEach(([mesh,kind])=>raster(mesh,kind));
  scene.traverse(object=>{
    if(!(object instanceof T.Points))return;
    const positions=object.geometry.getAttribute('position'),ink=object.geometry.getAttribute('color'),opacity=(object.material as T.PointsMaterial).opacity;
    for(let i=0;i<positions.count;i++){
      p.fromBufferAttribute(positions,i).applyMatrix4(object.matrixWorld);homogeneous.set(p.x,p.y,p.z,1).applyMatrix4(projection);if(homogeneous.w<=0)continue;clip.set(homogeneous.x/homogeneous.w,homogeneous.y/homogeneous.w,homogeneous.z/homogeneous.w);
      const x=Math.floor((clip.x*.5+.5)*columns),y=Math.floor((.5-clip.y*.5)*rows);
      if(x<0||x>=columns||y<0||y>=rows||clip.z< -1||clip.z>1)continue;
      const k=y*columns+x;if(clip.z>depth[k])continue;const alpha=clamp((ink.itemSize===4?ink.getW(i):1)*opacity);
      colors[k*3]=mix(colors[k*3],ink.getX(i),alpha);colors[k*3+1]=mix(colors[k*3+1],ink.getY(i),alpha);colors[k*3+2]=mix(colors[k*3+2],ink.getZ(i),alpha);
    }
  });
  transparent.filter(([,kind])=>kind==='mist').forEach(([mesh,kind])=>raster(mesh,kind));
  const glyphs=' .,:;-=+*/|!()vrxcltsz?Loaen2375YJUFPCASGROD8XHMW@#|!;:i+*oO0';
  const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const linearToSrgb=(v:number)=>v<=.0031308?v*12.92:1.055*Math.max(0,v)**(1/2.4)-.055;
  const groups=new Map<string,string[]>();let glyphCount=0;
  for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
    const k=(y*columns+x)*3,r=colors[k],g=colors[k+1],b=colors[k+2],luma=r*.2126+g*.7152+b*.0722;
    const value=clamp(luma*1.5)**.49,detail=(fract(Math.sin(x*12.9898+(rows-1-y)*78.233)*43758.5453)-.5)*.075;
    let level=Math.floor(clamp(value+detail,0,.999)*(glyphs.length-11));
    if(r>.18&&b>r*1.13&&fract(x*.618+(rows-1-y)*.13)<.55)level=glyphs.length-10+Math.floor(((rows-1-y)*.65+x*1.71)%10);
    const glyph=glyphs[level];if(!glyph||glyph===' ')continue;
    const color=[r*3.3+.009,g*3.3+.012,b*3.3+.02].map(v=>Math.round(clamp(linearToSrgb(v))*255/4)*4).map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');
    if(!groups.has(color))groups.set(color,[]);
    groups.get(color)!.push(`<text x="${((x+.5)*width/columns).toFixed(1)}" y="${((y+.52)*height/rows).toFixed(1)}">${escape(glyph)}</text>`);glyphCount++;
  }
  const font=await readFile(new URL('../public/fonts/SpaceMono-Bold.ttf',import.meta.url));
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title description"><title id="title">Shandao waterfall, rendered in Space Mono characters</title><desc id="description">A still rendering of the site's authored three-dimensional waterfall, rock ledges, ferns, spray and reflecting pond. Used when animated graphics are unavailable.</desc><style>@font-face{font-family:SpaceMonoFallback;src:url(data:font/ttf;base64,${font.toString('base64')}) format('truetype')}text{font-family:SpaceMonoFallback,monospace;font-size:6.5px;text-anchor:middle;dominant-baseline:central}</style><rect width="100%" height="100%" fill="#04070d"/>${[...groups].map(([color,items])=>`<g fill="#${color}">${items.join('')}</g>`).join('')}</svg>`;
  const path=fileURLToPath(new URL('../public/waterfall-still.svg',import.meta.url));
  const dryRun=process.argv.includes('--dry-run');
  if(!colors.every(Number.isFinite))throw Error('Fallback produced non-finite colors');
  if(!dryRun)await writeFile(path,svg);
  console.log(JSON.stringify({path,written:!dryRun,columns,rows,glyphs:glyphCount,triangles,fragments,bytes:Buffer.byteLength(svg),time,camera:{aspect:camera.aspect,fov:camera.fov}}));
}finally{world.disposables.forEach(resource=>resource.dispose());}
