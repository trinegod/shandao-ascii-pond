// Render-time silhouette only: the approved PNG and its facial pixels stay unchanged.
// Image-space landmarks follow the underside of the jaw, from ear to ear.
export const JAW_POINTS=[[296,964],[326,1008],[380,1073],[433,1121],[486,1153],[534,1164],[582,1164],[627,1152],[682,1111],[734,1054],[777,988],[792,962]];
const slopes=JAW_POINTS.map((p,i)=>{const a=JAW_POINTS[Math.max(0,i-1)],b=JAW_POINTS[Math.min(JAW_POINTS.length-1,i+1)];return (b[1]-a[1])/(b[0]-a[0]);});
export function jawBoundary(x){
 if(x<JAW_POINTS[0][0]||x>JAW_POINTS.at(-1)[0])return 1124;
 const i=Math.min(JAW_POINTS.length-2,JAW_POINTS.findIndex(p=>p[0]>=x)-1);
 const n=Math.max(0,i),a=JAW_POINTS[n],b=JAW_POINTS[n+1],dx=b[0]-a[0],t=(x-a[0])/dx;
 return (2*t*t*t-3*t*t+1)*a[1]+(t*t*t-2*t*t+t)*dx*slopes[n]+(-2*t*t*t+3*t*t)*b[1]+(t*t*t-t*t)*dx*slopes[n+1];
}
export function headContains(u,v){return (1-v)*1448<=jawBoundary(u*1086);}
const f=n=>Number(n).toFixed(7);
export const headMaskGLSL=`
float jawBoundary(float x){
 if(x<296.||x>792.)return 1124.;
 ${JAW_POINTS.slice(0,-1).map((a,i)=>{const b=JAW_POINTS[i+1],dx=b[0]-a[0];return `if(x<=${f(b[0])}){float t=(x-${f(a[0])})/${f(dx)};return (2.*t*t*t-3.*t*t+1.)*${f(a[1])}+(t*t*t-2.*t*t+t)*${f(dx*slopes[i])}+(-2.*t*t*t+3.*t*t)*${f(b[1])}+(t*t*t-t*t)*${f(dx*slopes[i+1])};}`;}).join('\n')}
 return 962.;
}
float headCoverage(vec2 uv){float distance=jawBoundary(uv.x*1086.)-(1.-uv.y)*1448.;float feather=max(1.,fwidth(distance))*.65;return smoothstep(-feather,feather,distance);}
vec4 samplePortrait(vec2 uv){vec4 a=texture2D(artwork,uv);a.a*=headCoverage(uv);return a;}
`;
