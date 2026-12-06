import {MAX_PULSES} from './pulse-field.js';
export const panelVertex=`attribute float energy;attribute float shade;attribute float brand;attribute float brandHorizontal;varying vec2 vUv;varying float vEnergy;varying float vShade;varying float vFacing;varying float vBrand;varying float vHorizontal;
void main(){vUv=uv;vEnergy=energy;vShade=shade;vBrand=brand;vHorizontal=brandHorizontal;vec4 view=modelViewMatrix*instanceMatrix*vec4(position,1.);vFacing=abs((mat3(viewMatrix)*mat3(instanceMatrix)*normal).z);gl_Position=projectionMatrix*view;}`;
export const panelFragment=`precision highp float;uniform sampler2D brandMask;uniform float clock;varying vec2 vUv;varying float vEnergy;varying float vShade;varying float vFacing;varying float vBrand;varying float vHorizontal;
void main(){vec2 q=min(vUv,1.-vUv);float d=min(q.x,q.y),w=max(fwidth(d),.0001);
float edge=1.-smoothstep(w*.2,w*1.55,d);
float inset=exp(-abs(d-.032)/max(w,.001))*0.045;
vec3 surface=vec3(.011,.016,.014)*(0.7+vFacing*.5);
vec3 line=mix(vec3(.40,.48,.44),vec3(.72,.67,.52),vShade*.3);
vec3 c=surface+line*(edge*(.84+vEnergy*1.45)+inset)+vec3(.10,.16,.11)*vEnergy*(1.-smoothstep(0.,.22,d));
if(vBrand>.5){
 vec2 markUv=vUv;
 // Fix the visible back side before orienting its print. Horizontal faces
 // retain V5's vertical correction; upright sides need a horizontal mirror.
 if(!gl_FrontFacing){if(vHorizontal>.5)markUv.y=1.-markUv.y;else markUv.x=1.-markUv.x;}
 // Inverse UV rotation displays the horizontal glyph 90 degrees CCW.
 if(vHorizontal>.5)markUv=vec2(markUv.y,1.-markUv.x);
 if(all(greaterThanEqual(markUv,vec2(0.)))&&all(lessThanEqual(markUv,vec2(1.)))){
  float slot=vBrand-1.;
  vec2 tile=vec2(mod(slot,4.),1.-floor(slot/4.));
  float ink=texture2D(brandMask,(markUv+tile)/vec2(4.,2.)).a;
  float gleam=exp(-pow((markUv.x-(fract(clock/5.6)*1.5-.25))/.13,2.));
  c=mix(c,vec3(.43,.46,.42)+vec3(.20,.19,.16)*gleam+vec3(.18,.16,.10)*vEnergy,ink);
 }
}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
export const faceVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const faceFragment=`precision highp float;uniform sampler2D artwork;uniform float reveal;uniform float charge;uniform vec2 pulseBands[${MAX_PULSES}];varying vec2 vUv;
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
float luminance=dot(clean,vec3(.2126,.7152,.0722));
clean=mix(vec3(luminance),clean,1.10)*1.035;
float gold=smoothstep(.005,.065,c.r-c.g)*smoothstep(.015,.08,c.g-c.b);
clean+=vec3(.055,.030,.004)*gold;
// Authored light sweeps over the illustration; not simulated mesh refraction.
float remainingSweep=1.,remainingBounce=1.;
for(int i=0;i<${MAX_PULSES};i++){
 float level=pulseBands[i].y;
 if(level>0.){
  float phase=pulseBands[i].x;
  float sweep=exp(-pow((vUv.x+.30*vUv.y-(.08+phase*1.18))/.045,2.));
  float bounce=exp(-pow((vUv.x-.4*vUv.y-(.90-phase*.92))/.075,2.));
  remainingSweep*=1.-sweep*level;remainingBounce*=1.-bounce*level;
 }
}
float surface=smoothstep(.015,.12,luminance);
clean+=vec3(.12,.09,.035)*((1.-remainingSweep)+(1.-remainingBounce)*.45)*surface;
vec2 jewel=(vUv-vec2(.5,.607))/vec2(.026,.038);
float glimmer=exp(-dot(jewel,jewel)*1.8)*(.025+charge*.85);
float rim=exp(-pow((length(jewel)-.94)/.12,2.))*(.035+charge*.10);
gl_FragColor=vec4(clean+vec3(.55,.42,.20)*glimmer+vec3(.30,.20,.055)*rim,alpha*reveal);
#include <colorspace_fragment>
}`;
export const coreGlowVertex=`varying vec3 localPosition;void main(){localPosition=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const coreGlowFragment=`precision highp float;uniform float charge;varying vec3 localPosition;
void main(){vec3 d=max(vec3(.75)-abs(localPosition),vec3(0.));float edge=min(max(d.x,d.y),min(max(d.x,d.z),max(d.y,d.z)));
float halo=exp(-edge*65.)*charge*.38;if(halo<.003)discard;
gl_FragColor=vec4(.70,.55,.29,halo);
#include <colorspace_fragment>
}`;
