import * as T from './vendor/three.module.js';
import {moonTexture,atlas} from './forms.js';
import {createCar} from './car.js';
import {createWeather} from './weather.js';
import {atmosphereFragment} from './atmosphere.js';
import {createScenery} from './scenery.js';
import {createTapGesture} from './tap-gesture.js';
import {pavementGLSL,createPavementSplashes} from './pavement.js';
import {createLogoElectric} from './logo-electric.js';
import {createMoonGuard} from './moon-guard.js';
import {createWaterResponse,wakeGLSL} from './water-response.js';
import {createSurfaceDetail} from './surface-detail.js';
import {createDriveResponse} from './drive-response.js';
import {createExhaust} from './exhaust.js';

const canvas=document.querySelector('#scene'),fallback=document.querySelector('#fallback');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const still=()=>motion.matches||new URLSearchParams(location.search).get('motion')==='still';
const disposables=new Set(),listeners=[];
let renderer,raf=0,disposed=false,failed=false,time=0,frames=0,last=0,lastPaint=0,steering=0,wanted=0;
const keep=o=>(disposables.add(o),o);
function listen(target,type,fn){target.addEventListener(type,fn);listeners.push(()=>target.removeEventListener(type,fn));}
function fail(error){if(disposed)return;failed=true;cancelAnimationFrame(raf);canvas.hidden=true;fallback.hidden=false;document.body.dataset.state='fallback';console.error(error);}

const vertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const postFragment=`precision highp float;
uniform sampler2D fieldMap;uniform sampler2D glyphMap;
uniform vec2 size;uniform vec2 grid;uniform vec3 moon;
uniform float glyphCount;uniform float reveal;varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  float lunar=1.-step(moon.z+2.,length(vUv*size-moon.xy));
  vec2 baseCenter=(floor(vUv*grid)+.5)/grid;
  float tag=texture2D(fieldMap,baseCenter).a;
  float city=step(.75,tag),car=step(.25,tag)*(1.-city);
  for(int x=-1;x<=1;x+=2)for(int y=-1;y<=1;y+=2){
    float sampleTag=texture2D(fieldMap,baseCenter+vec2(float(x),float(y))*.38/grid).a;
    city=max(city,step(.75,sampleTag));car=max(car,step(.25,sampleTag)*(1.-step(.75,sampleTag)));
  }
  float refinement=max(max(lunar,city)*.65,car*.40);
  vec2 activeGrid=floor(grid*(1.+refinement));
  vec2 cell=floor(vUv*activeGrid),uv=(cell+.5)/activeGrid;
  vec3 col=texture2D(fieldMap,uv).rgb;
  float l=dot(col,vec3(.2126,.7152,.0722));
  float maxLight=max(col.r,max(col.g,col.b));
  float density=clamp(pow(l,.54)*.88+.018+(hash(cell)-.5)*.035,0.,.999);
  float index=floor(density*glyphCount);if(maxLight<.011)index=0.;
  vec2 local=fract(vUv*activeGrid);
  vec2 at=vec2((index+local.x)/glyphCount,local.y);
  vec2 pad=vec2(.5/(glyphCount*24.),.5/36.);
  at=clamp(at,vec2(index/glyphCount,0.)+pad,vec2((index+1.)/glyphCount,1.)-pad);
  float ink=texture2D(glyphMap,at).a;
  // The source scene never appears beneath the text. Only low-energy light bloom is smooth.
  vec3 glow=vec3(0.);
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
    vec3 s=texture2D(fieldMap,vUv+vec2(float(x)*13.,float(y)*10.)/size).rgb;
    glow+=vec3(1.,.025,.008)*max(0.,s.r-s.b*2.-.15)*.005;
  }
  float mr=length((vUv*size-moon.xy)/moon.z);
  glow+=vec3(.26,.40,.65)*exp(-pow(max(0.,mr-.7)*1.7,1.3))*.0135;
  float enter=smoothstep(0.,1.,reveal*1.45-hash(cell)*.24);
  vec3 glyphColor=pow(max(col,vec3(0.)),vec3(.74))*1.54;
  // Lift existing shadow/midtone ink without raising the black floor or peaks.
  float value=max(glyphColor.r,max(glyphColor.g,glyphColor.b));
  float lift=1.+.14*smoothstep(.012,.075,value)*(1.-smoothstep(.38,.85,value));
  vec3 final=vec3(.001,.0018,.0035)+glow*reveal+glyphColor*lift*ink*enter;
  gl_FragColor=vec4(final,1.);
}`;

