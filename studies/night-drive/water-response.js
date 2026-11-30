// Small bounded wake history in the same translating coordinates as asphalt.
// Positive turn = moving right, so the left (outside) tire throws more water.
export function createWaterResponse(capacity=20){
  let previousTime=null,previousX=0,lastSample=-100,turn=0;
  const samples=[];
  function update(time,x,isStill=false,distance=time*18){
    if(isStill){samples.length=0;turn=0;previousTime=null;lastSample=-100;return {turn,samples};}
    const dt=previousTime===null?0:Math.max(0,time-previousTime);
    if(dt>0){
      const velocity=(x-previousX)/dt,target=Math.abs(velocity)>.09?Math.max(-1,Math.min(1,velocity/1.6)):0;
      turn+=(target-turn)*(1-Math.exp(-dt*8));
    }
    previousTime=time;previousX=x;
    while(samples.length&&time-samples[0].birth>1.05)samples.shift();
    if(Math.abs(turn)>.07&&time-lastSample>=.065){
      const side=turn>0?-1:1;
      samples.push({x:x+side*1.135,z:1.45-distance,birth:time,strength:side*Math.abs(turn)});
      if(samples.length>capacity)samples.shift();lastSample=time;
    }
    return {turn,samples};
  }
  return {update,reset(){previousTime=null;turn=0;lastSample=-100;samples.length=0;}};
}

export const wakeGLSL=`
vec3 steeringWake(vec2 ground){
  vec3 result=vec3(0.);
  for(int i=0;i<20;i++){
    if(i<wakeCount){
      vec4 s=wakes[i];float age=time-s.z,side=sign(s.w);
      vec2 q=(ground-s.xy-vec2(side*age*.40,0.))*vec2(1.,.58);
      float r=length(q),radius=.10+age*1.7;
      float wave=exp(-pow((r-radius)/.095,2.))*exp(-age*3.5)*abs(s.w);
      float trailing=smoothstep(1.40,1.85,P.z);
      result.x+=wave*trailing;
      result.yz+=normalize(q+vec2(.0001))*wave*trailing;
    }
  }
  return result;
}
`;
