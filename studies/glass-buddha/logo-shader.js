export const logoVertex=`
varying vec2 markUV;varying vec4 clipPosition;varying vec3 surfaceNormal;
void main(){markUV=uv;surfaceNormal=normalize(normalMatrix*normal);clipPosition=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clipPosition;}`;
export const logoFragment=`
varying vec2 markUV;varying vec4 clipPosition;varying vec3 surfaceNormal;
uniform sampler2D artwork,environment;
uniform vec2 resolution,gaze;
uniform float age,energy,cut,slash,still;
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
 if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return vec4(0.);
 vec4 a=texture2D(artwork,uv);
 // Remove saturated extraction fringe only; retain the stone's copper/teal rim.
 float extreme=step(a.g*2.7+.06,a.r)*step(a.b*2.0+.04,a.r);
 a.rgb=mix(a.rgb,vec3(dot(a.rgb,vec3(.2126,.7152,.0722))),extreme);
 return a;
}
void main(){
 vec4 art=ink(markUV);float alpha=smoothstep(.12,.92,art.a);if(alpha<.01)discard;
 vec2 texel=vec2(1./2171.,1./724.)*2.5;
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
 float lineY=.425+(markUV.x-.5)*.025;
 if(slash>=0.){
  float tip=-.12+slash*1.24;
  float hit=exp(-pow((markUV.x-tip)/.085,2.));
  float across=exp(-pow((markUV.y-lineY)/.035,2.));
  color+=vec3(1.,.68,.38)*hit*(.22+across*1.8);
 }
 float seam=exp(-pow((markUV.y-.354)/.004,2.))+exp(-pow((markUV.y-.466)/.004,2.));
 color+=vec3(.28,.16,.09)*min(seam,1.)*cut*(.10+min(energy,1.)*.20);
 color=1.-exp(-max(color,vec3(0.))*1.18);
 gl_FragColor=vec4(color,alpha);
 #include <colorspace_fragment>
}`;
export const swishFragment=`
varying vec2 markUV;uniform float slash,impact,age,energy,still;
void main(){
 vec2 p=markUV*2.-1.;float light=0.;
 if(slash>=0.){
  float tip=mix(-1.,1.,slash);float line=p.y-(-.11+p.x*.075);
  float trail=smoothstep(tip-.7,tip,p.x)*(1.-smoothstep(tip,tip+.07,p.x));
  light=(exp(-pow(line/.012,2.))*.55+exp(-pow(line/.07,2.))*.12)*trail*sin(slash*3.14159);
  light+=exp(-dot(vec2((p.x-tip)*1.8,line*2.),vec2((p.x-tip)*1.8,line*2.))*600.)*.5;
 }
 // Thin pressure traces stay beside the stone rather than forming a panel.
 float rest=still>.5?0.:smoothstep(3.2,4.,age);
 float arc=exp(-pow((abs(p.x)-(.80+.055*sin(p.y*3.)))/.009,2.))*(1.-smoothstep(.15,.65,abs(p.y)));
 light+=arc*rest*(.015+min(energy,1.)*.045)*( .5+.5*sin(age*2.-p.y*4.));
 gl_FragColor=vec4(vec3(.72,.51,.37),min(.7,light));
 #include <colorspace_fragment>
}`;
