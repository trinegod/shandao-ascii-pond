import {clamp,fitRect,bufferSize,lensRadius,boundedPoint,cellSize,effectiveMix,defaultState,panFromDrag} from './model.js';
import {sources,makeSource} from './sources.js';
import {GlassRenderer} from './renderer.js';
const $=id=>document.getElementById(id),canvas=$('scene'),stage=$('stage'),fallback=$('fallback');
const params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,source,state=defaultState('jade'),sourceToken=0,w=1,h=1,ratio=1,center={x:0,y:0},target={x:0,y:0},frame=0,last=0,frames=0,uploads=0,ready=false,panel=false;
let pointers=new Set(),activePointer=null,gesture=null;
function initialState(id){const value=defaultState(id);if(id==='third'&&params.get('view')==='glass'){value.ascii=false;value.lens=true;}return value;}
const states=new Map(),smooth=document.createElement('canvas'),composite=document.createElement('canvas'),asciiCanvas=document.createElement('canvas'),sample=document.createElement('canvas');
let currentRect={x:0,y:0,w:1,h:1};
function announce(text){$('announce').textContent=text;}
function notice(text){$('notice').textContent=text;$('notice').hidden=!text;}
function graphicsFallback(error){renderer=null;canvas.hidden=true;fallback.hidden=false;notice('Interactive rendering is unavailable in this browser. The original artwork is shown.');$('lens').disabled=true;ready=false;document.body.dataset.renderer='fallback';console.info('Static artwork fallback:',error.message);}
try{renderer=new GlassRenderer(canvas,params.has('no-webgl'));document.body.dataset.renderer='webgl2';}catch(error){graphicsFallback(error);}
const controls=['lens','ascii','mix','density','contrast','zoom','radius','refraction','reveal','phrase'];
function sync(){$('adjust').textContent=state.id==='third'?'Menu':'Adjust';$('third-return').hidden=state.id!=='third';$('other-studies').hidden=state.id==='third';$('ascii-toggle').hidden=state.id!=='third';$('ascii-settings').hidden=state.id!=='third';for(const id of controls){const key=id==='radius'?'size':id,e=$(id);if(e.type==='checkbox')e.checked=state[key];else e.value=state[key];}
 if(!renderer){$('lens').checked=false;$('ascii').checked=false;}$('ascii-settings').disabled=!state.ascii||!renderer;$('lens-settings').disabled=!state.lens||!renderer;$('reveal').disabled=!state.lens||!renderer;$('lens').disabled=!renderer;$('ascii').disabled=!renderer;
 $('mix-value').textContent=state.mix+'%';$('density-value').textContent=state.density>65?'Fine':state.density>30?'Medium':'Coarse';$('contrast-value').textContent=state.contrast.toFixed(1)+'×';$('zoom-value').textContent=state.zoom.toFixed(1)+'×';$('radius-value').textContent=state.size+'%';$('refraction-value').textContent=state.refraction+'%';$('pause').textContent=state.paused?'Resume following':'Pause following';$('pause').setAttribute('aria-pressed',String(state.paused));$('pause').disabled=!renderer;$('source-note').textContent=sources[state.id].note;$('keyboard-help').hidden=!renderer;document.querySelector('.panel-foot').textContent=!renderer?'Static artwork preview. Choose another study or use a WebGL2-capable browser for interactive effects.':state.id==='third'?'Drag outside the glass to move the flat head. Drag inside to move the glass.':'Original image study. The head stays still; the glass changes how you see it.';$('text-settings').hidden=state.id!=='text';
 for(const a of document.querySelectorAll('[data-study]')){if(a.dataset.study===state.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
}
function radius(){return lensRadius(w,h,state.size/100);}
function draw(){if(!renderer||!ready||document.hidden)return;renderer.draw({w,h,center,radius:radius(),state});frames++;Object.assign(canvas.dataset,{version:'spiritual-ui-v1',source:state.id,pan:JSON.stringify({x:state.panX,y:state.panY}),kind:source.kind,lens:String(state.lens),ascii:String(state.ascii),mix:String(effectiveMix(state)),reveal:String(state.reveal&&state.ascii),paused:String(state.paused),center:JSON.stringify(center),radius:String(radius()),zoom:String(state.zoom),refraction:String(state.refraction),rect:JSON.stringify(currentRect),buffer:`${canvas.width}x${canvas.height}`,frames:String(frames),uploads:String(uploads),density:String(state.density),status:'ready'});}
function tick(now){frame=0;if(document.hidden)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const k=reduced.matches||state.paused?1:1-Math.exp(-dt*17);center.x+=(target.x-center.x)*k;center.y+=(target.y-center.y)*k;if(Math.hypot(target.x-center.x,target.y-center.y)<.12)center={...target};draw();if(Math.hypot(target.x-center.x,target.y-center.y)>.12)request();}
function request(){if(!frame&&renderer&&ready&&!document.hidden)frame=requestAnimationFrame(tick);}
function move(x,y,immediate=false){target=boundedPoint(x,y,w,h,radius());if(immediate||reduced.matches){center={...target};}request();}
function drawAscii(){const ac=asciiCanvas.getContext('2d');ac.setTransform(ratio,0,0,ratio,0,0);ac.fillStyle='#000';ac.fillRect(0,0,w,h);const cell=cellSize(state.density),line=cell*1.62,cols=Math.ceil(w/cell),rows=Math.ceil(h/line);sample.width=cols;sample.height=rows;const sc=sample.getContext('2d',{willReadFrequently:true});sc.drawImage(smooth,0,0,cols,rows);const data=sc.getImageData(0,0,cols,rows).data,chars=' .:;+=xX%#@';ac.font=`${cell*1.65}px "Space Mono",monospace`;ac.textAlign='center';ac.textBaseline='middle';for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const p=(y*cols+x)*4;const v=(data[p]*.2126+data[p+1]*.7152+data[p+2]*.0722)/255;if(v<.028)continue;const level=clamp(Math.pow(v,.72)*state.contrast,0,1);const char=chars[Math.max(1,Math.round(level*(chars.length-1)))];const c=Math.round(clamp(level*1.4,.12,1)*242);ac.fillStyle=`rgb(${c},${Math.round(c*.985)},${Math.round(c*.95)})`;ac.fillText(char,(x+.5)*cell,(y+.5)*line);}}
function compose(){if(!source||!ready)return;const ctx=smooth.getContext('2d');ctx.setTransform(ratio,0,0,ratio,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);currentRect=source.renderSmooth(ctx,w,h,state.phrase,state);const cc=composite.getContext('2d');cc.setTransform(1,0,0,1,0,0);cc.globalAlpha=1;cc.drawImage(smooth,0,0);const mix=effectiveMix(state);if(mix>0){drawAscii();cc.globalAlpha=mix;cc.drawImage(asciiCanvas,0,0);cc.globalAlpha=1;}if(renderer){renderer.setTextures(composite,smooth);uploads++;request();}}
function resize(){const box=stage.getBoundingClientRect(),oldW=w,oldH=h;w=box.width;h=box.height;const size=bufferSize(w,h,devicePixelRatio);ratio=size.ratio;for(const c of [canvas,smooth,composite,asciiCanvas]){c.width=size.w;c.height=size.h;}target=boundedPoint(target.x/oldW*w,target.y/oldH*h,w,h,radius());center={...target};compose();}
async function select(id){cancelGesture();if(!sources[id])id='jade';const token=++sourceToken;ready=false;if(frame)cancelAnimationFrame(frame);frame=0;state=states.get(id)||initialState(id);states.set(id,state);sync();canvas.dataset.status='loading';canvas.hidden=true;fallback.hidden=id==='text';fallback.alt=sources[id].description;if(sources[id].path)fallback.src=sources[id].path;notice('');$('hint').textContent=id==='third'?'Drag the head or the glass.':id==='text'?'Move through the word. Drag on touch.':'Move over the face. Drag on touch.';canvas.setAttribute('aria-label',`${id==='third'?'Draggable third-eye portrait':'Movable magnifying lens'}: ${sources[id].description}`);$('keyboard-help').textContent='Arrow keys move the lens. Shift moves it farther. Home centers the lens. Space pauses or resumes lens following. '+(id==='third'?'With glass off, arrows move the head instead. Hold Alt with arrows to move the head while glass is on. Use Menu for independent effects. Drag the head to move it.':'Use Adjust for glass settings.');const next=makeSource(id);try{await next.load(params.get('missing')===id);if(token!==sourceToken){next.dispose();return;}source?.dispose();source=next;ready=true;resize();const rect=fitRect(w,h);move(rect.x+rect.w*.61,rect.y+rect.h*.59,true);canvas.hidden=!renderer;fallback.hidden=!!renderer;document.body.dataset.source=id;if(!renderer){$('hint').textContent='Static artwork preview.';notice('Interactive rendering is unavailable in this browser. The original artwork is shown.');if(id==='text'){notice(state.phrase+' — static text. Glass requires WebGL2.');}}else{draw();}announce(`${sources[id].label} study ready.`);}catch(error){if(token!==sourceToken)return;source?.dispose();source=null;ready=false;fallback.hidden=true;canvas.hidden=true;canvas.dataset.status='asset-error';notice('This artwork could not load. Choose another study below to continue.');announce('Artwork unavailable. Choose another study.');}}
function showPanel(open){panel=open;$('controls').hidden=!open;$('adjust').setAttribute('aria-expanded',String(open));if(open)$('close').focus();else $('adjust').focus();}
$('adjust').addEventListener('click',()=>showPanel(!panel));$('close').addEventListener('click',()=>showPanel(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel){e.preventDefault();showPanel(false);}});
for(const id of controls){$(id).addEventListener('input',()=>{const e=$(id),key=id==='radius'?'size':id;state[key]=e.type==='checkbox'?e.checked:e.type==='range'?Number(e.value):e.value;sync();if(['ascii','mix','density','contrast','phrase'].includes(id)){compose();if(!renderer&&id==='phrase')notice(state.phrase+' — static text. Glass requires WebGL2.');}else{move(center.x,center.y,true);draw();}});}
function pause(){state.paused=!state.paused;target={...center};sync();draw();announce(state.paused?'Lens following paused.':'Lens following resumed.');}
$('pause').addEventListener('click',pause);$('reset').addEventListener('click',()=>{cancelGesture();const id=state.id;state=initialState(id);states.set(id,state);sync();compose();const rect=fitRect(w,h);move(rect.x+rect.w*.61,rect.y+rect.h*.59,true);announce('Study controls and lens reset.');});
function cancelGesture(){
 for(const id of pointers){if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);}
 pointers.clear();activePointer=null;gesture=null;
}
function point(e){const b=canvas.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top};}
canvas.addEventListener('pointerdown',e=>{
 pointers.add(e.pointerId);
 if(pointers.size>1){activePointer=null;gesture=null;return;}
 const p=point(e);
 if(state.id==='third'&&(!state.lens||Math.hypot(p.x-center.x,p.y-center.y)>radius())){
  gesture={kind:'head',start:p,panX:state.panX,panY:state.panY};
 }else{
  if(state.paused||!state.lens)return;
  gesture={kind:'lens'};move(p.x,p.y,e.pointerType!=='mouse');
 }
 activePointer=e.pointerId;canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
 if(pointers.size>1)return;
 const p=point(e);
 if(e.pointerId===activePointer&&gesture?.kind==='head'){
  Object.assign(state,panFromDrag(gesture,p.x-gesture.start.x,p.y-gesture.start.y,fitRect(w,h).w));compose();return;
 }
 if(state.paused||!state.lens)return;
 if((e.pointerType==='mouse'&&state.id!=='third')||e.pointerId===activePointer)move(p.x,p.y,e.pointerType!=='mouse');
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{pointers.delete(e.pointerId);if(activePointer===e.pointerId){activePointer=null;gesture=null;}});
canvas.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home',' '].includes(e.key))return;
 e.preventDefault();
 if(e.key===' '){if(!e.repeat)pause();return;}
 const step=e.shiftKey?40:12,dx=e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0,dy=e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0;
 if(state.id==='third'&&(!state.lens||e.altKey)){
  Object.assign(state,e.key==='Home'?{panX:0,panY:0}:panFromDrag(state,dx,dy,fitRect(w,h).w));compose();return;
 }
 const p=e.key==='Home'?{x:w/2,y:h/2}:{x:target.x+dx,y:target.y+dy};move(p.x,p.y,true);
});
window.addEventListener('hashchange',()=>select(location.hash.slice(1)||document.body.dataset.defaultStudy));
new ResizeObserver(resize).observe(stage);
reduced.addEventListener('change',()=>{target={...center};request();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelGesture();cancelAnimationFrame(frame);frame=0;}else{last=performance.now();request();}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelGesture();if(frame)cancelAnimationFrame(frame);frame=0;graphicsFallback(new Error('Graphics context lost'));sync();});
canvas.addEventListener('webglcontextrestored',()=>{try{renderer?.dispose();renderer=new GlassRenderer(canvas);document.body.dataset.renderer='webgl2';select(state.id);}catch(error){graphicsFallback(error);}});
window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);frame=0;});
window.addEventListener('pageshow',()=>request());
await document.fonts.load('16px "Space Mono"').catch(()=>{});
select(location.hash.slice(1)||document.body.dataset.defaultStudy);
