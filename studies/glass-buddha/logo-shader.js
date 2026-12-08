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
// Dielectric Cook–Torrance response: GGX distribution, Schlick Fresnel and
// Smith visibility. The source is shaded artwork, so this is relighting,
// not recovered albedo or a ray-traced stone volume.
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
vec4 ink(vec2 uv){
 float clock=still>.5?8.:age;
 float separation=slipAt(clock);
 // Keep the upper half fixed; only move the lower fragment after the pass.
 if(uv.y<cutLine(uv.x)){
  uv-=vec2(.016,-.012)*separation;
  if(uv.y>cutLine(uv.x))return vec4(0.);
 }
 if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return vec4(0.);
 vec4 a=texture2D(artwork,uv);
 float burned=cutAt(clock,uv.x);
 float distance=abs(uv.y-cutLine(uv.x));
 float kerf=.0045*burned;
 if(burned>0.)a.a*=smoothstep(kerf-.0015,kerf+.0015,distance);
 // Remove saturated extraction fringe only; retain the stone's copper/teal rim.
 float extreme=step(a.g*2.7+.06,a.r)*step(a.b*2.0+.04,a.r);
 a.rgb=mix(a.rgb,vec3(dot(a.rgb,vec3(.2126,.7152,.0722))),extreme);
 return a;
}
void main(){
 vec4 art=ink(markUV);float alpha=smoothstep(.12,.92,art.a);if(alpha<.01)discard;
 vec2 texel=vec2(1./2172.,1./724.)*2.5;
 vec4 l=ink(markUV-vec2(texel.x,0)),r=ink(markUV+vec2(texel.x,0)),b=ink(markUV-vec2(0,texel.y)),t=ink(markUV+vec2(0,texel.y));
 vec3 lum=vec3(.2126,.7152,.0722);
 vec2 grain=vec2(dot(l.rgb-r.rgb,lum),dot(b.rgb-t.rgb,lum));
 vec2 contour=vec2(l.a-r.a,b.a-t.a);
 vec3 normal=normalize(surfaceNormal+vec3(grain*1.5+contour*.7,0));
 vec2 screenUV=clipPosition.xy/clipPosition.w*.5+.5;
 vec2 aspect=min(resolution.x,resolution.y)/resolution;
 vec3 reflection=texture2D(environment,clamp(screenUV+(normal.xy*.09+gaze*.012)*aspect,vec2(.002),vec2(.998))).rgb;
 float edge=1.-min(min(l.a,r.a),min(b.a,t.a));
 float bevel=smoothstep(.07,.32,dot(art.rgb,lum));
 float roughness=mix(.72,.35,clamp(bevel*.45+edge*.55,0.,1.));
 vec3 color=art.rgb*.88;
 vec2 reach=vec2(.19,.21)*aspect;
 vec3 northwest=texture2D(environment,clamp(screenUV+reach*vec2(-1.,1.),vec2(.002),vec2(.998))).rgb;
 vec3 northeast=texture2D(environment,clamp(screenUV+reach,vec2(.002),vec2(.998))).rgb;
 vec3 below=texture2D(environment,clamp(screenUV+reach*vec2(.25,-1.),vec2(.002),vec2(.998))).rgb;
 float gain=3.5+min(energy,1.)*1.4;
 color+=stoneBRDF(normal,normalize(vec3(-.6,.75,1.)),art.rgb,northwest*gain,roughness);
 color+=stoneBRDF(normal,normalize(vec3(.7,.55,1.)),art.rgb,northeast*gain,roughness);
 color+=stoneBRDF(normal,normalize(vec3(.2,-.7,1.)),art.rgb,below*gain,roughness);
 color+=reflection*(.10+edge*.22);
 float passage=still>.5?0.:pow(max(0.,sin(age*.93-markUV.x*2.4)),18.);
 color+=vec3(.32,.24,.19)*passage*(.035+bevel*.09)+reflection*min(energy,1.)*.22;
 float lineY=cutLine(markUV.x);
 float clock=still>.5?8.:age;
 float burned=cutAt(clock,markUV.x);
 float sinceCut=max(0.,clock-(LASER_START+(markUV.x+.06)/1.12*(LASER_END-LASER_START)));
 float heat=burned*exp(-sinceCut*3.2)*(1.-still);
 float seamDistance=abs(markUV.y-lineY);
 // The mark is intact ahead of the contact; a charred, cooling kerf follows it.
 color*=1.-burned*.38*exp(-pow(seamDistance/.019,2.));
 color+=vec3(1.0,.31,.065)*heat*exp(-pow(seamDistance/.022,2.))*.62;
 if(slash>=0.){
  float tip=laserTip(slash);
  float hit=exp(-pow((markUV.x-tip)/.055,2.));
  float across=exp(-pow((markUV.y-lineY)/.04,2.));
  color+=vec3(1.,.76,.44)*hit*(.16+across*2.0);
 }
 color=1.-exp(-max(color,vec3(0.))*1.18);
 gl_FragColor=vec4(color,alpha);
 #include <colorspace_fragment>
}`;
export const swishFragment=`
varying vec2 markUV;uniform sampler2D artwork;uniform float slash,impact,age,energy,still;
${laserGLSL}
void main(){
 // Convert the larger effect plane back into the exact logo UV space.
 vec2 uv=(markUV-.5)*vec2(1.22,1.5)+.5;float light=0.;
 if(slash>=0.){
  float tip=laserTip(slash);float line=uv.y-cutLine(tip);
  float contact=texture2D(artwork,vec2(clamp(tip,0.,1.),cutLine(tip))).a;
  vec2 offset=vec2((uv.x-tip)*3.,line);
  float core=exp(-dot(offset,offset)/.00012);
  float halo=exp(-dot(offset,offset)/.0028);
  // A short machining beam follows the hot contact, never spanning the screen.
  float beam=exp(-pow((line-(uv.x-tip)*.45)/.006,2.))*(1.-smoothstep(.008,.045,abs(uv.x-tip)));
  light=(core*.95+halo*.28+beam*.42)*contact;
 }
 vec2 p=markUV*2.-1.;float rest=still>.5?0.:smoothstep(4.9,5.5,age);
 float arc=exp(-pow((abs(p.x)-(.80+.055*sin(p.y*3.)))/.009,2.))*(1.-smoothstep(.15,.65,abs(p.y)));
 light+=arc*rest*(.015+min(energy,1.)*.045)*(.5+.5*sin(age*2.-p.y*4.));
 gl_FragColor=vec4(vec3(1.,.75,.43),min(.94,light));
 #include <colorspace_fragment>
}`;
export const sparkVertex=`
attribute float particleIndex;
uniform float age,still,pixelRatio;uniform sampler2D artwork;
varying float life,visible;
${laserGLSL}
float hash(float x){return fract(sin(x*127.1+31.7)*43758.5453);}
void main(){
 float i=particleIndex;float born=LASER_START+.045+i/39.*.90;
 float elapsed=age-born;float lifespan=.22+hash(i+2.)*.32;
 float tip=laserTip(laserProgress(born));float y=cutLine(tip);
 float contact=texture2D(artwork,vec2(tip,y)).a;
 visible=step(0.,elapsed)*(1.-step(lifespan,elapsed))*(1.-still)*step(.7,contact);
 life=clamp(elapsed/lifespan,0.,1.);
 float angle=hash(i+6.)*6.28318;float speed=.18+hash(i+9.)*.40;
 vec3 point=vec3((tip-.5)*2.1,y*.7,.04);
 point.xy+=vec2(cos(angle),sin(angle))*speed*max(0.,elapsed);
 point.y-=.40*elapsed*elapsed;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
 gl_PointSize=(1.1+hash(i+4.)*1.4)*(1.-life*.50)*pixelRatio;
}`;
export const sparkFragment=`
varying float life,visible;
void main(){
 if(visible<.5)discard;
 vec2 p=gl_PointCoord-.5;float edge=1.-smoothstep(.26,.5,length(p));
 vec3 color=mix(vec3(1.,.88,.60),vec3(.46,.19,.055),life);
 gl_FragColor=vec4(color,edge*(1.-life)*(1.-life));
 #include <colorspace_fragment>
}`;
