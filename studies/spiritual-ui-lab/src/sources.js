import {fitRect} from './model.js';
import {ImagePlane} from './plane.js';
export const sources={
 three:{label:'Three faces',path:'assets/shandao-three-faced-concept.png',description:'Three connected gray stone faces, curled hair, a black forehead jewel, and SHANDAO under the central face’s viewer-right eye.',note:'Three faces. One field of attention.'},
 third:{label:'Third eye',path:'assets/shandao-third-eye-concept.png',description:'A gray stone head with swept hair, a diamond-framed third eye, and SHANDAO below its viewer-right eye.',note:'Stone, light and a second way of seeing.'},
 jade:{label:'Jade',path:'assets/buddha-jade-concept.png',description:'A sage jade Buddha with a black oval jewel, worn gold, rounded curls, STILL HERE on the crown and SHANDAO below its viewer-right eye.',note:'Jade, worn gold and quiet detail.'},
 text:{label:'Text',description:'Ivory scene text on pure black.',note:'A simple word, seen through glass.'}
};
// Source adapter boundary: renderSmooth supplies an aligned 2D frame. A future
// GLB renderer could supply a rendered canvas through this same boundary.
// Direct GPU render-target sharing would require an additional texture adapter;
// no GLB loader, depth map or reconstructed mesh is included in this prototype.
export class ImageSource {
 constructor(id){this.id=id;this.meta=sources[id];this.kind='image';}
 async load(fail=false){this.image=new Image();this.image.src=fail?'assets/missing-test.png':this.meta.path;await this.image.decode();return this;}
 renderSmooth(ctx,w,h,phrase,pose={}){const rect=fitRect(w,h,this.image.width/this.image.height);rect.x+=(pose.panX||0)*rect.w;rect.y+=(pose.panY||0)*rect.h;
  if(pose.tiltX||pose.tiltY){this.plane??=new ImagePlane(this.image);this.plane.render(ctx,w,h,rect,pose);}else ctx.drawImage(this.image,rect.x,rect.y,rect.w,rect.h);return rect;
 }
 dispose(){this.plane?.dispose();this.plane=null;this.image=null;}
}
export class TextSource {
 constructor(){this.id='text';this.meta=sources.text;this.kind='text';}
 async load(){return this;}
 renderSmooth(ctx,w,h,phrase){const text=phrase.trim()||'STILLNESS';let size=Math.min(110,w*.135,h*.3);ctx.font=`${size}px "Space Mono",monospace`;const measured=ctx.measureText(text).width;if(measured>w*.87)size*=w*.87/measured;ctx.font=`${size}px "Space Mono",monospace`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f2eee7';ctx.fillText(text,w/2,h/2);return {x:w*.06,y:h*.3,w:w*.88,h:h*.4};}
 dispose(){}
}
export function makeSource(id){return id==='text'?new TextSource():new ImageSource(id);}
