/** Exact original geometric SHANDAO contours reused from Folded Path.
 * No font download or raster asset; Canvas only rasterizes these editable paths once. */
const latinPaths = "<path transform=\"translate(0 0)\" d=\"M82 0H20Q0 0 0 20V44Q0 62 20 62H57V78H0V100H62Q82 100 82 78V56Q82 38 61 38H25V22H82Z\"/><path transform=\"translate(92 0)\" d=\"M0 0H24V38H59V0H83V100H59V62H24V100H0Z\"/><path transform=\"translate(184 0)\" d=\"M0 100L28 0H58L86 100H61L55 76H29L23 100Z M35 54H49L42 25Z\"/><path transform=\"translate(276 0)\" d=\"M0 100V0H24L60 57V0H84V100H61L24 43V100Z\"/><path transform=\"translate(368 0)\" d=\"M0 0H54Q84 0 84 28V72Q84 100 54 100H0Z M24 23V77H50Q60 77 60 65V35Q60 23 50 23Z\"/><path transform=\"translate(460 0)\" d=\"M0 100L28 0H58L86 100H61L55 76H29L23 100Z M35 54H49L42 25Z\"/><path transform=\"translate(552 0)\" d=\"M22 0H62Q84 0 84 23V77Q84 100 62 100H22Q0 100 0 77V23Q0 0 22 0Z M26 23Q24 23 24 28V72Q24 77 28 77H56Q60 77 60 72V28Q60 23 56 23Z\"/>";
export const MARKED_PANELS=Object.freeze([17,18]);
export function createBrandMask(){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192;
 const ctx=canvas.getContext('2d');
 const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${latinPaths}</svg>`,'image/svg+xml');
 ctx.fillStyle='#fff';ctx.scale(1024/636,192/100);
 for(const node of doc.querySelectorAll('path')){
  const x=Number(node.getAttribute('transform').match(/translate\((\d+)/)[1]);
  ctx.save();ctx.translate(x,0);ctx.fill(new Path2D(node.getAttribute('d')),'nonzero');ctx.restore();
 }
 return canvas;
}
