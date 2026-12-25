/* ---------- STATE & STORAGE ---------- */
const S={cid:null,t:'theory',view:null};
const KEY='microApp.v1';
function load(){let d;try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){}d=d||{};d.att=d.att||[];d.cards=d.cards||{};d.read=d.read||{};d.past=d.past||{};d.ans=d.ans||{};d.mock=d.mock||[];d.reels=d.reels||{};return d;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DATA));}catch(e){}}
let DATA=load();
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
COURSES.sort((a,b)=>a.prio-b.prio);
const C=()=>COURSES.find(c=>c.id===S.cid);
const strip=s=>String(s).replace(/<[^>]+>/g,'');

function mastery(cid,id){const a=DATA.att.filter(x=>x.c===cid&&x.id===id).slice(-3);if(!a.length)return null;let p=0,n=0;a.forEach(x=>x.st.forEach(s=>{n++;p+=s==='first'?1:s==='retry'?0.6:s==='hint'?0.7:0;}));return n?p/n:0;}
function stats(c){
  let w=0,s=0,tried=0;c.gens.forEach(g=>{const m=mastery(c.id,g.id);w+=g.w;if(m!==null){s+=g.w*m;tried++;}});
  const ex=w?10*s/w:null;
  const read=c.theory.filter((_,i)=>DATA.read[c.id+':'+i]).length;
  const pd=c.past.map((_,i)=>DATA.past[c.id+':'+i]).filter(Boolean);const pscore=pd.reduce((a,v)=>a+(v.r==='ok'?1:v.r==='half'?0.5:0),0);
  const tot=c.theory.length+c.past.length+c.gens.length,done=read+pd.length+tried;
  return {ex,tried,gTotal:c.gens.length,read,rTotal:c.theory.length,pDone:pd.length,pTotal:c.past.length,pScore:c.past.length?10*pscore/c.past.length:null,pct:tot?Math.round(100*done/tot):null};
}
function dt(ts){if(!ts)return '';const d=new Date(ts);return d.getDate()+'/'+(d.getMonth()+1);}
function doneTag(s){return s.pct===null?'':s.pct>=100?'✅ Ολοκληρώθηκε':s.pct+'%';}

const MPURL='https://claude.ai/artifact/FnwLeCcYpbnQjSPmgmx6BR';const mpLink=(hash,label)=>'<a class="btn mp" href="'+MPURL+(hash?'#'+hash:'')+'" target="_blank" rel="noopener">'+(label||'✍️ Λύσε το γράφοντας (Math Pad)')+'</a>';
function setTop(){const t=document.getElementById('toptitle'),b=document.getElementById('home');
  if(S.cid){t.innerHTML='<b>'+C().name+'</b><small>'+C().exam+'</small>';b.hidden=false;}else{t.innerHTML='<b>Οι σπουδές μου</b><small>Χειμερινό 2026-27</small>';b.hidden=true;}
  document.querySelector('nav.tabs').hidden=!S.cid;
  document.querySelectorAll('nav.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===S.t));}
function render(){
  setTop();
  if(!S.cid)return S.view==='report'?renderReport():renderHome();
  if(S.view&&S.view.type==='topic')return renderTopic();
  if(S.view&&S.view.type==='past')return renderPastItem();
  if(S.view&&S.view.type==='run')return renderRun();
  if(S.t==='theory')return renderTheory();
  if(S.t==='read')return renderRead();
  if(S.t==='ex')return renderExList();
  if(S.t==='past')return renderPast();
  if(S.t==='cards')return renderCards();
  return renderProg();
}
function go(fn){fn();render();window.scrollTo(0,0);}
function empty(c,what){return '<div class="card"><b>Δεν υπάρχουν ακόμα '+what+' για αυτό το μάθημα.</b><p class="small muted">Υλικό που έχεις: '+esc(c.material||'—')+'</p><p class="small">Τα προσθέτω σιγά σιγά από τα αρχεία σου.</p></div>';}

function renderHome(){
  const now=new Date();now.setHours(0,0,0,0);const days=c=>c.date?Math.round((new Date(c.date+'T00:00:00')-now)/864e5):null;
  const up=COURSES.filter(c=>days(c)!==null&&days(c)>=0).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.prio-b.prio);
  let h='<h2>📅 Επόμενες εξετάσεις</h2><div class="exlist">'+up.map(c=>{const d=days(c),s=stats(c);return '<button class="exrow" data-c="'+c.id+'"><div><b>'+c.name+'</b><br><span>'+esc(c.exam)+(s.rTotal?' · 📄 '+s.read+'/'+s.rTotal+' διαβάστηκαν':'')+'</span></div><span class="d">'+(d===0?'σήμερα':d===1?'αύριο':d+' μέρες')+'</span></button>';}).join('')+'</div>'+
   '<p class="muted small" style="margin-top:14px">Πάτα ένα μάθημα: ανοίγει το <b>📄 Διάβασμα</b>, όλη η θεωρία σε μία σελίδα. Στο τέλος κάθε θέματος πάτα «✓ Το διάβασα».</p><h2>Όλα τα μαθήματα</h2><div class="list">';
  COURSES.forEach(c=>{const s=stats(c);const has=c.theory.length||c.gens.length||c.past.length;
    const bits=[];if(s.rTotal)bits.push('📖 '+s.read+'/'+s.rTotal);if(s.pTotal)bits.push('📝 '+s.pDone+'/'+s.pTotal);if(s.ex!==null&&s.tried)bits.push('✍️ '+s.ex.toFixed(1)+'/10');
    h+='<button class="item" data-c="'+c.id+'"><div class="t"><b>'+c.name+'</b><span>'+esc(c.exam)+'</span>'+(bits.length?'<span>'+bits.join(' · ')+'</span>':'')+'</div>'+(has?(s.pct?'<span class="pill'+(s.pct>=100?' g':'')+'">'+doneTag(s)+'</span>':''):'<span class="pill w">Σύντομα</span>')+'</button>';});
  h+='</div><div class="btns"><button class="btn pri" id="rep">📊 Αναφορά προόδου (όλα τα μαθήματα)</button><button class="btn" id="reels">🎬 Reels θεωρίας</button><a class="btn" href="board.html" style="text-decoration:none">✍️ Πίνακας για τον Claude</a></div>';
  app.innerHTML=h;
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>go(()=>{S.cid=b.dataset.c;S.t=C().theory.length?'read':'theory';S.view=null;CI=0;CSHOW=false;}));
  document.getElementById('rep').onclick=()=>go(()=>{S.view='report';});
  document.getElementById('reels').onclick=()=>openFeed('all');
}
function renderTheory(){const c=C();
  if(!c.theory.length){app.innerHTML='<h2>Θεωρία</h2>'+empty(c,'σημειώσεις');return;}
  const rc=reelCount(c.id);app.innerHTML='<h2>Θεωρία</h2>'+(rc.n?'<button class="reelbtn" id="rlc"><b style="font-size:30px">🎬</b><div>Reels: '+rc.w+'/'+rc.n+' τα είδες<span>Όλη η θεωρία σε βίντεο του 1 λεπτού</span></div></button><div class="btns"><button class="btn pri" id="tqa">🧠 Κουίζ θεωρίας (10 ερωτήσεις)</button>'+(missList(c.id).length?'<button class="btn wa" id="tqm">❌ Τα λάθη μου ('+missList(c.id).length+')</button>':'')+'</div>':'')+'<p class="muted small">Διάβασε ένα θέμα και πάτα «✓ Το διάβασα» στο τέλος.</p><div class="list">'+c.theory.map((x,i)=>{const r=DATA.read[c.id+':'+i];const rs=reelSeen(c.id,i);return '<button class="item" data-i="'+i+'"><div class="t"><b>'+x.t+'</b><span>'+x.s+(rs===null?'':rs?' · 🎬 ✓ είδες το reel':' · 🎬 reel')+(memOfTopic(c.id,i)==='y'?' · 🧠 το θυμάσαι':memOfTopic(c.id,i)==='n'?' · 🤔 να το ξαναδείς':'')+'</span></div><span class="pill'+(r?' g':'')+'">'+(r?'✓ Διαβάστηκε':'Διάβασε')+'</span></button>';}).join('')+'</div>';
  app.querySelectorAll('.item').forEach(b=>b.onclick=()=>go(()=>{S.view={type:'topic',i:+b.dataset.i};}));
  const rl=document.getElementById('rlc');if(rl)rl.onclick=()=>openFeed(c.id);const tq=document.getElementById('tqa');if(tq)tq.onclick=()=>startTQuiz(null);const tm=document.getElementById('tqm');if(tm)tm.onclick=()=>startTQuiz('miss');}
