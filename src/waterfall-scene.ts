import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {cascades,dropPoint,seedRandom,sprayPoint,sprayLifetime,streamPoint,waterfallViewport,type V3} from './waterfall-model.ts';

const noiseGLSL=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return .57*noise(p)+.28*noise(p*2.03)+.15*noise(p*4.13);}
`;
const basicVertex=`varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const sheetFragment=`uniform float time;varying vec2 vUv;varying vec3 vWorld;${noiseGLSL}
void main(){float edge=pow(max(0.,sin(vUv.x*3.14159)),.35);float streak=noise(vec2(vUv.x*5.+vWorld.x*11.,vUv.y*17.-time*2.3));float fine=noise(vec2(vWorld.x*42.,vUv.y*49.-time*8.));float foam=smoothstep(.18,.92,streak*.65+fine*.35);float alpha=edge*(.20+.72*foam)*smoothstep(0.,.035,vUv.y);vec3 tint=mix(vec3(.23,.30,.47),vec3(.77,.85,1.),.45+foam*.55);gl_FragColor=vec4(tint,alpha);}`;
const pondFragment=`uniform float time;varying vec2 vUv;varying vec3 vWorld;${noiseGLSL}
void main(){vec2 p=vWorld.xz;float waves=fbm(vec2(p.x*2.8,p.y*6.5-time*.18));float fine=noise(vec2(p.x*9.+sin(p.y*3.-time)*.15,p.y*20.-time*.9));float channel=exp(-pow(p.x*.45,2.));float reflection=channel*smoothstep(.38,.88,waves)*(.6+.4*sin(p.y*17.+time*.75));float dist=length((p-vec2(.1,2.1))*vec2(.8,1.));float ring=pow(.5+.5*sin(dist*13.-time*3.2),22.)*exp(-dist*.44);float foam=exp(-pow((p.y-2.2)*1.9,2.)-p.x*p.x*.21)*smoothstep(.35,.7,noise(vec2(p.x*15.+time*.3,p.y*18.-time*.7)));vec3 col=mix(vec3(.009,.017,.028),vec3(.032,.054,.074),waves);col+=vec3(.22,.29,.42)*reflection*.60;col+=vec3(.31,.4,.55)*ring*.22;col+=vec3(.52,.61,.77)*foam*.8;gl_FragColor=vec4(col,1.);}`;
const mistFragment=`uniform float time;uniform float phase;varying vec2 vUv;${noiseGLSL}
void main(){vec2 p=vUv-.5;float shape=exp(-dot(p*vec2(2.5,3.1),p*vec2(2.5,3.1))*2.);float n=fbm(vUv*5.+vec2(time*.12+phase,-time*.08));float a=shape*smoothstep(.2,.78,n)*.62;gl_FragColor=vec4(.5,.58,.75,a);}`;

function glyphAtlas(){
  const chars=' .,:;-=+*/|!()vrxcltsz?Loaen2375YJUFPCASGROD8XHMW@#|!;:i+*oO0';
  const canvas=document.createElement('canvas');canvas.width=chars.length*24;canvas.height=32;
  const c=canvas.getContext('2d')!;c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='700 28px "Space Mono", monospace';
  [...chars].forEach((letter,i)=>c.fillText(letter,i*24+12,15.2));
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.NoColorSpace;texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;
  return {texture,count:chars.length};
}

