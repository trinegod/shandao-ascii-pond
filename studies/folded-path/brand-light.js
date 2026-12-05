import {logoPulseAt} from './logo-pulse.js';
// SVG light is masked to live outlines. Ambient and autonomous light share scene time.
export function createBrandLight(svg){
 const ns='http://www.w3.org/2000/svg',hanzi=svg.querySelector('.fold-hanzi'),latin=svg.querySelector('.fold-latin');
 hanzi.id='mark-hanzi';latin.id='mark-latin';
 const defs=document.createElementNS(ns,'defs');
 defs.innerHTML=`<mask id="hanzi-clip" maskUnits="userSpaceOnUse" x="0" y="0" width="740" height="430" style="mask-type:alpha"><use href="#mark-hanzi"/></mask><mask id="latin-clip" maskUnits="userSpaceOnUse" x="0" y="0" width="740" height="430" style="mask-type:alpha"><use href="#mark-latin"/></mask>
 <linearGradient id="mark-reflection" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="740" y2="430"><stop stop-color="#fff6d5" stop-opacity=".95"/><stop offset=".5" stop-color="#fff0bc" stop-opacity=".2"/><stop offset="1" stop-color="#ffb546" stop-opacity="0"/></linearGradient>`;
 svg.prepend(defs);
 const reflection=document.createElementNS(ns,'g');
 reflection.setAttribute('class','mark-reflection');
 reflection.innerHTML=`<rect width="740" height="430" fill="url(#mark-reflection)" mask="url(#hanzi-clip)"/><rect class="word-reflection" width="740" height="430" fill="url(#mark-reflection)" mask="url(#latin-clip)"/>`;
 const electric=document.createElementNS(ns,'g');
 electric.setAttribute('mask','url(#hanzi-clip)');
 electric.setAttribute('fill','none');electric.setAttribute('stroke-linejoin','round');
 electric.innerHTML=`<path class="mark-filament halo" pathLength="100" stroke="#efb85e" stroke-width="16"/><path class="mark-filament core" pathLength="100" stroke="#fff4cb" stroke-width="4"/>`;
 const staticLight=document.createElementNS(ns,'g');
 staticLight.setAttribute('class','mark-static');staticLight.setAttribute('fill','none');staticLight.setAttribute('stroke-linejoin','round');
 staticLight.innerHTML=`<g mask="url(#hanzi-clip)"><path class="static-hanzi halo" pathLength="100" stroke="#d9ccb3" stroke-width="20" opacity=".45"/><path class="static-hanzi core" pathLength="100" stroke="#fff7e5" stroke-width="6"/><path class="static-branch" d="M174 190 l18 -12 -4 20 19 -8 M285 253 l12 -18 9 12 20 -14 M435 175 l-14 19 20 -7 -5 19 M550 225 l18 -10 -5 19 22 -12" stroke="#fff2ce" stroke-width="4"/></g><g class="static-word" mask="url(#latin-clip)"><path class="static-latin halo" d="M233 333 L248 325 262 330 276 319 288 331 304 324 320 332 339 321 354 330 369 323 384 332 399 320 414 329 432 323 445 331 464 322 478 329 502 321" pathLength="100" stroke="#d9ccb3" stroke-width="11" opacity=".4"/><path class="static-latin core" d="M233 333 L248 325 262 330 276 319 288 331 304 324 320 332 339 321 354 330 369 323 384 332 399 320 414 329 432 323 445 331 464 322 478 329 502 321" pathLength="100" stroke="#fff7e5" stroke-width="3"/></g>`;
 svg.append(reflection,electric,staticLight);
 const gradient=defs.querySelector('linearGradient'),word=reflection.querySelector('.word-reflection'),paths=electric.querySelectorAll('path');
 const routes=[
  'M65 265 L110 241 139 246 162 209 202 203 219 175 259 189 281 149 318 158 352 187 397 163 428 181 471 159 508 166 549 140 599 151 654 124',
  'M104 115 L130 149 161 143 192 183 227 178 248 214 290 207 327 245 365 221 399 242 431 212 474 222 509 192 541 205 583 179 635 190',
  'M80 306 L128 285 165 293 211 268 246 277 284 249 325 261 368 235 406 251 449 226 492 237 532 214 568 221 621 198 661 209'
 ];
 const staticHanzi=staticLight.querySelectorAll('.static-hanzi'),staticPaths=staticLight.querySelectorAll('.static-hanzi,.static-latin'),staticWord=staticLight.querySelector('.static-word'),staticBranch=staticLight.querySelector('.static-branch');
 let route=-1,staticRoute=-1;
 return {update(time,f,light,still){
  const active=still?0:light.energy,phase=time%3.7/3.7,index=Math.floor(time/3.7)%routes.length,pulse=logoPulseAt(time,still);
  if(index!==route){route=index;for(const p of paths)p.setAttribute('d',routes[route]);}
  // A central tap still needs a broad reflection: never collapse the gradient.
  const length=Math.hypot(light.x,light.y),dx=length>.12?light.x/length:.8,dy=length>.12?light.y/length:.6;
  gradient.setAttribute('x1',String(370+dx*370));gradient.setAttribute('y1',String(215-dy*215));
  gradient.setAttribute('x2',String(370-dx*370));gradient.setAttribute('y2',String(215+dy*215));
  reflection.style.opacity=String(Math.min(.30,active*(.17+light.tapEnergy*.11)+pulse.energy*.07));
  word.style.opacity=String(f.latin);
  electric.style.opacity=String(active*f.opacity*(.52+light.tapEnergy*.28));
  for(const p of paths){p.setAttribute('stroke-dasharray','16 84');p.setAttribute('stroke-dashoffset',String(16-phase*116));}
  if(staticRoute!==pulse.cycle%routes.length){staticRoute=pulse.cycle%routes.length;for(const p of staticHanzi)p.setAttribute('d',routes[staticRoute]);}
  staticLight.style.opacity=String(pulse.energy*f.opacity);staticWord.style.opacity=String(f.latin);
  staticBranch.style.opacity=String(pulse.energy*.8);
  for(const p of staticPaths){p.setAttribute('stroke-dasharray','9 3 3 4 16 65');p.setAttribute('stroke-dashoffset',String(35-pulse.progress*135));}
  svg.dataset.staticEnergy=pulse.energy.toFixed(3);svg.dataset.staticCycle=String(pulse.cycle);
 }};
}
