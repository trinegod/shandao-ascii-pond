// A perspective-projected copy of the supplied image, not reconstructed anatomy.
// Render before the ASCII and glass passes so every effect sees the same pose.
export class ImagePlane {
 constructor(image){
  this.canvas=document.createElement('canvas');
  const gl=this.gl=this.canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,depth:false});
  if(!gl)throw new Error('Image-plane rendering unavailable');
  this.lost=false;this.canvas.addEventListener('webglcontextlost',()=>{this.lost=true;});
  const compile=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;};
  const v=compile(gl.VERTEX_SHADER,`#version 300 es
   in vec2 position; out vec2 uv;
   uniform vec2 viewport; uniform vec4 rect; uniform vec2 tilt;
   void main(){
    uv=position+.5;
    float sx=sin(tilt.x),cx=cos(tilt.x),sy=sin(tilt.y),cy=cos(tilt.y);
    vec3 p=vec3(cy*position.x+sy*sx*position.y,cx*position.y,-sy*position.x+cy*sx*position.y);
    float distance=2.4,w=distance-p.z;
    vec2 center=vec2(2.*rect.x/viewport.x-1.,1.-2.*rect.y/viewport.y);
    gl_Position=vec4(center*w+vec2(2.,-2.)*p.xy*rect.zw*distance/viewport,0.,w);
   }`);
  const f=compile(gl.FRAGMENT_SHADER,`#version 300 es
   precision highp float; in vec2 uv; uniform sampler2D image; out vec4 color;
   void main(){vec4 c=texture(image,uv);color=vec4(c.rgb*c.a,c.a);}`);
  this.program=gl.createProgram();gl.attachShader(this.program,v);gl.attachShader(this.program,f);gl.linkProgram(this.program);gl.deleteShader(v);gl.deleteShader(f);
  if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(this.program));
  gl.useProgram(this.program);this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,-.5,.5,.5,-.5,.5,.5]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(this.program,'position');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  this.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  this.u=Object.fromEntries(['viewport','rect','tilt'].map(n=>[n,gl.getUniformLocation(this.program,n)]));
 }
 render(ctx,w,h,rect,pose){
  const gl=this.gl,c=this.canvas;
  if(this.lost||gl.isContextLost())throw new Error('Image-plane context lost');
  if(c.width!==ctx.canvas.width||c.height!==ctx.canvas.height){c.width=ctx.canvas.width;c.height=ctx.canvas.height;}
  gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(this.u.viewport,w,h);gl.uniform4f(this.u.rect,rect.x+rect.w/2,rect.y+rect.h/2,rect.w,rect.h);gl.uniform2f(this.u.tilt,pose.tiltX*Math.PI/180,pose.tiltY*Math.PI/180);gl.drawArrays(gl.TRIANGLES,0,6);
  ctx.drawImage(c,0,0,w,h);
 }
 dispose(){const gl=this.gl;gl.deleteTexture(this.texture);gl.deleteBuffer(this.buffer);gl.deleteProgram(this.program);gl.getExtension('WEBGL_lose_context')?.loseContext();}
}
