// Continuous slanted drop trains, at three different view-space depths. World
// depth masks the distant sheets; a sparse near sheet crosses the foreground.
export const rainGLSL=`
float rainLayer(vec2 uv,vec2 cells,float speed,float lengthScale,float seed){
  vec2 p=vec2(uv.x+uv.y*.045+driveTime*.018,uv.y+driveTime*speed)*cells;
  vec2 id=floor(p),f=fract(p);float r=hash(id+seed);
  float x=.16+.68*hash(id+vec2(seed,5.7));
  float y=.14+.70*hash(id+vec2(9.1,seed));
  float dx=abs(f.x-x+(f.y-y)*.11);
  float shaft=1.-smoothstep(.045,.14,dx);
  float tail=1.-smoothstep(lengthScale*.30,lengthScale,abs(f.y-y));
  return shaft*tail*step(.55,r)*(.45+.55*hash(id+3.2));
}
vec3 rainAndMist(vec2 uv,vec3 color,float depth){
  float aspect=size.x/size.y;
  float distant=rainLayer(uv,vec2(72.*aspect,28.),.17,.48,17.);
  float middle=rainLayer(uv,vec2(35.*aspect,15.),.43,.65,43.);
  float nearRain=rainLayer(uv,vec2(17.*aspect,8.),.86,.86,71.);
  float moonLight=exp(-pow((uv.x-moon.x/size.x)*2.,2.));
  float stormLight=flash*exp(-pow((uv.x-strikeX)*aspect*2.4,2.));
  color+=vec3(.044,.073,.115)*distant*smoothstep(24.,35.,depth)*(1.+stormLight*2.);
  color+=vec3(.070,.105,.155)*middle*smoothstep(6.,9.,depth)*(.8+moonLight*.5+stormLight*2.);
  color+=vec3(.13,.18,.23)*nearRain*smoothstep(1.,2.,depth)*(.7+moonLight*.3+stormLight);
  // A low moving bank separates the pass from the foreground, with the car
  // excluded by the real depth buffer rather than an approximate rectangle.
  float fog=fbm(vec2(uv.x*aspect*5.+time*.024,uv.y*12.-time*.013));
  float bank=exp(-pow((uv.y-.57)/.060,2.))*smoothstep(13.,65.,depth)*smoothstep(.26,.64,fog);
  color=mix(color,vec3(.040,.064,.091),bank*.48);
  // Wheel contact points are projected from the actual moving car.
  for(int i=0;i<2;i++){
    vec2 contact=i==0?tires.xy:tires.zw;float side=i==0?-1.:1.;
    float outside=max(0.,-side*turn);
    float behind=contact.y-uv.y;
    vec2 q=vec2((uv.x-contact.x)*aspect-side*behind*(.16+outside*.65),behind);
    float width=.008+max(0.,behind)*(.28+outside*.50+boost*.10);
    float plume=exp(-pow(q.x/width,2.))*exp(-max(0.,behind)*(15.-outside*5.))*smoothstep(0.,.020,behind)*(1.-smoothstep(.16,.27,behind));
    float billow=fbm(vec2(q.x*50.+side*7.,behind*46.+driveTime*2.7));
    float droplets=pow(.5+.5*sin(q.x*430.+behind*173.+driveTime*23.),12.);
    color+=mix(vec3(.065,.105,.15),vec3(.20,.042,.025),.32)*plume*(.3+billow+droplets*.40)*(1.+outside*2.2+boost*.75)*(1.+flash);
  }
  return color;
}
`;
