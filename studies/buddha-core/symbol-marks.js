/** Original panel-scale vector interpretations of Steven's symbol references.
 * Pure paths/circles: no photographs, fonts, lotus, stems or tattoo image data.
 * All negative space is transparent, exposing the existing dark panel face.
 */
const TAU=Math.PI*2;
function disk(ctx,x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}
function ring(ctx,x,y,r,width){ctx.lineWidth=width;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();}
export function drawDharmaWheel(ctx){
 ctx.save();ctx.fillStyle=ctx.strokeStyle='#fff';
 // Eight curved, flared spokes; a heavy rim and a double concentric hub.
 ring(ctx,200,200,148,17);
 const spoke=new Path2D('M187 58 Q192 94 175 119 Q193 118 200 147 Q207 118 225 119 Q208 94 213 58 Z');
 const cap=new Path2D('M187 28 Q188 43 200 43 Q212 43 213 28 Q207 36 200 36 Q193 36 187 28 Z');
 for(let i=0;i<8;i++){
  ctx.save();ctx.translate(200,200);ctx.rotate(i*TAU/8);ctx.translate(-200,-200);
  ctx.fill(spoke);ctx.fill(cap);disk(ctx,200,19,8);ctx.restore();
 }
 ring(ctx,200,200,51,9);ring(ctx,200,200,29,10);ctx.restore();
}
export function drawYinYang(ctx){
 ctx.save();ctx.fillStyle=ctx.strokeStyle='#fff';ring(ctx,200,200,185,8);
 const r=168;disk(ctx,200,200,r);
 ctx.globalCompositeOperation='destination-out';
 ctx.beginPath();ctx.arc(200,200,r,-Math.PI/2,Math.PI/2,true);ctx.lineTo(200,32);ctx.closePath();ctx.fill();
 ctx.globalCompositeOperation='source-over';disk(ctx,200,116,84);
 ctx.globalCompositeOperation='destination-out';disk(ctx,200,284,84);disk(ctx,200,116,24);
 ctx.globalCompositeOperation='source-over';disk(ctx,200,284,24);ctx.restore();
}
// Pinching gesture with two tall fingers, a lower outer finger and curved wrist.
// It faces right in this source plane; the opposite panel receives its mirror.
const handOutline='M148 366 C146 341 124 318 112 293 C97 262 90 250 74 232 L48 161 C42 146 47 140 53 139 C60 138 68 146 70 159 L92 195 L74 102 C70 90 78 76 81 76 C90 74 93 82 95 88 L114 148 L102 59 C100 43 107 32 115 32 C125 32 130 38 132 45 L157 139 C161 156 163 171 158 189 C176 166 193 148 211 131 C228 116 246 103 263 100 C276 97 288 105 286 116 C285 126 278 131 269 134 L239 147 C227 155 214 170 207 181 C225 194 238 202 252 209 C264 192 271 172 276 150 C278 138 277 129 281 119 C286 106 298 104 307 113 C314 123 312 137 309 150 L307 192 C304 213 316 240 318 268 C321 299 302 322 288 342 L285 366';
const cuff='M137 355 C171 373 252 380 292 354 L303 376 C260 401 175 398 134 378 Z';
const creases=[
 'M117 52 C121 89 132 132 141 163',
 'M87 96 L109 188 C118 214 130 233 144 250',
 'M62 159 C76 193 84 218 103 239',
 'M265 117 C234 129 208 153 190 178 C176 194 166 209 162 225',
 'M294 134 C291 172 281 201 265 226 C250 249 246 280 250 302',
 'M145 252 C177 254 199 272 215 298',
 'M159 278 C168 305 185 326 203 342',
];
export function drawMudra(ctx,mirrored=false){
 ctx.save();ctx.translate(200,200);if(mirrored)ctx.scale(-1,1);
 // Center the hand's silhouette, retaining its tall, elegant proportions.
 ctx.scale(1.15,1);ctx.translate(-182,-211);
 ctx.strokeStyle=ctx.fillStyle='#fff';ctx.lineWidth=11;ctx.lineJoin=ctx.lineCap='round';
 ctx.stroke(new Path2D(handOutline));
 ctx.fill(new Path2D(cuff));
 ctx.globalCompositeOperation='destination-out';ctx.lineWidth=5;ctx.stroke(new Path2D('M144 370 C184 387 253 389 294 369'));
 ctx.globalCompositeOperation='source-over';ctx.lineWidth=7;
 for(const d of creases)ctx.stroke(new Path2D(d));
 // Broad wrist shading, with a clean palm channel instead of tiny hatching.
 ctx.fill(new Path2D('M278 247 C300 282 284 316 264 340 L257 355 L229 355 C242 335 257 318 264 297 C270 280 270 262 278 247 Z'));
 ctx.restore();
}
function drawRaw(ctx,kind,mirrored){
 if(kind==='wheel')drawDharmaWheel(ctx);
 else if(kind==='yin-yang')drawYinYang(ctx);
 else if(kind==='mudra')drawMudra(ctx,mirrored);
}
// Measure the actual ink once, then redraw the vectors at the fitted scale.
// This retains circular geometry and the hand's proportions without resampling.
export function drawSymbolTile(ctx,kind,mirrored=false){
 const probe=document.createElement('canvas');probe.width=probe.height=512;
 const measure=probe.getContext('2d',{willReadFrequently:true});drawRaw(measure,kind,mirrored);
 const pixels=measure.getImageData(0,0,512,512).data;
 let left=512,top=512,right=0,bottom=0;
 for(let y=0;y<512;y++)for(let x=0;x<512;x++)if(pixels[(y*512+x)*4+3]>0){
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 const fit=398/Math.max(right-left+1,bottom-top+1);
 ctx.save();ctx.translate(256,256);ctx.scale(fit,fit);ctx.translate(-(left+right+1)/2,-(top+bottom+1)/2);
 drawRaw(ctx,kind,mirrored);ctx.restore();
}
