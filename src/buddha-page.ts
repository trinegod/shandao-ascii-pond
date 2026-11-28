import './buddha.css';
import {mountBuddha} from './buddha-scene.ts';
import {mountBuddhaMenu} from './buddha-menu.ts';
const disposeMenu=mountBuddhaMenu();

const canvas=document.querySelector<HTMLCanvasElement>('#buddha-scene')!;
let disposeScene:(()=>void)|undefined;
let exited=false;
window.addEventListener('pagehide',event=>{
  if(event.persisted)return;
  exited=true;
  disposeScene?.();
  disposeMenu();
});

// The still glyph statue and home link are available while the renderer loads.
Promise.race([
  document.fonts.load('700 16px "Space Mono"').catch(()=>undefined),
  new Promise(resolve=>setTimeout(resolve,1600)),
]).then(async()=>{
  if(exited)return;
  const scene=await mountBuddha(canvas);
  if(exited){scene.dispose();return;}
  disposeScene=()=>scene.dispose();
}).catch(error=>{
  canvas.hidden=true;
  document.body.dataset.buddha='fallback';
  window.dispatchEvent(new Event('buddha-fallback'));
  console.error('Buddha rendering unavailable',error);
});
