// A separate, tiny glyph canvas keeps electrical detail legible around the mark.
// The original mark stays intact; only two thin duplicate strips ever glitch.
export function createLogoElectric(identity,mark){
  const canvas=document.createElement('canvas');canvas.className='logo-electric';canvas.setAttribute('aria-hidden','true');identity.append(canvas);
  const echoes=[0,1].map(i=>{const img=mark.cloneNode();img.removeAttribute('id');img.alt='';img.setAttribute('aria-hidden','true');img.className=`logo-echo echo-${i}`;identity.append(img);return img;});
  const ctx=canvas.getContext('2d');let width=0,height=0,struckAt=-100,hits=0;
  function draw(time,isStill){
    const w=identity.clientWidth,h=identity.clientHeight,dpr=Math.min(devicePixelRatio,2);
    if(width!==w||height!==h){width=w;height=h;canvas.width=(w+20)*dpr;canvas.height=(h+16)*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
    ctx.clearRect(0,0,w+20,h+16);
    const t=isStill?0:time,age=time-struckAt;
    const glitch=!isStill&&age>=0&&age<.65?Math.sin(Math.min(1,age/.08)*Math.PI/2)*Math.pow(1-age/.65,1.2):0;
    const shake=Math.sin(age*46)*glitch*2.3;
    mark.style.transform=`translateX(${shake.toFixed(3)}px)`;
    echoes.forEach((el,i)=>{el.style.opacity=String(glitch*.62);el.style.transform=`translateX(${shake+(i?1:-1)*glitch*3}px)`;});
    // Tiny travelling arcs occupy only the perimeter, never the readable word.
    ctx.font='700 7px "Space Mono"';ctx.textAlign='center';ctx.textBaseline='middle';
    for(let lane=0;lane<2;lane++)for(let j=0;j<18;j++){
      const angle=t*.64+lane*Math.PI+j*.033,x=10+w/2+Math.cos(angle)*(w/2+5),y=8+h/2+Math.sin(angle)*(h/2+3);
      const pulse=.30+.70*Math.pow(j/17,3);ctx.globalAlpha=(isStill?.18:.50+glitch*.35)*pulse;
      ctx.fillStyle=lane?'#d1ae72':'#91d5ed';ctx.fillText('.:-~+*'[Math.min(5,Math.floor(j/3))],x,y);
    }
    if(glitch>0)for(let i=0;i<8;i++){
      const angle=i*Math.PI/4+struckAt*.7,flight=Math.min(1,age/.65);
      ctx.globalAlpha=glitch*.8;ctx.fillStyle=i%2?'#c8ecff':'#d7b87c';
      ctx.fillText(i%2?'+':'*',10+w/2+Math.cos(angle)*(w/2+flight*7),8+h/2+Math.sin(angle)*(h/2+flight*5));
    }
    ctx.globalAlpha=1;identity.dataset.electricClock=t.toFixed(3);identity.dataset.glitch=glitch.toFixed(3);identity.dataset.hits=String(hits);
  }
  return {draw,strike(time){struckAt=time;hits++;},dispose(){mark.style.transform='';canvas.remove();for(const el of echoes)el.remove();}};
}
