
// 页面元素与浏览器本地存储。
const $=s=>document.querySelector(s),el=id=>$('#'+id),on=(id,f)=>el(id).onclick=f
function get(k,d){try{return JSON.parse(localStorage.getItem('watch.'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('watch.'+k,JSON.stringify(v))}catch{}}
let active=get('task',null),quiet=get('quiet',matchMedia('(prefers-reduced-motion: reduce)').matches),duration=25,log=get('log',[])
const c=$('body>canvas'),ctx=c.getContext('2d')
const fmt=ms=>{let s=Math.ceil(Math.abs(ms)/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}

// 计算剩余毫秒数、是否超时和理智值。
function metrics(t,now){
 let left=t.end-now,late=left<=0
 return {left,late,san:late?-Math.min(100,Math.floor(-left/(t.demo?200:1000))):Math.ceil(100*left/t.ms)}
}

// 按计时状态更新标题、数字、眼睛和触手。
function render(){
 let t=active,done=t?.done,now=done||Date.now()
 let {left,late,san}=t?metrics(t,now):{left:duration*60000,san:100,late:false}
 let p=late&&!done?Math.min(1,.04-left/(t.demo?8000:30000)):0
 let status=done?(late?'超时完成':'按时完成'):late?'精神污染':san>60?'理智稳定':san>25?'低语渐近':'濒临失控'
 el('state').textContent=status
 el('clock').textContent=(late?'+':'')+fmt(left)
 el('clock').style.fontSize=el('clock').textContent.length>6?'11cqw':el('clock').textContent.length===6?'14cqw':''
 el('san').textContent='SAN '+san
 el('arc').style.strokeDasharray=Math.abs(san)+' 100'
 document.body.style.setProperty('--sea',san>60?'#c7e2d7':san>25?'#f4ce8e':'#ff9188')
 document.body.style.setProperty('--danger',done?0:late?.45+.39*p:san<26?.32:0)
 el('ocean').style.filter=done||san>60?'none':late?'brightness(.85) saturate(1.5)':'brightness(.76)'
 gaze(done?.015:!t?.58:late?1:.58+.41*(1-san/100),quiet,late&&!done)
 el('dust').hidden=quiet
 document.body.classList.toggle('still',quiet)
 arms(p)
 $('form').hidden=!!t;$('section').hidden=!t;el('demo').hidden=!!t
 if(!t)return
 $('h2').textContent=t.name
 el('finish').textContent=done?'新建任务':'完成任务'
 el('cancel').hidden=!!done
 el('cancel').textContent=t.demo?'退出体验':'放弃任务'
 el('note').textContent=done?'已用 '+fmt(now-t.end+t.ms)+' · 理智已锁定':late?'已超时 · 完成任务可解除污染':t.demo?'体验模式 · 等待倒计时结束可查看污染效果':'预计完成 '+new Date(t.end).toLocaleTimeString('zh-CN',{hour12:false})+' · '+(san<=25?'剩余时间不足四分之一':'倒计时中')
}

// 使用绝对截止时间，切换标签页后仍能恢复进度。
function start(name,ms,demo=false){active={name,ms,end:Date.now()+ms,demo};save('task',active);render()}

// 绑定预设时长、自定义输入和提交操作。
const choices=document.querySelectorAll('.row button')
choices.forEach(b=>b.onclick=()=>{choices.forEach(v=>v.classList.toggle('picked',v===b));duration=parseInt(b.textContent);el('minutes').value='';render()})
el('minutes').oninput=e=>{choices.forEach(v=>v.classList.remove('picked'));duration=e.target.validity.valid?+e.target.value:0;el('hint').textContent='自定义时长为 1 至 720 分钟';render()}
$('form').onsubmit=e=>{e.preventDefault();let name=el('task').value.trim();if(!name){el('task').focus();return}if(!duration){el('minutes').focus();return}start(name,duration*60000)}

// 快速演示的时长以毫秒计。
on('demo',()=>start('调查深海信号',10000,true))
function reset(){active=null;save('task',null);el('task').value='';render()}

// 完成时记录时间戳，冻结 SAN。演示不计入历史。
on('finish',()=>{
 if(active.done)return reset()
 active.done=Date.now()
 if(!active.demo){log.unshift(active);log=log.slice(0,30);save('log',log)}
 save('task',active);render()
})

// 设置、任务记录和放弃确认弹窗。
function panel(title,body){el('panel').innerHTML='<h2>'+title+'</h2>'+body;$('dialog').showModal()}
on('cancel',()=>{if(active.demo)return reset();panel('放弃本次任务？','本次计时将结束，不计入完成记录。<button id="discard">确认放弃</button>');on('discard',()=>{$('dialog').close();reset()})})
on('prefs',()=>{panel('计时设置','<label><input style="width:auto;height:auto" type="checkbox" id="quiet"> 减弱污染效果，关闭扭曲和生长动画</label><p>每次计时从 100 SAN 开始。到期后显示超时时长，SAN 每秒再降低 1 点，最低为 −100。点击完成即可停止。</p>任务仅保存在当前浏览器。');el('quiet').checked=quiet;el('quiet').onchange=e=>{quiet=e.target.checked;save('quiet',quiet);render()}})
on('historyBtn',()=>{panel('任务记录',log.length?'最近完成的任务 · 最多 30 条':'尚无完成记录，体验模式不计入。');for(let t of log){let a=document.createElement('article'),b=document.createElement('small'),m=metrics(t,t.done);a.textContent=t.name;b.textContent=new Date(t.done).toLocaleDateString()+' · '+(m.late?'超时':'按时')+' · 用时 '+fmt(t.done-t.end+t.ms)+' · SAN '+m.san;a.append(b);el('panel').append(a)}})
render();setInterval(()=>{if(active&&!active.done)render()},150)
window.onstorage=e=>{if(e.key==='watch.task'){active=get('task',null);render()}if(e.key==='watch.log')log=get('log',[])}
