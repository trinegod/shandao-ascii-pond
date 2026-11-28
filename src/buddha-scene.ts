import * as T from 'three';
import {buddhaPose,buddhaViewport,decodeBuddha} from './buddha-model.ts';

const surfaceVertex=`varying vec3 n;varying vec3 p;varying vec3 world;
void main(){p=position;n=normalize(mat3(modelMatrix)*normal);world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const surfaceFragment=`uniform float time;varying vec3 n;varying vec3 p;varying vec3 world;
void main(){float birth=.2+5.2*pow(clamp(p.y/2.6,0.,1.),1.15)+.18*(atan(p.x,p.z)/6.283185+.5);
if(time<birth)discard;
vec3 normal=normalize(n),key=normalize(vec3(-1.,.95,1.2)),fill=normalize(vec3(.8,.2,.6)),rim=normalize(vec3(.5,.65,-1.));
float diffuse=max(0.,dot(normal,key)),side=max(0.,dot(normal,fill)),edge=pow(max(0.,dot(normal,rim)),2.);
float spec=pow(max(0.,dot(reflect(-key,normal),normalize(vec3(0.,1.3,6.)-world))),26.);
float light=.05+.74*diffuse+.06*side+.12*edge+.22*spec;
// A brief luminous seam follows the same rising contour as the assembling sparks.
light+=.16*(1.-smoothstep(0.,.22,time-birth));
gl_FragColor=vec4(vec3(light),1.);}`;

function makeAtlas(){
  const chars=' .,:;!i|/rclxvznutJYCLQ0OZmwqpdbkhao*#MW&8%B@$';
  const canvas=document.createElement('canvas');canvas.width=chars.length*24;canvas.height=32;
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Glyph atlas unavailable');
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 28px "Space Mono",monospace';
  [...chars].forEach((letter,i)=>ctx.fillText(letter,i*24+12,15));
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.NoColorSpace;texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;
  return {texture,count:chars.length};
}

export async function mountBuddha(canvas:HTMLCanvasElement){
  const resources:Array<{dispose():void}>=[],listeners:Array<()=>void>=[];
  let renderer:T.WebGLRenderer|undefined,disposed=false,failed=false,raf=0,last=0,elapsed=0;
  const timers=new Set<ReturnType<typeof setTimeout>>();
  const dispose=()=>{if(disposed)return;disposed=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);listeners.splice(0).reverse().forEach(fn=>fn());resources.forEach(r=>r.dispose());renderer?.dispose();renderer?.forceContextLoss();};
  const retain=<R extends {dispose():void}>(r:R)=>{resources.push(r);return r;};
  try{
    const response=await fetch('/buddha-geometry.bin',{signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Error(`Buddha geometry request failed (${response.status})`);
    const data=decodeBuddha(await response.arrayBuffer());
    renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'low-power'});
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0x000000,1);
    renderer.debug.onShaderError=()=>{throw Error('Buddha shader unavailable');};
    const scene=new T.Scene(),statue=new T.Group();scene.add(statue);
    const camera=new T.OrthographicCamera(-2,2,2,-2,.01,30);camera.position.set(0,1.6,8);camera.lookAt(0,1.3,0);
    const time={value:0};
    const geometry=retain(new T.BufferGeometry());geometry.setAttribute('position',new T.BufferAttribute(data.positions,3));geometry.setAttribute('normal',new T.BufferAttribute(data.normals,3));geometry.setIndex(new T.BufferAttribute(data.indices,1));
    const material=retain(new T.ShaderMaterial({vertexShader:surfaceVertex,fragmentShader:surfaceFragment,uniforms:{time},side:T.DoubleSide}));
    statue.add(new T.Mesh(geometry,material));

    // Surface-bound sparks converge into the same silhouette, not a screen-wide noise field.
    const count=5200,positions=new Float32Array(count*3),seeds=new Float32Array(count);
    let state=11;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
    for(let i=0;i<count;i++){const v=Math.floor(random()*data.vertexCount);positions.set(data.positions.subarray(v*3,v*3+3),i*3);seeds[i]=random();}
    const sparkGeometry=retain(new T.BufferGeometry());sparkGeometry.setAttribute('position',new T.BufferAttribute(positions,3));sparkGeometry.setAttribute('seed',new T.BufferAttribute(seeds,1));
    const sparkMaterial=retain(new T.ShaderMaterial({uniforms:{time},depthWrite:false,transparent:true,
      vertexShader:`attribute float seed;uniform float time;varying float brightness;
      void main(){float birth=.2+5.2*pow(clamp(position.y/2.6,0.,1.),1.15)+.18*(atan(position.x,position.z)/6.283185+.5);
      float age=(time-(birth-1.25))/1.25,u=clamp(age,0.,1.),e=1.-pow(1.-u,2.2);
      float theta=(1.-e)*(1.2+seed*.8)*6.283185+atan(position.x,position.z),radius=length(position.xz)+(1.-e)*(.35+seed*.9);
      vec3 p=vec3(sin(theta)*radius,mix(-.1,position.y,e),cos(theta)*radius);
      brightness=smoothstep(0.,.15,u)*(1.-smoothstep(.92,1.,u));if(age<0.||age>=1.)brightness=0.;
      // After the reveal, only a few slow motes breathe around the outline.
      if(time>6.2&&seed>.982){float a=fract((time-6.2)*.055+seed*83.);p=position+vec3(sin(time*.22+seed*80.)*.055,a*.28,cos(seed*90.)*.04);brightness=sin(a*3.14159)*.35;}
      gl_PointSize=1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader:`varying float brightness;void main(){if(brightness<.02)discard;gl_FragColor=vec4(vec3(.55+brightness*.35),brightness);}`,
    }));
    const sparks=new T.Points(sparkGeometry,sparkMaterial);sparks.frustumCulled=false;statue.add(sparks);

    const atlas=makeAtlas();retain(atlas.texture);
    const target=retain(new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true}));
    const postScene=new T.Scene(),postCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
    const ascii=retain(new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{source:{value:target.texture},atlas:{value:atlas.texture},grid:{value:new T.Vector2(1,1)},glyphCount:{value:atlas.count},time},
      vertexShader:`varying vec2 uvCell;void main(){uvCell=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:`uniform sampler2D source;uniform sampler2D atlas;uniform vec2 grid;uniform float glyphCount;uniform float time;varying vec2 uvCell;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){vec2 cell=floor(uvCell*grid);float light=texture2D(source,(cell+.5)/grid).r;
      if(light<.012){gl_FragColor=vec4(0.,0.,0.,1.);return;}
      float h=hash(cell),value=clamp(pow(light,.95),0.,1.);
      float shimmer=sin(time*1.6+cell.y*.14+cell.x*.065)*.035;
      float level=floor(clamp(value*.91+.055+(h-.5)*.10+shimmer,0.,.999)*(glyphCount-1.));
      vec2 local=fract(uvCell*grid),lo=vec2(level/glyphCount,0.),texel=vec2(.5/(glyphCount*24.),.5/32.);
      vec2 uv=clamp(lo+local/vec2(glyphCount,1.),lo+texel,lo+vec2(1./glyphCount,1.)-texel);
      float ink=texture2D(atlas,uv).a;
      vec3 gold=mix(vec3(.012,.004,.0005),vec3(1.,.60,.18),pow(value,.9));
      gold=mix(gold,vec3(1.,.87,.48),smoothstep(.72,.99,value)*.8);
      gl_FragColor=vec4(gold*ink,1.);
      #include <colorspace_fragment>
      }`}));
    const plane=retain(new T.PlaneGeometry(2,2));postScene.add(new T.Mesh(plane,ascii));
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const diagnostic=import.meta.env.DEV&&new URLSearchParams(location.search).has('inspect');
    const raw=import.meta.env.DEV&&new URLSearchParams(location.search).has('raw');
    let frames:number[]=[],testReduced=false;
    const fallback=document.querySelector<HTMLImageElement>('#buddha-fallback');
    const fail=()=>{if(failed||disposed)return;failed=true;cancelAnimationFrame(raf);canvas.hidden=true;canvas.dataset.ready='fallback';if(fallback)fallback.hidden=false;document.body.dataset.buddha='fallback';};
    function draw(){
      const still=reduced.matches||testReduced,pose=buddhaPose(elapsed,still);
      time.value=pose.reveal;statue.rotation.y=pose.yaw;statue.position.y=pose.hover;sparks.visible=!still;
      renderer!.setRenderTarget(raw?null:target);renderer!.render(scene,camera);
      if(!raw){renderer!.setRenderTarget(null);renderer!.render(postScene,postCamera);}
      canvas.dataset.ready='true';canvas.dataset.phase=pose.phase;canvas.dataset.elapsed=elapsed.toFixed(3);canvas.dataset.yaw=pose.yaw.toFixed(4);canvas.dataset.glyphs=String(target.width*target.height);
      if(fallback)fallback.hidden=true;
    }
    function resize(){if(disposed||failed)return;try{
      const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
      const view=buddhaViewport(w,h,devicePixelRatio);renderer!.setPixelRatio(view.pixelRatio);renderer!.setSize(w,h,false);target.setSize(view.columns,view.rows);ascii.uniforms.grid.value.set(view.columns,view.rows);
      camera.left=-view.spanX/2;camera.right=view.spanX/2;camera.top=view.spanY/2;camera.bottom=-view.spanY/2;camera.updateProjectionMatrix();draw();
    }catch(error){fail();console.error('Buddha resize failed',error);}}
    function tick(now:number){raf=0;if(disposed||failed||document.hidden)return;const delta=last?now-last:0;last=now;if(!reduced.matches&&!testReduced)elapsed+=Math.min(delta/1000,.08);
      try{draw();}catch(error){fail();console.error('Buddha frame failed',error);return;}
      if(diagnostic&&delta>0){frames.push(delta);if(frames.length>900)frames.shift();}
      if(!reduced.matches&&!testReduced)raf=requestAnimationFrame(tick);
    }
    function resume(){cancelAnimationFrame(raf);raf=0;last=0;if(!disposed&&!failed&&!document.hidden)raf=requestAnimationFrame(tick);}
    const loss=(event:Event)=>{event.preventDefault();fail();};canvas.addEventListener('webglcontextlost',loss);listeners.push(()=>canvas.removeEventListener('webglcontextlost',loss));
    document.addEventListener('visibilitychange',resume);listeners.push(()=>document.removeEventListener('visibilitychange',resume));
    reduced.addEventListener('change',resume);listeners.push(()=>reduced.removeEventListener('change',resume));
    const observer=new ResizeObserver(resize);listeners.push(()=>observer.disconnect());observer.observe(canvas);
    if(import.meta.env.DEV&&diagnostic){
      const panel=document.createElement('aside');panel.className='buddha-inspector';panel.innerHTML='<button data-action="replay">Replay formation</button><button data-action="rest">Show resting statue</button><button data-action="reduced">Test reduced motion</button><button data-action="measure">Measure 10 seconds</button><button data-action="fallback">Test Buddha fallback</button><output>Ready</output>';document.body.append(panel);listeners.push(()=>panel.remove());
      panel.addEventListener('click',event=>{const action=(event.target as HTMLElement).dataset.action,out=panel.querySelector('output')!;
        if(action==='fallback'){renderer!.getContext().getExtension('WEBGL_lose_context')?.loseContext();return;}
        if(failed)return;
        if(action==='replay'){testReduced=false;elapsed=0;resume();}
        if(action==='rest'){testReduced=false;elapsed=26;resume();}
        if(action==='reduced'){testReduced=!testReduced;resume();out.textContent=testReduced?'Reduced motion enabled':'Reduced motion disabled';}
        if(action==='measure'){frames=[];out.textContent='Measuring…';const timer=setTimeout(()=>{timers.delete(timer);if(disposed)return;const sorted=[...frames].sort((a,b)=>a-b);out.textContent=JSON.stringify({frames:frames.length,fps:1000/(frames.reduce((a,b)=>a+b,0)/frames.length),p95:sorted[Math.floor(sorted.length*.95)],viewport:[innerWidth,innerHeight],glyphs:target.width*target.height,phase:canvas.dataset.phase});},10000);timers.add(timer);}
      });
    }
    resize();resume();return {dispose};
  }catch(error){dispose();throw error;}
}
