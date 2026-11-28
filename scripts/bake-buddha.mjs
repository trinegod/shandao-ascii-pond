/**
 * Offline, deterministic bake of the CC0 Minneapolis Institute of Art scan.
 * node scripts/bake-buddha.mjs [--dry-run] [--previews=/tmp/buddha-previews]
 * Source stays outside public/. Runtime geometry contains no texture images.
 */
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {deflateSync} from 'node:zlib';
import * as T from 'three';

const sourcePath=new URL('../assets/source/mia-seated-buddha.glb',import.meta.url);
const outputPath=new URL('../public/buddha-geometry.bin',import.meta.url);
const stillPath=new URL('../public/buddha-still.svg',import.meta.url);
const expectedSourceSHA='db486427f36441deb3b1fdc2e972df78a826405e70ea47f4ec8b6e12042a212c';
const quantizationScale=12000,normalScale=32767,targetHeight=2.6;
const columns=170,rows=210,width=680,height=840;
// Baked geometry retains the museum's world axes. The camera is the only
// orientation choice for the still; no pose or sculptural details are altered.
const frontYaw=0;
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
const sha=data=>createHash('sha256').update(data).digest('hex');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

function parseGLB(buffer){
  if(buffer.readUInt32LE(0)!==0x46546c67||buffer.readUInt32LE(4)!==2||buffer.readUInt32LE(8)!==buffer.length)throw Error('Invalid GLB v2 header');
  let document,binary;
  for(let offset=12;offset<buffer.length;){
    const length=buffer.readUInt32LE(offset),type=buffer.readUInt32LE(offset+4),end=offset+8+length;
    if(end>buffer.length)throw Error('GLB chunk exceeds file bounds');
    if(type===0x4e4f534a)document=JSON.parse(buffer.subarray(offset+8,end).toString('utf8'));
    else if(type===0x004e4942)binary=buffer.subarray(offset+8,end);
    offset=end;
  }
  if(!document||!binary||document.buffers.length!==1||document.buffers[0].uri)throw Error('Expected one embedded binary buffer');
  return {document,binary};
}

function accessorValues(document,binary,index){
  const accessor=document.accessors[index];
  if(accessor.sparse)throw Error('Sparse accessors need explicit support');
  const view=document.bufferViews[accessor.bufferView];
  if(view.buffer!==0)throw Error('External buffer unsupported');
  const sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},size=sizes[accessor.type];
  const types={5120:[1,'readInt8'],5121:[1,'readUInt8'],5122:[2,'readInt16LE'],5123:[2,'readUInt16LE'],5125:[4,'readUInt32LE'],5126:[4,'readFloatLE']};
  const [bytes,get]=types[accessor.componentType]??[];
  if(!bytes||!size)throw Error('Unsupported accessor');
  const stride=view.byteStride??bytes*size,start=(view.byteOffset??0)+(accessor.byteOffset??0),out=new Float64Array(accessor.count*size);
  if(start+(accessor.count-1)*stride+size*bytes>(view.byteOffset??0)+view.byteLength)throw Error('Accessor exceeds buffer view');
  for(let i=0;i<accessor.count;i++)for(let j=0;j<size;j++){
    let value=binary[get](start+i*stride+j*bytes);
    if(accessor.normalized){
      if(accessor.componentType===5120)value=Math.max(value/127,-1);
      else if(accessor.componentType===5121)value/=255;
      else if(accessor.componentType===5122)value=Math.max(value/32767,-1);
      else if(accessor.componentType===5123)value/=65535;
    }
    if(!Number.isFinite(value))throw Error('Non-finite source attribute');
    out[i*size+j]=value;
  }
  return {values:out,count:accessor.count,size};
}

