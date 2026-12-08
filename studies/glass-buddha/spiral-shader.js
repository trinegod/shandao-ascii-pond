import {RING_COUNT,FIRST_RING,RADIUS,DECAY,MAX_WAVES} from './model.js';
export const vertex=`varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,1.,1.);}`;
export const fragment=`
varying vec2 screenUV;
uniform vec4 olderRings[28];uniform float energy;uniform vec2 resolution;uniform vec2 portalOrigin;uniform float travel;uniform float turn;uniform float clock;uniform vec2 gaze;uniform vec2 waves[${MAX_WAVES}];uniform float still;uniform vec4 rings[${RING_COUNT}];

const float TAU=6.28318530718;
mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float primitiveEdge(float x,float width){return width*sign(x)*(1.-exp(-abs(x)/width));}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
 float side=min(resolution.x,resolution.y);
 vec2 p=(screenUV-portalOrigin)*resolution/side;
 float pixel=1./side;
 // Near-black plum depth; a restrained cool atmosphere separates the filaments.
 vec3 color=vec3(.006,.005,.011)+vec3(.009,.012,.016)*exp(-length(p)*1.7);
 float origin=length(p);
 color+=vec3(.05,.022,.014)*exp(-origin*19.);
 // Alpha carries the coverage of approaching filaments in front of the portrait.
 // RGB remains the original opaque environment used for glass sampling.
 float foreground=0.;
 for(int i=0;i<${RING_COUNT};i++){
  float depth=float(i+${FIRST_RING})-travel;
  float radius=rings[i].z;
  vec2 q=rotate(rings[i].w)*(p-rings[i].xy);
  q.y*=1.09;
  float radial=length(q),d=radial-radius,theta=atan(q.y,q.x);
  float visible=smoothstep(-4.,-2.7,depth)*(1.-smoothstep(19.,23.,depth));
  if(visible<.001||abs(d)>radius*.20+pixel*8.)continue;
  vec2 oldQ=rotate(olderRings[i].w)*(p-olderRings[i].xy);oldQ.y*=1.09;
  float oldD=length(oldQ)-olderRings[i].z,halfTravel=max(pixel*.02,abs(d-oldD)*.5),midD=(d+oldD)*.5;
  float width=max(pixel*.85,radius*.0018);
  float edge=max(0.,(primitiveEdge(midD+halfTravel,width)-primitiveEdge(midD-halfTravel,width))/(2.*halfTravel));
  float detailAA=1.-smoothstep(pixel*.8,pixel*4.,halfTravel);
  float halo=exp(-abs(d)/max(pixel*2.,radius*.024));
  float surface=exp(-pow(d/max(pixel*2.,radius*.067),2.));
  float nearer=1.-smoothstep(15.,23.,depth);
  float coverage=min(.8,(edge*.85+halo*.12+surface*.04)*visible*nearer);
  foreground=1.-(1.-foreground)*(1.-coverage);
  float facing=.35+.65*pow(.5+.5*cos(theta-.9+depth*.18),2.);
  float waveLight=0.;
  for(int j=0;j<${MAX_WAVES};j++){
   if(waves[j].y<=0.)continue;
   float front=19.-waves[j].x*8.;
   float light=waves[j].y*exp(-pow((depth-front)/1.8,2.));
   waveLight=1.-(1.-waveLight)*(1.-light);
  }
  vec3 copper=mix(vec3(.68,.38,.24),vec3(.49,.37,.43),.25+.22*sin(depth*.6));
  vec3 pearl=vec3(.77,.65,.52);
  color+=mix(copper,pearl,waveLight*.55)*(edge*(.78+facing*.72)+halo*.17)*(1.+waveLight*.65)*visible;
  // Closely spaced engraved threads follow each ring rather than screen noise.
  float spacing=max(pixel*2.1,radius*.009);
  float threadCoord=d/spacing;
  float thread=1.-smoothstep(.08,.22+min(.22,fwidth(threadCoord)),abs(fract(threadCoord)-.5));
  float ribs=.5+.5*sin(theta*420.+depth*9.);
  float ribAA=1.-smoothstep(.4,1.8,fwidth(theta*420.));
  ribs=mix(.5,pow(ribs,5.),ribAA);
  float grain=.77+.23*hash(floor(vec2(theta*240.,d/spacing*4.)));
  vec3 fringe=mix(vec3(.20,.13,.27),vec3(.11,.31,.29),smoothstep(-.02,.055,d/radius));
  color+=fringe*surface*(thread*.21+ribs*.13)*mix(.86,grain,detailAA)*mix(.18,1.,detailAA)*visible*(.55+facing*.45+waveLight*.55);
  // Two quiet separated spectral edges, with enough space to read as depth.
  float cool=exp(-abs(d-radius*.045)/max(pixel,radius*.008));
  float violet=exp(-abs(d+radius*.035)/max(pixel,radius*.006));
  color+=(vec3(.08,.25,.24)*cool+vec3(.21,.10,.26)*violet)*.27*visible;
 }
 float vignette=1.-.22*smoothstep(.2,1.45,length(p));
 color*=vignette;
 // Fixed grain avoids temporal sparkle or flashing; original reference is not embedded.
 color+=(hash(floor(screenUV*resolution))-.5)*.002;
 color=max(vec3(0.),color);
 color=1.-exp(-color*1.3);
 color=pow(color,vec3(.88));
 vec3 linearColor=mix(color/12.92,pow((color+.055)/1.055,vec3(2.4)),step(vec3(.04045),color));
 gl_FragColor=vec4(linearColor,foreground);
 #include <colorspace_fragment>
}`;
