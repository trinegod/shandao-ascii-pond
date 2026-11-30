import * as T from './vendor/three.module.js';

export function random(seed=41){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function hash(x,y){let h=Math.imul(x,374761393)+Math.imul(y,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295;}
function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),a=smooth(x-ix),b=smooth(y-iy);return lerp(lerp(hash(ix,iy),hash(ix+1,iy),a),lerp(hash(ix,iy+1),hash(ix+1,iy+1),a),b);}

/** Original lunar relief, deliberately authored as maria, crater bowls and raised rims.
 * This is an illustrative moon, not a cartographically accurate lunar map. */
export function moonTexture(){
  const size=768, heights=new Float32Array(size*size),albedo=new Float32Array(size*size);
  const seas=[[-.35,.35,.34,.25,.29],[-.13,.54,.22,.20,.24],[.24,.42,.27,.29,.33],[.50,.09,.18,.23,.31],[.13,.05,.24,.22,.30],[-.44,-.03,.29,.35,.27],[-.62,.21,.15,.28,.22],[-.2,-.28,.24,.17,.14]];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const px=(x/(size-1)*2-1),py=1-y/(size-1)*2,i=y*size+x;
    const broad=noise(px*5+35,py*5+17),grain=noise(px*74+80,py*74+90);
    let sea=0;for(const [sx,sy,rx,ry,d] of seas){const q=((px-sx)/rx)**2+((py-sy)/ry)**2;sea+=Math.exp(-q*2.5)*(d+.08*(broad-.5));}
    const highland=noise(px*31+45,py*31+12),ridges=noise(px*11+4,py*11+67);
    albedo[i]=.79-sea*1.95+(broad-.5)*.12+(highland-.5)*.06+(grain-.5)*.025;
    heights[i]=(noise(px*18+6,py*18+9)-.5)*.020+(highland-.5)*.009+(grain-.5)*.004;
    // Broken highland ridges and two long ejecta systems give the small disc
    // recognizable structure beyond speckled crater grain.
    heights[i]+=.006*Math.pow(Math.max(0,1-Math.abs(ridges-.5)*8),3)*(1-Math.min(1,sea*3));
    for(const [cx,cy] of [[-.24,-.58],[.47,-.45]]){
      const dx=px-cx,dy=py-cy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
      const ray=Math.pow(Math.max(0,Math.cos(a*19+Math.sin(a*7)*2)),20);
      albedo[i]+=.115*ray*Math.exp(-r*2)*smooth(Math.min(1,r/.13));
    }
  }
  const rng=random(707),craters=[[-.24,-.58,.135],[.47,-.45,.12],[-.55,-.33,.10],[.31,.70,.075],[.60,.46,.065],[-.06,-.08,.09],[-.54,.58,.075],[.23,-.24,.07],[.18,-.52,.052],[-.21,.19,.058],[.59,-.14,.045]];
  for(let i=0;i<430;i++){const a=rng()*Math.PI*2,r=Math.sqrt(rng())*.97;craters.push([Math.cos(a)*r,Math.sin(a)*r,.007+Math.pow(rng(),3)*.078]);}
  for(const [cx,cy,rad] of craters){
    const mx=(cx+1)*.5*(size-1),my=(1-cy)*.5*(size-1),rx=rad*size*.5,ry=rx*(.62+.38*Math.sqrt(Math.max(0,1-cx*cx-cy*cy)));
    for(let y=Math.max(1,Math.floor(my-ry*1.35));y<Math.min(size-1,my+ry*1.35);y++)for(let x=Math.max(1,Math.floor(mx-rx*1.35));x<Math.min(size-1,mx+rx*1.35);x++){
      const q=Math.hypot((x-mx)/rx,(y-my)/ry);if(q>1.35)continue;
      const rim=Math.exp(-(((q-.91)/.12)**2)),bowl=Math.max(0,1-q*q),ejecta=Math.exp(-(((q-1.05)/.25)**2));
      const peak=Math.exp(-((q/.17)**2)),terrace=Math.exp(-(((q-.62)/.10)**2));
      heights[y*size+x]+=rad*(.29*rim-.23*bowl+.10*peak+.05*terrace);
      albedo[y*size+x]+=.085*ejecta-.085*bowl+.035*peak;
    }
  }
  const c=document.createElement('canvas');c.width=c.height=size;const ctx=c.getContext('2d'),img=ctx.createImageData(size,size);
  for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){
    const px=x/(size-1)*2-1,py=1-y/(size-1)*2,q=px*px+py*py;if(q>=1)continue;
    const i=y*size+x,z=Math.sqrt(1-q),dx=(heights[i+1]-heights[i-1])*size*.6,dy=(heights[i-size]-heights[i+size])*size*.6;
    const nx=px*.43-dx,ny=py*.43-dy,nz=z*.65+.35,len=Math.hypot(nx,ny,nz);
    const diffuse=Math.max(0,(-.30*nx+.4*ny+.87*nz)/len);
    const light=Math.max(.07,Math.min(1,albedo[i]*(.17+1.02*diffuse)))*(.66+.34*Math.pow(z,.3));
    img.data.set([Math.round(light*242),Math.round(light*248),Math.round(light*255),255],i*4);
  }
  ctx.putImageData(img,0,0);const texture=new T.CanvasTexture(c);texture.colorSpace=T.NoColorSpace;return texture;
}

export function atlas(){
  const chars=' .,:;-~=+!il()/?xtzvcnufYJCLOQ0oahkbdpqwm*#MW&8%B@$';
  const c=document.createElement('canvas');c.width=chars.length*24;c.height=36;
  const ctx=c.getContext('2d');ctx.font='700 30px "Space Mono"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';
  [...chars].forEach((ch,i)=>ctx.fillText(ch,i*24+12,17));
  const texture=new T.CanvasTexture(c);texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;texture.colorSpace=T.NoColorSpace;return {texture,count:chars.length};
}