function extractWorldMesh(document,binary){
  const positions=[],normals=[],indices=[];
  const visited=new Set(),p=new T.Vector3(),n=new T.Vector3();
  function visit(index,parent,ancestors=new Set()){
    if(ancestors.has(index))throw Error('Cycle in scene node hierarchy');
    const node=document.nodes[index],local=new T.Matrix4();
    if(node.matrix)local.fromArray(node.matrix);
    else local.compose(new T.Vector3().fromArray(node.translation??[0,0,0]),new T.Quaternion().fromArray(node.rotation??[0,0,0,1]),new T.Vector3().fromArray(node.scale??[1,1,1]));
    const world=new T.Matrix4().multiplyMatrices(parent,local),normalMatrix=new T.Matrix3().getNormalMatrix(world);
    visited.add(index);
    if(node.mesh!==undefined){
      for(const primitive of document.meshes[node.mesh].primitives){
        if((primitive.mode??4)!==4||primitive.extensions?.KHR_draco_mesh_compression)throw Error('Expected uncompressed triangles');
        const position=accessorValues(document,binary,primitive.attributes.POSITION);
        const normal=primitive.attributes.NORMAL===undefined?null:accessorValues(document,binary,primitive.attributes.NORMAL);
        const face=primitive.indices===undefined?Array.from({length:position.count},(_,i)=>i):accessorValues(document,binary,primitive.indices).values;
        if(position.size!==3||face.length%3||normal&&normal.count!==position.count)throw Error('Invalid triangle attributes');
        const base=positions.length/3;
        for(let i=0;i<position.count;i++){
          p.fromArray(position.values,i*3).applyMatrix4(world);positions.push(p.x,p.y,p.z);
          if(normal){n.fromArray(normal.values,i*3).applyMatrix3(normalMatrix).normalize();normals.push(n.x,n.y,n.z);}
          else normals.push(0,0,0);
        }
        for(let i=0;i<face.length;i+=3){
          const tri=[face[i],face[i+1],face[i+2]];
          if(tri.some(v=>!Number.isInteger(v)||v<0||v>=position.count))throw Error('Out of bounds index');
          if(world.determinant()<0)[tri[1],tri[2]]=[tri[2],tri[1]];
          indices.push(...tri.map(v=>v+base));
          if(!normal){
            const a=new T.Vector3().fromArray(positions,(base+tri[0])*3),b=new T.Vector3().fromArray(positions,(base+tri[1])*3),c=new T.Vector3().fromArray(positions,(base+tri[2])*3);
            n.subVectors(b,a).cross(c.sub(a));
            for(const vertex of tri)for(let channel=0;channel<3;channel++)normals[(base+vertex)*3+channel]+=n.getComponent(channel);
          }
        }
      }
    }
    const next=new Set(ancestors).add(index);
    for(const child of node.children??[])visit(child,world,next);
  }
  // A glTF's selected scene is the actual rendered world. Nodes not included
  // in that scene are alternative assets, not duplicate statue instances.
  const selected=document.scenes[document.scene??0];
  if(!selected)throw Error('GLB contains no selected scene');
  for(const root of selected.nodes)visit(root,new T.Matrix4());
  for(let i=0;i<normals.length;i+=3){n.fromArray(normals,i).normalize();n.toArray(normals,i);}
  const bounds=new T.Box3();for(let i=0;i<positions.length;i+=3)bounds.expandByPoint(p.fromArray(positions,i));
  const size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3()),scale=targetHeight/size.y;
  if(!(size.y>0))throw Error('Degenerate model height');
  for(let i=0;i<positions.length;i+=3){positions[i]=(positions[i]-center.x)*scale;positions[i+1]=(positions[i+1]-bounds.min.y)*scale;positions[i+2]=(positions[i+2]-center.z)*scale;}
  return {positions:Float64Array.from(positions),normals:Float64Array.from(normals),indices:Uint32Array.from(indices),sourceBounds:{min:bounds.min.toArray(),max:bounds.max.toArray()},scale,nodes:visited.size};
}

function encodeGeometry(mesh){
  const count=mesh.positions.length/3,indexOffset=16+count*12,out=Buffer.alloc(indexOffset+mesh.indices.length*4);
  out.write('BUD1',0,'ascii');out.writeUInt32LE(count,4);out.writeUInt32LE(mesh.indices.length,8);out.writeFloatLE(quantizationScale,12);
  let maxPositionError=0,maxEuclideanError=0,maxNormalError=0;
  for(let i=0;i<count;i++){
    let distance=0;
    for(let c=0;c<3;c++){
      const original=mesh.positions[i*3+c],quantized=Math.round(original*quantizationScale);
      if(quantized< -32768||quantized>32767)throw Error('Position exceeds int16 quantization range');
      out.writeInt16LE(quantized,16+i*12+c*2);
      const error=Math.abs(quantized/quantizationScale-original);maxPositionError=Math.max(maxPositionError,error);distance+=error*error;
      const nq=Math.round(clamp(mesh.normals[i*3+c],-1,1)*normalScale);out.writeInt16LE(nq,16+i*12+6+c*2);
      maxNormalError=Math.max(maxNormalError,Math.abs(nq/normalScale-mesh.normals[i*3+c]));
    }
    maxEuclideanError=Math.max(maxEuclideanError,Math.sqrt(distance));
  }
  for(let i=0;i<mesh.indices.length;i++)out.writeUInt32LE(mesh.indices[i],indexOffset+i*4);
  if(maxEuclideanError>=.0001)throw Error('Quantization error exceeds contract');
  return {buffer:out,maxPositionError,maxEuclideanError,maxNormalError};
}