const roadVertex=`varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const roadFragment=`precision highp float;varying vec3 P;uniform float time;uniform float travel;uniform float carX;uniform float flash;uniform float strikeX;uniform float exhaustLight;uniform float exhaustX;uniform sampler2D reflectionMap;uniform mat4 reflectionMatrix;uniform vec4 wakes[20];uniform int wakeCount;
float hashRoad(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
${pavementGLSL}
${wakeGLSL}
void main(){
  float z=P.z-travel;float ax=abs(P.x);
  float grain=.5+.5*sin(P.x*122.+sin(z*1.7)*1.2)*sin(z*33.);
  float streak=pow(.5+.5*sin(P.x*11.+sin(z*.13)*.38),5.);
  float puddle=smoothstep(.30,.85,sin(P.x*2.1+sin(z*.17))*sin(z*.09));
  vec2 gritCell=floor(vec2(P.x*39.,z*27.));float grit=hashRoad(gritCell);
  float aggregate=smoothstep(.50,.92,grit)*(1.-smoothstep(.28,.49,length(fract(vec2(P.x*39.,z*27.))-.5)));
  float fissure=pow(1.-abs(sin(P.x*3.8+sin(z*.19)*1.9)),22.)*.3;
  vec3 c=vec3(.020,.030,.044)*( .66+.26*grain+.26*streak+.50*aggregate-fissure);
  vec3 impact=pavementImpact(vec2(P.x*.55,z*.38));
  vec3 wake=steeringWake(vec2(P.x,z));
  float dash=1.-step(3.4,mod(z,8.0));
  float lanes=(1.-smoothstep(.047,.067,abs(ax-1.8)))*dash;
  float edge=1.-smoothstep(.028,.045,abs(ax-4.5));
  c+=vec3(.39,.48,.55)*lanes+vec3(.35,.40,.44)*edge;
  // The same translating road coordinate controls both texture and broken reflections.
  float rear=max(0.,P.z-1.8),rearMask=step(1.8,P.z);
  float spread=.19+rear*.033;
  float lamps=exp(-pow((P.x-carX-.75)/spread,2.))+exp(-pow((P.x-carX+.75)/spread,2.));
  float rippled=.28+.72*pow(.5+.5*sin(z*17.+sin(P.x*40.)*1.8),5.);
  c+=vec3(.80,.018,.012)*lamps*exp(-rear*.22)*rippled*rearMask;
  float headlights=exp(-pow((P.x-carX)/2.2,2.))*exp(-pow((P.z+12.)/12.,2.))*step(P.z,-2.2);
  c+=vec3(.09,.12,.15)*headlights;
  // A cold lunar sheen and wet tire tracks form another depth layer.
  float silver=exp(-pow(P.x/(.50+max(0.,P.z+20.)*.045),2.));
  c+=vec3(.040,.060,.095)*silver*(.25+puddle)*(.3+.7*grain);
  float track=exp(-pow((abs(P.x-carX)-1.1)/.20,2.))*step(1.4,P.z);
  c*=1.-track*.40;
  float reflectedStrike=exp(-pow((P.x-(strikeX-.5)*8.)/1.25,2.));
  c+=vec3(.12,.18,.29)*flash*reflectedStrike*(.20+puddle*.80)*(.4+.6*grain);
  // A second camera supplies the actual car reflection, broken by the moving wet surface.
  vec4 reflected=reflectionMatrix*vec4(P,1.);vec2 ruv=reflected.xy/reflected.w;
  ruv+=vec2(sin(z*5.+P.x*21.),cos(z*2.1+P.x*31.))*.0018+vec2(impact.z,impact.x)*.0032+wake.yz*.007;
  if(ruv.x>0.&&ruv.x<1.&&ruv.y>0.&&ruv.y<1.){
    vec4 mirror=texture2D(reflectionMap,ruv);
    float wet=.18+.40*puddle+.20*pow(.5+.5*sin(z*14.+P.x*18.),6.);
    c=mix(c,c+mirror.rgb*wet,mirror.a);
  }
  // Rain rings live on world-space patches of road and travel with the asphalt.
  vec3 waterLight=mix(vec3(.19,.29,.41),vec3(.56,.10,.045),clamp(lamps*rearMask*exp(-rear*.2),0.,.7));
  c+=waterLight*(impact.x*.95+impact.y*1.1)*(.7+puddle*.4+flash);
  c+=waterLight*wake.x*.35;
  float jetLight=(exp(-pow((P.x-exhaustX-.77)/.48,2.))+exp(-pow((P.x-exhaustX+.77)/.48,2.)))*exp(-pow((P.z-2.75)/1.05,2.));
  c+=vec3(.60,.17,.025)*exhaustLight*jetLight*(.20+puddle*.65)*(.45+.55*grain);
  // Contact occlusion keeps the tires seated on the road.
  float shadow=exp(-pow((P.x-carX)/1.25,6.)-pow((P.z-.25)/2.4,6.));
  c*=1.-shadow*.88;
  float fade=exp(-max(0.,-P.z)*.019);
  c=mix(vec3(.009,.017,.027),c,fade);
  gl_FragColor=vec4(c,1.);
}`;

async function start(){
  await document.fonts.load('700 16px "Space Mono"');if(disposed)return;
  if(window.__STUDY_ASSETS__)document.querySelector('#mark').src=window.__STUDY_ASSETS__.logo;
  renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'low-power'});
  renderer.outputColorSpace=T.LinearSRGBColorSpace;
  renderer.debug.onShaderError=(gl,program,vs,fs)=>fail(new Error(gl.getShaderInfoLog(fs)||'Shader failed'));
  const world=new T.Scene();world.fog=new T.FogExp2(0x050a13,.016);
  world.add(new T.HemisphereLight(0xa4c9ff,0x131323,2.0));
  const key=new T.DirectionalLight(0xc8e0ff,2.7);key.position.set(-3,6,-5);world.add(key);
  const rear=new T.DirectionalLight(0x8096c3,1.35);rear.position.set(2,3,6);world.add(rear);
  const car=createCar();world.add(car.group);
  const water=createWaterResponse(),drive=createDriveResponse();
  const roadUniforms={time:{value:0},travel:{value:0},carX:{value:0},flash:{value:0},strikeX:{value:.2},strikePoint:{value:new T.Vector3()},strikeRadius:{value:40},terrainHit:{value:0},exhaustLight:{value:0},exhaustX:{value:0},reflectionMap:{value:null},reflectionMatrix:{value:new T.Matrix4()},wakes:{value:Array.from({length:20},()=>new T.Vector4())},wakeCount:{value:0},turn:{value:0}};
  const road=new T.Mesh(new T.PlaneGeometry(9.4,310),new T.ShaderMaterial({uniforms:roadUniforms,vertexShader:roadVertex,fragmentShader:roadFragment}));
  road.rotation.x=-Math.PI/2;road.position.set(0,-.015,-135);world.add(road);
  const shoulder=new T.Mesh(new T.PlaneGeometry(600,500),new T.MeshBasicMaterial({color:0x0c1520}));shoulder.rotation.x=-Math.PI/2;shoulder.position.set(0,-.035,-200);world.add(shoulder);
  const scenery=createScenery(world,roadUniforms);
  const pavementSplashes=createPavementSplashes(world,roadUniforms);
  const identity=document.querySelector('.identity'),electric=keep(createLogoElectric(identity,document.querySelector('#mark')));
  const posts=new T.InstancedMesh(new T.BoxGeometry(.075,.64,.065),new T.MeshBasicMaterial({color:0x344a60}),56);
  const caps=new T.InstancedMesh(new T.BoxGeometry(.09,.09,.08),new T.MeshBasicMaterial({color:0xb7c1b6}),56);
  world.add(posts,caps);const dummy=new T.Object3D();
  const camera=new T.PerspectiveCamera(48,1,.1,650);
  const target=keep(new T.WebGLRenderTarget(640,400,{depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter}));
  target.depthTexture=keep(new T.DepthTexture(640,400,T.UnsignedIntType));
  const surfaceDetail=keep(createSurfaceDetail(renderer,scenery.city,car,target.depthTexture));
  const reflectionTarget=keep(new T.WebGLRenderTarget(320,200,{depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter}));
  roadUniforms.reflectionMap.value=reflectionTarget.texture;
  const mirrorCamera=new T.PerspectiveCamera(48,1,.1,650);
  const bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
  const glyph=atlas();keep(glyph.texture);const moon=keep(moonTexture());
  const weather=createWeather();
  const fieldTarget=keep(new T.WebGLRenderTarget(200,100,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter}));
  const shared={size:{value:new T.Vector2()},grid:{value:new T.Vector2()},moon:{value:new T.Vector3()}};
  const atmosphereUniforms={...shared,surfaceMask:{value:surfaceDetail.texture},turn:roadUniforms.turn,driveTime:{value:0},boost:{value:0},depthMap:{value:target.depthTexture},tires:{value:new T.Vector4()},impact:{value:new T.Vector2()},boltRoot:{value:new T.Vector2()},interactive:{value:0},sceneMap:{value:target.texture},moonMap:{value:moon},time:{value:0},steer:{value:0},flash:roadUniforms.flash,strikeX:roadUniforms.strikeX,bolts:{value:weather.update(0,true).segments},boltCount:{value:0}};
  const uniforms={...shared,fieldMap:{value:fieldTarget.texture},glyphMap:{value:glyph.texture},glyphCount:{value:glyph.count},reveal:{value:0}};
  const post=new T.Scene(),fieldScene=new T.Scene(),postCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const plane=keep(new T.PlaneGeometry(2,2));
  fieldScene.add(new T.Mesh(plane,keep(new T.ShaderMaterial({uniforms:atmosphereUniforms,vertexShader:vertex,fragmentShader:atmosphereFragment,depthTest:false,depthWrite:false}))));
  post.add(new T.Mesh(plane,keep(new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:postFragment,depthTest:false,depthWrite:false}))));
  world.traverse(o=>{if(o.geometry)keep(o.geometry);if(o.material){keep(o.material);for(const v of Object.values(o.material))if(v?.isTexture)keep(v);}});
  let frameSamples=[],camZ=8,camY=2.6,portrait=false,steerTravel=.88;
  const carBox=new T.Box3().setFromObject(car.group),corners=[];
  for(const x of [carBox.min.x,carBox.max.x])for(const y of [carBox.min.y,carBox.max.y])for(const z of [carBox.min.z,carBox.max.z])corners.push(new T.Vector3(x,y,z));
  // Create effect meshes after static framing and detail masks are measured.
  const carOccluders=[...car.body.children,...car.wheels];
  const raycastSurfaces=[...carOccluders,...world.children.filter(o=>o.isMesh&&o!==pavementSplashes)];
  const exhaust=keep(createExhaust(car));
  const exhaustButtons=[document.querySelector('#exhaust-left'),document.querySelector('#exhaust-right')];
  const raycaster=new T.Raycaster();let lastStormEvent=-1;
  function locateStorm(storm){
    if(storm.event===lastStormEvent)return;lastStormEvent=storm.event;
    roadUniforms.terrainHit.value=0;canvas.dataset.litSurface='none';
    if(!storm.interactive)return;
    function hitAt(x,y){
      raycaster.setFromCamera(new T.Vector2(x*2-1,y*2-1),camera);
      return raycaster.intersectObjects(raycastSurfaces,true)[0];
    }
    let hit=hitAt(storm.impact.x,storm.impact.y),offset=0;
    // A bolt just above a crest can still light that nearby surface. Probe a
    // bounded CSS-pixel neighborhood only for sky misses; never see through
    // the car, road, rocks or rails, and leave the actual bolt endpoint intact.
    if(!hit){
      const nearby=[];
      for(const radius of [12,24])for(let i=0;i<8;i++){
        const a=i*Math.PI/4,x=storm.impact.x+Math.cos(a)*radius/shared.size.value.x,y=storm.impact.y+Math.sin(a)*radius/shared.size.value.y;
        if(x<0||x>1||y<0||y>1)continue;
        const candidate=hitAt(x,y);
        if(candidate&&scenery.hitSurfaces.includes(candidate.object))nearby.push({hit:candidate,offset:radius});
      }
      nearby.sort((a,b)=>a.offset-b.offset||a.hit.distance-b.hit.distance);
      if(nearby.length){hit=nearby[0].hit;offset=nearby[0].offset;}
    }
    canvas.dataset.lightProbePx=String(offset);
    if(hit&&scenery.hitSurfaces.includes(hit.object)){
      roadUniforms.strikePoint.value.copy(hit.point);roadUniforms.strikeRadius.value=Math.max(24,hit.distance*.13);roadUniforms.terrainHit.value=1;
      canvas.dataset.litSurface=hit.object.name;canvas.dataset.lightPoint=JSON.stringify(hit.point.toArray());
    }
  }
  function carBounds(){
    const points=corners.map(p=>p.clone().applyMatrix4(car.group.matrixWorld).project(camera));
    return {left:Math.min(...points.map(p=>(p.x+1)*.5)),right:Math.max(...points.map(p=>(p.x+1)*.5)),top:Math.min(...points.map(p=>(1-p.y)*.5)),bottom:Math.max(...points.map(p=>(1-p.y)*.5))};
  }
  function draw(){
    if(disposed||failed)return;
    weather.setCloudView(camera.aspect,steering);
    const t=still()?12:time,storm=weather.update(t,still()),driving=drive.update(t,still());
    locateStorm(storm);
    roadUniforms.flash.value=storm.strength;roadUniforms.strikeX.value=storm.origin;
    atmosphereUniforms.time.value=t;atmosphereUniforms.steer.value=steering;atmosphereUniforms.boltCount.value=storm.count;atmosphereUniforms.impact.value.copy(storm.impact);atmosphereUniforms.interactive.value=storm.interactive?1:0;
    atmosphereUniforms.boltRoot.value.copy(storm.root);
    key.intensity=2.7+storm.strength*.65;rear.intensity=1.35+storm.strength*.45;
    scenery.update(driving.distance);car.setWeather?.(t,storm.strength);
    const flame=exhaust.update(driving);roadUniforms.exhaustLight.value=flame;
    atmosphereUniforms.driveTime.value=t+(driving.distance/18-t)*.35;atmosphereUniforms.boost.value=driving.boost;
    const sway=still()?0:Math.sin(t*.37)*.07;
    car.group.position.x=steering*steerTravel+sway;
    car.group.position.z=-driving.boost*.22;
    roadUniforms.exhaustX.value=car.group.position.x;
    const response=water.update(t,car.group.position.x,still(),driving.distance);roadUniforms.turn.value=response.turn;
    roadUniforms.wakeCount.value=response.samples.length;
    response.samples.forEach((s,i)=>roadUniforms.wakes.value[i].set(s.x,s.z,s.birth,s.strength));
    canvas.dataset.waterTurn=response.turn.toFixed(3);canvas.dataset.wakeCount=String(response.samples.length);
    canvas.dataset.sprayBoost=JSON.stringify({left:+Math.max(0,response.turn).toFixed(3),right:+Math.max(0,-response.turn).toFixed(3)});
    car.body.position.y=still()?0:Math.sin(t*7.3)*.007+Math.sin(t*11.2)*.003-driving.boost*.012;
    car.body.rotation.x=-driving.boost*.012;
    car.body.rotation.z=still()?0:-steering*.018+Math.sin(t*2.1)*.002;
    car.group.rotation.y=-steering*.032;
    for(const wheel of car.wheels)wheel.rotation.x=-driving.distance/.375;
    camera.position.set(steering*.12,camY,camZ);camera.lookAt(steering*.07,camY-.8,camZ-10);
    roadUniforms.time.value=t;roadUniforms.travel.value=driving.distance;roadUniforms.carX.value=car.group.position.x;
    for(let i=0;i<28;i++)for(let side=0;side<2;side++){
      const z=15-((i*10-driving.distance)%280+280)%280;
      dummy.position.set(side?4.86:-4.86,.32,z);dummy.updateMatrix();posts.setMatrixAt(i*2+side,dummy.matrix);
      dummy.position.y=.58;dummy.updateMatrix();caps.setMatrixAt(i*2+side,dummy.matrix);
    }
    posts.instanceMatrix.needsUpdate=true;caps.instanceMatrix.needsUpdate=true;
    uniforms.reveal.value=still()?1:Math.min(1,time/1.4);
    // Render only the car and its lights in the reflected view. Hiding the road
    // here prevents a reflection texture from sampling itself during its pass.
    mirrorCamera.projectionMatrix.copy(camera.projectionMatrix);mirrorCamera.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    mirrorCamera.position.set(camera.position.x,-camera.position.y,camera.position.z);mirrorCamera.up.set(0,-1,0);
    mirrorCamera.lookAt(steering*.07,-camY+.8,camZ-10);mirrorCamera.updateMatrixWorld();
    roadUniforms.reflectionMatrix.value.copy(bias).multiply(mirrorCamera.projectionMatrix).multiply(mirrorCamera.matrixWorldInverse);
    const hidden=world.children.filter(o=>!o.isLight&&o!==car.group&&o.visible);for(const o of hidden)o.visible=false;
    renderer.setRenderTarget(reflectionTarget);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(world,mirrorCamera);
    const mirrorCalls=renderer.info.render.calls;for(const o of hidden)o.visible=true;
    renderer.setRenderTarget(target);renderer.clear();renderer.render(world,camera);
    const worldCalls=renderer.info.render.calls+mirrorCalls;
    surfaceDetail.render(camera);
    const detailCalls=renderer.info.render.calls;
    const leftTire=new T.Vector3(-1.135,.12,1.45).applyMatrix4(car.group.matrixWorld).project(camera),rightTire=new T.Vector3(1.135,.12,1.45).applyMatrix4(car.group.matrixWorld).project(camera);
    atmosphereUniforms.tires.value.set((leftTire.x+1)*.5,(leftTire.y+1)*.5,(rightTire.x+1)*.5,(rightTire.y+1)*.5);
    renderer.setRenderTarget(fieldTarget);renderer.render(fieldScene,postCam);
    renderer.setRenderTarget(null);renderer.render(post,postCam);
    electric.draw(t,still());
    const pipePoints=[];
    exhaustButtons.forEach((button,i)=>{
      const p=new T.Vector3(i===0?-.77:.77,.32,2.21).applyMatrix4(car.body.matrixWorld).project(camera);
      const x=(p.x+1)*.5*shared.size.value.x,y=(1-p.y)*.5*shared.size.value.y;
      button.style.left=`${x}px`;button.style.top=`${y}px`;button.hidden=false;button.setAttribute('aria-disabled',String(still()));
      pipePoints.push({x:+x.toFixed(2),y:+y.toFixed(2)});
    });
    canvas.dataset.exhaustPoints=JSON.stringify(pipePoints);canvas.dataset.exhaustBursts=String(driving.count);canvas.dataset.exhaustTrigger=String(driving.side);canvas.dataset.activeJets=flame>.005?'2':'0';canvas.dataset.flame=flame.toFixed(3);canvas.dataset.boost=driving.boost.toFixed(3);canvas.dataset.speed=driving.speed.toFixed(3);canvas.dataset.travel=driving.distance.toFixed(3);
    canvas.dataset.boltRoot=JSON.stringify({x:storm.root.x,y:storm.root.y});canvas.dataset.rootCloudDensity=storm.rootDensity.toFixed(3);
    canvas.dataset.drawCalls=String(worldCalls+detailCalls+2);canvas.dataset.cloudClock=t.toFixed(2);canvas.dataset.lightning=storm.strength.toFixed(4);canvas.dataset.weather=storm.strength>.12?'lightning':'calm';canvas.dataset.strikeCount=String(storm.event);canvas.dataset.nextStrike=storm.next.toFixed(2);canvas.dataset.manualStrikes=String(storm.manualCount);canvas.dataset.strikeType=storm.interactive?'tap':'ambient';canvas.dataset.impact=JSON.stringify({x:storm.impact.x,y:storm.impact.y});canvas.dataset.rainClock=t.toFixed(3);
    frames++;canvas.dataset.ready='true';canvas.dataset.phase=still()?'still':time<1.6?'assembling':'driving';canvas.dataset.frames=String(frames);canvas.dataset.elapsed=t.toFixed(3);canvas.dataset.steering=steering.toFixed(3);canvas.dataset.carX=car.group.position.x.toFixed(3);canvas.dataset.steerTravel=steerTravel.toFixed(3);canvas.dataset.meanFrameMs=(frameSamples.reduce((a,b)=>a+b,0)/Math.max(1,frameSamples.length)).toFixed(1);document.body.dataset.state='ready';document.body.dataset.version='midtone-lift-v12';
    const rearCenter=new T.Vector3(0,.75,2.18).applyMatrix4(car.group.matrixWorld).project(camera);
    canvas.dataset.carCenter=JSON.stringify({x:+((rearCenter.x+1)*.5).toFixed(3),y:+((1-rearCenter.y)*.5).toFixed(3)});
    canvas.dataset.carBounds=JSON.stringify(carBounds());
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight,aspect=w/h;portrait=aspect<.85;
    water.reset();
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);
    uniforms.size.value.set(w,h);uniforms.grid.value.set(Math.floor(w/(portrait?4.6:5.5)),Math.floor(h/(portrait?7.4:8.8)));
    // The source target resolves several samples per glyph, never a full-resolution hidden video.
    target.setSize(Math.floor(uniforms.grid.value.x*3),Math.floor(uniforms.grid.value.y*3));
    surfaceDetail.setSize(target.width,target.height);
    fieldTarget.setSize(Math.floor(uniforms.grid.value.x*1.65),Math.floor(uniforms.grid.value.y*1.65));
    reflectionTarget.setSize(Math.floor(uniforms.grid.value.x*2),Math.floor(uniforms.grid.value.y*2));
    camera.aspect=aspect;camera.fov=48;camera.updateProjectionMatrix();
    const visibleWidth=portrait?4.4:Math.max(5.8,Math.min(7.2,aspect*4.0));
    const rearDistance=visibleWidth/(2*Math.tan(T.MathUtils.degToRad(24))*aspect);
    camZ=2.15+rearDistance;camY=.82+rearDistance*.205;
    steerTravel=.88;
    const safeTop=parseFloat(getComputedStyle(canvas).getPropertyValue('--safe-top'))||0;
    const radius=Math.min(w*.096,h*.075),moonY=Math.max(radius+Math.max(20,safeTop+12),h*.12);
    uniforms.moon.value.set(w*.5,h-moonY,radius);
    weather.setMoonGuard(createMoonGuard(w*.5,h-moonY,radius,w,h));
    canvas.dataset.viewport=`${w}x${h}`;canvas.dataset.grid=`${uniforms.grid.value.x}x${uniforms.grid.value.y}`;
    canvas.dataset.moon=JSON.stringify({x:w*.5,y:moonY,radius});
    const logoHeight=identity.getBoundingClientRect().height;
    const safeBottom=parseFloat(getComputedStyle(identity).bottom)||22,gap=Math.max(20,h*.026);
    const limit=h-logoHeight-safeBottom;
    // Reframe short screens before painting, so even the conservative whole-car
    // bounds clear the brand instead of merely clamping the logo onto the tires.
    for(let i=0;i<2;i++){
      camera.position.set(steering*.12,camY,camZ);camera.lookAt(steering*.07,camY-.8,camZ-10);camera.updateMatrixWorld();car.group.updateMatrixWorld(true);
      const overflow=carBounds().bottom*h+gap+1-limit;
      if(overflow<=0)break;
      camY-=overflow/h*(2*Math.tan(T.MathUtils.degToRad(24))*rearDistance)*1.05;
    }
    // Test the full yaw + sway envelope before assigning the wider range.
    // The screen, not an arbitrary steering constant, bounds mobile travel.
    const savedX=car.group.position.x,savedYaw=car.group.rotation.y;
    let low=0,high=.88;
    for(let i=0;i<12;i++){
      const trial=(low+high)/2;let fits=true;
      for(const side of [-1,1]){
        car.group.position.x=side*(trial+.07);car.group.rotation.y=-side*.032;car.group.updateMatrixWorld(true);
        camera.position.set(side*.12,camY,camZ);camera.lookAt(side*.07,camY-.8,camZ-10);camera.updateMatrixWorld();
        const b=carBounds();if(b.left<.035||b.right>.965)fits=false;
      }
      if(fits)low=trial;else high=trial;
    }
    steerTravel=low;car.group.position.x=savedX;car.group.rotation.y=savedYaw;car.group.updateMatrixWorld(true);
    draw();
    const top=Math.min(limit,carBounds().bottom*h+gap);
    identity.style.top=`${Math.ceil(top)}px`;
    canvas.dataset.logoTop=String(Math.ceil(top));
  }
  function tick(now){
    raf=0;if(disposed||failed||document.hidden)return;
    const dt=last?Math.min((now-last)/1000,.08):0;last=now;
    if(!still()){time+=dt;steering+=(wanted-steering)*(1-Math.exp(-dt*2.6));}
    if(now-lastPaint>=32||still()){
      if(lastPaint){frameSamples.push(now-lastPaint);if(frameSamples.length>120)frameSamples.shift();}lastPaint=now;draw();
    }
    if(!still())raf=requestAnimationFrame(tick);
  }
  function resume(){cancelAnimationFrame(raf);last=0;lastPaint=0;if(!document.hidden&&!disposed&&!failed)raf=requestAnimationFrame(tick);}
  const gesture=createTapGesture();let lastPointer={x:.5,y:.46};
  function burst(index){
    const accepted=drive.burst(time,index,still());
    canvas.dataset.exhaustStatus=accepted?'accepted':still()?'still':'cooldown';
    if(accepted){wanted=steering;draw();}
  }
  exhaustButtons.forEach((button,index)=>{
    listen(button,'pointerdown',e=>{gesture.down(e);if(e.button===0&&e.isPrimary!==false)button.setPointerCapture(e.pointerId);});
    listen(button,'pointermove',e=>{if(gesture.move(e))point(e);});
    listen(button,'pointerup',e=>{if(gesture.up(e))burst(index);if(e.pointerType!=='mouse')wanted=0;});
    listen(button,'click',e=>{if(e.detail===0)burst(index);});
    listen(button,'keydown',e=>{if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();});
    for(const event of ['pointercancel','lostpointercapture'])listen(button,event,()=>gesture.cancel());
    listen(button,'blur',e=>{if(e.relatedTarget!==canvas&&!exhaustButtons.includes(e.relatedTarget))gesture.cancel();});
  });
  function position(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:1-(e.clientY-r.top)/r.height};}
  function point(e){if(still()||e.isPrimary===false)return;const p=position(e);lastPointer=p;wanted=Math.max(-1,Math.min(1,(p.x-.5)*2));}
  function summon(p,logoHit=false){
    if(p.x<0||p.x>1||p.y<0||p.y>1)return;
    const accepted=weather.summon(time,p.x,p.y,still());
    canvas.dataset.tapStatus=accepted?'accepted':still()?'still':'active-strike';
    if(accepted){if(logoHit)electric.strike(time);canvas.dataset.lastTap=JSON.stringify(p);draw();}
  }
  // A semantic, chrome-free logo button gives keyboard users the same action.
  // Pointer activation waits for the shared tap-vs-drag contract; native
  // keyboard clicks (detail=0) use the same cooldown without double firing.
  const logoButton=document.querySelector('#logo-strike'),logoGesture=createTapGesture();
  function strikeLogo(){const r=identity.getBoundingClientRect(),c=canvas.getBoundingClientRect();summon({x:(r.left+r.width/2-c.left)/c.width,y:1-(r.top+r.height/2-c.top)/c.height},true);}
  listen(logoButton,'pointerdown',e=>{logoGesture.down(e);if(e.button===0&&e.isPrimary!==false&&e.pointerType!=='mouse')logoButton.setPointerCapture(e.pointerId);});
  listen(logoButton,'pointermove',e=>logoGesture.move(e));
  listen(logoButton,'pointerup',e=>{if(logoGesture.up(e))strikeLogo();});
  listen(logoButton,'click',e=>{if(e.detail===0)strikeLogo();});
  listen(logoButton,'keydown',e=>{if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();});
  for(const event of ['pointercancel','lostpointercapture','blur','pointerleave'])listen(logoButton,event,()=>logoGesture.cancel());
  listen(canvas,'pointerdown',e=>{
    gesture.down(e);if(e.button!==0||e.isPrimary===false)return;
    lastPointer=position(e);if(e.pointerType==='mouse')point(e);
    if(e.pointerType!=='mouse')canvas.setPointerCapture(e.pointerId);
  });
  listen(canvas,'pointermove',e=>{const dragging=gesture.move(e);if(e.pointerType==='mouse'||dragging)point(e);});
  listen(canvas,'pointerup',e=>{const tap=gesture.up(e);if(tap)summon(position(e));if(e.pointerType!=='mouse')wanted=0;});
  listen(canvas,'pointerleave',()=>{wanted=0;gesture.cancel();});
  listen(canvas,'pointercancel',()=>{wanted=0;gesture.cancel();});
  listen(canvas,'lostpointercapture',()=>{wanted=0;gesture.cancel();});
  listen(canvas,'keydown',e=>{
    if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)summon(lastPointer);return;}
    if(!['ArrowLeft','ArrowRight','Escape','Home'].includes(e.key))return;e.preventDefault();if(still())return;wanted=e.key==='ArrowLeft'?-.9:e.key==='ArrowRight'?.9:0;
  });
  listen(canvas,'blur',e=>{wanted=0;if(!exhaustButtons.includes(e.relatedTarget))gesture.cancel();});listen(document,'visibilitychange',()=>{wanted=0;gesture.cancel();logoGesture.cancel();water.reset();drive.reset();resume();});listen(motion,'change',()=>{wanted=steering=0;gesture.cancel();logoGesture.cancel();water.reset();drive.reset();resume();});
  listen(canvas,'webglcontextlost',e=>{e.preventDefault();fail(new Error('Graphics context lost. Reload the study to resume.'));});
  const observer=new ResizeObserver(resize);observer.observe(canvas);listeners.push(()=>observer.disconnect());
  resize();resume();
}
listen(window,'pagehide',e=>{if(e.persisted)return;disposed=true;cancelAnimationFrame(raf);for(const off of listeners)off();for(const o of disposables)o.dispose();renderer?.dispose();});
listen(window,'pageshow',e=>{if(e.persisted)document.dispatchEvent(new Event('visibilitychange'));});
start().catch(fail);
