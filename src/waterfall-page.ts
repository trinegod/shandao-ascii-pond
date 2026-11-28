import './waterfall.css';
import {catalog} from './catalog.ts';
import {mountWaterfall} from './waterfall-scene.ts';

const canvas=document.querySelector<HTMLCanvasElement>('#waterfall-scene')!;
const dialog=document.querySelector<HTMLDialogElement>('#tea-preview')!;
const content=document.querySelector<HTMLElement>('#tea-content')!;
let activeTea='';
let opener:HTMLAnchorElement|null=null;

function renderTea(){
  const id=location.hash.startsWith('#tea/')?location.hash.slice(5):'';
  const tea=catalog.find(item=>item.id===id);
  if(!tea){
    activeTea='';
    if(dialog.open){dialog.close();opener?.focus({preventScroll:true});}
    return;
  }
  if(activeTea===tea.id&&dialog.open)return;
  activeTea=tea.id;
  opener=document.querySelector<HTMLAnchorElement>(`.tea-pads a[href="#tea/${tea.id}"]`);
  content.innerHTML=`<p class="tea-family">${tea.family} / ${tea.chinese}</p><h2 id="tea-title" tabindex="-1">${tea.name}</h2><p class="tea-notes">${tea.note}</p><p>${tea.description}</p><dl class="tea-brew"><div><dt>Water</dt><dd>${tea.temperature}</dd></div><div><dt>First infusion</dt><dd>${tea.time}</dd></div></dl><p>${tea.brew}</p><p class="preview-note">Tea-style preview. The collection and purchasing are still being prepared.</p>`;
  if(!dialog.open)dialog.showModal();
  content.scrollTop=0;
  document.querySelector<HTMLElement>('#tea-title')!.focus({preventScroll:true});
}

function closeTea(){
  history.pushState(null,'',location.pathname+location.search);
  renderTea();
}

document.querySelector('#close-tea')!.addEventListener('click',closeTea);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeTea();});
window.addEventListener('hashchange',renderTea);
window.addEventListener('popstate',renderTea);
renderTea();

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
