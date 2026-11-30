import * as T from './vendor/three.module.js';

// World-space impacts: expanding rings, a brief crown, and droplets all use
// the same birth time. The asphalt and impacts share integrated road travel.
export const pavementGLSL=`
vec3 pavementImpact(vec2 ground){
  vec2 cell=floor(ground),local=fract(ground);vec3 result=vec3(0.);
  for(int ix=-1;ix<=1;ix++)for(int iz=-1;iz<=1;iz++){
    vec2 offset=vec2(float(ix),float(iz)),id=cell+offset;
    float seed=hashRoad(id+39.7),cycle=floor(time*.90+seed),age=fract(time*.90+seed);
    vec2 center=.18+.64*vec2(hashRoad(id+cycle+3.1),hashRoad(id-cycle+8.7));
    vec2 q=(local-offset-center)*vec2(1.,.88)/.88;float r=length(q);float radius=.48*(1.-exp(-age*5.));
    float enabledImpact=step(.66,hashRoad(id+cycle*.73));
    float wave=exp(-pow((r-radius)/.055,2.))*smoothstep(.035,.10,age)*pow(1.-age,.75);
    float second=exp(-pow((r-.40*(1.-exp(-max(0.,age-.13)*5.)))/.045,2.))*smoothstep(.13,.24,age)*pow(1.-age,1.1);
    float crown=exp(-pow((r-.045-age*.24)/.040,2.))*exp(-age*14.);
    result.x+=enabledImpact*(wave+second*.45);
    result.y+=enabledImpact*crown;
    result.z+=enabledImpact*wave*sin(atan(q.y,q.x)*7.)*(1.-age);
  }
  return result;
}
`;

// Actual raised splash geometry, rendered with depth before the glyph pass.
// One instanced draw; no screen-space dots floating over the car or sky.
export function createPavementSplashes(world,uniforms){
  const count=6*26,positions=new Float32Array(count*2);
  for(let i=0;i<count;i++){positions[i*2]=i%6-3;positions[i*2+1]=Math.floor(i/6);}
  const geometry=new T.InstancedBufferGeometry();
  // Five narrow droplet blades make a physical splash crown.
  const verts=[];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2,x=Math.cos(a),z=Math.sin(a);verts.push(x*.75,0,z*.75,x*.86+.08,1,z*.86,x*.86-.08,1,z*.86);}
  geometry.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  geometry.setAttribute('impactCell',new T.InstancedBufferAttribute(positions,2));geometry.instanceCount=count;
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,
    vertexShader:`attribute vec2 impactCell;uniform float time;uniform float travel;uniform float carX;varying float light;varying vec3 P;
    float hashRoad(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    void main(){
      vec2 id=vec2(impactCell.x,floor((12.-travel)*.38)-impactCell.y);
      float seed=hashRoad(id+39.7),cycle=floor(time*.90+seed),age=fract(time*.90+seed);
      vec2 center=.18+.64*vec2(hashRoad(id+cycle+3.1),hashRoad(id-cycle+8.7));
      float enabledImpact=step(.66,hashRoad(id+cycle*.73));
      float lift=sin(min(1.,age/.45)*3.14159265)*.32*(.75+seed)*.88;
      float spread=(.07+age*.38)*.88;
      P=vec3((id.x+center.x+position.x*spread)/.55,.018+position.y*lift,(id.y+center.y+position.z*spread/.88)/.38+travel);
      light=step(abs((id.x+center.x)/.55),4.5)*enabledImpact*(1.-smoothstep(.25,.45,age))*smoothstep(0.,.025,age);
      light*=1.-exp(-pow((P.x-carX)/1.35,6.)-pow((P.z-.2)/2.5,6.));
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
    fragmentShader:`precision highp float;uniform float flash;uniform float carX;varying float light;varying vec3 P;
      void main(){if(light<.02)discard;float lamps=exp(-pow((abs(P.x-carX)-.75)/.55,2.))*exp(-max(0.,P.z-1.8)*.18)*step(1.8,P.z);
      vec3 c=mix(vec3(.38,.55,.72),vec3(.70,.12,.055),lamps*.65)*(1.+flash*.9);
      gl_FragColor=vec4(c,light*.90);}`});
  const mesh=new T.Mesh(geometry,material);mesh.frustumCulled=false;world.add(mesh);return mesh;
}
