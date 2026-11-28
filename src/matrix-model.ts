/** Deterministic screen-space rain, shared by diagnostics and the GPU model. */
export const RAIN_START=6.2;
export const MATRIX_GREEN='#00ff41';
export function matrixRainViewport(width:number,height:number){
 const cell=width<700?11:14;
 return {columns:Math.max(1,Math.floor(width/cell)),rows:Math.max(1,Math.floor(height/(cell*1.48)))};
}
export function rainStrength(elapsed:number,reduced=false){
 if(reduced)return .26;
 const u=Math.min(1,Math.max(0,(elapsed-RAIN_START)/3));return u*u*(3-2*u);
}
export function rainColumn(column:number,rows:number,seconds:number){
 // Stable integer seed: resize changes the field's extent, never its time direction.
 const seed=((Math.imul(column+1,1973)^0x68bc21eb)>>>0)%1000/1000;
 const speed=5+seed*8,tail=10+seed*18,period=rows+tail+18;
 return {seed,speed,tail,period,head:((Math.max(0,seconds)*speed+seed*period)%period)-9};
}
