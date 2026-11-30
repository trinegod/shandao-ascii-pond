import * as T from './vendor/three.module.js';

// Two crossed ribbons form a depth-tested jet. The source never bypasses the
// glyph renderer; reflection uses the very same meshes and burst clock.
export function createExhaust(car){
  const group=new T.Group();car.body.add(group);
  const uniforms={age:{value:100},strength:{value:0}};
  const geometry=new T.PlaneGeometry(1,1,1,28);
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
    vertexShader:`varying vec2 q;uniform float age;uniform float strength;
      void main(){q=uv;float along=uv.y;
      float length=.28+strength*1.02;
      float breadth=.105+sin(along*3.14159)*.15*strength;
      float curl=sin(along*14.-age*24.)*.028*along*strength;
      vec3 p=vec3((uv.x-.5)*breadth*2.+curl,sin(along*8.-age*13.)*.018*along,along*length);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`precision highp float;varying vec2 q;uniform float age;uniform float strength;
      void main(){float along=q.y,x=abs(q.x-.5)*2.;
      float taper=pow(1.-along,.48)*( .82+.12*sin(along*24.-age*34.)+.06*sin(along*43.+age*19.));
      float body=1.-smoothstep(taper*.58,taper,x);
      float tongue=.78+.22*sin(along*19.-age*30.+q.x*7.);
      float core=exp(-x*x*15.)*(1.-smoothstep(.18,.68,along));
      vec3 fire=mix(vec3(1.,.13,.014),vec3(1.,.62,.12),core);
      fire=mix(fire,vec3(.38,.66,1.),exp(-along*20.)*.85);
      float diamonds=pow(.5+.5*cos(along*31.-age*8.),6.)*exp(-along*3.)*exp(-x*x*22.);
      float filament=exp(-pow((x-.25*sin(along*15.-age*20.))/.16,2.))*(1.-along);
      fire+=vec3(.48,.60,.72)*diamonds*.42+vec3(.50,.34,.10)*filament*.20;
      fire+=vec3(.55,.62,.62)*core*.45;
      float alpha=body*tongue*(1.-smoothstep(.62,1.,along))*strength;
      if(alpha<.025)discard;gl_FragColor=vec4(fire*1.16,alpha);}`});
  const jets=[];
  for(const side of [-1,1]){
    const jet=new T.Group();jet.position.set(side*.77,.32,2.215);group.add(jet);
    for(const angle of [0,Math.PI/2]){const ribbon=new T.Mesh(geometry,material);ribbon.rotation.z=angle;ribbon.frustumCulled=false;jet.add(ribbon);}
    jets.push(jet);
  }
  // A few coherent smoke curls linger after combustion; they share one draw.
  const smokeGeometry=new T.InstancedBufferGeometry();
  smokeGeometry.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0],3));
  smokeGeometry.setAttribute('puff',new T.InstancedBufferAttribute(new Float32Array([0,1,2,3,4,5,6,7,8,9,10,11]),1));smokeGeometry.instanceCount=12;
  const smokeUniforms={...uniforms};
  const smokeMaterial=new T.ShaderMaterial({uniforms:smokeUniforms,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`attribute float puff;uniform float age;varying vec2 q;varying float opacity;
      void main(){float index=mod(puff,6.),side=puff<6.?-1.:1.;float a=age-index*.085;float life=clamp(a/1.55,0.,1.);q=position.xy*2.;
      float radius=.035+life*.16;vec3 p=position*radius*2.;
      p+=vec3(side*.77+sin(puff*3.1+life*3.)*life*.055,.32+life*.22,2.22+life*.92);
      opacity=step(0.,a)*(1.-smoothstep(.30,1.,life))*.25;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`precision highp float;varying vec2 q;varying float opacity;
      void main(){float r=length(q);float a=(1.-smoothstep(.25,1.,r))*opacity;if(a<.008)discard;
      gl_FragColor=vec4(vec3(.16,.22,.28),a);}`});
  const smoke=new T.Mesh(smokeGeometry,smokeMaterial);smoke.frustumCulled=false;group.add(smoke);
  return {
    update(state){
      const a=state.age,pulse=a>=0&&a<.95?Math.min(1,a/.045)*Math.pow(Math.max(0,1-a/.95),.55):0;
      uniforms.age.value=a;uniforms.strength.value=pulse;
      jets.forEach(jet=>jet.visible=pulse>.005);
      smoke.visible=a>=0&&a<2.;
      return pulse;
    },
    dispose(){group.removeFromParent();geometry.dispose();material.dispose();smokeGeometry.dispose();smokeMaterial.dispose();}
  };
}
