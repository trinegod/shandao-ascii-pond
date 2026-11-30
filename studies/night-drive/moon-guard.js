// All distances are in CSS pixels so the exclusion stays circular on phones.
export function createMoonGuard(x,y,radius,width,height){
  const cx=x,cy=y,r=radius+10;
  const pixel=p=>({x:p.x*width,y:p.y*height});
  const uv=p=>({x:p.x/width,y:p.y/height});
  function outside(p){
    const q=pixel(p),dx=q.x-cx,dy=q.y-cy,d=Math.hypot(dx,dy);
    if(d>=r*1.025)return p;
    const angle=d>.01?Math.atan2(dy,dx):-Math.PI/2;
    return uv({x:cx+Math.cos(angle)*r*1.025,y:cy+Math.sin(angle)*r*1.025});
  }
  function route(a,b){
    a=pixel(outside(a));b=pixel(outside(b));
    const dx=b.x-a.x,dy=b.y-a.y,length=dx*dx+dy*dy;
    const t=Math.max(0,Math.min(1,((cx-a.x)*dx+(cy-a.y)*dy)/Math.max(length,.001)));
    if(Math.hypot(a.x+dx*t-cx,a.y+dy*t-cy)>=r)return [[uv(a),uv(b)]];
    // Intersections with a slightly padded circle join a short arc. The chord
    // spacing and padding ensure even the intervening segments clear the rim.
    const rr=r*1.025,ox=a.x-cx,oy=a.y-cy,B=2*(ox*dx+oy*dy),C=ox*ox+oy*oy-rr*rr;
    const disc=Math.sqrt(Math.max(0,B*B-4*length*C));
    const t0=Math.max(0,Math.min(1,(-B-disc)/(2*length))),t1=Math.max(0,Math.min(1,(-B+disc)/(2*length)));
    const entry={x:a.x+dx*t0,y:a.y+dy*t0},exit={x:a.x+dx*t1,y:a.y+dy*t1};
    const angle=Math.atan2(entry.y-cy,entry.x-cx);let delta=Math.atan2(exit.y-cy,exit.x-cx)-angle;
    if(delta>Math.PI)delta-=Math.PI*2;if(delta< -Math.PI)delta+=Math.PI*2;
    const steps=Math.max(1,Math.ceil(Math.abs(delta)/.22)),points=[a,entry];
    for(let i=1;i<steps;i++){const theta=angle+delta*i/steps;points.push({x:cx+Math.cos(theta)*rr,y:cy+Math.sin(theta)*rr});}
    points.push(exit,b);return points.slice(1).map((p,i)=>[uv(points[i]),uv(p)]);
  }
  return {outside,route};
}
