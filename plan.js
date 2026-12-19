const events=[['2026-12-18','2026-12-20','Tech Srijan'],['2027-01-30','2027-01-30','Attendance review'],['2027-02-01','2027-02-06','Minor exams · Units 1–2'],['2027-02-12','2027-02-13','Sports meet'],['2027-02-26','2027-02-28','Cultural programme'],['2027-03-22','2027-03-27','Mid-sem break'],['2027-04-17','2027-04-17','Last class day'],['2027-04-19','2027-04-24','Practicals & doubts'],['2027-04-22','2027-04-22','Attendance display'],['2027-04-26','2027-05-05','Major exams · Units 3–4'],['2027-05-05','2027-06-30','Session break'],['2027-05-07','2027-05-14','Social work / training'],['2027-05-13','2027-05-13','Semester result'],['2027-07-01','2027-07-10','Registration · second year']]
const start='2026-12-19',end='2028-02-29',date=d=>new Date(d+'T00:00:00Z'),add=(d,n)=>new Date(+date(d)+86400000*n).toISOString().slice(0,10),diff=(a,b)=>Math.round((date(a)-date(b))/86400000),fmt=(d,o={day:'numeric',month:'short'})=>date(d).toLocaleDateString('en-GB',{...o,timeZone:'UTC'}),between=(d,a,b)=>d>=a&&d<=b,ev=d=>events.filter(([a,b])=>between(d,a,b)).map(t=>t[2]).join(' · ')
const minor=d=>between(d,'2027-02-01','2027-02-06'),major=d=>between(d,'2027-04-26','2027-05-05'),exam=d=>minor(d)||major(d),light=d=>exam(d)||between(d,'2027-01-25','2027-01-31')||between(d,'2027-04-12','2027-04-25')||/Tech|Sports|Cultural|training/.test(ev(d))
const core=['BSM-212','BCS-261','BCS-262','BCS-263','ECS-103','ECS-203'],names=['Operational Research','DAA','COA','DBMS','Intro to Data Science','Data Science & Analytics using Python'],codes=core
const units4=[
['Formulate 2 LP models and graph the feasible region|Solve 2 simplex tableaux|Compare Big M and two-phase on 1 LP|Write the dual and check degeneracy','Balance 2 transport tables|Find a minimum-cost allocation and check optimality|Solve 2 Hungarian assignments|Sequence 5 jobs on two machines','Solve a saddle-point game and a mixed game|Reduce a 2×n game by dominance|Draw a PERT network and calculate three slacks|Find the critical path and crash one activity','Draw birth/death transitions|Compute L, W and utilisation for M/M/1|Compare finite and infinite queues|Solve one multi-server queue'],
['Rank 8 growth functions and trace 2 loops|Trace merge, quick, shell and heap sort|Compare counting and comparison sorts|Trace convex hull and matrix multiplication. Solve 2 recurrences','Trace Prim and Kruskal on one graph|Compare Dijkstra and Bellman–Ford|Fill a 0/1 knapsack table and compare greedy|Run Floyd–Warshall on 4 vertices. Model reliability or resource allocation','Draw a 4-queens search tree|Bound one TSP tour and solve subset sum|Insert 6 keys in red-black and B-trees|Compare binomial and Fibonacci heaps','Trace 2 string matches|Write a text justification recurrence|Compare NP-completeness and approximation|Trace a 4-point FFT and a randomized algorithm'],
['Encode 3 IEEE-754 values|Draw the fetch cycle and decode two instructions|Find effective addresses in 4 modes|Trace 4 register transfers and shifts','Trace signed multiply, division and one floating-point addition|Draw a carry lookahead adder and a decimal adjustment circuit|Compute CPI with 2 pipeline stalls|Compare hardwired and microprogrammed control','Compute cache tag, index and offset for 3 mappings|Trace replacement and write policies|Design a RAM bank and compare RAID levels|Trace 4 virtual addresses','Draw a polling timeline|Compare interrupt and DMA transfers|Compute serial transfer time|Diagram peripheral interfaces'],
['Compare file and DB architectures|Draw an ER model for course registration|Identify keys and cardinalities|Convert an extended ER diagram to tables','Write 4 relational algebra queries|Translate 2 queries to tuple and domain calculus|Write 3 joins and 2 grouped subqueries|Create a view and compare triggers, procedures and cursors','Find 3 attribute closures and candidate keys|Decompose to 3NF and BCNF|Verify lossless join and dependency preservation|Compare MVD and join dependencies','Draw precedence graphs for 3 schedules|Check view serializability and recovery|Trace 2PL and timestamp ordering|Recover a log from a checkpoint. Compare distributed storage, validation and MVCC'],
['Map 3 sector use cases|Explain 3 Python components|Analyse one privacy and ethics case|Sketch the data science lifecycle','List analytics stages for a sales dataset|Calculate 4 EDA statistics including range and variance|Plot a histogram and box plot|Write 2 conclusions and one prediction','Define a retention target|Generate 5 customer features|Rank 4 features by relevance|Compare 2 feature selection algorithms','Match 4 charts to data types|Critique an industry dashboard|Plot a multivariate dataset|Write 3 insights from your chart'],
['Sketch lifecycle and roles. Classify 8 fields as structured, semi-structured or unstructured|Compute mean, median and standard deviation|Compare covariance and correlation|Compare normal, binomial and Poisson. Solve 2 distribution questions','Write a loop and 2 Python functions|Filter a list and count with a dictionary|Use tuples, lists, sets and dictionaries. Read CSV and write JSON|Build a 4-cell Jupyter notebook','Slice and broadcast NumPy arrays|Clean and group a Pandas DataFrame|Plot a histogram, pairplot and heatmap using Matplotlib and Seaborn|Build a scikit-learn preprocessing example','Audit nulls and duplicate rows|Detect outliers with IQR|Encode categories and standardize 2 columns|Compare feature selection with PCA']]
const label={Algorithms:'DAA',Discrete:'Discrete Maths',DS:'Data Structures'},nice=k=>label[k]||k
const topics=Object.fromEntries(Object.entries(matrix).map(([k,v])=>[k,v.map(x=>x[0])]))
const calendar=new Map(),checks=[],exercise=Array.from({length:241},()=>[])
lectures.forEach((vs,i)=>vs.forEach(v=>calendar.set(v[1],[i+1,v])))
for(const [k,ms] of Object.entries(matrix))ms.forEach(([title,task,ids],i)=>{
 const due=Math.max(...ids.map(id=>calendar.get(id)[0]))
 checks.push({k,title,task,ids,due,key:'m2_'+k+i})
})
for(const c of checks.slice().sort((a,b)=>b.due-a.due)){
 let d=c.due
 while(exercise[d].length&&d<160)d++
 if(c.due<=30 && d>30 && ['COA','Algorithms','DBMS'].includes(c.k))d=c.due
 exercise[d].push(c)
}
const ga=['Correct 6 errors in articles, agreement and prepositions','Read a passage, justify 3 answers and order 4 sentences','Record 5 idioms. Use each in a new sentence','Estimate shares from a pie chart and a table. Read a contour plot','Solve 4 ratios and successive percentage changes','Simplify 3 logarithms and 2 exponent problems','Complete 4 series and explain their rules','Count 3 arrangements with repetition and 2 selections','Compare areas, surface area and volume after scaling','Calculate an average, variance and conditional probability','Test 3 syllogisms with counterexamples','Solve 3 analogies and infer 2 numerical rules','Mirror, rotate and translate an asymmetric figure','Fold a square twice and predict the cut pattern. Assemble a cube net']
const drills=['Construct an ER diagram with a weak entity and convert it to relations','Draw a 4-bit ripple adder and show the critical carry path','Prove merge sort time and total peak extra space','Write a query using division, then translate it to SQL','Draw a forwarding pipeline and count bubbles','Contrast greedy and DP on the same 3-item knapsack']
const reviewSet=checks.slice().sort((a,b)=>a.due-b.due)
const papers=links.Mocks.filter(x=>x[1].includes('/exam/'))
const pyq=links.C.find(x=>x[1].includes('GO-PDFs'))[1]
function plan(n){
 const out=[],vs=lectures[n-1], put=(id,title,sub,min,res,url)=>out.push({id:'p2_'+id,title,sub,time:min+' min',res,url}),used=()=>out.reduce((m,t)=>m+parseInt(t.time),0)
 for(let [k,id,t,s,g,j] of vs){
  let w=Math.ceil(s/120),nt=Math.max(1,Math.ceil(s/480))
  let code=g==='Supplement'?'Supplement':(g===k?'Video':g)+' #'+j
  if(k==='TOC'&&j===43)code='Lecture 41'
  out.push({id:'v'+id,res:k,title:nice(k)+' · '+code,sub:t.replaceAll('|','·')+'|'+w+' min at 2× · then '+nt+' min notes. Write the key rule and one example.'+(g==='Supplement'?' Outside Anjali PDF. You may use your own notes for this topic.':''),time:w+nt+' min',url:'https://www.youtube.com/watch?v='+id})
 }
 if([31,32,91,92].includes(n)){
  const u=n===31?0:n===32?1:n===91?2:3
  for(let j=0;j<6;j++)put('unit'+j,names[j]+' · Unit '+(u+1),units4[j][u].split('|').join('. ')+'. Pick the 2 hardest prompts. Attempt closed book and mark gaps against the unit list.',35,core[j])
  put('correction','Mark all six papers','Compare each answer with class notes. Log two mistakes per weak paper. Rewrite the lowest scoring answer.',55,'log')
 }else if(n<=90){
  const u=n<=16?0:n<=30?1:n<=62?2:3,b=n-[1,17,33,63][u],j=[0,5,4][b%3],idx=Math.floor(b/3)
  const focus=units4[j][u].split('|')[idx%4]
  const extra=[['Revised simplex and artificial variables. Compare two pivots','Limitations of LP and degeneracy. Give one example'],['Check optimality with MODI and trace one sequencing problem'],['Compare arithmetic and algebraic solutions of a 2×2 game','Calculate EST, LFT and free, total and independent slack'],['Derive steady state M/M/1 with capacity N','Contrast pure birth, pure death and M/M/c assumptions']]
  put('sem',names[j]+' · Unit '+(u+1),idx>=4&&j===0&&extra[u][idx-4]?extra[u][idx-4]:(idx>=4?'Use fresh data without notes. ':'Study the method, then practise. ')+focus+'. Save a worked answer or a runnable notebook.',n<31?40:30,core[j])
  if(n>32&&b%3===1&&used()<217)put('write',names[1+Math.floor(b/3)%3]+' · written practice',units4[1+Math.floor(b/3)%3][u].split('|')[Math.floor(b/9)%4]+'. Write a labelled 5-mark answer.',15,core[1+Math.floor(b/3)%3])
 }else if(n<=160){
  const g=checks.filter(c=>c.k==='Aptitude')[[0,1,1,2,3,3,3,4,4,4,5,5,6,6][(n-93)%ga.length]];put('ga','General Aptitude · timed drill',ga[(n-93)%ga.length]+'. Use a fresh set. Check answers and record accuracy.',25,'Aptitude',g.pdf)
 }else if(n<=190){
  let part=reviewSet.slice(Math.floor((n-161)*checks.length/30),Math.floor((n-160)*checks.length/30))
  for(const c of part)put(c.key,nice(c.k)+' · '+c.title,c.task+' Then solve 5 topic PYQs without notes. Mark mastery only at 4/5 or better.',Math.floor(165/part.length),c.k,c.pdf)
  put('test','Mixed sectional · 15 questions','Take 5 unseen problems per topic above, alternating subjects to reach 15. Use a timer and score guesses separately.',55,'test',pyq)
  put('fix','Review and log','Redo every wrong or guessed question. Log the score and schedule a fresh attempt in 7 study days.',45,'log')
 }else{
  let i=Math.floor((n-191)/3),mode=(n-191)%3,p=papers[i],label=p[1].split('/').pop().replaceAll('-',' ')
  if(!mode){
   put('mock','Full mock '+(i+1)+' · '+label,'One uninterrupted sitting. No notes. If attempted earlier or unavailable, use an unseen official CS paper from Resources.',180,'test',p[1])
   put('log','Record marks and attempts','Log net score, accuracy, unattempted marks and time spent per section. Flag every guess.',30,'log')
   put('audit','Start error review','Classify each loss as concept, calculation, reading or time. Redo the three costliest errors.',60)
  }else if(mode===1){
   put('retry','Blind retry · mock '+(i+1),'Reattempt all incorrect and skipped questions from '+label+' before checking solutions.',105,'test',p[1])
   put('repair','Repair the two weakest topics','Reopen the linked lectures in Progress. Write one counterexample per mistake and solve 5 unseen questions per topic.',105,'test',pyq)
   put('recap','Rebuild the formula sheet','Recall 12 facts without notes. Update the error log and set a reattempt day.',50,'log')
  }else{
   const set=[0,1,2].map(j=>checks[(i*5+j*17)%checks.length])
   set.forEach(c=>put(c.key,nice(c.k)+' · '+c.title,c.task+' Then attempt 6 fresh questions from the same topic.',60,c.k,c.pdf))
   put('weak','Timed weakness retest','Take 12 unseen questions across your two lowest-scoring topics. Record accuracy and redo guessed items.',85,'test',pyq)
  }
 }
 if(!vs.length)exercise[n].forEach(c=>put(c.key,nice(c.k)+' · '+c.title,c.task,15))
 if(vs.length){
  const refs=related(vs),focus=refs.map(c=>nice(c.k)+' · '+c.title)
  const due=exercise[n]
  due.forEach(c=>put(c.key,nice(c.k)+' · '+c.title,c.task,15))
  const old=[1,7,30].filter(i=>i<n).map(i=>'D'+(n-i)+' '+(lectures[n-i-1][0]?.[2].split('|')[0].slice(0,48)||'exam mistakes'))
  put('recall','Recall · notes closed',n===1?'Draw two DFAs. Test 3 accepted and 3 rejected strings per machine.':old.join(' · ')+'. Rebuild one rule and example per day. Check against notes.',15)
  const test=n%7===0,minutes=Math.max(20,Math.min(85,270-used())),num=Math.floor(minutes/5)
  put('pyq', (test?'Weekly test · ':'Practice · ')+num+' PYQs',focus.join(' / ')+'. '+(test?'Mix the last 7 days. Time the attempt. ':'Use today’s lecture topics in order. ')+ 'Keep 2021–24 papers fresh for mocks. Use earlier unseen questions first. The PDF link opens one relevant section per subject. If short, redo flagged ones. Check solutions and log correct / attempted in Progress.',minutes,'test',refs[0].pdf);out.at(-1).refs=refs
  if(used()<240)put('extra','Written recall',n<=30?'Redo two examples from '+focus[0]+' and explain each step in a 5-mark answer.':'Redo the two hardest examples from today. Derive each step, then verify with the lecture.',255-used())
 }
 db.weak.forEach(([t,d,b],i)=>{if(+d===n&&!b)put('weak'+t,'Retry · '+t,'Solve three fresh questions and record the error pattern.',15)})
 return out.concat(db.extra[n]||[])
}
const pages={
 Algorithms:[10,59,68,30,28,17,23,47,69],COA:[88,111,129,128,92,109,133],DBMS:[282,291,293,306,269,285,328],TOC:[611,638,596,639,643,605],DLD:[342,375,382,365,375],C:[563,569,584],DS:[500,544,516,504,23],Discrete:[63,114,107,100,43,24,26],OS:[424,440,452,411,487,422],CD:[178,202,196,149],CN:[237,215,218,226,252,210],Algebra:[161,164,172],Probability:[199,202,210,222],Calculus:[144,146,142],Aptitude:[342,354,274,289,279,239,323]
}
for(let c of checks){
 let vol=['Discrete','Aptitude','Algebra','Probability','Calculus'].includes(c.k)?1:2
 let page=pages[c.k][topics[c.k].indexOf(c.title)]+vol-1
 c.ref='Vol '+vol+' · PDF p. '+page
 c.pdf='https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2025/volume'+vol+'.pdf#page='+page
}
function related(vs){
 return [...new Set(vs.map(v=>v[0]))].map(k=>{
 let a=checks.filter(c=>c.k===k)
 return a.find(c=>vs.some(v=>c.ids.includes(v[1])))||a.reduce((a,b)=>Math.abs(a.due-calendar.get(vs[0][1])[0])<Math.abs(b.due-calendar.get(vs[0][1])[0])?a:b)
 })
}