/* 📄 Διάβασμα: όλη η θεωρία σε μία σελίδα, ✓ ανά θέμα (ίδια κλειδιά με DATA.read) */
let RD_HIDE=false;
function renderRead(){const c=C();
  if(!c.theory.length){app.innerHTML='<h2>📄 Διάβασμα</h2>'+empty(c,'σημειώσεις');return;}
  const head=()=>{const s=stats(c);return '<div class="rdbar"><i style="width:'+Math.round(100*s.read/s.rTotal)+'%"></i></div>';};
  const cnt=()=>{const s=stats(c);return s.read===s.rTotal?'🎉 Όλα ('+s.rTotal+')':'📄 '+s.read+'/'+s.rTotal+' διαβάστηκαν';};
  let h='<div class="rdhead"><div id="rdh">'+head()+'</div><div class="rdrow"><span class="small" id="rdc">'+cnt()+'</span><button class="btn pri" id="nxu">⬇️ Επόμενο</button><button class="btn" id="hid">'+(RD_HIDE?'👁 Όλα':'🙈 Κρύψε τα ✓')+'</button></div></div>';
  c.theory.forEach((x,i)=>{const r=!!DATA.read[c.id+':'+i];if(RD_HIDE&&r)return;
    h+='<section class="rd'+(r?' done shut':'')+'" id="rd'+i+'"><h3 data-h="'+i+'">'+x.t+'</h3><p class="muted small" style="margin:0">'+x.s+(r?' · <i>πάτα τον τίτλο για να το ξαναδείς</i>':'')+'</p><div class="rdb">'+x.h+'<div class="btns"><button class="btn'+(r?'':' pri')+'" data-k="'+i+'">'+(r?'✓ Διαβάστηκε (πάτα για αναίρεση)':'✓ Το διάβασα')+'</button></div></div></section>';});
  app.innerHTML=h;
  const tb=document.querySelector('.top');if(tb)document.documentElement.style.setProperty('--toph',tb.offsetHeight+'px');
  const nextUnread=from=>{for(let i=from;i<c.theory.length;i++)if(!DATA.read[c.id+':'+i])return i;for(let i=0;i<from;i++)if(!DATA.read[c.id+':'+i])return i;return -1;};
  const jump=i=>{const el=document.getElementById('rd'+i);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});};
  document.getElementById('nxu').onclick=()=>{const i=nextUnread(0);if(i<0)return toast('🎉 Τα διάβασες όλα!');jump(i);};
  document.getElementById('hid').onclick=()=>{RD_HIDE=!RD_HIDE;renderRead();};
  app.querySelectorAll('[data-h]').forEach(t=>t.onclick=()=>{const sec=t.parentNode;if(sec.classList.contains('done'))sec.classList.toggle('shut');});
  app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const i=+b.dataset.k,k=c.id+':'+i,sec=document.getElementById('rd'+i);
    if(DATA.read[k]){delete DATA.read[k];save();sec.classList.remove('done','shut');b.classList.add('pri');b.textContent='✓ Το διάβασα';}
    else{DATA.read[k]=Date.now();save();sec.classList.add('done','shut');b.classList.remove('pri');b.textContent='✓ Διαβάστηκε (πάτα για αναίρεση)';
      if(RD_HIDE)sec.remove();const n=nextUnread(i+1);if(n>=0&&n!==i)setTimeout(()=>jump(n),250);}
    document.getElementById('rdh').innerHTML=head();document.getElementById('rdc').textContent=cnt();});
}
function renderTopic(){const c=C(),i=S.view.i,x=c.theory[i],k=c.id+':'+i,r=DATA.read[k];setTimeout(()=>{const a=document.getElementById('rlt');if(a)a.onclick=()=>openFeed(c.id,c.id+':'+i);['tqt','tqt2'].forEach(id=>{const b=document.getElementById(id);if(b)b.onclick=()=>startTQuiz(i);});const ag=document.getElementById('aigo2');if(ag)ag.onclick=()=>askClaude({course:c.name,topic:strip(x.t),scene:''},document.getElementById('aiq2').value.trim());const my=document.getElementById('mmy'),mn=document.getElementById('mmn');if(my)my.onclick=()=>{setMem(c.id,i,'y');renderTopic();};if(mn)mn.onclick=()=>{setMem(c.id,i,'n');renderTopic();};},0);
  const rf=reelFor(c.id,i);app.innerHTML='<button class="back" id="bk">‹ Θεωρία</button><h2>'+x.t+'</h2><p class="muted small">'+x.s+'</p>'+(rf?'<div class="btns"><button class="btn pri" id="rlt">🎬 Δες το σε reel (1′)</button><button class="btn" id="tqt">🧠 Κουίζ θέματος</button></div>':'')+x.h+(rf?'<div class="btns"><button class="btn" id="tqt2">🧠 Κάνε το κουίζ του θέματος</button></div>':'')+'<div class="card"><b>🤖 Δεν κατάλαβες κάτι;</b><textarea id="aiq2" rows="2" placeholder="Γράψε την απορία σου…" style="width:100%;background:var(--bg);color:var(--ink);border:1.5px solid var(--line);border-radius:12px;padding:10px;font:15px var(--f)"></textarea><div class="btns"><button class="btn pri" id="aigo2">🤖 Ρώτα το AI</button></div><p class="small muted">Απαντά εδώ, χωρίς σύνδεση.</p></div><div class="card"><b>Το θυμάσαι;</b><div class="btns"><button class="btn'+(memOfTopic(c.id,i)==='y'?' pri':'')+'" id="mmy">🧠 Το θυμάμαι</button><button class="btn'+(memOfTopic(c.id,i)==='n'?' wa':'')+'" id="mmn">🤔 Δεν το θυμάμαι</button></div><p class="small muted">Ό,τι δεν θυμάσαι μπαίνει πρώτο στα reels («🤔 Να ξαναδώ»).</p></div>'+
   '<div class="btns" style="margin-top:6px"><button class="btn '+(r?'':'pri')+'" id="rd">'+(r?'✓ Διαβάστηκε (πάτα για αναίρεση)':'✓ Το διάβασα')+'</button>'+(i+1<c.theory.length?'<button class="btn" id="nx">Επόμενο θέμα ›</button>':'')+'</div>'+(stats(c).read===c.theory.length?'<div class="card" style="text-align:center"><b>🎉 Διάβασες όλη τη θεωρία του μαθήματος!</b><p class="small">Επόμενο: 📝 Θέματα και ✍️ Ασκήσεις.</p></div>':'');
  document.getElementById('bk').onclick=()=>go(()=>{S.view=null;});
  document.getElementById('rd').onclick=()=>{if(DATA.read[k])delete DATA.read[k];else DATA.read[k]=Date.now();save();renderTopic();};
  const nx=document.getElementById('nx');if(nx)nx.onclick=()=>go(()=>{if(!DATA.read[k]){DATA.read[k]=Date.now();save();}S.view={type:'topic',i:i+1};});}
