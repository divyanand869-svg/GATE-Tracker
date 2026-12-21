const stepNames=['Study','Practise','Finish when']
function lessonBody(t,n,preview){
 const mask=is(n,t)?7:db.steps?.[n+t.id]||0
 const stage=t.exam?'Written check':'Unit '+t.unit+' · Part '+t.part+' of '+t.parts
 const labels=t.exam?['Question 1','Question 2','Check']:stepNames
 return '<div class="lesson"><div class="eyebrow">'+stage+(preview?' · '+t.time:'')+'</div><b>'+esc(t.title)+'</b>'+
 t.steps.map((text,i)=>'<label class="lessonstep">'+(preview?'':'<input type=checkbox '+(mask&(1<<i)?'checked':'')+' onchange="stepTick(\''+t.id+'\','+i+')" >')+'<span><em>'+labels[i]+'</em> '+esc(text)+'</span></label>').join('')+
 (!preview?'<div class=qnote>Tick all three to finish this task. The large tick marks all three.</div>':'')+'</div>'
}
function stepTick(id,i){
 const k=D+id,mask=(db.done[k]?7:db.steps?.[k]||0)^(1<<i)
 ;(db.steps??={})[k]=mask
 db.done[k]=mask===7
 save()
}
function practiceLinks(c){
 return '<div class="prLinks">'+c.chapters.map(a=>external(a.practiceUrl,'PracticePaper · '+esc(a.ref)+' ↗')).join('')+'</div>'
}
let panel=0,courseKey='TOC',expanded='',masterFilter='All'
const panelNames=['Mastery','PYQs','Test scores','Weak topics','Backup']
function showSection(i){panel=i;go(2)}
function progress(){
 return '<div class="tracknav" aria-label="Progress views">'+panelNames.map((x,i)=>'<button class="'+(panel===i?'dark':'')+'" aria-pressed="'+(panel===i)+'" onclick="showSection('+i+')">'+x+'</button>').join('')+'</div>'+[mastery,qProgress,scores,weakness,backups][panel]()
}
function watched(c){return c.ids.filter(id=>db.done[calendar.get(id)[0]+'v'+id]).length}
function masterState(c){
 return db.topics[c.key]?'Mastered':db.masterCheck?.[c.key]?'Retry':watched(c)===c.ids.length?'Ready':'Learning'
}
function chooseCourse(k){courseKey=k;expanded='';masterFilter='All';render()}
function mastery(){
 const count=checks.filter(c=>db.topics[c.key]).length
 const scope=checks.filter(c=>c.k===courseKey)
 const visible=scope.filter(c=>masterFilter==='All'||masterState(c)===masterFilter)
 const picker='<div class="filterrow"><label>Subject<select aria-label="Subject" onchange="chooseCourse(this.value)">'+Object.keys(matrix).map(k=>'<option value="'+k+'" '+(courseKey===k?'selected':'')+'>'+nice(k)+'</option>').join('')+'</select></label><label>Status<select aria-label="Status" onchange="masterFilter=this.value;expanded=\'\';render()">'+['All','Learning','Ready','Retry','Mastered'].map(x=>'<option '+(x===masterFilter?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>'
 return card('<div class="eyebrow">Progress · GATE CSE</div><div class="mh"><h2>Topic mastery</h2><strong>'+count+' / '+checks.length+' topics</strong></div>'+bar(100*count/checks.length)+'<p class="caption">This bar counts topics you can solve independently. Watching videos or ticking daily targets won’t move it.</p><div class="method"><div><b>1 · Recall</b>Do the task from memory.</div><div><b>2 · Test</b>Try 5 fresh questions without notes.</div><div><b>3 · Record</b>Pass with recall and at least 4/5.</div></div>'+picker+
 '<p class="caption">Ready means you’ve ticked the mapped lectures. Open a topic for the self-test. Videos are optional revision.</p>'+
 (visible.map(masteryRow).join('')||'<p>No topics in this view. Select All to see every topic for this subject.</p>'))
}
function masteryRow(c){
 const history=db.masterCheck?.[c.key],passed=!!db.topics[c.key],status=masterState(c)
 const label=history?'Last check '+history.score+'/5 · '+(history.recall?'Recalled':'Recall incomplete')+' · Day '+history.day:passed?'Previously marked as mastered':watched(c)+' / '+c.ids.length+' videos ticked · planned through Day '+c.due
 return `<details class="masterRow" data-key="${c.key}" ${expanded===c.key?'open':''} ontoggle="rememberRow(this)">
 <summary><span><b>${esc(c.title)}</b><small>${label}</small></span><strong class="state ${status}">${status}</strong></summary>
 <div class="self"><h3>1 · Try from memory</h3><p>${esc(c.task)}</p>
 <h3>2 · Solve five questions</h3><p>Choose 5 unseen questions on this topic across the links below. Skip reserved mocks. If the set is too short, use equivalent fresh problems from class. Record PYQ results separately in the PYQ notebook.</p>
 ${practiceLinks(c)}
 <h3>3 · Save your self-test</h3>
 <form onsubmit="event.preventDefault();recordCheck(this,'${c.key}')">
 <label class="claim"><input type=checkbox name="recall"> I completed step 1 without notes.</label>
 <div class="results"><label>Correct <select required name="score" aria-label="Correct out of five"><option value="">— / 5</option>${[0,1,2,3,4,5].map(x=>'<option value="'+x+'">'+x+' / 5</option>').join('')}</select></label>
 <button class="dark">Save check</button>${history||passed?btn('Reset',"clearCheck('"+c.key+"')",'flat').replace('<button ','<button type="button" '):''}</div></form>
 ${status==='Retry'?'<p class="retryText">Retry needed. Revisit the missed step below, then test again with fresh questions.</p>':passed?'<p class="passText">Mastered. Recheck during revision if needed.</p>':''}
 ${reviewVideos(c)}</div></details>`
}
function reviewVideos(c){
 return '<details class="replay"><summary>Stuck? Revisit a lecture ('+c.ids.length+')</summary><p>These are the same videos as Today. Replay only the part you missed. No extra checklist.</p>'+c.ids.map(id=>{
 const [n,[k,,title]]=calendar.get(id)
 return '<p>'+(db.done[n+'v'+id]?'✓ ':'')+'Day '+n+' · '+external(videoLink(id),esc(title))+'</p>'
 }).join('')+'</details>'
}
function rememberRow(el){
 if(!el.isConnected)return
 if(el.open){
  expanded=el.dataset.key
  document.querySelectorAll('.masterRow[open]').forEach(e=>{if(e!==el)e.open=false})
 }else if(expanded===el.dataset.key)expanded=''
}
function recordCheck(f,k){
 const score=Number(f.elements.score.value),recall=f.elements.recall.checked
 ;(db.masterCheck??={})[k]={score,recall,day:active()}
 db.topics[k]=recall&&score>=4
 masterFilter='All';expanded=k;save()
}
function clearCheck(k){
 if(!confirm('Reset only this mastery result? Lecture ticks and PYQ records stay saved.'))return
 delete db.topics[k];if(db.masterCheck)delete db.masterCheck[k]
 masterFilter='All';expanded=k;save()
}
function scores(){return card(head('Test scores','Record mock and sectional scores here. Individual questions are tracked under PYQs.')+`<form class="flex wrap" onsubmit="logTest(event,this)"><input type=date name=d required value="${today}"><input name=t required placeholder="Subject / mock"><input name=s type=number step=any placeholder="Score" required> / <input name=m type=number min=1 value=100 required><button class=dark>Log result</button></form>`+db.logs.map(([d,t,s,m],i)=>'<div class=line><div class=grow>'+esc(d)+' · '+esc(t)+'</div><b>'+esc(s)+' / '+esc(m)+'</b>'+btn('×','db.logs.splice('+i+',1);save()','compact','Delete result')+'</div>').join(''))}
function weakness(){return card(head('Weak topics','Choose a study day for a reattempt and tick once resolved.')+`<form class="flex wrap" onsubmit="event.preventDefault();db.weak.unshift([this.t.value,this.d.value,false]);save()"><input required name=t placeholder="Topic and mistake"><input type=number required name=d min="1" max="240" value="${Math.min(240,D+7)}" aria-label="Review day"><button class=dark>Add review</button></form>`+db.weak.map(([t,d,b],i)=>`<label class=line><input type=checkbox ${b?'checked':''} onchange="db.weak[${i}][2]=this.checked;save()">Day ${esc(d)} · ${esc(t)}</label>`).join(''))}
function backups(){return card(head('Progress backup','Saved on this browser. Export before switching devices or clearing storage.')+'<div class="flex wrap">'+btn('Export JSON','backup()')+'<label class=btn>Restore backup<input hidden type=file accept=".json" onchange="restore(this.files[0])"></label></div>')}
function logTest(e,f){e.preventDefault();if(+f.s.value>+f.m.value)return alert('Score exceeds maximum');db.logs.unshift([f.d.value,f.t.value,f.s.value,f.m.value]);save()}

const compactStyle=document.createElement('style')
compactStyle.textContent=`
.tracknav,.results,.filterrow,.prLinks,.mh,.method{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.tracknav{margin:12px 0 22px}.tracknav button,.self button,.self select,.filterrow select{font:600 15px system-ui;padding:10px 16px}
.mh{justify-content:space-between;margin:7px 0 12px}.mh h2{margin:0}.mh strong{font:600 18px Georgia}
.caption,.replay p,.self p,.lesson,.masterRow small,.method,.claim,.results,.filterrow{font:15px/1.55 system-ui;color:#604d3f}
.method{padding:18px;background:#f7ebda;border-radius:12px;box-shadow:inset 0 1px 4px #80552c20;align-items:start;margin:22px 0}.method div{flex:1 1 185px}.method b{display:block;color:#473020}
.filterrow{gap:18px}.filterrow label{display:grid;gap:4px;font-size:13px}.filterrow select,.self select{border:1px solid #caaf92;border-radius:10px;background:#fffbf5;color:#4b2d1b}
.masterRow{padding:0}.masterRow>summary{display:flex;align-items:center;gap:12px;padding:18px 0;list-style:none}
.masterRow>summary:after{content:'+';font-size:23px}.masterRow[open]>summary:after{content:'−'}
.masterRow span{flex:1}.masterRow b{font:600 20px/1.25 Georgia}.masterRow small{display:block;font-size:13px;margin-top:4px}
.state{color:#73583e;font:600 14px system-ui}.Mastered,.passText{color:#286448!important}.Retry,.retryText{color:#9a3b1e!important}
.self{padding:4px 22px 18px;border-left:2px solid #cf8442;margin-bottom:16px}.self h3{margin:16px 0 4px}.self h3:first-child{margin-top:2px}
.prLinks a{font:600 15px/1.6 system-ui;color:#924213}.results{margin:14px 0}
.claim,.lessonstep{display:flex;gap:10px;align-items:flex-start;cursor:pointer}.claim input,.lessonstep input{flex:0 0 19px;width:19px;height:19px;margin:2px 0;accent-color:#ae5215}
.lessonstep{padding:8px 0}.lessonstep em{font-weight:700;color:#824018;font-style:normal;display:block}.lesson b{display:block;font:600 20px Georgia;color:#35271f;margin:7px 0}
.lesson .eyebrow{font-size:12px}.lesson{margin:10px 0}.byday{padding:15px 0;border-bottom:1px solid #dfcebd}
.task:has(.lesson){align-items:start}.task:has(.lesson)>.check,.task:has(.lesson)>strong{margin-top:10px}
@media(max-width:720px){.tracknav{gap:8px}.tracknav button{font-size:14px;padding:9px 12px}.self{padding:2px 0 12px 10px}.masterRow b{font-size:17px}.method{padding:12px;gap:8px}.method div{flex-basis:100%}.method b{display:inline;margin-right:6px}.task:has(.lesson) .grow{grid-column:1/4;grid-row:2}.task:has(.lesson)>.check{grid-column:1;grid-row:1}.task:has(.lesson)>.grow .lesson{margin:0}.filterrow{gap:8px}.filterrow select{max-width:100%;padding:8px;font-size:14px}}
`
document.head.append(compactStyle)
render()
