import {drawSymbolTile} from './symbol-marks.js';
/** Folded Path's original 山/道 contours (Noto Sans SC 500, SIL OFL 1.1).
 * The panel supplies perspective. Each glyph fills a centered square ink box;
 * no additional skew, screen-space label or runtime font is introduced.
 * Full provenance and retained license: ASSETS.md, assets/NotoSansSC-OFL.txt.
 */
const shanPath="M111.04 -11.4L143.04 -11.82L143.04 201.48L111.04 201.91ZM224.32 40.83L255.68 40.41L255.68 233.74L224.32 234.15ZM-0 44.62L31.04 44.2L31.04 191.09L239.68 188.32L239.68 214.23L-0 217.42Z";
const daoPath="M88.63 16.34L292.8 13.62L292.8 34.41L88.63 37.14ZM172.79 24.41L207.37 25.83L205.84 29.35L204.25 32.88L202.6 36.39L200.89 39.9L199.11 43.39L197.27 46.9L195.43 50.3L193.61 53.56L191.8 56.65L190.03 59.59L188.29 62.37L186.56 64.98L161.92 61.8L162.98 58.95L164.04 55.97L165.08 52.89L166.12 49.69L167.14 46.37L168.16 42.95L169.14 39.54L170.02 36.25L170.84 33.11L171.57 30.07L172.23 27.18ZM228.81 -19.81L257.91 -13.18L255.35 -9.81L252.76 -6.46L250.16 -3.08L247.54 0.28L244.9 3.64L242.24 7.01L239.6 10.3L237.01 13.4L234.48 16.37L232 19.14L229.58 21.77L227.2 24.22L203.2 17.78L204.71 16.02L206.22 14.17L207.76 12.23L209.31 10.2L210.89 8.11L212.48 5.91L214.06 3.69L215.62 1.46L217.16 -0.79L218.66 -3.05L220.14 -5.31L221.6 -7.57L223.01 -9.79L224.33 -11.95L225.56 -14.03L226.72 -16.04L227.79 -17.96ZM119.05 -11.06L144.65 -20.31L146.77 -18.12L148.91 -15.84L151.04 -13.45L153.17 -10.95L155.31 -8.34L157.44 -5.63L159.48 -2.94L161.35 -0.34L163.04 2.12L164.55 4.47L165.88 6.7L167.04 8.81L140.16 19.16L139.2 17.04L138.06 14.79L136.71 12.42L135.18 9.94L133.45 7.31L131.52 4.56L129.49 1.79L127.43 -0.91L125.36 -3.55L123.27 -6.12L121.16 -8.63ZM74.88 78.9L74.88 186.9L45.76 187.29L45.76 103.05L4.16 103.6L4.16 79.83ZM6.72 5.82L30.08 -6.92L32.87 -4.75L35.7 -2.51L38.56 -0.21L41.46 2.17L44.39 4.64L47.36 7.18L50.31 9.74L53.21 12.31L56.04 14.88L58.81 17.46L61.52 20.03L64.16 22.61L66.68 25.15L69.01 27.61L71.16 30L73.12 32.32L74.89 34.57L76.48 36.75L51.84 51.13L50.36 49.02L48.7 46.82L46.84 44.51L44.8 42.1L42.57 39.58L40.16 36.97L37.62 34.3L35.01 31.62L32.32 28.94L29.56 26.24L26.73 23.55L23.84 20.85L20.92 18.18L18.02 15.57L15.16 13.03L12.32 10.56L9.51 8.16ZM62.08 179.24L64.84 179.32L67.55 179.67L70.24 180.27L72.89 181.14L75.51 182.24L78.09 183.62L80.8 185.14L83.84 186.75L87.2 188.42L90.88 190.16L94.87 191.97L99.2 193.85L104.68 195.99L110.43 197.85L116.48 199.43L122.81 200.75L129.42 201.79L136.32 202.54L143.49 203.11L150.93 203.55L158.64 203.88L166.62 204.06L174.85 204.13L183.36 204.09L189.41 203.98L195.61 203.84L201.95 203.66L208.46 203.45L215.12 203.18L221.93 202.9L228.79 202.56L235.62 202.2L242.44 201.82L249.23 201.39L255.99 200.95L262.72 200.46L269.31 199.96L275.62 199.44L281.68 198.9L287.47 198.33L292.98 197.76L298.25 197.16L297.7 198.27L297.16 199.47L296.6 200.73L296.03 202.04L295.47 203.44L294.88 204.89L294.31 206.38L293.75 207.89L293.19 209.41L292.67 210.92L292.16 212.45L291.67 213.98L291.23 215.48L290.84 216.93L290.52 218.32L290.26 219.65L290.06 220.9L289.91 222.1L287 222.32L283.83 222.53L280.36 222.74L276.62 222.95L272.6 223.15L268.32 223.33L263.83 223.54L259.21 223.74L254.47 223.97L249.62 224.18L244.64 224.41L239.52 224.67L234.36 224.91L229.23 225.13L224.12 225.34L219.04 225.54L213.99 225.72L208.96 225.88L204.05 226.02L199.33 226.15L194.79 226.27L190.47 226.37L186.33 226.45L182.4 226.51L173.1 226.54L164.19 226.43L155.68 226.15L147.56 225.71L139.83 225.11L132.48 224.33L125.45 223.34L118.65 222.08L112.08 220.53L105.75 218.68L99.63 216.58L93.76 214.19L90.31 212.62L87.02 211.07L83.89 209.52L80.89 208L78.05 206.48L75.36 204.97L72.8 203.61L70.36 202.5L68.04 201.63L65.83 201.03L63.74 200.67L61.76 200.57L59.81 200.72L57.77 201.1L55.67 201.72L53.51 202.61L51.27 203.7L48.96 205.06L46.59 206.61L44.18 208.32L41.72 210.18L39.22 212.21L36.67 214.4L34.08 216.73L31.46 219.18L28.83 221.68L26.2 224.23L23.56 226.83L20.91 229.49L18.24 232.2L0 211.11L5.44 206.75L10.88 202.62L16.32 198.74L21.76 195.1L27.2 191.7L32.65 188.53L38 185.74L43.16 183.44L48.16 181.64L52.98 180.34L57.62 179.54ZM139.51 110.98L139.51 130.15L237.76 128.84L237.76 109.67ZM139.51 147.16L139.51 166.59L237.76 165.29L237.76 145.85ZM139.51 74.8L139.51 93.97L237.76 92.66L237.76 73.48ZM111.04 56.81L267.51 54.72L267.51 183.52L111.04 185.6Z";
// One visible end face per stack. Horizontal Chinese marks stay unchanged.
// Horizontal marks turn one corner counterclockwise; side marks stay upright.
export const PANEL_MARKS=Object.freeze([
 Object.freeze({panel:17,slot:1,horizontal:1}),
 Object.freeze({panel:18,slot:2,horizontal:1}),
 Object.freeze({panel:6,slot:3,horizontal:0}),
 Object.freeze({panel:30,slot:4,horizontal:0}),
 Object.freeze({panel:29,slot:5,horizontal:0}),
 Object.freeze({panel:5,slot:6,horizontal:0}),
]);
export const MARKED_PANELS=Object.freeze(PANEL_MARKS.map(mark=>mark.panel));
export const GLYPH_MARKS=Object.freeze([
 Object.freeze({glyph:'山',path:shanPath}),
 Object.freeze({glyph:'道',path:daoPath}),
]);
export const GLYPH_INSET=.11,GLYPH_STROKE=4;
// The exported contours contain only M/L/Z segments, so their extrema are
// exactly the coordinate bounds. Include the stroke in the visible ink box.
export function glyphPlacement(path,size=512){
 const values=path.match(/-?\d+(?:\.\d+)?/g).map(Number),xs=[],ys=[];
 for(let i=0;i<values.length;i+=2){xs.push(values[i]);ys.push(values[i+1]);}
 const x=Math.min(...xs)-GLYPH_STROKE/2,y=Math.min(...ys)-GLYPH_STROKE/2;
 const width=Math.max(...xs)-Math.min(...xs)+GLYPH_STROKE,height=Math.max(...ys)-Math.min(...ys)+GLYPH_STROKE;
 const extent=size*(1-2*GLYPH_INSET);
 return {x,y,width,height,sx:extent/width,sy:extent/height,inset:size*GLYPH_INSET};
}
export function createBrandMask(){
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024;
 const ctx=canvas.getContext('2d');ctx.fillStyle=ctx.strokeStyle='#fff';ctx.lineWidth=GLYPH_STROKE;ctx.lineJoin='round';
 GLYPH_MARKS.forEach((mark,index)=>{
  const p=glyphPlacement(mark.path),path=new Path2D(mark.path);
  ctx.save();ctx.translate(index*512+p.inset,p.inset);ctx.scale(p.sx,p.sy);ctx.translate(-p.x,-p.y);
  ctx.fill(path,'nonzero');ctx.stroke(path);ctx.restore();
 });
 // Two existing glyph tiles occupy the first two slots without alteration.
 for(const [slot,kind,mirrored] of [[2,'wheel',false],[3,'yin-yang',false],[4,'mudra',false],[5,'mudra',true]]){
  ctx.save();ctx.translate((slot%4)*512,Math.floor(slot/4)*512);drawSymbolTile(ctx,kind,mirrored);ctx.restore();
 }
 return canvas;
}
