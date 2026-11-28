import {createCopperWheel} from './copper-wheel.ts';
/** Original Shandao entrance artwork, adapted only from React lifecycle to DOM. */
export function mountEntrance(host:HTMLElement) {
 let disposed=false,frame=0,last=0,elapsed=0,ready=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const cleanup:Array<()=>void>=[];
 const stop=()=>{cancelAnimationFrame(frame);frame=0;last=0;};
 const dispose=()=>{disposed=true;stop();cleanup.splice(0).reverse().forEach(fn=>fn());host.classList.remove('is-ready');};
 async function initialize(){try{
  const sources=['/brand/shan-dao-bare-wheel.webp','/brand/shan-dao-upright-flame.webp'].map(src=>{const image=new Image();image.src=src;return image;});
  const [T]=await Promise.all([import('three'),Promise.all(sources.map(image=>image.decode()))]);if(disposed)return;
  const textures=sources.map(source=>{const texture=new T.Texture(source);texture.colorSpace=T.SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;texture.needsUpdate=true;cleanup.push(()=>texture.dispose());return texture;});
  const art=createCopperWheel(T,textures[0],textures[1]);cleanup.push(()=>art.dispose());
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setClearColor(0x061715,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;
  renderer.domElement.className='emblem-canvas';host.prepend(renderer.domElement);cleanup.push(()=>{renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();});
  renderer.debug.onShaderError=()=>{throw Error('Entrance shader unavailable');};
  const draw=()=>{try{art.update(elapsed);renderer.render(art.scene,art.camera);host.dataset.rotation=String(art.scene.getObjectByName('copper-wheel')!.rotation.z);return true;}catch{dispose();return false;}};
  const render=(now:number)=>{frame=0;if(disposed||document.hidden)return;if(!reduced.matches&&last)elapsed+=Math.min(now-last,50);last=now;if(!draw())return;if(!reduced.matches)frame=requestAnimationFrame(render);};
  const start=()=>{stop();if(!disposed&&!document.hidden)frame=requestAnimationFrame(render);};
  const resize=()=>{if(disposed)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const ratio=w/h;art.camera.left=-3*Math.max(1,ratio);art.camera.right=3*Math.max(1,ratio);art.camera.top=3/Math.min(1,ratio);art.camera.bottom=-3/Math.min(1,ratio);art.camera.updateProjectionMatrix();if(draw()){ready=true;host.classList.add('is-ready');}};
  const observer=new ResizeObserver(resize);observer.observe(host);const visibility=()=>document.hidden?stop():start();const loss=(event:Event)=>{event.preventDefault();dispose();};
  document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',start);renderer.domElement.addEventListener('webglcontextlost',loss);
  cleanup.push(()=>{stop();observer.disconnect();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',start);renderer.domElement.removeEventListener('webglcontextlost',loss);});
  resize();if(ready)start();
 }catch(error){dispose();console.warn('Using the static Shandao emblem.',error);}}
 void initialize();return dispose;
}
