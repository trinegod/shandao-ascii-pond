export const KNOT_RADIUS=.60,KNOT_TUBE=.165;
export function framing(width,height){const vertical=Math.max(6.8,4.8/(width/height));return {vertical,horizontal:vertical*width/height,cameraZ:vertical/(2*Math.tan(Math.PI/8))};}
export function knotPose(t,yaw=0,pitch=0){return {x:.30+Math.sin(t*.12)*.17+pitch,y:.38+t*.115+yaw,z:.32+Math.sin(t*.08)*.12,yPosition:Math.sin(t*.5)*.022};}
export function clampPitch(pitch){return Math.max(-1.15,Math.min(1.15,pitch));}
