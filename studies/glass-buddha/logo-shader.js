import {laserGLSL} from './laser-model.js';
export const logoVertex=`
varying vec2 markUV;varying vec4 clipPosition;varying vec3 surfaceNormal;
void main(){markUV=uv;surfaceNormal=normalize(normalMatrix*normal);clipPosition=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clipPosition;}`;
export const logoFragment=`
varying vec2 markUV;varying vec4 clipPosition;varying vec3 surfaceNormal;
uniform sampler2D artwork,environment;
uniform vec2 resolution,gaze;
uniform float age,energy,cut,slash,still;
${laserGLSL}
vec3 stoneBRDF(vec3 n,vec3 light,vec3 albedo,vec3 radiance,float roughness){
 vec3 view=vec3(0.,0.,1.),halfway=normalize(view+light);
 float nl=max(dot(n,light),0.),nv=max(dot(n,view),.001),nh=max(dot(n,halfway),0.);
 float a=roughness*roughness,a2=a*a,d=nh*nh*(a2-1.)+1.;
 float distribution=a2/(3.14159265*d*d);
 float k=pow(roughness+1.,2.)/8.;
 float geometry=nv/(nv*(1.-k)+k)*nl/max(nl*(1.-k)+k,.001);
 vec3 fresnel=vec3(.04)+vec3(.96)*pow(1.-max(dot(halfway,view),0.),5.);
 vec3 specular=distribution*geometry*fresnel/max(4.*nv*nl,.001);
 return ((1.-fresnel)*albedo/3.14159265+specular)*radiance*nl;
}
// The source artwork is unchanged. Its white matte is removed before GPU
// mipmaps, so sampled alpha preserves the D counter without a white fringe.
vec4 ink(vec2 uv){
 if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return vec4(0.);
 return texture2D(artwork,uv);
}
vec3 lightAt(vec2 uv){
 return max(vec3(0.),texture2D(environment,clamp(uv,vec2(.002),vec2(.998))).rgb-vec3(.0015));
}
void main(){
 vec4 art=ink(markUV);float alpha=smoothstep(.14,.94,art.a);if(alpha<.01)discard;
 float clock=still>.5?10.:age,lift=1.;
 vec2 texel=vec2(1./1280.,1./426.)*2.8;
 vec4 l=ink(markUV-vec2(texel.x,0.)),r=ink(markUV+vec2(texel.x,0.)),b=ink(markUV-vec2(0.,texel.y)),t=ink(markUV+vec2(0.,texel.y));
 vec3 lum=vec3(.2126,.7152,.0722);
 vec2 grain=vec2(dot(l.rgb-r.rgb,lum),dot(b.rgb-t.rgb,lum));
 vec2 contour=vec2(l.a-r.a,b.a-t.a);
 float edge=1.-min(min(l.a,r.a),min(b.a,t.a));
 // Authored bevel normals resolve the belt as an upper face and dark lower
 // edge. Small luminance derivatives preserve the original irregular rock.
 float upper=exp(-pow((markUV.y-(BAND_TOP-.006))/.016,2.))*lift;
 float lower=exp(-pow((markUV.y-(BAND_BOTTOM-.008))/.019,2.))*lift;
 vec3 normal=normalize(surfaceNormal+vec3(grain*2.8+contour*.90+vec2(0.,upper*.72-lower*.68),0.));
 vec2 screenUV=clipPosition.xy/clipPosition.w*.5+.5;
 vec2 aspect=min(resolution.x,resolution.y)/resolution;
 float bevel=clamp(edge+upper*.8+length(grain)*2.,0.,1.);
 float roughness=mix(.78,.46,bevel);
 vec3 color=art.rgb*.94;
 // The capture is display-referred, not HDR. Explicit artistic exposure makes
 // moving light readable at phone size; it is not a recovered physical probe.
 vec2 bend=(normal.xy*.14+gaze*.018)*aspect;
 vec3 reflection=lightAt(screenUV+bend);
 vec3 wide=(lightAt(screenUV+bend+vec2(.045,0.)*aspect)+lightAt(screenUV+bend-vec2(.045,0.)*aspect))*.5;
 vec3 northwest=lightAt(screenUV+vec2(-.19,.23)*aspect);
 vec3 northeast=lightAt(screenUV+vec2(.19,.23)*aspect);
 vec3 below=lightAt(screenUV+vec2(.02,-.13)*aspect);
 float gain=17.+min(energy,1.)*5.;
 color+=stoneBRDF(normal,normalize(vec3(-.6,.75,1.)),art.rgb,northwest*gain,roughness);
 color+=stoneBRDF(normal,normalize(vec3(.7,.55,1.)),art.rgb,northeast*gain,roughness);
 color+=stoneBRDF(normal,normalize(vec3(.2,-.7,1.)),art.rgb,below*gain,roughness);
 // Broad, rough reflections reveal the moving copper/teal illumination without
 // replacing pores with a smooth metallic highlight or transparent stone.
 vec3 tint=mix(vec3(.67,.63,.61),clamp(art.rgb*2.7,vec3(.35),vec3(1.)),.32);
 color+=(reflection*.68+wide*.42)*tint*(.55+bevel*.25);
 color+=(northwest+northeast)*art.rgb*.80;
 // Deep undersides stay darker; reflected light remains on the exposed face.
 float cavity=(1.-smoothstep(.012,.065,dot(art.rgb,lum)));
 color=mix(color,art.rgb*.95,cavity*.68);
 for(int i=0;i<2;i++){
  float track=float(i),lineY=cutLine(track),burned=cutAt(clock,markUV.x,track);
  float fraction=mix(markUV.x,1.-markUV.x,track);
  float sinceCut=max(0.,clock-(LASER_START+(fraction+.055)/1.11*(LASER_END-LASER_START)));
  float heat=burned*exp(-sinceCut*4.0)*(1.-still);
  float distance=abs(markUV.y-lineY);
  color+=vec3(1.,.32,.07)*heat*exp(-pow(distance/.014,2.))*.32;
  if(slash>=0.){
   float tip=laserTip(slash,track);
   float hit=exp(-pow((markUV.x-tip)/.035,2.));
   color+=vec3(1.,.74,.43)*hit*exp(-pow(distance/.027,2.))*1.6;
  }
 }
 // Soft ceiling only above display white: preserve source contrast and cracks.
 float peak=max(color.r,max(color.g,color.b));color/=1.+max(0.,peak-.80)*.65;
 gl_FragColor=vec4(max(color,vec3(0.)),alpha);
 #include <colorspace_fragment>
}`;
export const swishFragment=`
varying vec2 markUV;uniform sampler2D artwork;uniform float slash,impact,age,energy,still;
${laserGLSL}
void main(){
 vec2 uv=(markUV-.5)*vec2(1.22,1.5)+.5;float light=0.;
 for(int i=0;i<2;i++){
  if(slash<0.)continue;
  float track=float(i),tip=laserTip(slash,track),y=cutLine(track),line=uv.y-y;
  float inside=step(0.,tip)*step(tip,1.);
  float contact=texture2D(artwork,vec2(clamp(tip,0.,1.),y)).a*inside;
  vec2 offset=vec2((uv.x-tip)*3.,line);
  float core=exp(-dot(offset,offset)/.00032);
  float halo=exp(-dot(offset,offset)/.0010);
  // Two compact machining tips, not one thick ribbon masking both boundaries.
  float beam=exp(-pow((line-(uv.x-tip)*mix(.7,-.7,track))/.006,2.))*(1.-smoothstep(.006,.034,abs(uv.x-tip)));
  light+=(core+halo*.20+beam*.45)*contact;
 }
 gl_FragColor=vec4(vec3(1.,.83,.59),min(.99,light));
 #include <colorspace_fragment>
}`;
export const sparkVertex=`
attribute float particleIndex;
uniform float age,still,pixelRatio;uniform sampler2D artwork;
varying float life,visible;
${laserGLSL}
float hash(float x){return fract(sin(x*127.1+31.7)*43758.5453);}
void main(){
 float i=particleIndex,track=mod(i,2.),slot=floor(i/2.);
 float born=LASER_START+.10+slot/39.*(LASER_END-LASER_START-.20);
 float elapsed=age-born,lifespan=.22+hash(i+2.)*.31;
 float tip=laserTip(laserProgress(born),track),y=cutLine(track);
 float contact=texture2D(artwork,vec2(tip,y)).a;
 visible=step(0.,elapsed)*(1.-step(lifespan,elapsed))*(1.-still)*step(.7,contact);
 life=clamp(elapsed/lifespan,0.,1.);
 float angle=hash(i+6.)*6.28318,speed=.18+hash(i+9.)*.38;
 vec3 point=vec3((tip-.5)*2.1,y*.7,.04);
 point.xy+=vec2(cos(angle),sin(angle))*speed*max(0.,elapsed);point.y-=.35*elapsed*elapsed;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
 gl_PointSize=(1.4+hash(i+4.)*1.5)*(1.-life*.4)*pixelRatio;
}`;
export const sparkFragment=`
varying float life,visible;
void main(){if(visible<.5)discard;vec2 p=gl_PointCoord-.5;float edge=1.-smoothstep(.26,.5,length(p));
vec3 color=mix(vec3(1.,.88,.60),vec3(.46,.19,.055),life);gl_FragColor=vec4(color,edge*(1.-life)*(1.-life));
#include <colorspace_fragment>
}`;
