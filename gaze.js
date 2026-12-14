// Painted radial iris texture with a narrow cephalopod pupil.
const lens=document.getElementById('lens'),g=lens.getContext('2d')
g.translate(500,500)
function paint(stops,r){
 let grad=g.createRadialGradient(0,0,0,0,0,r)
 stops.forEach(([p,col])=>grad.addColorStop(p,col))
 g.fillStyle=grad;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill()
}
paint([[0,'#f7d578'],[.4,'#834014'],[.6,'#291811'],[1,'#050606']],500)
paint([[0,'#000'],[.16,'#dd6214'],[.28,'#ffed83'],[.55,'#d88b2b'],[.84,'#79451a'],[.97,'#241812'],[1,'#050605']],241)

// 固定随机数种子，使每次打开页面时的虹膜纹理一致。
let seed=73
function rnd(){seed=16807*seed%2147483647;return seed/2147483647}
for(let i=0;i<3900;i++){
 let a=rnd()*6.283,r=25+rnd()*177
 g.save();g.rotate(a);g.beginPath();g.moveTo(r,0)
 g.quadraticCurveTo(r+12,rnd()*11-5,Math.min(235,r+6+rnd()*95),rnd()*6-3)
 g.lineWidth=.5+rnd()*3;g.strokeStyle=rnd()>.47?'#180c0763':'#fff1ac52';g.stroke();g.restore()
}
g.beginPath();g.moveTo(0,-223);g.bezierCurveTo(27,-88,106,3,0,224);g.bezierCurveTo(-106,3,-27,-88,0,-223)
g.fillStyle='#030202';g.shadowBlur=22;g.shadowColor='#ffb029';g.fill();g.shadowBlur=0
for(const [x,y,r] of [[-87,-39,19],[-54,-45,7],[98,23,5]]){
 g.fillStyle='#fff9daae';g.beginPath();g.ellipse(x,y,r*1.5,r*.72,-.42,0,7);g.fill()
}
let opening=.12,goal=.12,raf=0,calm=false,lastTime=0

// 设置眼睛目标开合幅度和超时扭曲效果。
function gaze(amount,reduce,distort){
 goal=amount;calm=reduce
 document.body.classList.toggle('haunt',distort&&!reduce)
 if(!raf)raf=requestAnimationFrame(lids)
}

// 让眼睑平滑地靠近目标位置。
function lids(t){
 const dt=Math.min(50,t-lastTime);lastTime=t
 opening=calm?goal:opening+(goal-opening)*(1-Math.exp(-dt/470))
 const h=opening*37
 document.getElementById('rim').setAttribute('d','M0 50 Q50 '+(50-h)+' 100 50 Q50 '+(50+h)+' 0 50Z')
 document.getElementById('crease').setAttribute('d','M4 48 Q50 '+(45-h)+' 96 48 M4 52 Q50 '+(55+h)+' 96 52')
 document.getElementById('aperture').setAttribute('d','M0 .5 Q.5 '+(.5-h/100)+' 1 .5 Q.5 '+(.5+h/100)+' 0 .5Z')
 if(Math.abs(opening-goal)>.001)raf=requestAnimationFrame(lids);else raf=0
}
