import './buddha.css';
import {mountBuddha} from './buddha-scene.ts';
import {mountBuddhaMenu} from './buddha-menu.ts';
import {RAIN_GLYPHS,RAIN_FONT} from './rain-glyphs.ts';
const disposeMenu=mountBuddhaMenu();

const canvas=document.querySelector<HTMLCanvasElement>('#buddha-scene')!;
const rainFontReady=document.fonts.load(RAIN_FONT,RAIN_GLYPHS).then(faces=>{
  if(!faces.length)throw Error('Chinese rain font unavailable');
});
let disposeScene:(()=>void)|undefined;
let exited=false;
window.addEventListener('pagehide',event=>{
  if(event.persisted)return;
  exited=true;
  disposeScene?.();
  disposeMenu();
});

// Start on black. The completed still is only for failure/no-JavaScript, never loading.
Promise.race([
  Promise.allSettled([
    document.fonts.load('700 16px "Space Mono"'),
    rainFontReady,
  ]),
  new Promise(resolve=>setTimeout(resolve,1600)),
]).then(async()=>{
  if(exited)return;
  const scene=await mountBuddha(canvas,rainFontReady);
  if(exited){scene.dispose();return;}
  disposeScene=()=>scene.dispose();
}).catch(error=>{
  if(exited)return;
  canvas.hidden=true;
  document.querySelector<HTMLImageElement>('#buddha-fallback')!.hidden=false;
  document.body.dataset.buddha='fallback';
  window.dispatchEvent(new Event('buddha-fallback'));
  console.error('Buddha rendering unavailable',error);
});
