let db={opts:[],done:{},extra:{},counts:{TOC:40},topics:{},logs:[],weak:[]},ok=true
try{Object.assign(db,JSON.parse(localStorage.getItem('desk28')))}catch{ok=false}
let today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'}),clamp=d=>d<start?start:d>end?end:d,D=clamp(today),tab=0,subject='TOC'
const $=q=>document.querySelector(q),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),paths=['M4 5h16v16H4z M8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15','M3 20V4m0 16h18M8 16v-4m5 4V7m5 9V3','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14','M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m3-2v7','M5 12l5 5L20 6','M15 5l-7 7 7 7','M9 5l7 7-7 7','M12 4v16M4 12h16','M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9M12 7v5l3 2','M3 4h18v16H3zM10 9l5 3-5 3z','M5 19l3-1 12-12-3-3L5 15zM4 21h16','M3 10a9 9 0 1 1 2 8M3 4v6h6','M4 6h16M4 12h16M4 18h16']
const ic=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>',btn=(s,f,c='',a='')=>`<button class="${c}" onclick="${f}" aria-label="${a||s.replace(/<[^>]*>/g,'')}" >${s}</button>`,tabs=['Today','Roadmap','Progress','Resources','Exams'],row=(a,b)=>'<div class="row">'+a+b+'</div>',card=s=>'<section class="card">'+s+'</section>',head=(s,t)=>'<h2>'+s+'</h2><p class=muted>'+t+'</p>',bar=p=>'<div class=bar><i style="width:'+p+'%"></i></div>',is=(d,t)=>db.done[d+t.id],count=d=>plan(d).filter(t=>is(d,t)).length,dialog=$('dialog')
function save(){try{localStorage.setItem('desk28',JSON.stringify(db));ok=true}catch{ok=false}render()}
function go(i){tab=i;render();scrollTo(0,0)}
function day(n){if(n>0&&n<=active()){D=n;go(0)}}
function openBox(h){dialog.innerHTML=row('<h3>Study Desk</h3>',btn('Close','dialog.close()','compact'))+'<div class=space>'+h+'</div>';dialog.showModal();dialog.scrollTop=0}
function more(){openBox(`<form onsubmit="event.preventDefault();(db.extra[D]??=[]).push({id:Date.now()+'x',title:this.task.value,sub:'Personal target',time:this.mins.value+' min'});dialog.close();save()"><input name=task required maxlength=100 placeholder="Add a target for Day ${D}"><p>Minutes <input type=number name=mins min=1 max=600 value=30 required></p><button class=dark>Add target</button></form>`)}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='StudyDesk-'+today+'.json';a.click()}
async function restore(f){if(!f)return;try{let a=JSON.parse(await f.text());if(!a.done||!a.counts||!a.topics||!a.extra||!Array.isArray(a.logs)||!Array.isArray(a.weak)||!Array.isArray(a.opts))throw Error();if(confirm('Replace current progress with this backup?')){db=a;migrate();D=active();save()}}catch{alert('Choose a valid Study Desk backup.')}}
const pad=n=>String(n).padStart(2,'0'),total=a=>a.reduce((s,t)=>s+parseInt(t.time),0),clock=t=>Math.floor(t/60)+'h '+t%60+'m'
function migrate(){
 if(db.version===2)return
 const prior={...db.done}
 for(const [key,value] of Object.entries(prior)){
  const m=key.match(/^([0-9]+)v([A-Za-z0-9_-]{11})$/)
  if(value&&m&&calendar.has(m[2]))db.done[calendar.get(m[2])[0]+'v'+m[2]]=true
 }
 db.version=2
}
function active(){for(let i=1;i<=240;i++)if(!plan(i).every(t=>is(i,t)))return i;return 240}
migrate();D=active()
function render(){
D=Math.min(D,active())
$('header').innerHTML='<div class="flex brand"><span class=logo>'+ic(3)+'</span>Study Desk</div><nav>'+tabs.map((s,i)=>btn(s,'go('+i+')',tab===i?'active':'')).join('')+'</nav>'+btn('DP','go(2)','avatar','Progress and backup')
$('main').innerHTML=[planner,road,progress,resources,semester][tab]()+'<footer class=muted>'+ (ok?'✓ Saved on this browser':'Storage unavailable · export a backup')+' &nbsp; · &nbsp; '+btn('Export backup','backup()','flat')+'</footer>'
}
function planner(){
let a=plan(D),c=count(D),p=Math.round(c/a.length*100),first=Math.min(236,Math.max(1,D-2)),max=active()
let hero=`<section class=hero><div class=eyebrow>GATE CSE 2028</div><h1>Day ${pad(D)} <span>of 240</span></h1><p>${clock(total(a))} planned</p></section>`
let tasks=row('<h2>Today’s targets</h2>',btn(ic(8),'more()','plus','Add target'))+a.map((t,i)=>{
let done=is(D,t),vid=t.id.startsWith('v'),[title,...other]=t.sub.split('|'),id=vid?t.id.slice(1):'',thumb=vid?`<a class=thumb href="${t.url}" target=_blank rel=noopener aria-label="Play ${esc(t.title)}"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" onerror="this.hidden=true"><span>▶</span></a>`:''
let body='<b>'+esc(t.title)+'</b><span>'+esc(title)+'</span>'+(other.length?'<small>'+esc(other.join(' · '))+'</small>':'')
return `<div class="task ${done?'done':''}">${btn(done?ic(5):'','toggle('+i+')','check '+(done?'checked':''),(done?'Undo ':'Complete ')+esc(t.title))}${thumb}<div class=grow>${t.url?`<a class=titlelink href="${esc(t.url)}" target=_blank rel=noopener>${body}</a>`:body}${!vid&&t.res&&!t.refs?btn(t.url?'Open set':t.res==='log'?'Log score':core.includes(t.res)?'Unit syllabus':'Resources','resource('+i+')','flat small'):''}${t.refs?refLinks(t):''}</div><strong>${esc(t.time)}</strong>${/^\d+x$/.test(t.id)?btn('×','removeTask('+i+')','compact','Delete task'):''}</div>`}).join('')
let dial=`<h2>Daily progress</h2><div class=dial><div class=marks></div><i style="transform:rotate(${p*2.6-130}deg)"></i><div class=hub></div><div class=reading><b>${p}%</b><small>${c} of ${a.length} complete</small></div></div><div class=keys>${Array.from({length:5},(_,i)=>first+i).map(n=>`<button ${n>max?'title=Preview':''} onclick="browse(${n})" class="${n===D?'chosen':''}">${pad(n)}</button>`).join('')}</div>`+(D<max?btn('Continue to Day '+pad(D+1),'day('+(D+1)+')','dark space'):D===240?(p===100?'<p>240 study days complete</p>':'<p>Complete your final review</p>'):'<p class=lock>▣ &nbsp; Finish Day '+pad(D)+' to unlock Day '+pad(D+1)+'</p>')
return hero+'<div class=columns><div>'+card(tasks)+'</div><aside>'+card(dial)+row(btn('Current day','day(active())','flat'),btn('Preview day','jump()','flat'))+'</aside></div>'}
function toggle(i){let a=plan(D),t=a[i],k=D+t.id,prev=$('.dial i').style.transform;db.done[k]=!db.done[k];save();let needle=$('.dial i');if(needle&&!matchMedia('(prefers-reduced-motion: reduce)').matches)needle.animate([{transform:prev},{transform:needle.style.transform}],{duration:600,easing:'ease-out'})}
function removeTask(i){let t=plan(D)[i];db.extra[D]=db.extra[D].filter(x=>x!==t);delete db.done[D+t.id];save()}
function resource(i){let t=plan(D)[i],r=t.res;if(t.url)return window.open(t.url,'_blank','noopener');if(core.includes(r))return openBox('<h3>'+names[core.indexOf(r)]+'</h3>'+units(r));if(r==='log')return go(2);subject=r;go(3)}
function units(k){return courses[k].map((t,i)=>'<details><summary>Unit '+(i+1)+'</summary><p>'+esc(t)+'</p></details>').join('')}
function semester(){return examGuide()+sprint()+card(head('Semester IV','DAA, COA and DBMS use GATE lectures. Use the seven days before each exam for university-only material. Pause this planner during those breaks.')+core.map((k,i)=>'<details><summary>'+names[i]+' · '+(i>0&&i<4?'GATE':'Semester')+'</summary>'+units(k)+'</details>').join(''))+card('<h2>Exam reminders</h2><p>25–31 Jan · semester only. Minor starts 1 Feb. Aim to finish Day 32 first.</p><p>19–25 Apr · practicals and semester only. Major starts 26 Apr. Aim to finish Day 92 first.</p>'+events.map(([a,b,t])=>'<div class=line><b>'+fmt(a)+(a===b?'':' – '+fmt(b))+'</b>'+t+'</div>').join(''))}
const videoLink=id=>'https://www.youtube.com/watch?v='+id
const external=(url,title)=>'<a class="titlelink" style="text-decoration:underline;overflow-wrap:anywhere" target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(title)+'</a>'
function browse(n){if(n<=active())day(n);else previewDay(n)}
function picker(n){
 return '<form class="flex wrap" onsubmit="event.preventDefault();previewDay(+this.elements.num.value)"><label>Day <input style="width:86px" aria-label="Day number" name="num" type="number" required min="1" max="240" value="'+n+'"></label><button class="dark">Preview day</button></form>'
}
function jump(){openBox('<h2>Jump to a study day</h2>'+picker(D))}
function mapped(c){
 return '<p>'+external(c.pdf,'PYQs · '+c.ref)+'</p><details><summary>Lecture list · '+c.ids.length+'</summary>'+c.ids.map(id=>{
 let [d,[k,,t,s,g,j]]=calendar.get(id)
 return '<p>'+ (db.done[d+'v'+id]?'✓ ':'')+'D'+d+' · '+(g==='Supplement'?'Supplement':g+' #'+j)+' · '+external(videoLink(id),t)+'</p>'
 }).join('')+'</details>'
}
function coverage(n,edit=false){
 let completed=checks.filter(c=>db.topics[c.key]).length,scheduled=checks.filter(c=>c.due<=n).length
 let h=edit?head('Mastery · '+completed+' / '+checks.length,'Tick after a closed-book explanation and at least 4/5 fresh questions. Legacy topic ticks are separate because the checklist changed.')+bar(100*completed/checks.length):head('By Day '+n+' · '+scheduled+' / '+checks.length+' groups','Planned means all mapped videos are scheduled by this day. Mastery is marked separately in Progress. Open a subject to see what remains.')
 return card(h+Object.keys(matrix).map(k=>{
 let a=checks.filter(c=>c.k===k),videos=lectures.flat().filter(x=>x[0]===k),through=videos.filter(x=>calendar.get(x[1])[0]<=n)
 return '<details data-subject="'+k+'"><summary>'+nice(k)+' · '+a.filter(c=>edit?db.topics[c.key]:c.due<=n).length+'/'+a.length+(edit?' mastered':' planned')+'</summary><p>'+through.length+' / '+videos.length+' videos scheduled · '+through.filter(x=>db.done[calendar.get(x[1])[0]+'v'+x[1]]).length+' ticked</p>'+a.map(c=>'<div style="padding:10px 0;border-top:1px solid #dacbb7"><label>'+(edit?'<input type=checkbox '+(db.topics[c.key]?'checked':'')+' onchange="markTopic(this,\''+c.key+'\')"> ':c.due<=n?'Planned · ':'Later · ')+'<b>'+esc(c.title)+'</b></label><p class=muted>Through D'+c.due+' · '+esc(c.task)+'</p>'+mapped(c)+'</div>').join('')+'</details>'
 }).join(''))
}
function previewDay(n){
 if(!Number.isInteger(n)||n<1||n>240)return
 let ts=plan(n)
 openBox(picker(n)+'<h2>Day '+pad(n)+' · '+clock(total(ts))+'</h2><p>Read only · '+count(n)+' / '+ts.length+' ticked</p>'+row(n>1?btn('‹ Previous','previewDay('+(n-1)+')'):'',n<240?btn('Next ›','previewDay('+(n+1)+')'):'')+ts.map(t=>'<div style="padding:14px 0;border-bottom:1px solid #d6c5ad"><b>'+(is(n,t)?'✓ ':'')+esc(t.title)+'</b> · '+esc(t.time)+'<p>'+esc(t.sub).replaceAll('|','<br>')+'</p>'+(t.refs?refLinks(t):t.url?external(t.url,'Open resource'):'')+'</div>').join('')+coverage(n))
}
function road(){
 const m=active()
 let h=card(head('240 study days','D1–30 · Units 1–2. D31–32 · written checks. D33–90 · Units 3–4 and backlog. D91–92 · written checks. D93–160 · remaining GATE lessons. D161–190 · retrieval and sectionals. D191–240 · 17 mocks with analysis.')+picker(m)+ '<p class="flex wrap">'+[32,92,160,240].map(n=>btn('Day '+n,'previewDay('+n+')','compact')).join('')+'</p>'+btn('Resume Day '+pad(m),'day(active())','dark'))
 for(let i=1;i<=240;i+=7){
  let b=Math.min(240,i+6),ns=Array.from({length:b-i+1},(_,j)=>i+j)
  h+=card('<details '+(i<=m&&m<=b?'open':'')+'><summary>Day '+pad(i)+' – '+pad(b)+' · '+clock(ns.reduce((a,d)=>a+total(plan(d)),0))+'</summary>'+ns.map(n=>{
   let ts=plan(n)
   return '<div class=line><div class=grow><b>Day '+n+' · '+clock(total(ts))+'</b><br><small>'+esc([...new Set(ts.map(t=>t.title.split(' · ')[0]))].slice(0,5).join(' / '))+'</small></div>'+(n<=m?btn(count(n)+' / '+ts.length+' · Open','day('+n+')'):btn('Preview','previewDay('+n+')'))+'</div>'
  }).join('')+'</details>')
 }
 return h
}
function resources(){
 let list=links[subject],vids=lectures.flat().filter(a=>a[0]===subject),base='https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/'
 return card(head('Resources','Anjali AIR 13 · non-NPTEL sources. Supplements are separately labelled. Playlist # is the position at planning time. Follow the linked title.')+'<p>'+external(base+'CS_GATE2027_Syllabus.pdf','Official CS 2027')+' · '+external(base+'GA_GATE2027_Syllabus.pdf','Official GA 2027')+' · '+external('https://gate2027.iitm.ac.in/','Official papers via GATE')+'</p><div class="flex wrap">'+Object.keys(links).map(k=>btn(nice(k),"subject='"+k+"';render()",k===subject?'dark':'')).join('')+'</div>')+card('<h2>'+nice(subject)+'</h2>'+(subject==='TOC'?'<p>Lectures 1–40 previously watched. Review these for the FA check.</p>':'')+Object.entries(playlists).filter(([k])=>k.replace(/^r/,'')===subject||subject==='Discrete'&&['Rec','Graph','Group','Count','Set'].includes(k)||subject==='CD'&&k==='CD2').map(([k,u])=>'<p>'+external(u,k+' playlist')+'</p>').join('')+(vids.length?'<details><summary>Scheduled videos ('+vids.length+')</summary>'+vids.map(([,id,t,,g,j])=>'<p>Day '+calendar.get(id)[0]+' · '+(g==='Supplement'?g:g+' #'+j)+' · '+external(videoLink(id),t)+'</p>').join('')+'</details>':'')+list.map(([l,u],i)=>'<p>'+external(u,l+' · '+(i+1))+'</p>').join(''))
}
function examGuide(){
 const m=active()
 return card(head('Semester checkpoints','Pause study days during exam weeks. Check the full unit text below against your class notes. Semester-only details belong in the seven-day sprint. Move the next paper first when your timetable arrives.')+[[32,'2027-01-25',0],[92,'2027-04-19',2]].map(([n,stop,u])=>{
 let left=Math.max(0,n-m+1),available=Math.max(0,diff(today,stop)-(u===2?Math.max(0,diff(today<'2027-01-25'?'2027-01-25':today,'2027-02-07')):0))
 return '<details><summary>'+(u?'Major':'Minor')+' · Day '+n+' · '+left+' study days left</summary><p>'+available+' calendar slots before '+fmt(stop)+' excluding the minor pause. '+(left>available?'Behind pace. Prioritise the upcoming units below. Keep unfinished backlog for after exams.':'Use remaining slots for breaks or extra practice.')+'</p>'+names.map((name,i)=>'<p><b>Break day '+(i+1)+' · '+name+'</b></p>'+[u,u+1].map(j=>'<p>Unit '+(j+1)+' · '+units4[i][j]+'.</p>').join('').replaceAll('|','. ')).join('')+'<p>Per paper · 60 min per unit, 90 min timed written questions, 45 min corrections. Day 7 · two 90 min papers on weak units and 75 min marking.</p></details>'
 }).join(''))
}

function refLinks(t){
 return '<div style="font-size:14px;line-height:1.8">'+t.refs.map(c=>external(c.pdf,nice(c.k)+' · '+c.ref)).join(' / ')+'</div>'
}

function sprint(){
 return card(head('Exam week checklist','Independent of your study day. Tick only after writing under time pressure. Reorder subjects to match your date sheet.')+[0,2].map(u=>{
  let list=names.flatMap((name,i)=>[u,u+1].map(j=>[name+' · U'+(j+1),courses[core[i]][j],i+'_'+j]))
  return '<details><summary>'+(u?'Major':'Minor')+' · '+list.filter(a=>db.done['exam_'+a[2]]).length+'/12 units checked</summary>'+list.map(([name,t,key])=>'<label style="display:block;padding:12px 0"><input type=checkbox '+(db.done['exam_'+key]?'checked':'')+' onchange="tickExam(this,\'exam_'+key+'\')"> <b>'+esc(name)+'</b><br>'+esc(t)+'</label>').join('')+'</details>'
 }).join(''))
}
function tickExam(el,key){
 db.done[key]=el.checked
 const pos=scrollY
 save()
 document.querySelectorAll('main details')[Number(key.split('_')[2])<2?2:3].open=true
 scrollTo(0,pos)
}
