import {ASCII,HANZI,composition,maskPixels,phaseAt} from './field.js';
import {vertex,field,glyph} from './shaders.js';
import {createTapGesture} from './tap-gesture.js';
import {compileProgram} from './gl-program.js';
import {createBrand} from './brand-motion.js';
import {createBurst} from './burst.js';
const mode=document.body.dataset.scene,canvas=document.querySelector('canvas'),identity=document.querySelector('.identity'),fallback=document.querySelector('#fallback');
const media=matchMedia('(prefers-reduced-motion: reduce)');
const brand=createBrand(identity,mode),burst=createBurst();
const still=()=>media.matches||new URLSearchParams(location.search).get('motion')==='still';
let gl,disposed=false,raf=0,last=0,paint=0,seconds=0,frames=0,paused=false,failed=false;
const resources=[],listeners=[];
const listen=(el,type,fn)=>{el.addEventListener(type,fn);listeners.push(()=>el.removeEventListener(type,fn));};
const own=(o,destroy)=>{resources.push(()=>destroy(o));return o;};
function fail(error){failed=true;dispose();canvas.hidden=true;fallback.hidden=false;document.body.dataset.status='failed';console.error(error);}
function loadImage(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Reference image could not load'));img.src=src;});}
function program(fragment){
  const p=own(compileProgram(gl,vertex,fragment),o=>gl.deleteProgram(o));
  return {p,uniforms:new Map()};
}
function uniform(program,name,kind,...values){let loc=program.uniforms.get(name);if(loc===undefined){loc=gl.getUniformLocation(program.p,name);program.uniforms.set(name,loc);}gl[kind](loc,...values);}
function texture(unit,source,w,h){
  const tex=own(gl.createTexture(),o=>gl.deleteTexture(o));gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,source);
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  return tex;
}
function luminance(image){
  const c=document.createElement('canvas');c.width=mode==='fire'?405:537;c.height=mode==='fire'?810:960;
  const ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height);ctx.filter=mode==='fire'?'blur(1.25px)':'blur(1.05px)';ctx.drawImage(image,0,0,c.width,c.height);ctx.filter='none';
  const data=ctx.getImageData(0,0,c.width,c.height);
  for(let i=0;i<data.data.length;i+=4){const l=(data.data[i]*.2126+data.data[i+1]*.7152+data.data[i+2]*.0722)/255;const value=Math.min(1,Math.max(0,(l-(mode==='fire'?.004:.012))*(mode==='fire'?2.55:2.65)));data.data[i]=data.data[i+1]=data.data[i+2]=Math.round(value*255);}
  if(mode==='dissolve'){
    // Suppress isolated baked-in vertical strokes before adding moving glyph trails.
    const original=new Uint8ClampedArray(data.data);
    for(let y=0;y<c.height;y++)for(let x=2;x<c.width-2;x++){
      const i=(y*c.width+x)*4,side=(original[i-8]+original[i+8])*.5;
      const v=Math.min(original[i],side+28);data.data[i]=data.data[i+1]=data.data[i+2]=v;
    }
  }
  ctx.putImageData(data,0,0);return c;
}
function glyphAtlas(cjk){
  const chars=ASCII+(cjk?HANZI:''),c=document.createElement('canvas');c.width=chars.length*32;c.height=40;
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  [...chars].forEach((ch,i)=>{ctx.font=i<ASCII.length?'700 32px "Space Mono"':'500 27px "Rain Hanzi"';ctx.fillText(ch,i*32+16,19);});
  return {canvas:c,count:chars.length};
}
async function start(){
  const [image,fonts]=await Promise.all([loadImage(mode==='fire'?'./assets/fire-reference.jpg':'./assets/portrait-reference.jpg'),Promise.allSettled([document.fonts.load('700 16px "Space Mono"'),document.fonts.load('500 16px "Rain Hanzi"',HANZI)])]);if(disposed)return;
  const cjk=fonts[1].status==='fulfilled'&&fonts[1].value.length>0;
  gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:false});if(!gl)throw new Error('WebGL 2 is unavailable');
  const world=program(field),post=program(glyph),vao=own(gl.createVertexArray(),o=>gl.deleteVertexArray(o));gl.bindVertexArray(vao);
  const buffer=own(gl.createBuffer(),o=>gl.deleteBuffer(o));gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  for(const p of [world,post]){const attribute=gl.getAttribLocation(p.p,'position');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);}
  const source=luminance(image),mask=maskPixels(mode),atlas=glyphAtlas(cjk);
  texture(0,source);texture(1,mask.pixels,mask.w,mask.h);texture(2,atlas.canvas);
  const fieldTexture=texture(3,null,1,1),fbo=own(gl.createFramebuffer(),o=>gl.deleteFramebuffer(o));
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,fieldTexture,0);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('Incomplete glyph field');
  let width,height,cols,rows,cellW,cellH,rect;
  function draw(){
    if(disposed||failed)return;
    const frozen=still(),t=frozen?0:seconds,phase=phaseAt(t),response=burst.sample(t,frozen);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,cols,rows);gl.useProgram(world.p);
    uniform(world,'picture','uniform1i',0);uniform(world,'mask','uniform1i',1);uniform(world,'viewport','uniform2f',width,height);uniform(world,'rect','uniform4f',rect.x,rect.y,rect.width,rect.height);uniform(world,'cell','uniform2f',cellW,cellH);uniform(world,'phase','uniform1f',phase);uniform(world,'mode','uniform1i',mode==='fire'?0:1);uniform(world,'heat','uniform1f',response.heat);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);gl.useProgram(post.p);
    uniform(post,'field','uniform1i',3);uniform(post,'atlas','uniform1i',2);uniform(post,'grid','uniform2f',cols,rows);uniform(post,'viewport','uniform2f',width,height);uniform(post,'cell','uniform2f',cellW,cellH);uniform(post,'phase','uniform1f',phase);uniform(post,'reveal','uniform1f',still()?1:Math.min(1,seconds/1.3));uniform(post,'asciiCount','uniform1f',ASCII.length);uniform(post,'totalCount','uniform1f',atlas.count);uniform(post,'mode','uniform1i',mode==='fire'?0:1);uniform(post,'cjk','uniform1i',cjk?1:0);uniform(post,'heat','uniform1f',response.heat);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    brand.update(t,frozen,response.heat);
    frames++;Object.assign(canvas.dataset,{version:'portraits-forward-v4',frames:String(frames),time:t.toFixed(3),phase:frozen?'still':paused?'paused':'living',cjk:String(cjk),grid:`${cols}x${rows}`,rect:JSON.stringify(rect),heat:response.heat.toFixed(3),bursts:String(response.count)});
    document.body.dataset.status='ready';document.body.dataset.motion=frozen||paused||document.hidden?'still':'living';
    const description=mode==='fire'?'A figure surrounded by a rising glyph fire aura.':'A woman’s portrait dissolving into falling Chinese and ASCII characters.';
    const action=mode==='fire'?(paused?'Animation paused. Tap or Enter resumes and strengthens the aura. Space resumes without a flare.':'Tap or Enter strengthens the fire aura. Space pauses the animation.'):(paused?'Animation paused. Tap, Enter or Space resumes.':'Tap, Enter or Space pauses the animation.');
    canvas.setAttribute('aria-label',`${description} ${frozen?'Reduced motion is active.':action}`);
    if(mode==='fire')canvas.removeAttribute('aria-pressed');else canvas.setAttribute('aria-pressed',String(paused));canvas.setAttribute('aria-disabled',String(frozen));
  }
  function resize(){
    width=Math.max(1,innerWidth);height=Math.max(1,innerHeight);rect=composition(mode,width,height);
    cellW=width<600?(mode==='fire'?3.1:2.6):(mode==='fire'?3.8:3.1);cellH=cellW*1.5;
    cols=Math.max(1,Math.floor(width/cellW));rows=Math.max(1,Math.floor(height/cellH));cellW=width/cols;cellH=height/rows;
    const dpr=Math.min(devicePixelRatio,2);canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
    gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,fieldTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cols,rows,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    if(mode==='fire'){identity.style.left=`${rect.x+rect.width*.5}px`;identity.style.top=`${rect.y+rect.height*.735}px`;identity.style.width=`${Math.min(320,rect.width*.70)}px`;}
    draw();
  }
  function frame(stamp){if(disposed||failed||document.hidden||still()||paused)return;if(last)seconds+=Math.min(.06,(stamp-last)/1000);last=stamp;if(stamp-paint>=1000/30-1){paint=stamp;draw();}raf=requestAnimationFrame(frame);}
  function resume(){cancelAnimationFrame(raf);last=paint=0;gesture.cancel();draw();if(!document.hidden&&!still()&&!paused&&!disposed&&!failed)raf=requestAnimationFrame(frame);}
  const gesture=createTapGesture();
  function toggle(){if(!still()){paused=!paused;resume();}}
  function activate(){
    if(still())return;
    if(mode!=='fire'){toggle();return;}
    if(burst.trigger(seconds)){document.querySelector('#response').textContent='The fire aura intensifies.';}
    paused=false;resume();
  }
  listen(window,'resize',resize);listen(document,'visibilitychange',()=>{burst.reset();resume();});listen(media,'change',()=>{burst.reset();resume();});
  listen(canvas,'pointerdown',e=>gesture.down(e));listen(canvas,'pointermove',e=>gesture.move(e));listen(canvas,'pointerup',e=>{if(gesture.up(e))activate();});listen(canvas,'pointercancel',()=>gesture.cancel());listen(window,'blur',()=>gesture.cancel());
  listen(canvas,'keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();if(e.key===' ')toggle();else activate();}});
  listen(window,'pageshow',e=>{if(e.persisted){burst.reset();resume();}});
  listen(canvas,'webglcontextlost',e=>{e.preventDefault();fail(new Error('Graphics connection was interrupted'));});
  resize();resume();
}
function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);listeners.forEach(fn=>fn());resources.reverse().forEach(fn=>fn());}
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);last=paint=0;if(!e.persisted)dispose();});
start().catch(fail);