function renderPast(){const c=C();
  if(!c.past.length){app.innerHTML='<h2>Παλιά θέματα</h2>'+empty(c,'παλιά θέματα');return;}
  const lab={ok:'✓ Σωστά',half:'½ Μισό',bad:'✗ Ξανά'};
  app.innerHTML='<h2>Παλιά θέματα</h2><p class="muted small">Λύσε το θέμα στο χαρτί, μετά δες τη λύση και σημείωσε πώς πήγε.</p><div class="list">'+c.past.map((x,i)=>{const v=DATA.past[c.id+':'+i];return '<button class="item" data-i="'+i+'"><div class="t"><b>'+x.t+'</b><span>'+x.s+'</span></div><span class="pill '+(v?(v.r==='ok'?'g':'w'):'')+'">'+(v?lab[v.r]:'Λύσε')+'</span></button>';}).join('')+'</div>';
  app.querySelectorAll('.item').forEach(b=>b.onclick=()=>go(()=>{S.view={type:'past',i:+b.dataset.i,show:false};}));}
function renderPastItem(){const c=C(),i=S.view.i,x=c.past[i],k=c.id+':'+i,v=DATA.past[k];
  let h='<button class="back" id="bk">‹ Παλιά θέματα</button><h2>'+x.t+'</h2><div class="card given">'+x.q+'</div><div class="btns"><button class="btn" data-say="q">🔊 Άκου το θέμα</button></div>';
  if(x.steps&&x.steps.length)h+='<div class="card"><b>✍️ Λύσε το βήμα-βήμα</b><p class="small">Γράφεις την απάντηση σε κάθε ερώτημα και σου λέει αν είναι σωστή. Έχει υπόδειξη, λύση βήματος και παράλειψη.</p><div class="btns"><button class="btn pri" id="run">Ξεκίνα ('+x.steps.length+' βήματα)</button></div></div>';
  h+='<div class="card"><b>📝 Η απάντησή μου</b><p class="small muted">Γράψε εδώ τη λύση σου (ή στο χαρτί). Αποθηκεύεται μόνη της.</p><textarea class="rep" id="myans" style="min-height:140px" placeholder="Γράψε την απάντησή σου…">'+esc(DATA.ans[k]||'')+'</textarea></div>';
  if(!S.view.show)h+='<div class="btns"><button class="btn'+(x.steps?'':' pri')+'" id="sh">Δείξε όλη τη λύση</button></div>';
  else h+='<div class="card"><span class="lbl muted small">ΛΥΣΗ</span>'+x.sol+'<div class="btns"><button class="btn" data-say="sol">🔊 Άκου τη λύση</button></div></div><div class="card"><b>Πώς πήγε;</b><div class="btns"><button class="btn pri" data-r="ok">✓ Το έλυσα σωστά</button><button class="btn" data-r="half">½ Μισό</button><button class="btn wa" data-r="bad">✗ Δεν το έλυσα</button></div>'+(v?'<p class="small muted">Τελευταία φορά: '+({ok:'σωστά',half:'μισό',bad:'δεν το έλυσες'})[v.r]+(v.sc?' (βήματα '+v.sc+')':'')+(v.n>1?' · '+v.n+' προσπάθειες':'')+'</p>':'')+'</div>';
  app.innerHTML=h;
  document.getElementById('bk').onclick=()=>go(()=>{S.view=null;});
  const ta=document.getElementById('myans');ta.oninput=()=>{const t=ta.value.trim();if(t)DATA.ans[k]=ta.value;else delete DATA.ans[k];save();};
  app.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>readAloud(b.dataset.say==='q'?x.q:x.sol));
  const rn=document.getElementById('run');if(rn)rn.onclick=()=>startPastRun(i);
  const sh=document.getElementById('sh');if(sh)sh.onclick=()=>{S.view.show=true;renderPastItem();};
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const o=DATA.past[k];DATA.past[k]={r:b.dataset.r,ts:Date.now(),n:(o?o.n||1:0)+1};save();go(()=>{S.view=null;});});}
function startPastRun(i){const x=C().past[i];RUN={g:{id:'past:'+i,title:x.t},i:-1,pastI:i,ex:{st:x.q,steps:x.steps},k:0,res:x.steps.map(()=>({st:null,tries:0,hints:0,mk:[]})),sel:null,msg:'',showHints:0,t0:Date.now(),saved:false};S.view={type:'run'};render();window.scrollTo(0,0);clearInterval(TIMER);TIMER=setInterval(()=>{const el=document.getElementById('tm');if(el)el.textContent=clock();},1000);}
function renderExList(){const c=C();
  if(!c.gens.length){app.innerHTML='<h2>Ασκήσεις</h2>'+empty(c,'ασκήσεις');return;}
  const mk=DATA.mock.filter(x=>x.c===c.id);const mockCard=c.mock?'<div class="card given"><b>🧪 Δοκιμαστικό διαγώνισμα</b><p class="small">3 θέματα σαν της εξέτασης, νέοι αριθμοί κάθε φορά, '+c.mock.min+' λεπτά. Στο τέλος παίρνεις βαθμό /10.</p>'+(mk.length?'<p class="small muted">Προηγούμενα: '+mk.slice(-5).map(x=>x.score.toFixed(1)+' ('+dt(x.ts)+')').join(' · ')+'</p>':'')+'<div class="btns"><button class="btn pri" id="mock">Ξεκίνα δοκιμαστικό</button></div></div>':'';
  app.innerHTML='<h2>Ασκήσεις</h2>'+mockCard+'<p class="muted small">Κάθε φορά νέοι αριθμοί. Λύσε στο χαρτί, γράψε την απάντηση εδώ.</p><div class="list">'+c.gens.map((g,i)=>{const m=mastery(c.id,g.id);const pill=m===null?'<span class="pill">Νέο</span>':'<span class="pill '+(m>=0.7?'g':'w')+'">'+Math.round(m*100)+'%</span>';return '<button class="item" data-i="'+i+'"><div class="t"><b>'+g.title+'</b><span>'+g.sub+'</span></div>'+pill+'</button>';}).join('')+'</div>';
  app.querySelectorAll('.item').forEach(b=>b.onclick=()=>startRun(+b.dataset.i));const mb=document.getElementById('mock');if(mb)mb.onclick=startMock;}
