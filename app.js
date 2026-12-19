let db={opts:[],done:{},extra:{},counts:{TOC:40},topics:{},logs:[],weak:[]},ok=true
try{Object.assign(db,JSON.parse(localStorage.getItem('desk28')))}catch{ok=false}
let today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'}),clamp=d=>d<start?start:d>end?end:d,D=clamp(today),tab=0,subject='TOC'
const $=q=>document.querySelector(q),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),paths=['M4 5h16v16H4z M8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15','M3 20V4m0 16h18M8 16v-4m5 4V7m5 9V3','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14','M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m3-2v7','M5 12l5 5L20 6','M15 5l-7 7 7 7','M9 5l7 7-7 7','M12 4v16M4 12h16','M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9M12 7v5l3 2','M3 4h18v16H3zM10 9l5 3-5 3z','M5 19l3-1 12-12-3-3L5 15zM4 21h16','M3 10a9 9 0 1 1 2 8M3 4v6h6','M4 6h16M4 12h16M4 18h16']
const ic=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>',btn=(s,f,c='',a='')=>`<button class="${c}" onclick="${f}" aria-label="${a||s.replace(/<[^>]*>/g,'')}" >${s}</button>`,tabs=['Today','Roadmap','Progress','Resources','Exams'],row=(a,b)=>'<div class="row">'+a+b+'</div>',card=s=>'<section class="card">'+s+'</section>',head=(s,t)=>'<h2>'+s+'</h2><p class=muted>'+t+'</p>',bar=p=>'<div class=bar><i style="width:'+p+'%"></i></div>',is=(d,t)=>db.done[d+t.id],count=d=>plan(d).filter(t=>is(d,t)).length,dialog=$('dialog')
function save(){try{localStorage.setItem('desk28',JSON.stringify(db));ok=true}catch{ok=false}render()}
function go(i){tab=i;render();scrollTo(0,0)}
function day(n){if(n>0&&n<=active()){D=n;go(0)}}
function openBox(h){dialog.innerHTML=row('<h3>Study Desk</h3>',btn('Close','dialog.close()','compact'))+'<div class=space>'+h+'</div>';dialog.showModal()}
function more(){openBox(`<form onsubmit="event.preventDefault();(db.extra[D]??=[]).push({id:Date.now()+'x',title:this.task.value,sub:'Personal target',time:this.mins.value+' min'});dialog.close();save()"><input name=task required maxlength=100 placeholder="Add a target for Day ${D}"><p>Minutes <input type=number name=mins min=1 max=600 value=30 required></p><button class=dark>Add target</button></form>`)}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='StudyDesk-'+today+'.json';a.click()}
async function restore(f){if(!f)return;try{let a=JSON.parse(await f.text());if(!a.done||!a.counts||!a.topics||!a.extra||!Array.isArray(a.logs)||!Array.isArray(a.weak)||!Array.isArray(a.opts))throw Error();if(confirm('Replace current progress with this backup?')){db=a;D=active();save()}}catch{alert('Choose a valid Study Desk backup.')}}
const pad=n=>String(n).padStart(2,'0'),total=a=>a.reduce((s,t)=>s+parseInt(t.time),0),clock=t=>Math.floor(t/60)+'h '+t%60+'m'
function active(){for(let i=1;i<=92;i++)if(!plan(i).every(t=>is(i,t)))return i;return 92}
D=active()
function render(){
D=Math.min(D,active())
$('header').innerHTML='<div class="flex brand"><span class=logo>'+ic(3)+'</span>Study Desk</div><nav>'+tabs.map((s,i)=>btn(s,'go('+i+')',tab===i?'active':'')).join('')+'</nav>'+btn('DP','go(2)','avatar','Progress and backup')
$('main').innerHTML=[planner,road,progress,resources,semester][tab]()+'<footer class=muted>'+ (ok?'✓ Saved on this browser':'Storage unavailable · export a backup')+' &nbsp; · &nbsp; '+btn('Export backup','backup()','flat')+'</footer>'
}
function planner(){
let a=plan(D),c=count(D),p=Math.round(c/a.length*100),first=Math.min(88,Math.max(1,D-2)),max=active()
let hero=`<section class=hero><div class=eyebrow>GATE CSE 2028</div><h1>Day ${pad(D)} <span>of 240</span></h1><p>${clock(total(a))} planned</p></section>`
let tasks=row('<h2>Today’s targets</h2>',btn(ic(8),'more()','plus','Add target'))+a.map((t,i)=>{
let done=is(D,t),vid=t.id.startsWith('v'),[title,...other]=t.sub.split('|'),id=vid?t.id.slice(1):'',thumb=vid?`<a class=thumb href="${t.url}" target=_blank rel=noopener aria-label="Play ${esc(t.title)}"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" onerror="this.hidden=true"><span>▶</span></a>`:''
let body='<b>'+esc(t.title)+'</b><span>'+esc(title)+'</span>'+(other.length?'<small>'+esc(other.join(' · '))+'</small>':'')
return `<div class="task ${done?'done':''}">${btn(done?ic(5):'','toggle('+i+')','check '+(done?'checked':''),(done?'Undo ':'Complete ')+esc(t.title))}${thumb}<div class=grow>${t.url?`<a class=titlelink href="${esc(t.url)}" target=_blank rel=noopener>${body}</a>`:body}${!vid&&t.res?btn(t.url?'Open set':t.res==='log'?'Log score':core.includes(t.res)?'Unit syllabus':'Resources','resource('+i+')','flat small'):''}</div><strong>${esc(t.time)}</strong>${/^\d+x$/.test(t.id)?btn('×','removeTask('+i+')','compact','Delete task'):''}</div>`}).join('')
let dial=`<h2>Daily progress</h2><div class=dial><div class=marks></div><i style="transform:rotate(${p*2.6-130}deg)"></i><div class=hub></div><div class=reading><b>${p}%</b><small>${c} of ${a.length} complete</small></div></div><div class=keys>${Array.from({length:5},(_,i)=>first+i).map(n=>`<button ${n>max?'disabled':''} onclick="day(${n})" class="${n===D?'chosen':''}">${pad(n)}</button>`).join('')}</div>`+(D<max?btn('Continue to Day '+pad(D+1),'day('+(D+1)+')','dark space'):D===92&&p===100?'<p>Phase complete · Sem V pending</p>':'<p class=lock>▣ &nbsp; Finish Day '+pad(D)+' to unlock Day '+pad(D+1)+'</p>')
return hero+'<div class=columns><div>'+card(tasks)+'</div><aside>'+card(dial)+row(btn('Current day','day(active())','flat'),btn('Exam dates','go(4)','flat'))+'</aside></div>'}
function toggle(i){let a=plan(D),t=a[i],k=D+t.id,prev=$('.dial i').style.transform;db.done[k]=!db.done[k];save();let needle=$('.dial i');if(needle&&!matchMedia('(prefers-reduced-motion: reduce)').matches)needle.animate([{transform:prev},{transform:needle.style.transform}],{duration:600,easing:'ease-out'})}
function removeTask(i){let t=plan(D)[i];db.extra[D]=db.extra[D].filter(x=>x!==t);delete db.done[D+t.id];save()}
function resource(i){let t=plan(D)[i],r=t.res;if(t.url)return window.open(t.url,'_blank','noopener');if(core.includes(r))return openBox('<h3>'+names[core.indexOf(r)]+'</h3>'+units(r));if(r==='log')return go(2);subject=r;go(3)}
function units(k){return courses[k].map((t,i)=>'<details><summary>Unit '+(i+1)+'</summary><p>'+esc(t)+'</p></details>').join('')}
function semester(){return card(head('Semester IV','DAA, COA and DBMS use GATE lectures. Use the seven days before each exam for university-only material. Pause this planner during those breaks.')+core.map((k,i)=>'<details><summary>'+names[i]+' · '+(i>0&&i<4?'GATE':'Semester')+'</summary>'+units(k)+'</details>').join(''))+card('<h2>Exam reminders</h2><p>25–31 Jan · semester only. Minor starts 1 Feb. Aim to finish Day 32 first.</p><p>19–25 Apr · practicals and semester only. Major starts 26 Apr. Aim to finish Day 92 first.</p>'+events.map(([a,b,t])=>'<div class=line><b>'+fmt(a)+(a===b?'':' – '+fmt(b))+'</b>'+t+'</div>').join(''))}
function road(){let h=card(head('240 study days','Days 1–32 · Minor preparation. Days 33–92 · Major preparation and backlog. Days 93–240 are reserved for the Semester V plan. Breaks never advance your day.')+btn('Resume Day '+pad(active()),'day(active())','dark')),m=active()
for(let i=1;i<=92;i+=7){let b=Math.min(92,i+6);h+=card('<details '+(i<=m&&m<=b?'open':'')+'><summary>Day '+pad(i)+' – '+pad(b)+'</summary>'+Array.from({length:b-i+1},(_,j)=>i+j).map(n=>{let ts=plan(n);return '<div class=line><div class=grow><b>Day '+pad(n)+' · '+clock(total(ts))+'</b><br><small>'+esc([...new Set(ts.map(t=>t.title.split(' · ')[0]))].join(' / '))+'</small></div>'+(n<=m?btn(count(n)+' / '+ts.length+' · Open','day('+n+')'):btn('Preview','previewDay('+n+')','compact'))+'</div>'}).join('')+'</details>')}return h}
function resources(){let list=links[subject],seen=new Set(),vids=lectures.flat().filter(([s,id])=>s===subject&&!seen.has(id)&&seen.add(id))
return card(head('Resources','Anjali · AIR 13 · YouTube, revision and practice')+'<div class="flex wrap">'+Object.keys(links).map(k=>btn(nice(k),"subject='"+k+"';render()",k===subject?'dark':'')).join('')+'</div>')+card('<h2>'+nice(subject)+'</h2>'+(subject==='TOC'?'<p>Lectures 1–40 already watched</p>':'')+Object.entries(playlists).filter(([k])=>k===subject||subject==='Discrete'&&['Count','Group','Graph','Rec','Set'].includes(k)).map(([k,u])=>'<a target=_blank rel=noopener class=line href="'+u+'">'+k+' playlist</a>').join('')+'<details><summary>Scheduled lectures ('+vids.length+')</summary>'+vids.map(([s,id,t])=>'<a target=_blank rel=noopener class=line href="https://www.youtube.com/watch?v='+id+'">'+esc(t)+'</a>').join('')+'</details>'+list.map(([l,u],i)=>'<a class=line target=_blank rel=noopener href="'+esc(u)+'">'+esc(l)+' · '+(i+1)+'</a>').join(''))}

