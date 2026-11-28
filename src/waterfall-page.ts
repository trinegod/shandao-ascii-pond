import './waterfall.css';
import {mountWaterfall} from './waterfall-scene.ts';

const canvas=document.querySelector<HTMLCanvasElement>('#waterfall-scene')!;
let disposeScene:(()=>void)|undefined;
let exited=false;
window.addEventListener('pagehide',event=>{
  if(event.persisted)return;
  exited=true;
  disposeScene?.();
});

// The static glyph composition and navigation are usable while the renderer loads.
Promise.race([
  Promise.all([document.fonts.load('16px "Space Mono"'),document.fonts.load('700 16px "Space Mono"')]),
  new Promise(resolve=>setTimeout(resolve,1600)),
]).then(async()=>{
  if(exited)return;
  const scene=await mountWaterfall(canvas);
  if(exited){scene.dispose();return;}
  disposeScene=()=>scene.dispose();
}).catch(error=>{
  canvas.hidden=true;
  document.body.dataset.waterfall='fallback';
  console.error('Waterfall rendering unavailable',error);
});
