// Smooth, advected lobes give the closer bank its own pace. The CPU selector
// and GLSL use identical analytic fields, avoiding hash precision differences
// when anchoring a lightning source inside a visible cloud.
export const foregroundCloudGLSL=`
float foregroundCloud(vec2 uv,float clock,float aspect,float steer){
  vec2 p=vec2((uv.x-.5)*aspect+steer*.025+clock*.038,uv.y);
  float warp=sin(p.x*2.8+sin(p.y*4.2-clock*.006))*.23;
  float billow=.5+.24*sin(p.x*5.1+p.y*2.8+warp)+.16*cos(p.x*9.2-p.y*7.4+warp*2.)+.10*sin(p.x*16.7+p.y*11.6);
  return smoothstep(.34,.70,billow)*smoothstep(.61,.72,uv.y)*(1.-smoothstep(.98,1.12,uv.y));
}`;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function foregroundCloudDensity(x,y,time,aspect,steer){
  const px=(x-.5)*aspect+steer*.025+time*.038;
  const warp=Math.sin(px*2.8+Math.sin(y*4.2-time*.006))*.23;
  const billow=.5+.24*Math.sin(px*5.1+y*2.8+warp)+.16*Math.cos(px*9.2-y*7.4+warp*2)+.10*Math.sin(px*16.7+y*11.6);
  return smooth(.34,.70,billow)*smooth(.61,.72,y)*(1-smooth(.98,1.12,y));
}
export function selectCloudRoot(time,target,aspect,steer,guard){
  if(target.y>=.72)return null;
  let best=null;
  const consider=(x,y)=>{
    const p={x,y},safe=guard?.outside(p)||p;
    if(Math.hypot(safe.x-x,safe.y-y)>1e-7)return;
    const density=foregroundCloudDensity(x,y,time,aspect,steer);
    if(density<=.18)return;
    const score=density-Math.abs(x-target.x)*aspect*.65-Math.abs(y-.82)*.2;
    if(!best||score>best.score)best={x,y,density,score};
  };
  for(const y of [.74,.80,.86,.92])for(const offset of [0,-.06,.06,-.12,.12,-.20,.20]){
    consider(Math.max(.025,Math.min(.975,target.x+offset/aspect)),y);
  }
  // At a thin edge of the drifting bank, find a more distant source instead
  // of starting a foreground bolt in empty sky. Still bounded and event-only.
  if(!best)for(const y of [.74,.80,.86,.92])for(let i=0;i<=20;i++)consider(.025+i*.0475,y);
  return best;
}
