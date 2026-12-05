/* ✍️ Writing board for exercise steps: write with the finger, the app reads it
   (free Google handwriting recognition, no key) and checks it against the correct answer. */
(function(){
const css=document.createElement('style');css.textContent=`
.pad{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.pad .tools{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.pad .tb{width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-size:19px;display:grid;place-items:center;color:var(--ink)}
.pad .tb.on{border-color:#FF7A1A;background:#FF7A1A26}.pad .tb:disabled{opacity:.35}
.pad .size{display:flex;align-items:center;gap:8px;flex:1;min-width:130px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:0 10px;height:44px}
.pad .size input{flex:1;accent-color:#FF7A1A}.pad .dot{width:22px;height:22px;display:grid;place-items:center}.pad .dot i{display:block;border-radius:50%;background:var(--ink)}
.pad .slate{position:relative;height:clamp(240px,42vh,480px);border-radius:14px;border:1.5px solid var(--line);overflow:hidden;background:#101012 repeating-linear-gradient(#101012 0 47px,#1d1d21 47px 48px)}
.pad canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.pad .ph{position:absolute;inset:0;display:grid;place-items:center;color:#55555c;font-size:15px;pointer-events:none;text-align:center;padding:20px}
.pad .out{display:flex;flex-direction:column;gap:6px}
.pad .ln{display:flex;gap:8px;align-items:baseline;background:#0B0B0C;border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-family:var(--m);font-size:15px;flex-wrap:wrap}
.pad .ln.ok{border-color:#3DDC84}.pad .ln.bad{border-color:#FF5A5F}.pad .ln .n{color:#9A9AA0;font-size:12px}
.pad .alts{display:flex;gap:6px;flex-wrap:wrap}.pad .alt{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 11px;font:600 14px var(--m)}
.pad .ai{gap:6px}.pad .ai .btn{flex:1}.pad .aichat>summary{list-style:none;display:block;text-align:center}.pad .aichat>summary::-webkit-details-marker{display:none}.pad .msgs{display:flex;flex-direction:column}
.pad .verdict{font-size:19px;font-weight:900}.pad .verdict.ok{color:#3DDC84}.pad .verdict.bad{color:#FF5A5F}
`;document.head.appendChild(css);

const SAVE={};                       // strokes kept per step while the exercise is open
const keyOf=()=>[S.cid,RUN.g&&RUN.g.id,RUN.t0,RUN.k].join(':');
const norm=t=>String(t).replace(/[−–—]/g,'-').replace(/[×·•]/g,'*').replace(/÷/g,'/').replace(/\s+/g,' ').trim();
const NUM=/-?\d+(?:[.,]\d+)?(?:\s*\/\s*-?\d+(?:[.,]\d+)?)?/g;
function numFrom(t){const tail=norm(t).split('=').pop();const m=tail.match(NUM);if(!m)return NaN;return evalExpr(m[m.length-1].replace(/\s/g,''));}
function arith(t){const s=norm(t);if(!s.includes('='))return null;const sides=s.split('=').map(x=>x.trim()).filter(Boolean);if(sides.length<2)return null;
  if(!sides.every(x=>/^[\d\s.,+\-*/()^]+$/.test(x)))return null;const v=sides.map(x=>evalExpr(x.replace(/\*/g,'×').replace(/×/g,'*')));if(v.some(isNaN))return null;
  const a=v[0];const ok=v.every(b=>Math.abs(b-a)<=Math.max(0.01*Math.abs(a),0.005));return {ok,val:a};}
/* split the writing into lines by height, then read each line */
function lines(strokes){const bs=strokes.map(s=>{const ys=s.p.map(q=>q[1]),xs=s.p.map(q=>q[0]);return {s,y0:Math.min(...ys),y1:Math.max(...ys),x0:Math.min(...xs)};}).sort((a,b)=>a.y0-b.y0);
  const L=[];bs.forEach(b=>{const ln=L.find(l=>b.y0<=l.y1+6&&b.y1>=l.y0-6);if(ln){ln.items.push(b);ln.y0=Math.min(ln.y0,b.y0);ln.y1=Math.max(ln.y1,b.y1);}else L.push({y0:b.y0,y1:b.y1,items:[b]});});
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],c=L[j];if(c&&c.y0<=a.y1+6&&c.y1>=a.y0-6){a.items.push(...c.items);a.y0=Math.min(a.y0,c.y0);a.y1=Math.max(a.y1,c.y1);L.splice(j,1);j=i;}}
  return L.sort((a,b)=>a.y0-b.y0).map(l=>l.items.sort((a,b)=>a.x0-b.x0).map(b=>b.s));}