function startMock(){const c=C();const parts=c.mock.groups.map((grp,gi)=>{const g=c.gens.find(x=>x.id===R(grp))||c.gens[0];const e=g.make();return {g,e,gi};});
  const st=parts.map(p=>'<p><b>Θέμα '+(p.gi+1)+'</b> ('+p.g.title+'): '+p.e.st+'</p>').join('');
  const steps=[];parts.forEach(p=>p.e.steps.forEach(x=>steps.push(Object.assign({},x,{q:'<b>Θέμα '+(p.gi+1)+'</b> · '+x.q}))));
  RUN={g:{id:'mock',title:'🧪 Δοκιμαστικό'},i:-1,mock:true,limit:c.mock.min*60,parts:parts.map(p=>p.g.id),ex:{st,steps},k:0,res:steps.map(()=>({st:null,tries:0,hints:0,mk:[]})),sel:null,msg:'',showHints:0,t0:Date.now(),saved:false};
  S.view={type:'run'};render();window.scrollTo(0,0);clearInterval(TIMER);TIMER=setInterval(()=>{const el=document.getElementById('tm');if(el)el.textContent=clock();},1000);}
function mockScore(){const n=RUN.res.length;let p=0;RUN.res.forEach(r=>{p+=r.st==='first'?1:r.st==='retry'?0.75:r.st==='hint'?0.5:0;});return 10*p/n;}

