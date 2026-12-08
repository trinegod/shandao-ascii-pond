export const SPEED=4.8,HEAD_HEIGHT=2.25,HEAD_ASPECT=1086/1448;
export const JEWEL_UV={x:562/1086,y:1-535/1448};
export const HEAD_CENTER={x:549/1086,y:1-605/1448};
export function flightAt(t){return {travel:((t*SPEED)%1+1)%1,turn:Math.sin(t/28*Math.PI*2)*.22};}
export function framing(w,h){const vertical=Math.max(7.8,4.1/(w/h));return {vertical,horizontal:vertical*w/h,headHeight:HEAD_HEIGHT};}
export function composition(w,h){const frame=framing(w,h),headX=(.5-HEAD_CENTER.x)*HEAD_HEIGHT*HEAD_ASPECT,headY=(.5-HEAD_CENTER.y)*HEAD_HEIGHT;return {...frame,headX,headY,originX:.5+(headX+(JEWEL_UV.x-.5)*HEAD_HEIGHT*HEAD_ASPECT)/frame.horizontal,originY:.5+(headY+(JEWEL_UV.y-.5)*HEAD_HEIGHT)/frame.vertical};}
export function easedReveal(age){const x=Math.max(0,Math.min(1,age/.65));return x*x*(3-2*x);}
export function reliefDepth(u,v){
 const g=(x,y,sx,sy)=>Math.exp(-(((u-x)/sx)**2+((v-y)/sy)**2));
 const dome=Math.sqrt(Math.max(0,1-((u-.5)/.42)**2-((v-.66)/.43)**2))*.24;
 return dome+.14*g(.52,.47,.030,.105)+.10*g(.52,.389,.047,.028)
 +.05*g(.35,.565,.12,.022)+.05*g(.68,.57,.12,.022)-.038*g(.36,.53,.095,.028)-.038*g(.675,.53,.095,.028)
 +.055*g(.31,.415,.09,.075)+.055*g(.72,.415,.09,.075)+.025*g(.52,.312,.10,.019)+.065*g(.52,.23,.12,.065)
 +.10*g(.52,.632,.036,.027)+.055*g(.145,.42,.045,.15)+.055*g(.855,.42,.045,.15)+.12*g(.51,.105,.21,.14);
}
