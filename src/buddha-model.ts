export const BUDDHA_HEIGHT=2.6;
export const REVEAL_END=6.2;
export const TURN_END=24;
const TAU=Math.PI*2;
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export const ease=(v:number)=>{const x=clamp(v);return x*x*x*(x*(x*6-15)+10);};

/** One measured turn, with zero angular velocity at either end. */
export function buddhaPose(seconds:number,reduced=false){
  const t=Math.max(0,seconds),turn=ease((t-6)/18);
  return {yaw:reduced?-.16:-.16+TAU*turn,
    hover:reduced?0:Math.sin(t*.72)*.017,
    reveal:reduced?REVEAL_END:t,
    phase:reduced||t>=TURN_END?'resting':t>=REVEAL_END?'turning':'forming'};
}

export function revealAt(y:number,angle:number){
  return .2+5.2*Math.pow(clamp(y/BUDDHA_HEIGHT),1.15)+.18*(angle/TAU+.5);
}

export function buddhaViewport(width:number,height:number,dpr=1){
  const w=Math.max(1,width),h=Math.max(1,height),aspect=w/h;
  // Fit the complete plinth at every rotation, leaving space for the top-left home mark.
  const spanY=Math.max(3.28,2.82/aspect),cell=w<700?2.8:4;
  return {aspect,spanY,spanX:spanY*aspect,centerY:1.30,
    columns:Math.max(1,Math.floor(w/cell)),rows:Math.max(1,Math.floor(h/(cell*1.46))),
    pixelRatio:Math.max(1,Math.min(dpr,2))};
}

/** Compact, source-derived geometry; reject damaged or unexpected asset data. */
export function decodeBuddha(buffer:ArrayBuffer){
  if(buffer.byteLength<16)throw Error('Buddha geometry header is missing');
  const data=new DataView(buffer);
  if(data.getUint32(0,false)!==0x42554431)throw Error('Buddha geometry signature is invalid');
  const vertexCount=data.getUint32(4,true),indexCount=data.getUint32(8,true),scale=data.getFloat32(12,true);
  if(vertexCount<3||vertexCount>200000||indexCount<3||indexCount>1200000||indexCount%3||scale!==12000||buffer.byteLength!==16+vertexCount*12+indexCount*4)throw Error('Buddha geometry dimensions are invalid');
  const positions=new Float32Array(vertexCount*3),normals=new Float32Array(vertexCount*3),indices=new Uint32Array(indexCount);
  for(let i=0;i<vertexCount;i++)for(let j=0;j<3;j++){
    positions[i*3+j]=data.getInt16(16+i*12+j*2,true)/scale;
    normals[i*3+j]=data.getInt16(22+i*12+j*2,true)/32767;
  }
  const offset=16+vertexCount*12;
  for(let i=0;i<indexCount;i++){const index=data.getUint32(offset+i*4,true);if(index>=vertexCount)throw Error('Buddha triangle index is invalid');indices[i]=index;}
  return {positions,normals,indices,vertexCount,indexCount};
}