/** Fixed camera scene, sampled to glyph cells. The source render is never displayed. */
export function createWaterfallWorld(){
  const scene=new T.Scene();scene.background=new T.Color('#050810');scene.fog=new T.FogExp2('#050810',.021);
  const camera=new T.OrthographicCamera(-10,10,7,-7,.1,80);camera.position.set(0,8.1,17.8);camera.lookAt(0,3.35,-.35);
  scene.add(new T.HemisphereLight('#b6c4f7','#17271e',.85));
  const moon=new T.DirectionalLight('#e1e5ff',3.6);moon.position.set(-5,12,7);scene.add(moon);
  moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);moon.shadow.camera.left=-15;moon.shadow.camera.right=15;moon.shadow.camera.top=15;moon.shadow.camera.bottom=-12;moon.shadow.camera.far=45;moon.shadow.normalBias=.04;
  const fill=new T.DirectionalLight('#5061a5',1.1);fill.position.set(8,5,-6);scene.add(fill);
  const random=seedRandom(701083);const rnd=(a:number,b:number)=>a+(b-a)*random();
  const disposables:Array<{dispose():void}>=[];
  const stoneParts:T.BufferGeometry[]=[],leafParts:T.BufferGeometry[]=[];
  const stoneMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true});
  const leafMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide,emissive:new T.Color(.036,.085,.009)});disposables.push(stoneMat,leafMat);
  stoneMat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 stonePosition;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstonePosition=position;');
    shader.fragmentShader='varying vec3 stonePosition;\n'+noiseGLSL+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat grain=fbm(stonePosition.xy*10.+stonePosition.z*3.);float seam=smoothstep(.08,.23,abs(sin(stonePosition.y*13.+noise(stonePosition.xz*3.)*4.)));diffuseColor.rgb*=mix(.4,1.35,grain)*mix(.48,1.,seam);');
  };
  const rockColor=new T.Color(),mossColor=new T.Color();
  function rock(x:number,y:number,z:number,sx:number,sy:number,sz:number,seed:number){
    const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position;const colors=[];
    for(let i=0;i<p.count;i++){let px=p.getX(i),py=p.getY(i),pz=p.getZ(i);const grit=Math.sin(px*12+seed)*Math.sin(py*9-seed)*Math.sin(pz*11+seed);const n=1+grit*.11+Math.sin(px*3+py*7+seed)*.08;p.setXYZ(i,px*n,py*n,pz*n);const light=.065+.045*(py+1)*.5+.018*grit;rockColor.setRGB(light*.68,light*.77,light);if(py>.38&&Math.sin(px*6+pz*11+seed)>.1)rockColor.lerp(mossColor.setRGB(.035,.062,.038),.56);colors.push(rockColor.r,rockColor.g,rockColor.b);}
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();g.scale(sx,sy,sz);g.rotateY(seed*1.71);g.translate(x,y,z);stoneParts.push(g);
  }
  // The ledges leave an open central water channel, as in the reference.
  const heroRocks=[
    [-2.7,8.0,-4.4,1.7,1.5,1.8],[2.7,8.5,-4.6,1.8,1.8,2.1],[-3.3,6.3,-3.1,2.0,2.1,1.7],[2.9,6.1,-3.0,2.1,2.0,2.0],
    [-1.85,4.75,-2.7,1.35,1.05,1.1],[.1,4.35,-2.25,1.13,.8,.9],[2.15,4.0,-1.5,1.32,1.7,1.6],[-3.7,3.4,-1.2,1.8,1.6,1.7],
    [-1.95,2.1,.2,.8,1.4,.98],[.25,1.75,.18,.86,.85,.8],[2.55,1.6,.1,1.2,1.3,1.2],[-3.6,.6,1.9,1.6,.8,1.3],
    [3.5,.6,1.9,1.6,.8,1.4],[-5.6,1.8,-.7,2.0,2.1,2.2],[5.6,1.8,-.9,2.0,2.1,2.2],[-4.5,7.0,-4.2,2.2,2.7,2.4],[4.8,7.5,-4.5,2.0,2.8,2.2],
  ];heroRocks.forEach((a,i)=>rock(a[0],a[1],a[2],a[3],a[4],a[5],i+1));
  // Broken cliff shelves and the uneven low banks around the foreground pool.
  for(let side of [-1,1])for(let i=0;i<44;i++){const y=rnd(.3,9.5),x=side*rnd(4.0,10.8),z=-3.3+(9.5-y)*.23+rnd(-1.3,.9);rock(x,y,z,rnd(.6,1.7),rnd(.55,1.5),rnd(.7,1.5),rnd(0,40));}
  for(let side of [-1,1])for(let i=0;i<25;i++){const z=rnd(2,12),x=side*(3.6+z*.24+rnd(-.2,1.8));rock(x,rnd(-.16,.35),z,rnd(.25,.9),rnd(.15,.6),rnd(.3,1),rnd(0,40));}
  for(let i=0;i<15;i++){const x=rnd(-8,8),z=rnd(10.8,13.5);rock(x,.05,z,rnd(.3,.8),rnd(.2,.55),rnd(.35,.85),rnd(0,20));}

  const leafPositions:number[]=[],leafColors:number[]=[];
  function tri(a:T.Vector3,b:T.Vector3,c:T.Vector3,color:T.Color){for(const v of [a,b,c]){leafPositions.push(v.x,v.y,v.z);leafColors.push(color.r,color.g,color.b);}}
  const green=new T.Color();
  function blade(base:T.Vector3,tip:T.Vector3,width:number,tone:number){
    const dir=tip.clone().sub(base),cross=new T.Vector3(dir.z,0,-dir.x).normalize().multiplyScalar(width),mid=base.clone().lerp(tip,.43);mid.y+=width*.5;green.setRGB(tone*.48,tone,tone*.17);
    tri(base,mid.clone().add(cross),tip,green);tri(base,tip,mid.clone().sub(cross),green.clone().multiplyScalar(.72));
  }
  function fern(x:number,y:number,z:number,size:number,angle:number){
    const direction=new T.Vector3(Math.cos(angle),0,Math.sin(angle)),side=new T.Vector3(-direction.z,0,direction.x),base=new T.Vector3(x,y,z);
    for(let stem=0;stem<6;stem++){
      const a=angle+(stem-2.5)*.56,dir=new T.Vector3(Math.cos(a),0,Math.sin(a)),right=new T.Vector3(-dir.z,0,dir.x);const length=size*rnd(.72,1.2);
      let last=base;
      for(let j=1;j<=8;j++){const u=j/9,center=base.clone().addScaledVector(dir,u*length);center.y+=Math.sin(u*2.0)*length*.52;blade(last,center,.009,.10);last=center;
        const leafLength=Math.sin(u*Math.PI)*length*.33;
        for(const sign of [-1,1]){const end=center.clone().addScaledVector(right,sign*leafLength).addScaledVector(dir,leafLength*.4);end.y+=leafLength*.55;blade(center,end,leafLength*.32,rnd(.12,.32));}
      }
    }
    // A few tall central fronds give each fern a distinct silhouette.
    blade(base,base.clone().addScaledVector(direction,size*.32).add(new T.Vector3(0,size*.8,0)),size*.035,.11);
    void side;
  }
  for(let side of [-1,1])for(let i=0;i<125;i++){const z=rnd(-4,12),x=side*(z>1?3.6+z*.24+rnd(-.3,2.6):rnd(3.2,9.5));const y=z>1?.2:Math.max(.3,(-z+.8)*1.05+rnd(-.5,3.0));fern(x,y,z,rnd(.28,.85),rnd(0,Math.PI*2));}
  // Exposed shelves and trailing fronds: all in front of their supporting rock faces.
  for(const a of heroRocks)for(let i=0;i<9;i++){
    const x=a[0]+rnd(-.75,.75)*a[3],y=a[1]+rnd(.1,.8)*a[4],z=a[2]+a[5]*1.12;
    if(Math.abs(x)>2.0)fern(x,y,z,rnd(.55,1.15),rnd(0,6.28));
  }
  for(let side of [-1,1])for(let i=0;i<70;i++){const z=rnd(2.7,10.7),x=side*(3.4+z*.18+rnd(-.1,2.1));fern(x,rnd(.2,.7),z,rnd(.65,1.25),rnd(0,6.28));}
  // Small vegetation caught on wet ledges immediately beside the falling water.
  for(const [x,y,z] of [[-2.5,5.3,-1.7],[2.6,4.7,-1],[-2.3,2.7,.4],[2.9,2.6,.8],[-2.0,.5,2.8],[2.7,.4,2.8]] as V3[])for(let i=0;i<8;i++)fern(x+rnd(-.55,.55),y,z+rnd(-.3,.3),rnd(.3,.65),rnd(0,6.28));
  for(let i=0;i<170;i++){const x=rnd(-8,8),z=rnd(11.5,14.5);fern(x,.15,z,rnd(.28,.6),rnd(0,6.28));}
  const foliage=new T.BufferGeometry();foliage.setAttribute('position',new T.Float32BufferAttribute(leafPositions,3));foliage.setAttribute('color',new T.Float32BufferAttribute(leafColors,3));foliage.computeVertexNormals();leafParts.push(foliage);
  const stoneGeometry=mergeGeometries(stoneParts)!;const leafGeometry=mergeGeometries(leafParts)!;stoneParts.forEach(g=>g.dispose());leafParts.forEach(g=>g.dispose());disposables.push(stoneGeometry,leafGeometry);
  const stones=new T.Mesh(stoneGeometry,stoneMat),leaves=new T.Mesh(leafGeometry,leafMat);stones.castShadow=stones.receiveShadow=true;leaves.castShadow=leaves.receiveShadow=true;scene.add(stones,leaves);
  const time={value:0};
  const pondGeometry=new T.PlaneGeometry(34,34);pondGeometry.rotateX(-Math.PI/2);
  const pondMaterial=new T.ShaderMaterial({vertexShader:basicVertex,fragmentShader:pondFragment,uniforms:{time},depthWrite:true});
  const pool=new T.Mesh(pondGeometry,pondMaterial);pool.position.set(0,-.05,5);scene.add(pool);disposables.push(pondGeometry,pondMaterial);

  // Narrow, irregular sheets follow the same trajectories used by falling drops.
  const sheetPositions:number[]=[],sheetUV:number[]=[];
  for(const cascade of cascades)for(let strand=0;strand<cascade.strands;strand++){
    const lane=(strand+.5)/cascade.strands-.5,phase=rnd(0,6.28),width=rnd(.016,.052);
    for(let j=0;j<26;j++){
      const a=streamPoint(cascade,j/26,lane,phase),b=streamPoint(cascade,(j+1)/26,lane,phase);
      for(const [p,side,u] of [[a,-1,j/26],[a,1,j/26],[b,-1,(j+1)/26],[b,-1,(j+1)/26],[a,1,j/26],[b,1,(j+1)/26]] as Array<[number[],number,number]>){sheetPositions.push(p[0]+side*width,p[1],p[2]);sheetUV.push((side+1)/2,u);}
    }
  }
  const sheetGeometry=new T.BufferGeometry();sheetGeometry.setAttribute('position',new T.Float32BufferAttribute(sheetPositions,3));sheetGeometry.setAttribute('uv',new T.Float32BufferAttribute(sheetUV,2));sheetGeometry.computeVertexNormals();
  const sheetMaterial=new T.ShaderMaterial({vertexShader:basicVertex,fragmentShader:sheetFragment,uniforms:{time},transparent:true,side:T.DoubleSide,depthWrite:false});
  const sheets=new T.Mesh(sheetGeometry,sheetMaterial);scene.add(sheets);disposables.push(sheetGeometry,sheetMaterial);

  const count=4300,particlePosition=new Float32Array(count*3),particleColor=new Float32Array(count*4);
  const particles=Array.from({length:count},(_,i)=>({cascade:i%cascades.length,offset:random(),lane:rnd(-.54,.54),phase:rnd(0,6.28),spray:i>=1350,angle:rnd(0,6.28),speed:rnd(.25,i%5>=3?3.5:1.6),lift:rnd(.7,i%5>=3?3.8:2.9)}));
  const particleGeometry=new T.BufferGeometry();particleGeometry.setAttribute('position',new T.BufferAttribute(particlePosition,3));particleGeometry.setAttribute('color',new T.BufferAttribute(particleColor,4));
  const particleMaterial=new T.PointsMaterial({size:1.55,sizeAttenuation:true,vertexColors:true,transparent:true,opacity:.74,depthWrite:false,blending:T.NormalBlending});
  const drops=new T.Points(particleGeometry,particleMaterial);drops.frustumCulled=false;scene.add(drops);disposables.push(particleGeometry,particleMaterial);
  function updateDrops(t:number){
    for(let i=0;i<count;i++){const p=particles[i],c=cascades[p.cascade],a=(t*(p.spray?.67:c.speed*.38)+p.offset)%1;
      const origin:V3=[c.foot[0]+p.lane*c.width,c.foot[1]+.06,c.foot[2]];
      const xyz=p.spray?sprayPoint(origin,a*sprayLifetime(p.lift),p.angle,p.speed,p.lift):dropPoint(c,a,p.lane,p.phase);
      if(p.spray&&xyz[1]<c.foot[1]-.02)xyz[1]=-20;
      particlePosition.set(xyz,i*3);const brightness=p.spray?.7:.44+.25*Math.sin(p.phase),alpha=p.spray?Math.sin(Math.PI*a):.8;particleColor.set([brightness*.78,brightness*.88,brightness,alpha],i*4);
    }
    particleGeometry.attributes.position.needsUpdate=true;particleGeometry.attributes.color.needsUpdate=true;
  }

  const mistGeometry=new T.PlaneGeometry(1,1);disposables.push(mistGeometry);
  for(const [x,y,z,w,h,phase] of [[-.5,.7,2.8,6.8,2.1,0],[-1,2.65,1.05,3.6,1.3,3],[.6,5.35,-1.1,3.0,1.2,7],[1.5,.45,3.1,4.1,1.0,11]]){
    const mat=new T.ShaderMaterial({vertexShader:basicVertex,fragmentShader:mistFragment,uniforms:{time,phase:{value:phase}},transparent:true,depthWrite:false});disposables.push(mat);const mesh=new T.Mesh(mistGeometry,mat);mesh.position.set(x,y,z);mesh.scale.set(w,h,1);mesh.quaternion.copy(camera.quaternion);scene.add(mesh);
  }

  return {scene,camera,time,updateDrops,disposables};
}