let RUN=null,TIMER=null;
function startRun(i){const g=C().gens[i];const ex=g.make();RUN={g,i,ex,k:0,res:ex.steps.map(()=>({st:null,tries:0,hints:0,mk:[]})),sel:null,msg:'',showHints:0,t0:Date.now(),saved:false};S.view={type:'run'};render();window.scrollTo(0,0);clearInterval(TIMER);TIMER=setInterval(()=>{const el=document.getElementById('tm');if(el)el.textContent=clock();},1000);}
function clock(){let s=Math.floor((Date.now()-RUN.t0)/1000);if(RUN.mock){const left=RUN.limit-s;if(left<=0)return '⏰ Τέλος χρόνου';s=left;return '⏳ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function renderRun(){
  const {g,ex,k,res}=RUN;let h='<button class="back" id="bk">'+(RUN.tq!==undefined?'‹ Πίσω':RUN.pastI!=null?'‹ Παλιά θέματα':'‹ Ασκήσεις')+'</button><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><h2>'+g.title+'</h2><span class="timer" id="tm">'+clock()+'</span></div><div class="card given">'+ex.st+'</div>';
  ex.steps.forEach((s,j)=>{if(j>k)return;const r=res[j],done=r.st!==null;
    h+='<div class="card step '+(done?(r.st==='skip'?'skip':'done'):'cur')+'"><span class="lbl">Βήμα '+(j+1)+' από '+ex.steps.length+(done?'':' <button class="btn" data-sayq="'+j+'" style="padding:4px 10px;margin-left:6px">🔊</button>')+'</span><div>'+s.q+'</div>';
    if(done){h+='<div class="ok">'+(r.st==='first'?'✓ Σωστό με την πρώτη!':r.st==='retry'||r.st==='hint'?'✓ Σωστό':r.st==='sol'?'Είδες τη λύση':'Παράλειψη')+'<div style="margin-top:4px">'+s.sol+'</div>'+(s.reel&&r.st!=='first'?reelBtn(s.reel):'')+'</div>';}
    else{
      if(s.kind==='num')h+='<input class="ans" id="ans" inputmode="decimal" autocomplete="off" placeholder="Η απάντησή σου (π.χ. 7,5 ή 1/3)">';
      else h+='<div class="list">'+s.opts.map((o,oi)=>'<button class="opt'+(RUN.sel===oi?' sel':'')+'" data-o="'+oi+'">'+o+'</button>').join('')+'</div>';
      for(let q=0;q<RUN.showHints&&q<s.hints.length;q++)h+='<div class="hint">💡 '+s.hints[q]+'</div>';
      if(RUN.msg)h+='<div class="fb bad">'+RUN.msg+'</div>'+(s.reel&&r.tries?reelBtn(s.reel):'');
      if(s.kind==='num')h+='<details class="padbox" id="padbox"'+(localStorage.getItem('pad.open')==='0'?'':' open')+'><summary class="btn">✍️ Γράψε τη λύση με το δάχτυλο</summary><div id="padhost"></div></details>';
      h+='<div class="btns"><button class="btn pri" id="chk">Έλεγχος</button>'+(s.hints.length>RUN.showHints?'<button class="btn" id="hn">💡 Υπόδειξη</button>':'')+'<button class="btn" id="sl">Λύση βήματος</button><button class="btn wa" id="sk">Παράλειψη</button></div>';}
    h+='</div>';});
  if(k>=ex.steps.length){const sc=res.filter(r=>r.st==='first').length,ok=res.filter(r=>['first','retry','hint'].includes(r.st)).length;finishSave();
    if(RUN.mock){const g=mockScore(),used=Math.round((Date.now()-RUN.t0)/60000);h+='<div class="card given"><h3>🧪 Βαθμός δοκιμαστικού: '+g.toFixed(1)+'/10</h3><p class="small">Χρόνος: '+used+' λεπτά από '+Math.round(RUN.limit/60)+' · σωστά με την πρώτη = 1 μονάδα, μετά από λάθος = ¾, με υπόδειξη = ½, λύση/παράλειψη = 0.</p><p>'+(g>=6?'✅ Πάνω από 6: σε καλό δρόμο.':g>=5?'🟡 Οριακά (5–6). Δες τα λάθη και ξανά.':'🔴 Κάτω από 5. Διάβασε τη θεωρία των θεμάτων που έχασες.')+'</p></div>';}
    h+='<div class="card"><h3>Τέλος άσκησης · '+clock()+'</h3><p>Σωστά με την πρώτη: <b>'+sc+'/'+res.length+'</b> · Σωστά συνολικά: <b>'+ok+'/'+res.length+'</b></p><div class="btns">'+(RUN.tq!==undefined?'<button class="btn pri" id="again">Νέο κουίζ</button><button class="btn" id="bk2">Πίσω στη θεωρία</button>':RUN.pastI!=null?'<button class="btn pri" id="again">Ξανά από την αρχή</button><button class="btn" id="bk2">Πίσω στα θέματα</button>':'<button class="btn pri" id="again">Νέα άσκηση (ίδιος τύπος)</button><button class="btn" id="bk2">Λίστα ασκήσεων</button>')+'</div></div>';}
  app.innerHTML=h;
  document.getElementById('bk').onclick=leaveRun;
  {const ph=document.getElementById('padhost');if(ph&&window.mountPad)mountPad(ph,RUN.ex.steps[RUN.k]);const pb=document.getElementById('padbox');if(pb)pb.ontoggle=()=>{try{localStorage.setItem('pad.open',pb.open?'1':'0');}catch(e){}};}
  const a=document.getElementById('again');if(a)a.onclick=()=>RUN.tq!==undefined?startTQuiz(RUN.tq):RUN.mock?startMock():RUN.pastI!=null?startPastRun(RUN.pastI):startRun(RUN.i);
  const b2=document.getElementById('bk2');if(b2)b2.onclick=leaveRun;
  app.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{RUN.sel=+o.dataset.o;RUN.msg='';renderRun();});
  const ck=document.getElementById('chk');if(ck)ck.onclick=check;
  const hn=document.getElementById('hn');if(hn)hn.onclick=()=>{RUN.showHints++;RUN.res[RUN.k].hints++;renderRun();};
  const sl=document.getElementById('sl');if(sl)sl.onclick=()=>advance('sol');
  const sk=document.getElementById('sk');if(sk)sk.onclick=()=>advance('skip');
  app.querySelectorAll('[data-sayq]').forEach(b=>b.onclick=()=>{const s=RUN.ex.steps[+b.dataset.sayq];readAloud(RUN.tq!==undefined?'Κουίζ. '+s.q:s.q);});
  if(RUN.k===0&&!RUN._said)RUN._said=1;
  app.querySelectorAll('[data-reel]').forEach(b=>b.onclick=()=>openReelRef(b.dataset.reel));
  const inp=document.getElementById('ans');if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')check();});
}
function check(){const s=RUN.ex.steps[RUN.k],r=RUN.res[RUN.k];
  if(s.kind==='num'){const el=document.getElementById('ans');const val=el.value;const u=evalExpr(val);if(isNaN(u)){RUN.msg='Γράψε έναν αριθμό (π.χ. 7,5 ή −0,25 ή 1/3).';renderRun();return;}
    r.tries++;const j=judge(u,s.ans,s.tol);if(j.ok)return advance(r.hints?'hint':r.tries>1?'retry':'first');r.mk.push(j.mk);RUN.msg=j.msg;renderRun();const e2=document.getElementById('ans');if(e2)e2.value=val;}
  else{if(RUN.sel===null){RUN.msg='Διάλεξε μια απάντηση.';renderRun();return;}r.tries++;if(RUN.tq!==undefined)quizHook(s,RUN.sel===s.ans&&r.tries===1);if(RUN.sel===s.ans)return advance(r.hints?'hint':r.tries>1?'retry':'first');r.mk.push('mc');RUN.msg='Όχι αυτό. Ξαναδοκίμασε ή πάρε υπόδειξη.';renderRun();}}
