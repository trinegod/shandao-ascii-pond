const vertex=`#version 300 es
in vec2 position;out vec2 uv;void main(){uv=(position+1.)*.5;gl_Position=vec4(position,0.,1.);}`;
const fragment=`#version 300 es
precision highp float;
in vec2 uv;out vec4 color;
uniform sampler2D composite;uniform sampler2D smoothImage;
uniform vec2 viewport;uniform vec2 center;uniform float radius;uniform float zoom;uniform float refraction;uniform float enabled;uniform float reveal;
vec3 sourceAt(vec2 p){vec2 coord=clamp(vec2(p.x/viewport.x,1.-p.y/viewport.y),vec2(.00001),vec2(.99999));return mix(texture(composite,coord).rgb,texture(smoothImage,coord).rgb,reveal);}
void main(){vec2 p=vec2(uv.x,1.-uv.y)*viewport;vec3 base=texture(composite,uv).rgb;if(enabled<.5){color=vec4(base,1.);return;}
vec2 d=p-center;float r=length(d)/radius;float edge=1.-smoothstep(.988,1.012,r);vec3 result=base;
if(r<1.04){float q=min(r,1.);float scale=1./zoom-refraction*.12*q*q;vec2 sampleP=center+d*scale;
vec3 glass=sourceAt(sampleP);float fringe=refraction*.0025*radius*pow(q,5.);vec2 dir=d/max(length(d),.001);glass.r=sourceAt(sampleP+dir*fringe).r;glass.b=sourceAt(sampleP-dir*fringe).b;
float rim=exp(-pow((r-.987)/.012,2.));float innerRim=exp(-pow((r-.958)/.012,2.));float fresnel=pow(q,7.);float highlight=pow(max(0.,dot(dir,normalize(vec2(-.7,-.85)))),8.);
vec3 reflection=vec3(.78,.86,.87)*(rim*(.15+.55*highlight)+innerRim*.045+fresnel*highlight*.09);
glass=glass*(1.-fresnel*.09)+reflection;result=mix(base,glass,edge);result+=reflection*(1.-edge)*.45;}
color=vec4(result,1.);}`;
function shader(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(s);gl.deleteShader(s);throw new Error(msg);}return s;}
export class GlassRenderer {
 constructor(canvas,disabled=false){this.canvas=canvas;const gl=disabled?null:canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!gl)throw new Error('WebGL2 unavailable');this.gl=gl;const v=shader(gl,gl.VERTEX_SHADER,vertex),f=shader(gl,gl.FRAGMENT_SHADER,fragment);const p=gl.createProgram();gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));this.program=p;gl.useProgram(p);this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'position');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);this.uniform=Object.fromEntries(['composite','smoothImage','viewport','center','radius','zoom','refraction','enabled','reveal'].map(k=>[k,gl.getUniformLocation(p,k)]));this.textures=[0,1].map(i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;});gl.uniform1i(this.uniform.composite,0);gl.uniform1i(this.uniform.smoothImage,1);}
 setTextures(composite,smooth){const gl=this.gl;gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);[composite,smooth].forEach((source,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,this.textures[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);});}
 draw({w,h,center,radius,state}){const gl=this.gl,u=this.uniform;gl.viewport(0,0,this.canvas.width,this.canvas.height);gl.uniform2f(u.viewport,w,h);gl.uniform2f(u.center,center.x,center.y);gl.uniform1f(u.radius,radius);gl.uniform1f(u.zoom,state.zoom);gl.uniform1f(u.refraction,state.refraction/100);gl.uniform1f(u.enabled,state.lens?1:0);gl.uniform1f(u.reveal,state.reveal&&state.ascii?1:0);gl.drawArrays(gl.TRIANGLES,0,3);}
 dispose(){this.textures.forEach(t=>this.gl.deleteTexture(t));this.gl.deleteBuffer(this.buffer);this.gl.deleteProgram(this.program);}
}