export async function mountWaterfall(canvas:HTMLCanvasElement){
  await Promise.race([document.fonts.load('700 28px "Space Mono"'),new Promise(r=>setTimeout(r,1600))]);
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance'});
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  const {scene,camera,time,updateDrops,disposables}=createWaterfallWorld();
  const atlas=glyphAtlas();disposables.push(atlas.texture);
  const target=new T.WebGLRenderTarget(1,1,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true});disposables.push(target);
  const postScene=new T.Scene(),postCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const ascii=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{source:{value:target.texture},atlas:{value:atlas.texture},grid:{value:new T.Vector2(1,1)},glyphCount:{value:atlas.count},time},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D source;uniform sampler2D atlas;uniform vec2 grid;uniform float glyphCount;uniform float time;varying vec2 vUv;
    void main(){vec2 cell=floor(vUv*grid),center=(cell+.5)/grid;vec3 color=texture2D(source,center).rgb;float luma=dot(color,vec3(.2126,.7152,.0722));float value=pow(clamp(luma*1.5,0.,1.),.49);float detail=(fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453)-.5)*.075;float level=floor(clamp(value+detail,0.,.999)*(glyphCount-11.));
    if(color.r>.22&&color.b-color.r>.1&&fract(cell.x*.618+cell.y*.13)<.28){level=glyphCount-10.+floor(mod(cell.y*.65+cell.x*1.71,10.));}
    vec2 local=fract(vUv*grid);vec2 slotMin=vec2(level/glyphCount,0.);vec2 texel=vec2(.5/(glyphCount*24.),.5/32.);vec2 uv=clamp(slotMin+local/vec2(glyphCount,1.),slotMin+texel,slotMin+vec2(1./glyphCount,1.)-texel);float ink=texture2D(atlas,uv).a;
    vec3 lit=color*2.35+vec3(.009,.012,.02);gl_FragColor=vec4(mix(vec3(.0013,.002,.004),lit,ink),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});
  const quad=new T.PlaneGeometry(2,2);postScene.add(new T.Mesh(quad,ascii));disposables.push(ascii,quad);
  let disposed=false,failed=false,raf=0,last=0,elapsed=0,frames:number[]=[];
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  function resize(){if(disposed||failed)return;try{const width=canvas.clientWidth,height=canvas.clientHeight;if(!width||!height)return;const view=waterfallViewport(width,height);renderer.setPixelRatio(view.pixelRatio);renderer.setSize(width,height,false);target.setSize(view.columns,view.rows);ascii.uniforms.grid.value.set(view.columns,view.rows);camera.left=-view.worldWidth/2;camera.right=view.worldWidth/2;camera.top=view.worldHeight/2;camera.bottom=-view.worldHeight/2;camera.updateProjectionMatrix();draw();}catch(error){fail();console.error('Waterfall resize failed',error);}}
  function draw(){time.value=elapsed;updateDrops(elapsed);renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(postScene,postCamera);canvas.dataset.elapsed=elapsed.toFixed(3);canvas.dataset.glyphs=String(target.width*target.height);canvas.dataset.ready='true';}
  function fail(){failed=true;cancelAnimationFrame(raf);canvas.dataset.ready='fallback';canvas.hidden=true;}
  function tick(now:number){raf=0;if(disposed||failed||document.hidden)return;const raw=last?now-last:0,dt=Math.min(raw/1000,.08);last=now;if(!preference.matches)elapsed+=dt;try{draw();}catch(error){fail();console.error('Waterfall frame failed',error);return;}if(raw>0)frames.push(raw);if(frames.length>600)frames.shift();if(!preference.matches)raf=requestAnimationFrame(tick);}
  function resume(){if(disposed||failed)return;cancelAnimationFrame(raf);raf=0;last=0;if(!document.hidden)raf=requestAnimationFrame(tick);}
  function contextLost(event:Event){event.preventDefault();fail();}
  canvas.addEventListener('webglcontextlost',contextLost);document.addEventListener('visibilitychange',resume);preference.addEventListener('change',resume);
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();resume();
  // Development-only readout, removed from production. Actions remain normal DOM controls.
  let inspector:HTMLElement|undefined;
  if(import.meta.env.DEV&&new URLSearchParams(location.search).has('inspect')){
    inspector=document.createElement('aside');inspector.className='waterfall-inspector';inspector.innerHTML='<button type="button" data-check="pace">Measure waterfall</button><button type="button" data-check="still">Check scenery stability</button><button type="button" data-check="fallback">Test waterfall fallback</button><output>Not sampled</output>';document.body.append(inspector);
    inspector.querySelector('[data-check="pace"]')!.addEventListener('click',()=>{frames=[];inspector!.querySelector('output')!.textContent='Measuring…';setTimeout(()=>{if(disposed)return;const sorted=[...frames].sort((a,b)=>a-b),mean=frames.reduce((a,b)=>a+b,0)/Math.max(1,frames.length);inspector!.querySelector('output')!.textContent=JSON.stringify({frames:frames.length,fps:1000/mean,p95:sorted[Math.floor(sorted.length*.95)],glyphs:target.width*target.height,viewport:[innerWidth,innerHeight]});},10000);});
    inspector.querySelector('[data-check="still"]')!.addEventListener('click',()=>{
      if(failed)return;const saved=elapsed,capture=()=>{const data=new Uint8Array(target.width*target.height*4);renderer.readRenderTargetPixels(target,0,0,target.width,target.height,data);return data;};
      // Classify actual rock/leaf coverage; water visible through gaps is not scenery.
      const visibility=scene.children.map(child=>child.visible),background=scene.background,fog=scene.fog;
      const mask=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});scene.overrideMaterial=mask;scene.background=new T.Color(0);scene.fog=null;
      scene.children.forEach(child=>{if(child instanceof T.Mesh)child.visible=child.material instanceof T.MeshStandardMaterial;else if(child instanceof T.Points)child.visible=false;});
      renderer.setRenderTarget(target);renderer.render(scene,camera);const coverage=capture();scene.children.forEach((child,i)=>child.visible=visibility[i]);scene.overrideMaterial=null;scene.background=background;scene.fog=fog;mask.dispose();
      elapsed=0;draw();const before=capture();elapsed=5;draw();const after=capture();let staticChanged=0,waterChanged=0,checked=0;
      for(let y=0;y<target.height;y++)for(let x=0;x<target.width;x++){const index=(y*target.width+x)*4,changed=before[index]!==after[index]||before[index+1]!==after[index+1]||before[index+2]!==after[index+2],bank=(x<target.width*.18||x>target.width*.82)&&y>target.height*.4&&coverage[index]>250;if(bank){checked++;if(changed)staticChanged++;}else if(changed)waterChanged++;}
      elapsed=saved;draw();inspector!.querySelector('output')!.textContent=JSON.stringify({staticBankCellsChecked:checked,staticBankCellsChanged:staticChanged,otherCellsChanged:waterChanged,comparedSeconds:[0,5]});
    });
    inspector.querySelector('[data-check="fallback"]')!.addEventListener('click',()=>renderer.forceContextLoss());
  }
  return {dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);observer.disconnect();preference.removeEventListener('change',resume);document.removeEventListener('visibilitychange',resume);canvas.removeEventListener('webglcontextlost',contextLost);inspector?.remove();disposables.forEach(r=>r.dispose());renderer.dispose();renderer.forceContextLoss();}};
}
