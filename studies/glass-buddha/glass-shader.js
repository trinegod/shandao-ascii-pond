import {headMaskGLSL} from './head-mask.js';
export const reliefVertex=`varying vec2 artworkUV;varying vec4 clipPosition;varying vec3 surfaceNormal;varying float relief;
void main(){artworkUV=uv;surfaceNormal=normalize(normalMatrix*normal);relief=position.z;clipPosition=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clipPosition;}`;
export const reliefFragment=`
varying vec2 artworkUV;varying vec4 clipPosition;varying vec3 surfaceNormal;varying float relief;
uniform sampler2D artwork,environment;uniform vec2 resolution,gaze;uniform float energy,reveal;
${headMaskGLSL}
void main(){
 vec4 art=samplePortrait(artworkUV);if(art.a<.015)discard;
 vec2 pixel=vec2(1./1086.,1./1448.)*2.;
 vec4 left=samplePortrait(artworkUV-vec2(pixel.x,0.)),right=samplePortrait(artworkUV+vec2(pixel.x,0.));
 vec4 low=samplePortrait(artworkUV-vec2(0.,pixel.y)),high=samplePortrait(artworkUV+vec2(0.,pixel.y));
 vec3 lum=vec3(.2126,.7152,.0722);float tone=dot(art.rgb,lum);
 float fringe=step(art.g*1.20,art.r)*step(art.b*1.14,art.r)*(1.-smoothstep(.80,.995,art.a));vec3 stone=mix(art.rgb,vec3(tone),fringe)*vec3(.97,.98,1.);
 vec2 detail=vec2(dot(left.rgb-right.rgb,lum),dot(low.rgb-high.rgb,lum));
 vec3 n=normalize(surfaceNormal+vec3(detail*.30,0.));
 vec2 screenUV=clipPosition.xy/clipPosition.w*.5+.5,aspect=min(resolution.x,resolution.y)/resolution;
 vec2 bend=(n.xy*.070+gaze*.008)*(1.+relief*.9)*aspect;
 vec2 refractUV=clamp(screenUV-bend,vec2(.002),vec2(.998));
 vec3 transmitted=vec3(texture2D(environment,refractUV-bend*.035).r,texture2D(environment,refractUV).g,texture2D(environment,refractUV+bend*.035).b)*vec3(.91,.94,.99);
 vec3 reflected=texture2D(environment,clamp(screenUV+n.xy*.13*aspect+gaze*.018*aspect,vec2(.002),vec2(.998))).rgb;
 float fresnel=.035+.60*pow(1.-abs(n.z),3.);
 float darkFeature=1.-smoothstep(.025,.14,tone);
 vec3 color=stone*.48+transmitted*.72+reflected*(.12+fresnel*.65);
 color=mix(color,stone*.82,darkFeature*.72);
 vec3 key=normalize(vec3(-.55+gaze.x*.6,.72+gaze.y*.5,1.));vec3 fill=normalize(vec3(.8,-.2,1.));
 float shine=pow(max(0.,dot(n,normalize(key+vec3(0,0,1)))),64.);
 float other=pow(max(0.,dot(n,normalize(fill+vec3(0,0,1)))),100.);
 float sourceGlow=dot(reflected+transmitted,lum);
 color+=(vec3(.72,.76,.82)*shine*.17+vec3(.65,.47,.31)*other*.12)*(1.+min(1.,sourceGlow*3.)+energy*.5);
 float edge=1.-min(min(left.a,right.a),min(low.a,high.a));
 color+=vec3(.32,.38,.43)*edge*(.07+min(.45,sourceGlow));
 color=1.-exp(-max(color,vec3(0.))*1.15);
 gl_FragColor=vec4(color,smoothstep(.015,.995,art.a)*reveal);
 #include <colorspace_fragment>
}`;
export const displayFragment=`varying vec2 screenUV;uniform sampler2D environment;void main(){gl_FragColor=texture2D(environment,screenUV);#include <colorspace_fragment>}`.replace(';#include',';\n#include');