function advance(st){RUN.res[RUN.k].st=st;RUN.k++;RUN.sel=null;RUN.msg='';RUN.showHints=0;renderRun();const cur=document.querySelector('.step.cur');if(cur)cur.scrollIntoView({behavior:'smooth',block:'center'});}
function finishSave(){if(RUN.saved)return;RUN.saved=true;clearInterval(TIMER);
  if(!RUN.res.some(r=>r.st))return;
  if(RUN.mock){DATA.mock.push({c:S.cid,ts:Date.now(),score:mockScore(),dur:Math.round((Date.now()-RUN.t0)/1000),done:RUN.res.filter(r=>r.st).length,n:RUN.res.length,parts:RUN.parts});save();return;}
  if(RUN.pastI!=null){const n=RUN.res.length,ok=RUN.res.filter(r=>['first','retry','hint'].includes(r.st)).length,fr=ok/n,pk=S.cid+':'+RUN.pastI,o=DATA.past[pk];DATA.past[pk]={r:fr>=0.8?'ok':fr>=0.4?'half':'bad',ts:Date.now(),n:(o?o.n||1:0)+1,sc:ok+'/'+n};}
  DATA.att.push({c:S.cid,id:RUN.g.id,ts:Date.now(),dur:Math.round((Date.now()-RUN.t0)/1000),st:RUN.res.map(r=>r.st||'skip'),mk:RUN.res.flatMap(r=>r.mk)});if(DATA.att.length>1500)DATA.att=DATA.att.slice(-1500);save();}
function leaveRun(){if(RUN&&RUN.k>0&&RUN.k<RUN.ex.steps.length)finishSave();clearInterval(TIMER);go(()=>{S.view=null;});}