async function read(strokes){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;strokes.forEach(s=>s.p.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}));
  const ink=strokes.map(s=>[s.p.map(q=>Math.round(q[0]-x0+10)),s.p.map(q=>Math.round(q[1]-y0+10)),s.p.map(q=>Math.round(q[2]))]);
  const body={options:'enable_pre_space',requests:[{writing_guide:{writing_area_width:Math.round(x1-x0+20),writing_area_height:Math.round(y1-y0+20)},ink,language:'en'}]};
  const r=await fetch('https://inputtools.google.com/request?ime=handwriting&app=mobilesearch&cs=1&oe=UTF-8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const j=await r.json();if(j[0]!=='SUCCESS')throw new Error('read');return (j[1][0][1]||[]).map(norm);}

/* ---------- 🤖 AI through Puter ---------- */
let PL=null;
function loadPuter(){if(window.puter)return Promise.resolve(window.puter);if(PL)return PL;PL=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://js.puter.com/v2/';sc.onload=()=>res(window.puter);sc.onerror=()=>{PL=null;rej(new Error('load'));};document.head.appendChild(sc);});return PL;}
const signedIn=()=>{try{return !!(window.puter&&puter.auth.isSignedIn());}catch(e){return false;}};
const MODELS=['claude-sonnet-5-5','gpt-6-luna'];
const aiText=r=>{const c=r&&r.message?r.message.content:r;if(typeof c==='string')return c;if(Array.isArray(c))return c.map(b=>b.text||'').join('');return String(c||'');};
const plainQ=h=>String(h||'').replace(/<sup>/g,'^(').replace(/<\/sup>/g,')').replace(/<sub>/g,'_').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
async function askAI(prompt,file,onText){let last;for(const model of MODELS){try{
    if(onText){const st=await puter.ai.chat(prompt,file||undefined,false,{model,stream:true,normalize:true});let t='';for await(const part of st){if(part&&part.type==='error')throw new Error(part.message||'stream');if(part&&part.text){t+=part.text;onText(t);}}if(t)return t;}
    else{const r=file?await puter.ai.chat(prompt,file,false,{model,normalize:true}):await puter.ai.chat(prompt,{model,normalize:true});const t=aiText(r);if(t)return t;}
  }catch(e){last=e;}}throw last||new Error('ai');}
const parseJSON=t=>{const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)return null;try{return JSON.parse(t.slice(a,b+1));}catch(e){return null;}};
const RULES='Είσαι υπομονετικός, ζεστός καθηγητής για φοιτητή Λογιστικής & Χρηματοοικονομικής με ADHD που δεν είναι καλός στα μαθηματικά. Μιλάς απλά ελληνικά, σαν σε παιδάκι, με πολύ μικρές προτάσεις. Γράφεις μαθηματικά με ^ για δυνάμεις, / για κλάσματα, κόμμα για δεκαδικά.';
/* dark ink on white, cropped: easiest for the AI to read */
function inkFile(strokes){return new Promise(res=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;strokes.forEach(s=>s.p.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}));
  const pad=24,sc=2,w=Math.max(80,x1-x0+pad*2),h=Math.max(60,y1-y0+pad*2),o=document.createElement('canvas');o.width=w*sc;o.height=h*sc;const c=o.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,o.width,o.height);
  c.setTransform(sc,0,0,sc,(-x0+pad)*sc,(-y0+pad)*sc);c.lineCap=c.lineJoin='round';c.strokeStyle='#111';
  strokes.forEach(s=>{const q=s.p;c.lineWidth=Math.max(2.5,s.w);c.beginPath();c.moveTo(q[0][0],q[0][1]);if(q.length===1)c.lineTo(q[0][0]+.1,q[0][1]+.1);for(let i=1;i<q.length;i++)c.lineTo(q[i][0],q[i][1]);c.stroke();});
  o.toBlob(b=>res(new File([b],'lysi.png',{type:'image/png'})),'image/png');});}
const CHATS={};