function raster(mesh,cols=columns,lineCount=rows,yaw=frontYaw){
  const depth=new Float64Array(cols*lineCount).fill(Infinity),light=new Float32Array(cols*lineCount),coverage=new Uint8Array(cols*lineCount);
  const camera=new T.OrthographicCamera(-1.6*width/height,1.6*width/height,1.6,-1.6,.01,30);
  camera.position.set(Math.sin(yaw)*7,1.56,Math.cos(yaw)*7);camera.lookAt(0,1.3,0);camera.updateMatrixWorld(true);
  const matrix=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const rotation=new T.Matrix3().setFromMatrix4(camera.matrixWorldInverse);
  const projected=new Float64Array(mesh.positions.length),viewNormals=new Float64Array(mesh.normals.length),v=new T.Vector3();
  for(let i=0;i<mesh.positions.length;i+=3){
    v.fromArray(mesh.positions,i).applyMatrix4(matrix);projected[i]=(v.x*.5+.5)*cols;projected[i+1]=(.5-v.y*.5)*lineCount;projected[i+2]=v.z;
    v.fromArray(mesh.normals,i).applyMatrix3(rotation).normalize();v.toArray(viewNormals,i);
  }
  const key=new T.Vector3(-.55,.75,1).normalize(),fill=new T.Vector3(.55,.08,.7).normalize(),half=key.clone().add(new T.Vector3(0,0,1)).normalize();
  let fragments=0;
  for(let triangle=0;triangle<mesh.indices.length;triangle+=3){
    const ai=mesh.indices[triangle]*3,bi=mesh.indices[triangle+1]*3,ci=mesh.indices[triangle+2]*3;
    const ax=projected[ai],ay=projected[ai+1],az=projected[ai+2],bx=projected[bi],by=projected[bi+1],bz=projected[bi+2],cx=projected[ci],cy=projected[ci+1],cz=projected[ci+2];
    const denominator=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(denominator)<1e-12)continue;
    const left=Math.max(0,Math.floor(Math.min(ax,bx,cx))),right=Math.min(cols-1,Math.ceil(Math.max(ax,bx,cx))),top=Math.max(0,Math.floor(Math.min(ay,by,cy))),bottom=Math.min(lineCount-1,Math.ceil(Math.max(ay,by,cy)));
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      const wa=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))/denominator,wb=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))/denominator,wc=1-wa-wb;
      if(wa<0||wb<0||wc<0)continue;
      const z=wa*az+wb*bz+wc*cz,index=y*cols+x;if(z< -1||z>1||z>=depth[index])continue;
      v.set(wa*viewNormals[ai]+wb*viewNormals[bi]+wc*viewNormals[ci],wa*viewNormals[ai+1]+wb*viewNormals[bi+1]+wc*viewNormals[ci+1],wa*viewNormals[ai+2]+wb*viewNormals[bi+2]+wc*viewNormals[ci+2]).normalize();
      // Keep recesses legible while retaining directional planes and highlights.
      const diffuse=Math.max(0,v.dot(key)),bounce=Math.max(0,v.dot(fill)),specular=Math.max(0,v.dot(half))**24;
      light[index]=clamp(.12+.69*diffuse+.12*bounce+.18*specular);
      depth[index]=z;coverage[index]=1;fragments++;
    }
  }
  return {light,coverage,depth,fragments,cols,lineCount};
}

