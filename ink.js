for(let i=0;i<54;i++){
 const f=document.createElement('i'),d=1+Math.random()*2
 f.style.cssText='top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;width:'+d+'px;height:'+d+'px;animation-delay:-'+Math.random()*20+'s'
 document.getElementById('dust').append(f)
}
// The supplied transparent image is mapped from its broad base towards its curled tip.
const armImage=new Image()
armImage.src='tendril.webp'
let target=0,level=0,frame=0,last=0,mx=-1000,my=-1000
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY})
addEventListener('pointerout',e=>{if(!e.relatedTarget)mx=my=-1000})

// 每项表示屏幕边、沿边位置、伸展长度比例、左右方向和出现延迟。
const limbs=[
 [3,.22,.42,1,.00],[1,.76,.41,-1,.08],[2,.22,.36,1,.17],
 [0,.43,.25,-1,.25],[1,.18,.27,1,.31],[3,.64,.23,-1,.43],
 [2,.51,.32,-1,.48],[0,.83,.22,1,.55],[0,.08,.24,-1,.68]
]

// 传入从 0 到 1 的污染强度。
function arms(p){
 target=quiet?0:p
 if(quiet)level=0
 if(!frame&&(target||level))frame=requestAnimationFrame(flow)
}

// 按小段取样绘制原图，让触手随时间摆动。
function flow(now){
 if(now-last<36){frame=requestAnimationFrame(flow);return}
 const dt=Math.min(.08,(now-last)/1000);last=now
 level+=Math.min(.5*dt,Math.max(-.85*dt,target-level))
 if(!level){c.width=0;frame=0;return}
 const w=innerWidth,h=innerHeight,t=now/1000
 const scale=Math.min(2,window.devicePixelRatio||1)
 const pw=Math.round(w*scale),ph=Math.round(h*scale)
 if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}
 ctx.setTransform(pw/w,0,0,ph/h,0,0)
 ctx.clearRect(0,0,w,h)
 if(armImage.naturalWidth)limbs.forEach(([s,f,reach,sign,offset],i)=>{
 let growth=Math.min(1,(level*1.13-offset)/(.64-offset*.36))
 if(growth<=0)return
 const side=s%2?h:w,depth=s%2?w:h,anchor=f*side
 const length=Math.min(depth*reach,side*.54),span=length/1680
 const u=([mx,my,w-mx,h-my][s]-anchor)*sign,v=[my,w-mx,h-my,mx][s]
 ctx.save();ctx.translate([0,w,w,0][s],[0,0,h,h][s]);ctx.rotate(s*Math.PI/2);ctx.translate(anchor,0);ctx.scale(sign,1)
 ctx.globalAlpha=Math.min(1,growth*5)*(.98-.035*(i%3))
 const top=length*growth,phase=t*(.73+.09*(i%4))+i*3.81
 const N=Math.ceil(top*scale)
 for(let j=0;j<N;j++){
   const y=top*(j/N),q=y/length,r=top-y
   const x=length*(.11*q*Math.sin(phase+q*5)+.096*q*q*Math.cos(phase*1.53-q*4)+.03*Math.sin(i))
   const dist=Math.hypot(x-u,y-v)
   const bend=q*(x-u)/(dist+10)*Math.max(0,1-dist/170)*56
   const width=span*(.8+.24*Math.sin(i*2.2)+.04*Math.sin(phase+q*6))
   ctx.drawImage(armImage,423,r/span,920,top/N/span+1, x+bend-592*width,y,920*width,top/N+.2/scale)
 }
 ctx.restore()
 })
 frame=requestAnimationFrame(flow)
}
