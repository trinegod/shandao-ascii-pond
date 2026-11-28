import type {Pad} from './model.ts';
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec2 position;
layout(location=1) in vec3 ink;
uniform vec2 view;
uniform vec2 cell;
out vec2 uv;
out vec2 world;
flat out vec3 glyph;
const vec2 corners[6]=vec2[6](vec2(0,0),vec2(1,0),vec2(0,1),vec2(0,1),vec2(1,0),vec2(1,1));
void main(){uv=corners[gl_VertexID];world=position+(uv-.5)*cell;gl_Position=vec4(world.x/view.x*2.-1.,1.-world.y/view.y*2.,0.,1.);glyph=ink;}`;
const fragment=`#version 300 es
precision highp float;
in vec2 uv;
in vec2 world;
flat in vec3 glyph;
uniform sampler2D atlas;
uniform vec2 slots;
uniform bool maskPads;
uniform vec4 pads[9];
uniform float angles[9];
out vec4 outColor;
void main(){if(maskPads){for(int i=0;i<9;i++){vec2 d=world-pads[i].xy;float c=cos(angles[i]),s=sin(angles[i]);vec2 p=vec2(d.x*c+d.y*s,-d.x*s+d.y*c)/pads[i].zw;if(dot(p,p)<1.&&!(p.x>.18&&abs(p.y)<(p.x-.18)*.2))discard;}}
// Clamp at texel centers within this glyph's slot. CLAMP_TO_EDGE alone only
// protects the outer atlas boundary, not neighboring glyphs or palette rows.
vec2 lo=vec2(glyph.x,glyph.y)/slots;
vec2 halfTexel=.5/vec2(textureSize(atlas,0));
vec2 sampleUV=clamp(lo+uv/slots,lo+halfTexel,lo+1./slots-halfTexel);
vec4 tex=texture(atlas,sampleUV);
// The atlas is premultiplied before filtering; multiply coverage only once.
outColor=tex*glyph.z;}`;
/** One GPU batch per material layer. Only glyph atlas ink is ever painted. */
export class GlyphSurface {
 gl:WebGL2RenderingContext;program:WebGLProgram;buffer:WebGLBuffer;texture:WebGLTexture;vao:WebGLVertexArrayObject;data=new Float32Array(25000*5);count=0;canvas:HTMLCanvasElement;
 constructor(canvas:HTMLCanvasElement){this.canvas=canvas;const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!gl)throw Error('WebGL2 unavailable');this.gl=gl;
 const compile=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'Glyph shader failed');return s;};
 const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);this.program=gl.createProgram()!;gl.attachShader(this.program,vs);gl.attachShader(this.program,fs);gl.linkProgram(this.program);if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(this.program)||'Glyph program failed');gl.deleteShader(vs);gl.deleteShader(fs);
 this.vao=gl.createVertexArray()!;gl.bindVertexArray(this.vao);this.buffer=gl.createBuffer()!;gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,20,0);gl.vertexAttribDivisor(0,1);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,20,8);gl.vertexAttribDivisor(1,1);this.texture=gl.createTexture()!;gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);}
 configure(atlas:HTMLCanvasElement,columns:number,rows:number,width:number,height:number,cell:number,line:number,pads:Pad[],mask=false){const g=this.gl;g.useProgram(this.program);g.viewport(0,0,this.canvas.width,this.canvas.height);g.bindTexture(g.TEXTURE_2D,this.texture);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,atlas);g.uniform1i(g.getUniformLocation(this.program,'atlas'),0);g.uniform2f(g.getUniformLocation(this.program,'slots'),columns,rows);g.uniform2f(g.getUniformLocation(this.program,'view'),width,height);g.uniform2f(g.getUniformLocation(this.program,'cell'),cell,line);g.uniform1i(g.getUniformLocation(this.program,'maskPads'),mask?1:0);g.uniform4fv(g.getUniformLocation(this.program,'pads[0]'),new Float32Array(pads.flatMap(p=>[p.x,p.y,p.rx,p.ry])));g.uniform1fv(g.getUniformLocation(this.program,'angles[0]'),new Float32Array(pads.map(p=>p.angle)));}
 setPads(pads:Pad[]){const g=this.gl;if(g.isContextLost())return;g.useProgram(this.program);g.uniform4fv(g.getUniformLocation(this.program,'pads[0]'),new Float32Array(pads.flatMap(p=>[p.x,p.y,p.rx,p.ry])));g.uniform1fv(g.getUniformLocation(this.program,'angles[0]'),new Float32Array(pads.map(p=>p.angle)));}
 begin(){this.count=0;}
 add(x:number,y:number,glyph:number,color:number,alpha:number){let index=this.count*5;if(index+5>this.data.length){const grown=new Float32Array(this.data.length*2);grown.set(this.data);this.data=grown;}this.data[index++]=x;this.data[index++]=y;this.data[index++]=glyph;this.data[index++]=color;this.data[index]=alpha;this.count++;}
 flush(){const g=this.gl;if(g.isContextLost())return;g.clear(g.COLOR_BUFFER_BIT);g.useProgram(this.program);g.bindVertexArray(this.vao);g.bindTexture(g.TEXTURE_2D,this.texture);g.bindBuffer(g.ARRAY_BUFFER,this.buffer);g.bufferData(g.ARRAY_BUFFER,this.data.subarray(0,this.count*5),g.DYNAMIC_DRAW);g.drawArraysInstanced(g.TRIANGLES,0,6,this.count);}
 pixels(){const data=new Uint8Array(this.canvas.width*this.canvas.height*4);this.gl.readPixels(0,0,this.canvas.width,this.canvas.height,this.gl.RGBA,this.gl.UNSIGNED_BYTE,data);return data;}
}