window.mountPad=function(host,step){const K=keyOf();const st=SAVE[K]||(SAVE[K]={hist:[[]],at:0});
  host.innerHTML='<div class="pad"><div class="tools"><button class="tb on" data-t="pen" aria-label="Στυλό">✏️</button><button class="tb" data-t="eraser" aria-label="Γόμα">🧽</button>'+
   '<div class="size"><span class="dot"><i></i></span><input type="range" min="2" max="14" value="'+(+localStorage.getItem('pad.size')||4)+'" aria-label="Μέγεθος"></div>'+
   '<button class="tb" data-a="undo" aria-label="Ένα βήμα πίσω">↶</button><button class="tb" data-a="redo" aria-label="Ένα βήμα μπροστά">↷</button><button class="tb" data-a="clear" aria-label="Καθάρισμα">🗑</button></div>'+
   '<div class="slate"><canvas></canvas><div class="ph">✍️ Γράψε εδώ τη λύση σου.<br>Κάθε βήμα σε δική του γραμμή, την απάντηση στην τελευταία.</div></div>'+
   '<button class="btn pri" data-a="read">✍️ Έλεγξε τι έγραψα <span class="small">(γρήγορα, δωρεάν)</span></button>'+
   '<div class="btns ai"><button class="btn" data-a="ai1">🤖 AI: σωστό ή λάθος;</button><button class="btn" data-a="ai2">🔧 AI: δείξε το λάθος & διόρθωσε</button></div>'+
   '<div class="aisign small muted"></div><div class="out"></div>'+
   '<details class="aichat"><summary class="btn">💬 Ρώτα το AI για αυτό το βήμα</summary><div class="msgs"></div><div class="btns"><textarea rows="2" class="aiq" placeholder="π.χ. γιατί αφαιρούμε τις δυνάμεις;" style="flex:1;min-width:0;background:var(--bg);color:var(--ink);border:1.5px solid var(--line);border-radius:12px;padding:10px;font:15px var(--f)"></textarea><button class="btn pri" data-a="send">Στείλε</button></div></details></div>';
  const cv=host.querySelector('canvas'),ctx=cv.getContext('2d'),ph=host.querySelector('.ph'),out=host.querySelector('.out'),sz=host.querySelector('input[type=range]'),dot=host.querySelector('.dot i');
  let tool='pen',cur=null,t0=performance.now();
  const strokes=()=>st.hist[st.at];
  const commit=arr=>{st.hist=st.hist.slice(0,st.at+1);st.hist.push(arr);st.at++;draw();};
  const setDot=()=>{dot.style.width=dot.style.height=Math.max(3,+sz.value*(tool==='eraser'?3:1))+'px';};setDot();
  function fit(){const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);draw();}
  function path(s){const p=s.p;ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='#F5F5F5';ctx.lineWidth=s.w;ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);if(p.length===1)ctx.lineTo(p[0][0]+.1,p[0][1]+.1);
    for(let i=1;i<p.length-1;i++){ctx.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);}if(p.length>1)ctx.lineTo(p[p.length-1][0],p[p.length-1][1]);ctx.stroke();}
  function draw(){const r=cv.getBoundingClientRect();ctx.clearRect(0,0,r.width,r.height);strokes().forEach(path);if(cur)path(cur);ph.hidden=strokes().length>0||!!cur;
    host.querySelector('[data-a=undo]').disabled=st.at===0;host.querySelector('[data-a=redo]').disabled=st.at>=st.hist.length-1;}
  const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top,performance.now()-t0];};
  /* the eraser removes whole strokes it touches (keeps the reading clean) */
  const eraseAt=([x,y])=>{const R=+sz.value*3+6;const keep=strokes().filter(s=>!s.p.some(q=>Math.hypot(q[0]-x,q[1]-y)<R));if(keep.length!==strokes().length)commit(keep);};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);if(tool==='eraser'){eraseAt(pos(e));cur={erase:1};return;}cur={w:+sz.value,p:[pos(e)]};draw();});
  cv.addEventListener('pointermove',e=>{if(!cur)return;e.preventDefault();const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(cur.erase){ev.forEach(x=>eraseAt(pos(x)));return;}ev.forEach(x=>cur.p.push(pos(x)));draw();});
  const end=()=>{if(!cur)return;const c=cur;cur=null;if(!c.erase)commit(strokes().concat([c]));else draw();};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  host.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;host.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));setDot();});
  sz.oninput=()=>{try{localStorage.setItem('pad.size',sz.value);}catch(e){}setDot();};
  host.querySelector('[data-a=undo]').onclick=()=>{if(st.at>0){st.at--;draw();}};
  host.querySelector('[data-a=redo]').onclick=()=>{if(st.at<st.hist.length-1){st.at++;draw();}};
  host.querySelector('[data-a=clear]').onclick=()=>{if(strokes().length){commit([]);out.innerHTML='';}};
  new ResizeObserver(fit).observe(cv);

  loadPuter().catch(()=>{});
  const signBox=host.querySelector('.aisign');
  const signUI=()=>{signBox.innerHTML=signedIn()?'🟢 Συνδεδεμένος στο Puter: το AI είναι έτοιμο.':'Για το AI χρειάζεται μία φορά δωρεάν σύνδεση στο Puter. <button class="btn" data-a="signin" style="padding:6px 12px">🔑 Σύνδεση στο Puter</button>';const sb=signBox.querySelector('[data-a=signin]');if(sb)sb.onclick=()=>doSign();};
  const doSign=()=>{if(!window.puter){signBox.textContent='Φορτώνει… πάτα ξανά σε 2 δευτερόλεπτα.';loadPuter().then(signUI).catch(()=>{signBox.textContent='Δεν φόρτωσε το Puter (θέλει ίντερνετ).';});return Promise.resolve(false);}
    return puter.auth.signIn().then(()=>{signUI();return true;}).catch(e=>{signBox.textContent=(e&&e.error==='popup_blocked'||String(e).includes('popup'))?'Ο browser μπλόκαρε το παράθυρο σύνδεσης. Επέτρεψε τα pop-ups και πάτα ξανά.':'Η σύνδεση δεν ολοκληρώθηκε. Πάτα ξανά «Σύνδεση».';signBox.insertAdjacentHTML('beforeend',' <button class="btn" data-a="signin" style="padding:6px 12px">🔑 Σύνδεση</button>');signBox.querySelector('[data-a=signin]').onclick=()=>doSign();return false;});};
  loadPuter().then(signUI).catch(()=>{signBox.textContent='';});
  const aiCheck=async mode=>{if(!strokes().length){out.innerHTML='<div class="fb bad">Γράψε πρώτα κάτι στον πίνακα ✍️</div>';return;}
    if(!signedIn()){const ok=await doSign();if(!ok)return;}
    const bs=host.querySelectorAll('.ai .btn');bs.forEach(b=>b.disabled=true);out.innerHTML='<div class="hint">🤖 Το AI διαβάζει τα γράμματά σου και ελέγχει… (λίγα δευτερόλεπτα)</div>';
    const want=fmt(step.ans,4);const file=await inkFile(strokes());
    const prompt=RULES+'\n\nΜάθημα: '+C().name+'\nΆσκηση: '+plainQ(RUN.ex.st).slice(0,1500)+'\nΒήμα '+(RUN.k+1)+': '+plainQ(step.q)+'\nΣωστή απάντηση του βήματος: '+want+'\nΕπίσημη λύση του βήματος: '+plainQ(step.sol).slice(0,800)+
      '\n\nΗ εικόνα είναι ό,τι έγραψε ο φοιτητής με το δάχτυλο στο κινητό (πρόχειρα γράμματα, δυνάμεις ψηλά, κλάσματα).\nΣΗΜΑΝΤΙΚΟ: στο read γράψε τη μεταγραφή σαν κείμενο μαθηματικών (π.χ. «k = 6» ή «4X + 6X = 240»), όχι περιγραφή σχημάτων. Στο read και στο answer γράψε ΜΟΝΟ ό,τι πραγματικά έγραψε. Ποτέ μην τα συμπληρώσεις με τη σωστή απάντηση. Ό,τι δεν διαβάζεται γράψ\' το [;].\n'+
      (mode==='confirm'?'ΤΡΟΠΟΣ: ΜΟΝΟ ΕΠΙΒΕΒΑΙΩΣΗ. Πες μόνο αν είναι σωστό. ΜΗΝ δώσεις σωστή απάντηση ή λύση: fixed και hint κενά, feedback μία πρόταση.\n':'ΤΡΟΠΟΣ: ΔΙΟΡΘΩΣΗ. Πες σε ποια γραμμή είναι το λάθος, γράψε τη διορθωμένη λύση γραμμή-γραμμή (κράτα ό,τι σωστό έγραψε) και εξήγησε πολύ απλά.\n')+
      'Απάντησε ΜΟΝΟ JSON: {"read":"τι διάβασα γραμμή-γραμμή","answer":"η τελική του απάντηση ή null","correct":true|false,"mistake":"σύντομη ετικέτα","feedback":"απλή εξήγηση 2-4 προτάσεις","fixed":"διορθωμένη λύση","hint":"μία μικρή υπόδειξη"}';
    let o;try{o=parseJSON(await askAI(prompt,file));}catch(e){bs.forEach(b=>b.disabled=false);out.innerHTML='<div class="fb bad">Το AI δεν απάντησε ('+String(e&&e.message||e).slice(0,80)+'). Ίσως τελείωσε το δωρεάν όριο του Puter ή θέλει ξανά σύνδεση. Δοκίμασε ξανά σε λίγο.</div>';signUI();return;}
    bs.forEach(b=>b.disabled=false);if(!o){out.innerHTML='<div class="fb bad">Η απάντηση του AI ήρθε μπερδεμένη. Πάτα ξανά.</div>';return;}
    /* the final number is judged by the app itself, so a misread can't fool it */
    let ok=o.correct===true;const u=numFrom(String(o.answer==null?'':o.answer));if(!isNaN(u))ok=judge(u,step.ans,step.tol||0.01).ok;
    const r=RUN.res[RUN.k];if(!ok){r.tries++;r.mk.push('other');}
    out.innerHTML='<div class="verdict '+(ok?'ok':'bad')+'">'+(ok?'✅ Σωστό!':'❌ Λάθος')+'</div><div class="small muted">📖 Το AI διάβασε:</div><div class="ln"><span class="tx" data-f="read"></span></div><div class="hint" data-f="feedback"></div>'+
      (!ok&&mode!=='confirm'&&o.fixed?'<div class="ln ok" style="flex-direction:column;align-items:stretch"><b style="color:#FF7A1A">🔧 Έτσι διορθώνεται:</b><span data-f="fixed" style="white-space:pre-wrap"></span></div>':'')+
      (!ok&&mode==='confirm'?'<div class="btns"><button class="btn" data-a="tofix">🔧 Δείξε μου το λάθος</button></div>':'')+(!ok&&mode!=='confirm'&&o.hint?'<div class="small muted">💡 <span data-f="hint"></span></div>':'');
    out.querySelectorAll('[data-f]').forEach(el=>el.textContent=String(o[el.dataset.f]||''));
    if(!ok&&mode==='confirm'&&out.querySelector('[data-f=feedback]'))out.querySelector('[data-f=feedback]').textContent='Όχι ακόμα. Κοίτα ξανά τη δουλειά σου, ή πάτα 🔧 για να δεις το λάθος.';
    const tf=out.querySelector('[data-a=tofix]');if(tf)tf.onclick=()=>aiCheck('fix');
    if(ok&&!isNaN(u)){const inp=document.getElementById('ans');if(inp)inp.value=String(u).replace('.',',');setTimeout(()=>{if(RUN&&RUN.ex.steps[RUN.k]===step)check();},1600);}};
  host.querySelector('[data-a=ai1]').onclick=()=>aiCheck('confirm');host.querySelector('[data-a=ai2]').onclick=()=>aiCheck('fix');
  /* 💬 chat about this step */
  const chat=CHATS[K]||(CHATS[K]=[]);const msgs=host.querySelector('.msgs');
  const paint=()=>{msgs.innerHTML='';chat.forEach(m=>{const d=document.createElement('div');d.className='hint';d.style.cssText=m.u?'background:#FF7A1A22;align-self:flex-end':'';d.style.whiteSpace='pre-wrap';d.style.marginTop='6px';d.textContent=(m.u?'Εσύ: ':'🤖 ')+m.t;msgs.appendChild(d);});};paint();
  host.querySelector('[data-a=send]').onclick=async()=>{const ta=host.querySelector('.aiq'),q=ta.value.trim();if(!q)return;if(!signedIn()){const ok=await doSign();if(!ok)return;}ta.value='';
    chat.push({u:1,t:q});paint();const a={t:'σκέφτομαι…'};chat.push(a);paint();const el=msgs.lastChild;
    const ctx=RULES+'\nΑπαντάς σε απορίες για αυτό το σημείο, σύντομα (έως 6 μικρές προτάσεις), βήμα-βήμα, με ένα μικρό παράδειγμα αν βοηθά.\nΜάθημα: '+C().name+'. Άσκηση: '+plainQ(RUN.ex.st).slice(0,1200)+'\nΤρέχον βήμα: '+plainQ(step.q)+'\nΛύση βήματος: '+plainQ(step.sol).slice(0,600)+'\n\nΣυζήτηση:\n'+chat.filter(m=>m!==a).slice(-8).map(m=>(m.u?'Φοιτητής: ':'Καθηγητής: ')+m.t).join('\n')+'\nΚαθηγητής:';
    try{a.t=await askAI(ctx,null,t=>{el.textContent='🤖 '+t;});}catch(e){a.t='Το AI δεν απάντησε. Δοκίμασε ξανά σε λίγο.';}paint();};
  const btn=host.querySelector('[data-a=read]');
  btn.onclick=async()=>{if(!strokes().length){out.innerHTML='<div class="fb bad">Γράψε πρώτα κάτι στον πίνακα ✍️</div>';return;}
    btn.disabled=true;out.innerHTML='<div class="hint">📖 Διαβάζω τα γράμματά σου…</div>';
    let res;try{res=await Promise.all(lines(strokes()).map(read));}catch(e){btn.disabled=false;out.innerHTML='<div class="fb bad">Δεν μπόρεσα να διαβάσω (θέλει ίντερνετ). Γράψε την απάντηση στο κουτί από πάνω.</div>';return;}
    btn.disabled=false;show(res);};
  function show(res,pick){const chosen=res.map((c,i)=>i===res.length-1&&pick!=null?pick:(i===res.length-1?(c.find(t=>!isNaN(numFrom(t)))||c[0]):c[0])||'');
    const r=RUN.res[RUN.k];let h='';
    chosen.forEach((t,i)=>{const a=arith(t);h+='<div class="ln '+(a?(a.ok?'ok':'bad'):'')+'"><span class="n">'+(i+1)+'</span><span class="tx"></span>'+(a?(a.ok?' <b style="color:#3DDC84">✓ σωστή πράξη</b>':' <b style="color:#FF5A5F">✗ λάθος πράξη</b>'):'')+'</div>';});
    const u=numFrom(chosen[chosen.length-1]||'');
    if(isNaN(u)){out.innerHTML=h+'<div class="fb bad">Δεν βρήκα αριθμό στην τελευταία γραμμή. Γράψε την απάντηση πιο καθαρά (π.χ. Y = 7,5), ή διάλεξε τι εννοούσες:</div><div class="alts"></div>';}
    else{const j=judge(u,step.ans,step.tol||0.01);
      if(j.ok)h+='<div class="verdict ok">✅ Σωστό! Η απάντησή σου: '+fmt(u,4)+'</div>';
      else{if(pick==null){r.tries++;r.mk.push(j.mk||'other');}h+='<div class="verdict bad">❌ Η απάντησή σου ('+fmt(u,4)+') δεν είναι σωστή.</div>'+(j.mk&&j.mk!=='other'?'<div class="hint">'+j.msg+'</div>':'')+
        '<div class="small muted">Δες ποια γραμμή έχει ✗, πάρε 💡 υπόδειξη, ή πάτα «Λύση βήματος» για τη σωστή μέθοδο.</div><div class="btns"><button class="btn" data-a="ask">🤖 Ρώτα τον Claude πού έκανα λάθος</button></div>';}
      h+='<div class="small muted">Διάβασα λάθος; Διάλεξε τι έγραψες στην τελευταία γραμμή:</div><div class="alts"></div>';out.innerHTML=h;
      if(j.ok){const inp=document.getElementById('ans');if(inp)inp.value=String(u).replace('.',',');setTimeout(()=>{if(RUN&&RUN.ex.steps[RUN.k]===step)check();},1300);}}
    out.querySelectorAll('.ln .tx').forEach((el,i)=>el.textContent=chosen[i]);
    const alts=out.querySelector('.alts');if(alts)(res[res.length-1]||[]).slice(0,6).forEach(t=>{const b=document.createElement('button');b.className='alt';b.textContent=t;b.onclick=()=>show(res,t);alts.appendChild(b);});
    const ask=out.querySelector('[data-a=ask]');if(ask)ask.onclick=()=>askClaude({course:C().name,topic:strip(RUN.g.title),scene:strip(step.q).slice(0,300)},'Έγραψα: '+chosen.join(' | ')+'. Πού έκανα λάθος; Δείξε μου τη σωστή λύση βήμα-βήμα.');}
};
})();