let CI=0,CSHOW=false;
function renderCards(){const c=C(),L=c.cards;if(!L.length){app.innerHTML='<h2>Τύποι</h2>'+empty(c,'κάρτες τύπων');return;}
  if(CI>=L.length)CI=0;const cd=L[CI];const st=DATA.cards[c.id+':'+CI]||{y:0,n:0};
  app.innerHTML='<h2>Τύποι για απομνημόνευση</h2><p class="muted small">Σκέψου την απάντηση, μετά πάτα «Δείξε». Κάρτα '+(CI+1)+'/'+L.length+'</p><div class="card given" style="min-height:150px;justify-content:center;text-align:center"><div style="font-size:1.2rem;font-weight:700">'+cd[0]+'</div><div class="btns" style="justify-content:center"><button class="btn" id="csay">🔊</button></div>'+(CSHOW?'<div class="f" style="font-size:1.1rem;text-align:center"><div>'+cd[1]+'</div></div>':'')+'</div>'+(CSHOW?'<div class="btns"><button class="btn pri" id="cy">✓ Το ήξερα</button><button class="btn wa" id="cn">✗ Δεν το ήξερα</button></div>':'<div class="btns"><button class="btn pri" id="cs">Δείξε</button><button class="btn" id="cnx">Επόμενη ›</button></div>')+'<p class="small muted">Αυτή η κάρτα: ✓ '+st.y+' · ✗ '+st.n+'</p>';
  const sy=document.getElementById('csay');if(sy)sy.onclick=()=>readAloud(CSHOW?cd[1]:cd[0]);
  const nx=()=>{CSHOW=false;CI=(CI+1)%L.length;renderCards();};
  const s=document.getElementById('cs');if(s)s.onclick=()=>{CSHOW=true;renderCards();};
  const n=document.getElementById('cnx');if(n)n.onclick=nx;
  const mark=k=>{const key=c.id+':'+CI;const v=DATA.cards[key]||{y:0,n:0};v[k]++;DATA.cards[key]=v;save();nx();};
  const y=document.getElementById('cy');if(y)y.onclick=()=>mark('y');
  const no=document.getElementById('cn');if(no)no.onclick=()=>mark('n');}

function courseReport(c){const s=stats(c);let t='\n== '+c.name+' ('+c.exam+')\n';
  if(!(c.theory.length||c.gens.length||c.past.length))return t+'  (χωρίς υλικό ακόμα)\n';
  t+='  Ολοκλήρωση: '+doneTag(s)+'\n';const mks=DATA.mock.filter(x=>x.c===c.id);if(mks.length)t+='  Δοκιμαστικά: '+mks.map(x=>x.score.toFixed(1)+'/10 ('+dt(x.ts)+', '+Math.round(x.dur/60)+'′, '+x.done+'/'+x.n+' βήματα, '+(x.parts||[]).join('+')+')').join(' · ')+'\n';
  if(s.rTotal){t+='  Θεωρία: διάβασε '+s.read+'/'+s.rTotal+'\n';c.theory.forEach((x,i)=>{const r=DATA.read[c.id+':'+i];t+='   '+(r?'✓ '+strip(x.t)+' ('+dt(r)+')':'✗ '+strip(x.t))+'\n';});}
  if(s.pTotal){t+='  Παλιά θέματα: '+s.pDone+'/'+s.pTotal+' · βαθμός '+(s.pScore===null?'—':s.pScore.toFixed(1))+'/10\n';c.past.forEach((x,i)=>{const v=DATA.past[c.id+':'+i];if(v)t+='   - '+strip(x.t)+': '+({ok:'σωστά',half:'μισό',bad:'λάθος'})[v.r]+(v.sc?' βήματα '+v.sc:'')+(v.n>1?' ('+v.n+' φορές)':'')+' ('+dt(v.ts)+')\n';});
    c.past.forEach((x,i)=>{const a=DATA.ans[c.id+':'+i];if(a)t+='   ✎ Απάντηση σε «'+strip(x.t)+'»: '+a.replace(/\s+/g,' ').slice(0,700)+'\n';});}
  if(s.gTotal){t+='  Ασκήσεις: εκτίμηση '+s.ex.toFixed(1)+'/10 · τύποι '+s.tried+'/'+s.gTotal+'\n';
    c.gens.forEach(g=>{const a=DATA.att.filter(x=>x.c===c.id&&x.id===g.id);if(!a.length){t+='   - '+strip(g.title)+': καμία\n';return;}const st=a.flatMap(x=>x.st),mk=a.flatMap(x=>x.mk),cnt=k=>st.filter(z=>z===k).length;
      t+='   - '+strip(g.title)+': '+a.length+' ασκ., '+Math.round(mastery(c.id,g.id)*100)+'% · 1η '+cnt('first')+', μετά '+(cnt('retry')+cnt('hint'))+', λύση '+cnt('sol')+', skip '+cnt('skip')+' · λάθη κόμμα '+mk.filter(m=>m==='decimal').length+', πρόσημο '+mk.filter(m=>m==='sign').length+', άλλα '+mk.filter(m=>m==='other'||m==='mc').length+' · '+Math.round(a.reduce((z,x)=>z+x.dur,0)/60)+'′\n';});}
  t+=reelReport(c);
  if(c.cards.length){let y=0,n=0,weak=[];c.cards.forEach((cd,i)=>{const v=DATA.cards[c.id+':'+i];if(v){y+=v.y;n+=v.n;if(v.n>v.y)weak.push(strip(cd[0]));}});if(y+n)t+='  Κάρτες: ✓'+y+' ✗'+n+(weak.length?' · δύσκολες: '+weak.join('; '):'')+'\n';}
  return t;}
function fullReport(){return 'ΑΝΑΦΟΡΑ ΠΡΟΟΔΟΥ ('+new Date().toLocaleString('el-GR')+')\n'+COURSES.map(courseReport).join('');}
function reportBox(text){return '<div class="card"><h3>Αναφορά για τον Claude</h3><p class="small">Πάτα «Αντιγραφή» και κάνε επικόλληση στη συνομιλία.</p><textarea class="rep" id="rep" readonly>'+esc(text)+'</textarea><div class="btns"><button class="btn pri" id="cp">Αντιγραφή</button></div><p class="small" id="cpm"></p></div>';}
function wireCopy(){const b=document.getElementById('cp');if(!b)return;b.onclick=()=>{const ta=document.getElementById('rep');const fb=()=>{ta.focus();ta.select();ta.setSelectionRange(0,999999);document.getElementById('cpm').textContent='Το κείμενο επιλέχθηκε: πάτα Αντιγραφή από το μενού.';};
  try{navigator.clipboard.writeText(ta.value).then(()=>{document.getElementById('cpm').textContent='✓ Αντιγράφηκε!';},fb);}catch(e){fb();}};}