function previewDay(n) {
  const tasks = plan(n);

  let html = `
    <div style="padding:8px">
      <div class="eyebrow">STUDY PLAN PREVIEW</div>
      <h2>Day ${pad(n)}</h2>
      <p class="muted">
        ${clock(total(tasks))} • ${tasks.length} targets
      </p>
  `;

  tasks.forEach((t, i) => {
    html += `
      <div style="
        padding:16px 0;
        border-bottom:1px solid #d8cdbb;
      ">
        <b>${i + 1}. ${esc(t.title)}</b>

        <p style="line-height:1.6;margin:8px 0">
          ${esc(t.sub).replaceAll('|','<br>')}
        </p>

        <strong>⏱ ${esc(t.time)}</strong>

        ${t.url ? `
          <a href="${esc(t.url)}"
             target="_blank"
             rel="noopener"
             style="display:block;margin-top:10px;
             color:#a75520">
             ▶ Open Resource
          </a>
        ` : ''}
      </div>
    `;
  });

  let subjects = {};

  for (let d = 1; d <= n; d++) {
    plan(d).forEach(t => {
      if (t.id.startsWith('v')) {
        const s = t.title.split(' · ')[0];

        if (!subjects[s]) subjects[s] = [];

        subjects[s].push({
          day: d,
          title: t.title,
          topic: t.sub.split('|')[0]
        });
      }
    });
  }

  html += `
    <h3 style="margin-top:28px">
      Planned coverage by Day ${n}
    </h3>
    <p class="muted">
      Scheduled lectures from Day 1 to Day ${n}
    </p>
  `;

  Object.entries(subjects).forEach(([s, list]) => {
    html += `
      <details>
        <summary>
          ${esc(s)} — ${list.length} lectures
        </summary>

        ${list.map(l => `
          <p>
            <b>Day ${l.day} · ${esc(l.title)}</b>
            <br>${esc(l.topic)}
          </p>
        `).join('')}
      </details>
    `;
  });

  html += `
    <div class="row" style="margin-top:22px">
      ${n > 1
        ? btn('← Previous','previewDay('+(n-1)+')')
        : ''}

      ${n < 92
        ? btn('Next →','previewDay('+(n+1)+')')
        : ''}
    </div>

    <p class="muted">
      Read-only preview • Progress remains unchanged
    </p>
    </div>
  `;

  openBox(html);
  dialog.scrollTop = 0;
}
