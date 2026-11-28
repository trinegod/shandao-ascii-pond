import './buddha-menu.css';
import {catalog} from './catalog.ts';

type ViewState={scroll:number;focusHref:string|null};
type BuddhaFrame={elapsed:number;reduced:boolean};

/** Native links and a reading panel remain independent of the decorative renderer. */
export function mountBuddhaMenu():()=>void{
  const menu=document.querySelector<HTMLElement>('.buddha-menu')!;
  const links=[...menu.querySelectorAll<HTMLAnchorElement>('.buddha-menu-link')];
  const dialog=document.querySelector<HTMLDialogElement>('#buddha-house')!;
  const content=document.querySelector<HTMLElement>('#buddha-house-content')!;
  const close=document.querySelector<HTMLButtonElement>('#buddha-house-close')!;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const views=new Map<string,ViewState>();
  const revealed=new Set<HTMLAnchorElement>();
  const names=links.map(link=>({
    text:link.dataset.menu==='about'?'ABOUT':'SHOP',
    node:link.querySelector<HTMLElement>('.buddha-menu-name')!,
  }));
  let currentRoute='',opener:HTMLElement=links[0],disposed=false,lastSymbolStep=-1;
  let lastFrame:BuddhaFrame={elapsed:0,reduced:motion.matches};

  // Without JavaScript these original links still lead to the retained tea-house routes.
  links.forEach(link=>link.setAttribute('href',`#${link.dataset.menu}`));
  const glyphs='01:;+$#<>[]{}*^';
  const symbols=links.map(link=>{
    const group=document.createElement('span');
    group.className='buddha-menu-symbols';
    group.setAttribute('aria-hidden','true');
    for(let i=0;i<4;i++){
      const column=document.createElement('span');
      column.style.left=`${17+i*22}%`;
      column.textContent='1\n:\n0';
      group.append(column);
    }
    link.prepend(group);
    return group;
  });

  function revealLink(link:HTMLAnchorElement){
    if(revealed.has(link))return;
    revealed.add(link);
    link.classList.add('is-readable');
    const index=links.indexOf(link);
    names[index].node.textContent=names[index].text;
  }

  function updateSymbols(frame:BuddhaFrame){
    lastFrame=frame;
    const settled=motion.matches||frame.reduced||frame.elapsed>=11;
    menu.classList.toggle('is-resolved',settled);
    if(settled){links.forEach(revealLink);return;}
    const step=Math.floor(frame.elapsed*10);
    if(step===lastSymbolStep)return;
    lastSymbolStep=step;
    const resolve=Math.max(0,Math.min(1,(frame.elapsed-8)/3));
    symbols.forEach((group,groupIndex)=>{
      const name=names[groupIndex];
      if(!revealed.has(links[groupIndex])){
        const resolvedLetters=Math.floor(resolve*(name.text.length+1));
        name.node.textContent=[...name.text].map((letter,index)=>index<resolvedLetters?letter:glyphs[(step*3+index*7+groupIndex*11)%glyphs.length]).join('');
      }
      group.style.opacity=String((1-resolve)*.44);
      [...group.children].forEach((node,index)=>{
        const column=node as HTMLElement;
        const seed=step+index*7+groupIndex*13;
        column.textContent=[0,1,2].map(row=>glyphs[(seed*3+row*5)%glyphs.length]).join('\n');
        const phase=(frame.elapsed*(.38+index*.055)+index*.23+groupIndex*.17)%1;
        column.style.transform=`translateY(${phase*72-34}px)`;
      });
    });
  }

  function frameChanged(event:Event){
    const detail=(event as CustomEvent<BuddhaFrame>).detail;
    if(detail&&Number.isFinite(detail.elapsed))updateSymbols({elapsed:Math.max(0,detail.elapsed),reduced:detail.reduced===true});
  }
  function motionChanged(){updateSymbols(lastFrame);}
  function fallbackChanged(){updateSymbols({elapsed:11,reduced:true});}
  function announcePanel(open:boolean){
    window.dispatchEvent(new CustomEvent('buddha-panel',{detail:{open}}));
  }

  function renderRoute(){
    const route=location.hash.slice(1);
    if(route===currentRoute)return;
    if(currentRoute&&dialog.open){
      const active=document.activeElement;
      views.set(currentRoute,{
        scroll:content.scrollTop,
        focusHref:active instanceof HTMLAnchorElement&&content.contains(active)?active.getAttribute('href'):null,
      });
    }
    currentRoute=route;
    const tea=catalog.find(item=>route===`tea/${item.id}`);
    const valid=route==='shop'||route==='about'||Boolean(tea);
    if(!valid){
      if(dialog.open){dialog.close();announcePanel(false);opener.focus({preventScroll:true});}
      links.forEach(link=>link.removeAttribute('aria-current'));
      return;
    }
    const family=route==='about'?'about':'shop';
    links.forEach(link=>{
      if(link.dataset.menu===family)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    dialog.querySelectorAll<HTMLAnchorElement>('.buddha-house-nav a').forEach(link=>{
      if(link.getAttribute('href')===`#${family}`)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    if(!dialog.open)views.clear();

    if(route==='shop'){
      content.innerHTML=`<p class="matrix-eyebrow">THE TEA TABLE</p><h2 id="buddha-house-title" tabindex="-1">Find your first tea.</h2><p class="matrix-intro">Begin with a familiar note, or follow your curiosity.</p><div class="matrix-teas">${catalog.map(item=>`<a class="matrix-tea-card" href="#tea/${item.id}"><span class="matrix-tea-family">${item.family}</span><strong>${item.name}</strong><span class="matrix-tea-note">${item.note}</span><span class="matrix-tea-explore">Explore</span></a>`).join('')}</div><p class="matrix-preview-note">A tea-style preview. The collection and purchasing are still being prepared.</p>`;
    }else if(tea){
      content.innerHTML=`<a class="matrix-back" href="#shop">Back to the tea table</a><p class="matrix-eyebrow">${tea.family} / ${tea.chinese}</p><h2 id="buddha-house-title" tabindex="-1">${tea.name}</h2><p class="matrix-intro">${tea.note}</p><p>${tea.description}</p><dl class="matrix-brew"><div><dt>Water</dt><dd>${tea.temperature}</dd></div><div><dt>First infusion</dt><dd>${tea.time}</dd></div></dl><p>${tea.brew}</p><p class="matrix-preview-note">Tea-style preview. This is not a live product listing.</p>`;
    }else{
      content.innerHTML='<p class="matrix-eyebrow">山道 / THE MOUNTAIN WAY</p><h2 id="buddha-house-title" tabindex="-1">Take the slower path.</h2><p class="matrix-intro">Shandao begins with a simple invitation: pause, pour, and pay attention.</p><p>Tea gives a small shape to that practice. The warmth of a cup. The opening of a leaf. A conversation with room to breathe.</p><p>There is no single way to begin. Let a familiar flavor guide you, then make the next cup your own.</p><a class="matrix-back" href="#shop">Visit the tea table</a>';
    }

    if(!dialog.open){dialog.showModal();announcePanel(true);}
    const saved=views.get(route);
    const restore=saved?.focusHref?[...content.querySelectorAll<HTMLAnchorElement>('a')].find(link=>link.getAttribute('href')===saved.focusHref):undefined;
    if(restore&&saved){
      content.scrollTop=saved.scroll;
      restore.focus({preventScroll:true});
      const rect=restore.getBoundingClientRect(),bounds=content.getBoundingClientRect();
      if(rect.top<bounds.top||rect.bottom>bounds.bottom)restore.scrollIntoView({block:'nearest'});
    }else{
      content.scrollTop=0;
      content.querySelector<HTMLElement>('#buddha-house-title')!.focus({preventScroll:true});
    }
  }

  function selectOpener(event:MouseEvent){
    const link=(event.target as Element).closest<HTMLAnchorElement>('.buddha-menu-link');
    if(link&&menu.contains(link)){opener=link;revealLink(link);}
  }
  function revealTarget(event:Event){
    if(!(event.target instanceof Element))return;
    const link=event.target.closest<HTMLAnchorElement>('.buddha-menu-link');
    if(link&&menu.contains(link))revealLink(link);
  }
  function closePanel(){
    history.pushState(null,'',location.pathname+location.search);
    renderRoute();
  }
  function cancelPanel(event:Event){event.preventDefault();closePanel();}

  const initial=location.hash==='#about'?'about':'shop';
  opener=links.find(link=>link.dataset.menu===initial)??links[0];
  menu.addEventListener('click',selectOpener);
  menu.addEventListener('pointerover',revealTarget);
  menu.addEventListener('focusin',revealTarget);
  close.addEventListener('click',closePanel);
  dialog.addEventListener('cancel',cancelPanel);
  window.addEventListener('hashchange',renderRoute);
  window.addEventListener('popstate',renderRoute);
  window.addEventListener('buddha-frame',frameChanged);
  window.addEventListener('buddha-fallback',fallbackChanged);
  motion.addEventListener('change',motionChanged);
  updateSymbols(lastFrame);
  renderRoute();

  return ()=>{
    if(disposed)return;
    disposed=true;
    menu.removeEventListener('click',selectOpener);
    menu.removeEventListener('pointerover',revealTarget);
    menu.removeEventListener('focusin',revealTarget);
    close.removeEventListener('click',closePanel);
    dialog.removeEventListener('cancel',cancelPanel);
    window.removeEventListener('hashchange',renderRoute);
    window.removeEventListener('popstate',renderRoute);
    window.removeEventListener('buddha-frame',frameChanged);
    window.removeEventListener('buddha-fallback',fallbackChanged);
    motion.removeEventListener('change',motionChanged);
    symbols.forEach(group=>group.remove());
    names.forEach(name=>{name.node.textContent=name.text;});
    links.forEach(link=>link.setAttribute('href',`/#${link.dataset.menu}`));
    if(dialog.open){dialog.close();announcePanel(false);}
  };
}
