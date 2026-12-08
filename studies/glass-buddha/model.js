export const LOOP=28, FLOW=7, RING_COUNT=28, FIRST_RING=-4, RADIUS=1.35, DECAY=.225;
export const MAX_WAVES=8, WAVE_LIFE=3.2, TAP_INTERVAL=.42;
export function phaseAt(time){const t=((time%LOOP)+LOOP)%LOOP;return {travel:(t/FLOW)%1,turn:Math.sin(t/LOOP*Math.PI*2)*.22};}
export function ringAt(depth,turn=0){const radius=RADIUS*Math.exp(-depth*DECAY),angle=depth*1.42+turn;return {radius,x:Math.cos(angle)*radius*.34,y:Math.sin(angle)*radius*.29,angle:depth*.23+turn};}
export function bufferSize(w,h,dpr=1){const scale=Math.min(dpr,1.65,Math.sqrt(1100000/(w*h)));return {width:Math.max(1,Math.floor(w*scale)),height:Math.max(1,Math.floor(h*scale))};}
export function createWaves(){
 const starts=new Float64Array(MAX_WAVES).fill(-Infinity),bands=new Float32Array(MAX_WAVES*2),state={bands,active:0,oldest:0,energy:0};let last=-Infinity;
 return {
  trigger(t){if(!Number.isFinite(t)||t-last<TAP_INTERVAL-1e-9)return false;const i=starts.findIndex(x=>t-x>=WAVE_LIFE);if(i<0)return false;starts[i]=t;last=t;return true;},
  sample(t,still=false){let dark=1;state.active=0;state.oldest=0;for(let i=0;i<MAX_WAVES;i++){const age=t-starts[i],live=!still&&age>=0&&age<WAVE_LIFE;const power=live?Math.sin(age/WAVE_LIFE*Math.PI)**2:0;bands[i*2]=live?age:0;bands[i*2+1]=power;if(live){state.active++;state.oldest=Math.max(state.oldest,age);}dark*=1-power;}state.energy=1-dark;return state;}
 };
}
