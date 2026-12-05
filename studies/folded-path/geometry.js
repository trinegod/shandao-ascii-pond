// A periodic lattice of Menger chambers: solid occluding volumes, not a flat grid.
export const CELL=9, PERIOD=16.5;
export function mengerCells(level=2,size=CELL,x=0,y=0,z=0){
  if(!level)return [[x,y,z,size]];
  const a=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
    if((i===0)+(j===0)+(k===0)>1)continue;
    a.push(...mengerCells(level-1,size/3,x+i*size/3,y+j*size/3,z+k*size/3));
  }return a;
}
export function cameraAt(seconds){
  const p=((seconds%PERIOD)+PERIOD)%PERIOD/PERIOD,a=p*Math.PI*2;
  return {x:.34*Math.sin(a),y:.27*Math.sin(a*2+.6),z:4.5-p*CELL,yaw:.035*Math.sin(a),pitch:.028*Math.sin(a+.7),roll:.018*Math.sin(a)};
}
export function drawingSize(w,h,dpr){
 const scale=Math.min(dpr,1.6,Math.sqrt(1400000/(w*h)));
 return {width:Math.max(1,Math.round(w*scale)),height:Math.max(1,Math.round(h*scale))};
}
export function foldAt(time,still=false){
 const t=still?1:Math.max(0,Math.min(1,(time-1.4)/3.3));const ease=1-Math.pow(1-t,3);
 // Panels settle at 4.7s; wait one second before a smooth 2.1s word reveal.
 const word=still?1:Math.max(0,Math.min(1,(time-5.7)/2.1));
 return {scale:.03+.97*ease,opacity:Math.min(1,t*4),lift:(1-ease)*26,latin:word*word*(3-2*word)};
}
// Cull internal faces AND edges shared by coplanar surfaces. Contiguous voxels
// therefore read as one architectural volume, rather than a checkerboard.
export function chamberSurface(level=3){
 const cells=mengerCells(level),unit=CELL/3**level,N=3**level,half=(N-1)/2;
 const wrap=n=>((n+half)%N+N)%N-half,key=p=>p.map(wrap).join(',');
 const grid=cells.map(c=>c.slice(0,3).map(n=>Math.round(n/unit))),occupied=new Set(grid.map(key));
 const has=p=>occupied.has(key(p)),add=(a,b)=>a.map((v,i)=>v+b[i]);
 const bases=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]];
 const positions=[],normals=[],uvs=[],edges=[],indices=[];
 for(const p of grid)for(const[n,u,v]of bases){if(has(add(p,n)))continue;
  const mask=[u.map(x=>-x),u,v.map(x=>-x),v].map(dir=>{const q=add(p,dir);return has(q)&&!has(add(q,n))?0:1;});
  const first=positions.length/3;
  for(const[a,b]of [[0,0],[1,0],[1,1],[0,1]]){positions.push(...p.map((c,i)=>(c+n[i]*.5+u[i]*(a-.5)+v[i]*(b-.5))*unit));normals.push(...n);uvs.push(a,b);edges.push(...mask);}
  indices.push(first,first+1,first+2,first,first+2,first+3);
 }
 return {positions,normals,uvs,edges,indices};
}