function renderReport(){app.innerHTML='<button class="back" id="bk">‹ Μαθήματα</button><h2>Αναφορά προόδου</h2>'+reportBox(fullReport());document.getElementById('bk').onclick=()=>go(()=>{S.view=null;});wireCopy();}
function bar(label,val,max,txt){const p=max?Math.max(0,Math.min(1,val/max)):0;return '<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+label+'</b><span class="pill '+(p>=0.7?'g':p>0?'w':'')+'">'+txt+'</span></div><div class="bar"><i style="width:'+p*100+'%"></i></div></div>';}
function renderProg(){const c=C(),s=stats(c);let h='<h2>Πρόοδος</h2>';
  if(s.gTotal)h+='<div class="card"><span class="lbl muted small">ΕΚΤΙΜΗΣΗ ΒΑΘΜΟΥ (ΑΣΚΗΣΕΙΣ)</span><div class="big">'+s.ex.toFixed(1)+'<span style="font-size:1rem">/10</span></div><div class="bar"><i style="width:'+s.ex*10+'%"></i></div><p class="small muted">Από τις 3 τελευταίες προσπάθειες σε κάθε τύπο, με βάρος όσο συχνά πέφτει. Τύποι που δεν δοκίμασες μετράνε 0 ('+s.tried+'/'+s.gTotal+'). Θέλεις 6+ για ασφάλεια.</p></div>';
  {const mks=DATA.mock.filter(x=>x.c===c.id);if(mks.length){const L=mks[mks.length-1];h+=bar('🧪 Τελευταίο δοκιμαστικό',L.score,10,L.score.toFixed(1)+'/10 · '+mks.length+' συνολικά');}}
  {const rc=reelCount(c.id);if(rc.n)h+=bar('🎬 Reels που είδες',rc.w,rc.n,rc.w+'/'+rc.n);}
  {const ML=missList(c.id);if(ML.length)h+='<div class="card"><b>❌ Τα λάθη μου ('+ML.length+')</b>'+ML.slice(0,8).map(x=>'<div class="trap small">'+x.q[0]+'<br>✓ <b>'+x.q[1]+'</b> · '+x.m.n+'× λάθος</div>').join('')+'<div class="btns"><button class="btn pri" id="pmq">Ξαναδοκίμασέ τα</button></div></div>';}
  if(s.rTotal)h+=bar('📖 Θεωρία που διάβασες',s.read,s.rTotal,s.read+'/'+s.rTotal);
  if(s.pTotal)h+=bar('📝 Παλιά θέματα που έλυσες',s.pDone,s.pTotal,s.pDone+'/'+s.pTotal+(s.pScore!==null&&s.pDone?' · '+s.pScore.toFixed(1)+'/10':''));
  if(s.gTotal)c.gens.forEach(g=>{const m=mastery(c.id,g.id),n=DATA.att.filter(x=>x.c===c.id&&x.id===g.id).length;h+=bar(g.title,m||0,1,(m===null?'—':Math.round(m*100)+'%')+' · '+n+' ασκ.');});
  if(!(s.gTotal||s.rTotal||s.pTotal))h+=empty(c,'δεδομένα');
  h+=reportBox(courseReport(c));app.innerHTML=h;wireCopy();const pm=document.getElementById('pmq');if(pm)pm.onclick=()=>startTQuiz('miss');}

document.getElementById('home').onclick=()=>{if(S.view&&S.view.type==='run')leaveRun();go(()=>{S.cid=null;S.view=null;});};
document.querySelectorAll('nav.tabs button').forEach(b=>b.onclick=()=>{if(b.dataset.t==='reels')return openFeed(S.cid);if(S.view&&S.view.type==='run')leaveRun();go(()=>{S.t=b.dataset.t;S.view=null;});});

/* calculator */
const calc=document.getElementById('calc'),cin=document.getElementById('calc-in'),cout=document.getElementById('calc-out');
const KEYS=['7','8','9','÷','(','4','5','6','×',')','1','2','3','−','^','0',',','√','+','⌫','C','x²','1/x','=',''];
document.getElementById('keys').innerHTML=KEYS.filter(k=>k).map(k=>'<button data-k="'+k+'"'+(k==='='?' class="o"':'')+'>'+k+'</button>').join('');
let LAST=NaN;
function upd(){const v=evalExpr(cin.value);LAST=v;cout.textContent=isNaN(v)?'':'= '+fmt(v,6);}
document.getElementById('keys').onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;
  if(k==='C')cin.value='';else if(k==='⌫')cin.value=cin.value.slice(0,-1);else if(k==='=')cin.value=isNaN(LAST)?cin.value:fmt(LAST,6).replace('−','-');
  else if(k==='x²')cin.value='('+cin.value+')^2';else if(k==='1/x')cin.value='1/('+cin.value+')';else if(k==='√')cin.value+='√(';else cin.value+=k;upd();};
cin.addEventListener('input',upd);
document.getElementById('fab').onclick=()=>{calc.hidden=!calc.hidden;};
document.getElementById('calc-x').onclick=()=>{calc.hidden=true;};
document.getElementById('calc-put').onclick=()=>{const a=document.getElementById('ans');if(a&&!isNaN(LAST)){a.value=fmt(LAST,6).replace('−','-');calc.hidden=true;a.focus();}};


render();
/* deep link: #reel=m1:9|2|0 opens that reel */
{const m=/#reel=([^&]+)/.exec(location.hash);if(m&&window.openReelRef)setTimeout(()=>openReelRef(decodeURIComponent(m[1])),400);}
