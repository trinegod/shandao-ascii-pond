export const vertex=`
attribute vec4 edgeMask; varying vec2 vFace; varying vec4 vEdges; varying vec3 vWorld; varying vec3 vNormal; varying float vDepth;
void main(){vFace=uv;vEdges=edgeMask;vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);vWorld=world.xyz;vNormal=normal;vec4 mv=viewMatrix*world;vDepth=-mv.z;gl_Position=projectionMatrix*mv;}
`;
export const fragment=`
precision highp float;
varying vec2 vFace; varying vec4 vEdges; varying vec3 vWorld; varying vec3 vNormal; varying float vDepth;
uniform float phase;
void main(){
 vec4 distances=vec4(vFace.x,1.-vFace.x,vFace.y,1.-vFace.y);
 distances=mix(vec4(10.),distances,vEdges);
 float d=min(min(distances.x,distances.y),min(distances.z,distances.w));
 float w=max(max(fwidth(vFace.x),fwidth(vFace.y)),.0002);
 float edge=1.-smoothstep(w*.05,w*.95,d);
 float glow=exp(-d/max(w*2.5,.012))*.055;
 float warmth=.5+.5*sin(vWorld.x*.28+vWorld.y*.62+sin(phase)*.8);
 vec3 orange=vec3(1.,.045,.001),gold=vec3(1.,.48,.055);
 vec3 ink=mix(orange,gold,clamp(warmth*.7+vDepth*.007,0.,1.));
 float panel=.5+.5*dot(normalize(vec3(-.4,.6,1.)),vNormal);
 vec3 col=ink*(edge*2.2+glow)+vec3(.002,.0007,.0002)*panel;
 float fog=exp(-pow(max(vDepth,0.)/47.,1.7))*(1.-smoothstep(35.,45.,vDepth));
 col*=fog;gl_FragColor=vec4(col,1.);
}
`;
export const postVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const postFragment=`precision highp float;varying vec2 vUv;uniform sampler2D sceneTex;uniform vec2 texel;
void main(){vec3 c=texture2D(sceneTex,vUv).rgb;vec3 bloom=vec3(0.);
 for(int i=0;i<8;i++){float a=float(i)*.785398;vec2 off=vec2(cos(a),sin(a))*texel; bloom+=texture2D(sceneTex,vUv+off*2.).rgb*.06+texture2D(sceneTex,vUv+off*5.).rgb*.035;}
 c+=bloom*.26;float vignette=1.-.20*pow(length((vUv-.5)*1.4),2.);c*=vignette;
 c=1.-exp(-c*1.25);c=pow(c,vec3(1./2.2));gl_FragColor=vec4(c,1.);}`;
