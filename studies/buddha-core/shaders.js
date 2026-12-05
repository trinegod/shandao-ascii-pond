export const panelVertex=`attribute float energy;attribute float shade;varying vec2 vUv;varying float vEnergy;varying float vShade;varying float vFacing;
void main(){vUv=uv;vEnergy=energy;vShade=shade;vec4 view=modelViewMatrix*instanceMatrix*vec4(position,1.);vFacing=abs((mat3(viewMatrix)*mat3(instanceMatrix)*normal).z);gl_Position=projectionMatrix*view;}`;
export const panelFragment=`precision highp float;varying vec2 vUv;varying float vEnergy;varying float vShade;varying float vFacing;
void main(){vec2 q=min(vUv,1.-vUv);float d=min(q.x,q.y),w=max(fwidth(d),.0001);
float edge=1.-smoothstep(w*.2,w*1.55,d);
float inset=exp(-abs(d-.032)/max(w,.001))*0.045;
vec3 surface=vec3(.011,.016,.014)*(0.7+vFacing*.5);
vec3 line=mix(vec3(.40,.48,.44),vec3(.72,.67,.52),vShade*.3);
vec3 c=surface+line*(edge*(.84+vEnergy*1.45)+inset)+vec3(.10,.16,.11)*vEnergy*(1.-smoothstep(0.,.22,d));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
export const faceVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const faceFragment=`precision highp float;uniform sampler2D artwork;uniform float reveal;uniform float charge;varying vec2 vUv;
void main(){vec4 c=texture2D(artwork,vUv);
// Protect the face interior, not the white pockets between the ears and jaw.
// The rounded lower region stays inside the jaw while retaining the eye whites above.
vec2 lowerFace=(vUv-vec2(.5,.30))/vec2(.19,.23);
bool protectedFace=(abs(vUv.x-.5)<.21&&vUv.y>.27&&vUv.y<.66)||dot(lowerFace,lowerFace)<1.;
// Remove partial white matte coverage too, not only nearly pure white pixels.
// RGB is linear here because the source texture is tagged sRGB.
float whiteness=min(c.r,min(c.g,c.b));float alpha=protectedFace?1.:1.-smoothstep(.43,.80,whiteness);
if(alpha<.01)discard;
vec3 clean=max(vec3(0.),(c.rgb-vec3(1.-alpha))/max(alpha,.01));
vec2 jewel=(vUv-vec2(.5,.607))/vec2(.026,.038);
float glimmer=exp(-dot(jewel,jewel)*1.8)*charge;
gl_FragColor=vec4(clean+vec3(.55,.42,.20)*glimmer,alpha*reveal);
#include <colorspace_fragment>
}`;
