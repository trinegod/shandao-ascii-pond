/**
 * Rebuild the no-WebGL fallback from the real authored waterfall world.
 * Run: node --experimental-strip-types scripts/waterfall-fallback.ts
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
camera.left=-view.worldWidth/2;camera.right=view.worldWidth/2;
camera.top=view.worldHeight/2;camera.bottom=-view.worldHeight/2;
camera.updateProjectionMatrix();scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
world.time.value=time;world.updateDrops(time);
const projection=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
const count=columns*rows,depth=new Float64Array(count).fill(Infinity),colors=new Float32Array(count*3);
const background=new T.Color('#050810');
for(let i=0;i<count;i++)colors.set([background.r,background.g,background.b],i*3);

type Vertex={x:number;y:number;z:number;wx:number;wy:number;wz:number;nx:number;ny:number;nz:number;r:number;g:number;b:number;u:number;v:number};
type Kind='rock'|'leaf'|'pool'|'sheet'|'mist';
const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v));
const fract=(v:number)=>v-Math.floor(v);
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const hash=(x:number,y:number)=>fract(Math.sin(x*127.1+y*311.7)*43758.5453);
function noise(x:number,y:number){const ix=Math.floor(x),iy=Math.floor(y),fx=fract(x),fy=fract(y),u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return mix(mix(hash(ix,iy),hash(ix+1,iy),u),mix(hash(ix,iy+1),hash(ix+1,iy+1),u),v);}
const fbm=(x:number,y:number)=>.57*noise(x,y)+.28*noise(x*2.03,y*2.03)+.15*noise(x*4.13,y*4.13);
const moon=new T.Vector3(-5,12,7).normalize(),fill=new T.Vector3(8,5,-6).normalize();
const p=new T.Vector3(),n=new T.Vector3(),clip=new T.Vector3();
let triangles=0,fragments=0;

function vertices(mesh:T.Mesh){
  const g=mesh.geometry,position=g.getAttribute('position'),normal=g.getAttribute('normal'),color=g.getAttribute('color'),uv=g.getAttribute('uv');
  const normalMatrix=new T.Matrix3().getNormalMatrix(mesh.matrixWorld),result:Vertex[]=[];
  for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);clip.copy(p).applyMatrix4(projection);
    if(normal)n.fromBufferAttribute(normal,i).applyMatrix3(normalMatrix).normalize();else n.set(0,1,0);
    result.push({x:(clip.x*.5+.5)*columns,y:(.5-clip.y*.5)*rows,z:clip.z,wx:p.x,wy:p.y,wz:p.z,nx:n.x,ny:n.y,nz:n.z,r:color?.getX(i)??.5,g:color?.getY(i)??.5,b:color?.getZ(i)??.5,u:uv?.getX(i)??0,v:uv?.getY(i)??0});
  }
  return result;
}

function shade(kind:Kind,v:Vertex,phase:number):[number,number,number,number]{
  const x=v.wx,y=v.wy,z=v.wz;
  if(kind==='pool'){
    const waves=fbm(x*2.8,z*6.5-time*.18),fine=noise(x*9+Math.sin(z*3-time)*.15,z*20-time*.9);
    const reflection=Math.exp(-((x*.45)**2))*smooth(.38,.88,waves)*(.6+.4*Math.sin(z*17+time*.75));
    const dist=Math.hypot((x-.1)*.8,z-2.1),ring=(.5+.5*Math.sin(dist*13-time*3.2))**22*Math.exp(-dist*.44);
    const foam=Math.exp(-(((z-2.2)*1.9)**2)-x*x*.21)*smooth(.35,.7,noise(x*15+time*.3,z*18-time*.7));
    void fine;
    return [mix(.009,.032,waves)+.22*reflection*.6+.31*ring*.22+.52*foam*.8,mix(.017,.054,waves)+.29*reflection*.6+.4*ring*.22+.61*foam*.8,mix(.028,.074,waves)+.42*reflection*.6+.55*ring*.22+.77*foam*.8,1];
  }
  if(kind==='sheet'){
    const edge=Math.max(0,Math.sin(v.u*Math.PI))**.35,streak=noise(v.u*5+x*11,v.v*17-time*2.3),fine=noise(x*42,v.v*49-time*8),foam=smooth(.18,.92,streak*.65+fine*.35),t=.45+foam*.55;
    return [mix(.23,.77,t),mix(.30,.85,t),mix(.47,1,t),edge*(.20+.72*foam)];
  }
  if(kind==='mist'){
    const dx=(v.u-.5)*2.5,dy=(v.v-.5)*3.1,shape=Math.exp(-(dx*dx+dy*dy)*2),grain=fbm(v.u*5+time*.12+phase,v.v*5-time*.08);
    return [.5,.58,.75,shape*smooth(.2,.78,grain)*.62];
  }
  n.set(v.nx,v.ny,v.nz).normalize();
  const side=kind==='leaf'?Math.abs(n.dot(moon)):Math.max(0,n.dot(moon));
  const bounce=kind==='leaf'?Math.abs(n.dot(fill)):Math.max(0,n.dot(fill));
  const light=.32+side*1.3+bounce*.32;
  let texture=1;
  if(kind==='rock'){
    const grain=fbm(x*10+z*3,y*10+z*3),seam=smooth(.08,.23,Math.abs(Math.sin(y*13+noise(x*3,z*3)*4)));
    texture=mix(.4,1.35,grain)*mix(.48,1,seam);
  }
  const fog=Math.exp(-((camera.position.distanceTo(new T.Vector3(x,y,z))*.021)**2));
  return [mix(background.r,v.r*light*.90*texture,fog),mix(background.g,v.g*light*.94*texture,fog),mix(background.b,v.b*light*texture,fog),1];
}

function raster(mesh:T.Mesh,kind:Kind){
  const verts=vertices(mesh),index=mesh.geometry.index,indices=index?.count??verts.length;
  const phase=(mesh.material as T.ShaderMaterial).uniforms?.phase?.value??0;
  const opaque=kind==='rock'||kind==='leaf'||kind==='pool';
  for(let i=0;i<indices;i+=3){
    const a=verts[index?index.getX(i):i],b=verts[index?index.getX(i+1):i+1],c=verts[index?index.getX(i+2):i+2];
    if(Math.min(a.z,b.z,c.z)>1||Math.max(a.z,b.z,c.z)<-1)continue;
    const denominator=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);if(Math.abs(denominator)<1e-10)continue;
    const left=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),right=Math.min(columns-1,Math.ceil(Math.max(a.x,b.x,c.x))),top=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),bottom=Math.min(rows-1,Math.ceil(Math.max(a.y,b.y,c.y)));
    if(right<left||bottom<top)continue;triangles++;
    for(let iy=top;iy<=bottom;iy++)for(let ix=left;ix<=right;ix++){
      const sx=ix+.5,sy=iy+.5,wa=((b.y-c.y)*(sx-c.x)+(c.x-b.x)*(sy-c.y))/denominator,wb=((c.y-a.y)*(sx-c.x)+(a.x-c.x)*(sy-c.y))/denominator,wc=1-wa-wb;
      if(wa<0||wb<0||wc<0)continue;
      const z=wa*a.z+wb*b.z+wc*c.z,k=iy*columns+ix;if(z>depth[k]+1e-7)continue;
      const interp=(key:keyof Vertex)=>wa*a[key]+wb*b[key]+wc*c[key];
      const v={x:sx,y:sy,z,wx:interp('wx'),wy:interp('wy'),wz:interp('wz'),nx:interp('nx'),ny:interp('ny'),nz:interp('nz'),r:interp('r'),g:interp('g'),b:interp('b'),u:interp('u'),v:interp('v')};
      const rgba=shade(kind,v,phase),alpha=rgba[3];if(alpha<.005)continue;
      for(let channel=0;channel<3;channel++)colors[k*3+channel]=mix(colors[k*3+channel],rgba[channel],alpha);
      if(opaque)depth[k]=z;fragments++;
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
      p.fromBufferAttribute(positions,i).applyMatrix4(object.matrixWorld);clip.copy(p).applyMatrix4(projection);
      const x=Math.floor((clip.x*.5+.5)*columns),y=Math.floor((.5-clip.y*.5)*rows);
      if(x<0||x>=columns||y<0||y>=rows||clip.z< -1||clip.z>1)continue;
      const k=y*columns+x;if(clip.z>depth[k])continue;const alpha=clamp((ink.itemSize===4?ink.getW(i):1)*opacity);
      colors[k*3]=mix(colors[k*3],ink.getX(i),alpha);colors[k*3+1]=mix(colors[k*3+1],ink.getY(i),alpha);colors[k*3+2]=mix(colors[k*3+2],ink.getZ(i),alpha);
    }
  });
  transparent.filter(([,kind])=>kind==='mist').forEach(([mesh,kind])=>raster(mesh,kind));
  const glyphs=' .,:;-=+*/|!()vrxcltsz?Loaen2375YJUFPCASGROD8XHMW@#|!;:.|!|v+';
  const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const linearToSrgb=(v:number)=>v<=.0031308?v*12.92:1.055*Math.max(0,v)**(1/2.4)-.055;
  const groups=new Map<string,string[]>();let glyphCount=0;
  for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
    const k=(y*columns+x)*3,r=colors[k],g=colors[k+1],b=colors[k+2],luma=r*.2126+g*.7152+b*.0722;
    const value=clamp(luma*1.5)**.49,detail=(fract(Math.sin(x*12.9898+(rows-1-y)*78.233)*43758.5453)-.5)*.075;
    let level=Math.floor(clamp(value+detail,0,.999)*(glyphs.length-11));
    if(r>.22&&b-r>.1)level=glyphs.length-10+Math.floor(((rows-1-y)*.65+time*6+x*1.71)%10);
    const glyph=glyphs[level];if(!glyph||glyph===' ')continue;
    const color=[r*2.35+.009,g*2.35+.012,b*2.35+.02].map(v=>Math.round(clamp(linearToSrgb(v))*255/4)*4).map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');
    if(!groups.has(color))groups.set(color,[]);
    groups.get(color)!.push(`<text x="${((x+.5)*width/columns).toFixed(1)}" y="${((y+.52)*height/rows).toFixed(1)}">${escape(glyph)}</text>`);glyphCount++;
  }
  const font=await readFile(new URL('../public/fonts/SpaceMono-Regular.ttf',import.meta.url));
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title description"><title id="title">Shandao waterfall, rendered in Space Mono characters</title><desc id="description">A still rendering of the site's authored three-dimensional waterfall, rock ledges, ferns, spray and reflecting pond. Used when animated graphics are unavailable.</desc><style>@font-face{font-family:SpaceMonoFallback;src:url(data:font/ttf;base64,${font.toString('base64')}) format('truetype')}text{font-family:SpaceMonoFallback,monospace;font-size:6.5px;text-anchor:middle;dominant-baseline:central}</style><rect width="100%" height="100%" fill="#04070d"/>${[...groups].map(([color,items])=>`<g fill="#${color}">${items.join('')}</g>`).join('')}</svg>`;
  const path=fileURLToPath(new URL('../public/waterfall-still.svg',import.meta.url));
  await writeFile(path,svg);
  console.log(JSON.stringify({path,columns,rows,glyphs:glyphCount,triangles,fragments,bytes:Buffer.byteLength(svg),time}));
}finally{world.disposables.forEach(resource=>resource.dispose());}
