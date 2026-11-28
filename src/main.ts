import './style.css';
import {Pond} from './pond.ts';
import {catalog} from './catalog.ts';
import {mountEntrance} from './entrance.ts';
const house=document.querySelector<HTMLDialogElement>('#house')!;
const content=document.querySelector<HTMLElement>('#house-content')!;
const media=matchMedia('(prefers-reduced-motion: reduce)');
let pond:Pond|undefined,paused=media.matches,opener:HTMLElement=document.querySelector('#enter')!;
let currentRoute='';
const routeViews=new Map<string,{scroll:number;focusHref:string|null}>();
function updateMotion(){pond?.setPaused(paused);}
media.addEventListener('change',e=>{paused=e.matches;updateMotion();});
mountEntrance(document.querySelector<HTMLElement>('.emblem')!);
function closeHouse(){history.pushState(null,'',location.pathname+location.search);renderRoute();}
function renderRoute(){const route=location.hash.slice(1);if(route===currentRoute)return;
 if(currentRoute&&house.open){const active=document.activeElement;routeViews.set(currentRoute,{scroll:content.scrollTop,focusHref:active instanceof HTMLAnchorElement&&content.contains(active)?active.getAttribute('href'):null});}
 currentRoute=route;const valid=['shop','guide','about',...catalog.map(t=>'tea/'+t.id)].includes(route);
 if(!valid){if(house.open){house.close();opener.focus({preventScroll:true});}return;}
 const wasOpen=house.open;if(!wasOpen){routeViews.clear();house.showModal();}
 document.querySelectorAll('.house-nav a').forEach(a=>{if(a.getAttribute('href')==='#'+(route.startsWith('tea/')?'shop':route))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(route==='shop')content.innerHTML=`<p class="eyebrow">THE TEA TABLE</p><h2 id="house-title" tabindex="-1">A moment, well steeped.</h2><p class="intro">Find your own way into tea. Begin with a familiar note, or follow your curiosity.</p><div class="tea-list">${catalog.map((t,i)=>`<a class="tea-card" href="#tea/${t.id}"><span class="tea-symbol tone-${i}" aria-hidden="true">${['◌','◎','◍'][i]}</span><span><small>${t.family}</small><strong>${t.name}</strong><span class="tea-note">${t.note}</span></span><span class="view-tea">Explore</span></a>`).join('')}</div><p class="preview-note">A preview of the tea collection. These are tea-style examples; purchasing will open when the collection is ready.</p>`;
 else if(route.startsWith('tea/')){const t=catalog.find(t=>'tea/'+t.id===route)!;content.innerHTML=`<a class="back-tea" href="#shop">Back to the tea table</a><p class="eyebrow">${t.family} / ${t.chinese}</p><h2 id="house-title" tabindex="-1">${t.name}</h2><p class="intro">${t.note}</p><p>${t.description}</p><dl class="brew"><div><dt>Water</dt><dd>${t.temperature}</dd></div><div><dt>First infusion</dt><dd>${t.time}</dd></div></dl><h3>A place to begin</h3><p>${t.brew}</p><p class="preview-note">Tea-style preview. This is not a live product listing.</p>`;}
 else if(route==='guide')content.innerHTML=`<p class="eyebrow">A SMALL RITUAL</p><h2 id="house-title" tabindex="-1">Let the leaves lead.</h2><p class="intro">Good water. A little attention. Time enough for a cup.</p>${catalog.map(t=>`<details><summary>${t.family==='GREEN TEA'?'Green tea':t.family==='OOLONG TEA'?'Oolong tea':'Pu-erh tea'}</summary><p>${t.brew}</p><p class="tea-note">Start around ${t.temperature}, for ${t.time}.</p></details>`).join('')}<a class="text-link" href="#shop">Find your first tea</a>`;
 else content.innerHTML=`<p class="eyebrow">山道 / THE MOUNTAIN WAY</p><h2 id="house-title" tabindex="-1">Take the slower path.</h2><p class="intro">Shandao begins with a simple invitation: pause, pour, and pay attention.</p><p>Tea gives a small shape to that practice. The warmth of a cup. The opening of a leaf. A conversation with room to breathe.</p><p>This pond is a quiet entrance to that world. Stay a while, then find something worth steeping.</p><a class="text-link" href="#shop">Visit the tea table</a>`;
 const saved=routeViews.get(route);const restore=saved?.focusHref?[...content.querySelectorAll<HTMLAnchorElement>('a')].find(a=>a.getAttribute('href')===saved.focusHref):null;
 if(restore&&saved){content.scrollTop=saved.scroll;restore.focus({preventScroll:true});const r=restore.getBoundingClientRect(),b=content.getBoundingClientRect();if(r.top<b.top||r.bottom>b.bottom)restore.scrollIntoView({block:'nearest'});}else{content.scrollTop=0;document.querySelector<HTMLElement>('#house-title')?.focus({preventScroll:true});}
}
document.addEventListener('click',e=>{const a=(e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');if(a&&!house.contains(a)){opener=a;}});
document.querySelector('#close-house')!.addEventListener('click',closeHouse);
house.addEventListener('cancel',e=>{e.preventDefault();closeHouse();});
window.addEventListener('hashchange',renderRoute);window.addEventListener('popstate',renderRoute);renderRoute();
function start(){try{pond=new Pond();pond.hidden=document.hidden;updateMotion();pond.start();document.body.dataset.ready='true';
 let timer=0;window.addEventListener('resize',()=>{clearTimeout(timer);timer=window.setTimeout(()=>pond?.resize(),100);});
 document.addEventListener('visibilitychange',()=>{if(!pond)return;pond.hidden=document.hidden;if(pond.hidden)pond.stop();else pond.start();});
 document.querySelector('#pond')!.addEventListener('pointermove',e=>{const p=e as PointerEvent;if(p.pointerType!=='mouse'||(e.target as Element).closest('a,button'))return;pond?.hoverAt(p.clientX,p.clientY);});
 document.querySelector('#pond')!.addEventListener('pointerleave',()=>pond?.leavePointer());
 document.querySelector('#pond')!.addEventListener('pointerdown',e=>{if((e.target as Element).closest('a,button'))return;const p=e as PointerEvent;pond?.disturb(p.clientX,p.clientY);});
 }catch(error){document.body.dataset.ready='fallback';console.error('Pond rendering unavailable',error);}}
// Bounded font wait keeps the portal usable even when the optional font request fails.
Promise.race([Promise.all([document.fonts.load('16px "Space Mono"'),document.fonts.load('700 16px "Space Mono"')]),new Promise(r=>setTimeout(r,1600))]).then(start,start);
updateMotion();
if(import.meta.env.DEV&&new URLSearchParams(location.search).has('inspect')){
 const panel=document.createElement('aside');panel.className='inspection';panel.innerHTML='<button id="test-motion" type="button">Toggle test motion</button><button id="measure" type="button">Measure 10 seconds</button><button id="freeze-check" type="button">Check paused pixels</button><button id="graphics-failure" type="button">Test graphics fallback</button><button id="pointer-check" type="button">Inspect pointer response</button><output id="metrics">Not sampled</output>';document.body.append(panel);
 document.querySelector('#pointer-check')!.addEventListener('click',()=>{if(!pond||pond.failed)return;const surface=pond.ctx[1],gl=surface.gl;const delta=pond.view.pads.map((p,i)=>({dx:p.x-pond!.basePads[i].x,dy:p.y-pond!.basePads[i].y,angle:p.angle-pond!.basePads[i].angle}));const maskMatches=pond.view.pads.every((p,i)=>{const gpu=gl.getUniform(surface.program,gl.getUniformLocation(surface.program,`pads[${i}]`)!) as Float32Array;const angle=gl.getUniform(surface.program,gl.getUniformLocation(surface.program,`angles[${i}]`)!);return Math.abs(p.x-gpu[0])<.001&&Math.abs(p.y-gpu[1])<.001&&Math.abs(p.angle-angle)<.001;});document.querySelector('#metrics')!.textContent=JSON.stringify({hover:pond.hover,ripples:pond.ripples.length,delta,maskMatches});});
 document.querySelector('#test-motion')!.addEventListener('click',()=>{paused=!paused;updateMotion();});
 document.querySelector('#graphics-failure')!.addEventListener('click',()=>{pond?.ctx[1].gl.getExtension('WEBGL_lose_context')?.loseContext();});
 document.querySelector('#freeze-check')!.addEventListener('click',()=>{const out=document.querySelector('#metrics')!;if(!pond||pond.failed||pond.ctx.some(c=>c.gl.isContextLost())){out.textContent='Graphics unavailable; no pixel comparison performed.';return;}if(!pond.paused){out.textContent='Use Toggle test motion to stop the pond first.';return;}const capture=()=>pond!.ctx.map((ctx,i)=>ctx.pixels());const before=capture();out.textContent='Comparing paused pixels…';setTimeout(()=>{if(!pond||pond.failed||pond.ctx.some(c=>c.gl.isContextLost())){out.textContent='Graphics became unavailable; comparison cancelled.';return;}const after=capture();out.textContent=JSON.stringify({paused:pond!.paused,layers:after.map((data,i)=>({id:pond!.canvas[i].id,changed:data.reduce((n,value,j)=>n+(value!==before[i][j]?1:0),0)}))});},1100);});
 document.querySelector('#measure')!.addEventListener('click',()=>{if(!pond)return;pond.frames=[];const out=document.querySelector('#metrics')!;out.textContent='Measuring…';setTimeout(()=>{const frames=pond!.frames.slice();if(!frames.length){out.textContent='No frames; resume motion and keep the pond visible.';return;}const sorted=[...frames].sort((a,b)=>a-b),mean=frames.reduce((a,b)=>a+b,0)/frames.length;out.textContent=JSON.stringify({frames:frames.length,meanMs:mean,fps:1000/mean,p95:sorted[Math.floor(sorted.length*.95)],max:sorted.at(-1),fish:pond!.fish.length,viewport:[innerWidth,innerHeight]});},10000);});
}