async function makeSVG(render){
  const glyphs='.,:;-=+*ocx1237z4YJFCLSGH8ROWM@',groups=new Map();let glyphCount=0;
  for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
    const index=y*columns+x;if(!render.coverage[index])continue;
    const value=render.light[index],tone=clamp(value)**.8,glyph=glyphs[Math.floor(tone*(glyphs.length-1))];
    const color=[.40+.60*tone,.21+.65*tone,.035+.30*tone].map(v=>Math.round(clamp(v)*255/3)*3).map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');
    if(!groups.has(color))groups.set(color,[]);
    groups.get(color).push(`<text x="${x*4+2}" y="${y*4+2}">${escape(glyph)}</text>`);glyphCount++;
  }
  const font=await readFile(new URL('../public/fonts/SpaceMono-Regular.ttf',import.meta.url));
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description"><title id="title">Seated Buddha in golden ASCII characters</title><desc id="description">A still glyph rendering of the Minneapolis Institute of Art's CC0 seated Siam Buddha scan. The right hand reaches the knee, the left rests in the lap, and an ornate lotus pedestal supports the figure.</desc><style>@font-face{font-family:BuddhaSpaceMono;src:url(data:font/ttf;base64,${font.toString('base64')}) format('truetype')}text{font-family:BuddhaSpaceMono,monospace;font-size:4.6px;text-anchor:middle;dominant-baseline:central}</style><rect width="680" height="840" fill="#000"/>${[...groups].map(([color,texts])=>`<g fill="#${color}">${texts.join('')}</g>`).join('')}</svg>`;
  return {svg,glyphCount};
}

// Optional local inspection previews, never included in the website. These
// shaded samples expose the actual sculptural front/back before glyph styling.
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function crc32(data){let c=0xffffffff;for(const value of data)c=crcTable[(c^value)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function pngChunk(type,data){const header=Buffer.alloc(8),tail=Buffer.alloc(4),tag=Buffer.from(type);header.writeUInt32BE(data.length,0);tag.copy(header,4);tail.writeUInt32BE(crc32(Buffer.concat([tag,data])),0);return Buffer.concat([header,data,tail]);}
function previewPNG(render){
  const {cols,lineCount}=render,scanlines=Buffer.alloc((cols*3+1)*lineCount),header=Buffer.alloc(13);header.writeUInt32BE(cols,0);header.writeUInt32BE(lineCount,4);header[8]=8;header[9]=2;
  for(let y=0;y<lineCount;y++)for(let x=0;x<cols;x++){
    const i=y*cols+x;if(!render.coverage[i])continue;const value=render.light[i],j=y*(cols*3+1)+1+x*3;
    scanlines[j]=Math.round(255*(.16+.84*value));scanlines[j+1]=Math.round(255*(.08+.68*value));scanlines[j+2]=Math.round(255*(.02+.25*value));
  }
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),pngChunk('IHDR',header),pngChunk('IDAT',deflateSync(scanlines)),pngChunk('IEND',Buffer.alloc(0))]);
}

const source=await readFile(sourcePath);
if(sha(source)!==expectedSourceSHA)throw Error('Source differs from verified CC0 archive; review provenance before baking');
const {document,binary}=parseGLB(source),mesh=extractWorldMesh(document,binary),encoded=encodeGeometry(mesh),render=raster(mesh),{svg,glyphCount}=await makeSVG(render);
if(!mesh.positions.every(Number.isFinite)||!mesh.normals.every(Number.isFinite)||!render.light.every(Number.isFinite))throw Error('Non-finite output');
if(glyphCount<5000||glyphCount>columns*rows*.9)throw Error('Unexpected silhouette coverage');
const dryRun=process.argv.includes('--dry-run'),previewDirectory=process.argv.find(arg=>arg.startsWith('--previews='))?.slice(11);
if(previewDirectory){await mkdir(previewDirectory,{recursive:true});for(const [label,yaw] of [['plus-z',0],['minus-z',Math.PI],['plus-x',Math.PI/2],['minus-x',-Math.PI/2]])await writeFile(`${previewDirectory}/${label}.png`,previewPNG(raster(mesh,680,840,yaw)));}
if(!dryRun){await writeFile(outputPath,encoded.buffer);await writeFile(stillPath,svg);}
console.log(JSON.stringify({written:!dryRun,source:fileURLToPath(sourcePath),geometry:fileURLToPath(outputPath),still:fileURLToPath(stillPath),vertexCount:mesh.positions.length/3,indexCount:mesh.indices.length,triangles:mesh.indices.length/3,nodes:mesh.nodes,height:targetHeight,sourceBounds:mesh.sourceBounds,normalizationScale:mesh.scale,frontYaw,quantizationScale,maxPositionError:encoded.maxPositionError,maxEuclideanError:encoded.maxEuclideanError,maxNormalError:encoded.maxNormalError,geometryBytes:encoded.buffer.length,geometrySHA256:sha(encoded.buffer),svgBytes:Buffer.byteLength(svg),svgSHA256:sha(svg),glyphCount,columns,rows,fragments:render.fragments},null,2));
