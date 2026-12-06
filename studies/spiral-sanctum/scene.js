import {vertex,fragment} from './shaders.js';
import {phaseAt,bufferSize,createWaves,LOOP,ringAt,RING_COUNT,FIRST_RING} from './model.js';
import {createTapGesture} from './tap-gesture.js';
const canvas=document.querySelector('#scene'),status=document.querySelector('#status'),failure=document.querySelector('#failure');
const media=matchMedia('(prefers-reduced-motion: reduce)'),forced=new URLSearchParams(location.search).get('motion')==='still';
const isStill=()=>forced||media.matches,waves=createWaves(),gesture=createTapGesture();
let gl,program,buffer,vao,uniforms,raf=0,last=0,lastPaint=0,time=0,frames=0,taps=0,dead=false,lost=false;
let gaze=[0,0],target=[0,0];
const rings=new Float32Array(RING_COUNT*4);
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(s);gl.deleteShader(s);throw new Error(message);}return s;}
function paint(){
 if(dead||lost||!program)return;
 const still=isStill(),t=still?1.6:time,phase=phaseAt(t),pulse=waves.sample(time,still);
 for(let i=0;i<RING_COUNT;i++){const r=ringAt(i+FIRST_RING-phase.travel,phase.turn);rings.set([r.x,r.y,r.radius,r.angle],i*4);}
 gl.useProgram(program);gl.bindVertexArray(vao);gl.uniform4fv(uniforms.rings,rings);gl.uniform2f(uniforms.resolution,canvas.width,canvas.height);gl.uniform1f(uniforms.travel,phase.travel);gl.uniform1f(uniforms.turn,phase.turn);gl.uniform1f(uniforms.clock,t%LOOP);gl.uniform1f(uniforms.still,still?1:0);gl.uniform2f(uniforms.gaze,still?0:gaze[0],still?0:gaze[1]);gl.uniform2fv(uniforms.waves,pulse.bands);gl.drawArrays(gl.TRIANGLES,0,3);frames++;
 canvas.setAttribute('role',still?'img':'button');canvas.tabIndex=still?-1:0;canvas.setAttribute('aria-label',still?'Spiral Sanctum. A complete still view of copper, violet and teal spiral filaments.':'Spiral Sanctum. Tap, Enter or Space to send light into the flowing spiral. Existing waves continue.');
 Object.assign(canvas.dataset,{version:'spiral-sanctum-v1',mode:still?'still':'playing',time:time.toFixed(3),phase:phase.travel.toFixed(5),frames:String(frames),taps:String(taps),activeWaves:String(pulse.active),oldestWaveAge:pulse.oldest.toFixed(3),charge:pulse.energy.toFixed(3),buffer:`${canvas.width}x${canvas.height}`});
}
function resize(){if(dead||lost||!gl)return;const size=bufferSize(canvas.clientWidth,canvas.clientHeight,devicePixelRatio||1);canvas.width=size.width;canvas.height=size.height;gl.viewport(0,0,size.width,size.height);paint();}
function frame(now){raf=0;if(dead||lost||document.hidden||isStill())return;const dt=last?Math.min((now-last)/1000,.08):0;last=now;time+=dt;const blend=1-Math.exp(-dt*4);gaze[0]+=(target[0]-gaze[0])*blend;gaze[1]+=(target[1]-gaze[1])*blend;if(now-lastPaint>=1000/40){lastPaint=now;paint();}raf=requestAnimationFrame(frame);}
function start(){if(!dead&&!lost&&!document.hidden&&!isStill()&&!raf){last=0;raf=requestAnimationFrame(frame);}}
function activate(){if(dead||lost||!program||isStill()||!waves.trigger(time))return;taps++;status.textContent=taps%2?'Light flows into the spiral.':'Another light wave joins the spiral.';paint();}
canvas.addEventListener('pointerdown',gesture.down);
canvas.addEventListener('pointermove',e=>{gesture.move(e);if(e.pointerType==='mouse'){const r=canvas.getBoundingClientRect();target=[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2];}});
canvas.addEventListener('pointerup',e=>{if(gesture.up(e))activate();});canvas.addEventListener('pointercancel',gesture.cancel);canvas.addEventListener('pointerleave',()=>{gesture.cancel();target=[0,0];});
canvas.addEventListener('keydown',e=>{if((e.key==='Enter'||e.code==='Space')&&!e.repeat){e.preventDefault();activate();}});
canvas.addEventListener('click',e=>{if(e.detail===0)activate();});
window.addEventListener('blur',()=>{gesture.cancel();target=[0,0];});window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;last=0;gesture.cancel();if(!document.hidden)start();});
media.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;paint();start();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);raf=0;failure.hidden=false;document.body.dataset.status='graphics-lost';});canvas.addEventListener('webglcontextrestored',()=>location.reload());
window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;if(!e.persisted){dead=true;gl?.deleteBuffer(buffer);gl?.deleteVertexArray(vao);gl?.deleteProgram(program);}});window.addEventListener('pageshow',()=>start());
try{
 gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'default'});if(!gl)throw new Error('WebGL 2 unavailable');
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 vao=gl.createVertexArray();gl.bindVertexArray(vao);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 uniforms=Object.fromEntries(['resolution','travel','turn','clock','gaze','waves','still','rings'].map(name=>[name,gl.getUniformLocation(program,name==='waves'?'waves[0]':name==='rings'?'rings[0]':name)]));resize();document.body.dataset.status='ready';start();
}catch(error){dead=true;failure.hidden=false;canvas.setAttribute('role','img');canvas.tabIndex=-1;document.body.dataset.status='failed';console.error('Spiral Sanctum initialization failed',error);}
