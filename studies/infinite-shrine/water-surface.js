// One displacement function positions both the water mesh and its luminous dots.
// Central calm region keeps the shrine foundation and reflection legible.
export const waterSurfaceGLSL=`
float tidePhase(float t){return mod(t,32.)/32.*6.283185307;}
float tideHeight(vec2 p,float a){
 float calm=smoothstep(3.4,8.,length(p));
 float swell=sin(p.x*.30+p.y*.16-a)*.16+sin(p.y*.43-p.x*.10+a*2.)*.09;
 float detail=sin(p.x*.78+p.y*.27-a*2.)*.025;
 return .07+calm*(swell+detail);
}
vec2 tideSlope(vec2 p,float a){
 const float e=.08;
 return vec2(tideHeight(p+vec2(e,0.),a)-tideHeight(p-vec2(e,0.),a),tideHeight(p+vec2(0.,e),a)-tideHeight(p-vec2(0.,e),a))/(2.*e);
}
`;
