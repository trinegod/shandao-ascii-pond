// The approved JPG is never edited on disk. Remove its white presentation
// matte before GPU mipmaps are generated, so white cannot bleed into stone.
// Opaque rock pixels are copied exactly; only near-white matte/edge pixels change.
export function removeWhiteMatte(source,width,height){
 const output=new Uint8ClampedArray(source);
 const tone=(x,y)=>{const i=(Math.max(0,Math.min(height-1,y))*width+Math.max(0,Math.min(width-1,x)))*4;return Math.min(source[i],source[i+1],source[i+2]);};
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4,white=tone(x,y);
  if(white>=247){output[i]=output[i+1]=output[i+2]=output[i+3]=0;continue;}
  if(white<=165)continue;
  let near=white;
  for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-2,0],[2,0],[0,-2],[0,2]])near=Math.min(near,tone(x+dx,y+dy));
  if(near===white)continue;
  const alpha=Math.max(0,Math.min(1,(255-white)/(255-near)));
  for(let c=0;c<3;c++)output[i+c]=Math.max(0,Math.min(255,(source[i+c]-255*(1-alpha))/Math.max(.001,alpha)));
  output[i+3]=Math.round(alpha*source[i+3]);
 }
 // Transparent texels carry no white RGB into filtered texture levels.
 return output;
}
export function prepareLogoCanvas(image){
 const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
 const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);
 const pixels=context.getImageData(0,0,canvas.width,canvas.height);
 pixels.data.set(removeWhiteMatte(pixels.data,canvas.width,canvas.height));context.putImageData(pixels,0,0);
 return canvas;
}
