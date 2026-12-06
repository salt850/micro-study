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

/* ---------- 🤖 free text AI, no account (Pollinations, anonymous tier: about 1 reply / 45 s) ---------- */
const plainQ=h=>String(h||'').replace(/<sup>/g,'^(').replace(/<\/sup>/g,')').replace(/<sub>/g,'_').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const RULES='Είσαι υπομονετικός, ζεστός καθηγητής για φοιτητή Λογιστικής & Χρηματοοικονομικής με ADHD που δεν είναι καλός στα μαθηματικά. Μιλάς απλά ελληνικά, σαν σε παιδάκι, με πολύ μικρές προτάσεις. Γράφεις μαθηματικά με ^ για δυνάμεις, / για κλάσματα, κόμμα για δεκαδικά. Χωρίς markdown (όχι ** ή #).';
let NEXT=0;                                   // earliest time the free AI takes the next question
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function countdown(onWait){while(Date.now()<NEXT){if(onWait)onWait(Math.ceil((NEXT-Date.now())/1000));await wait(1000);}}
const clean=t=>String(t||'').replace(/\n+-{3,}[\s\S]*$/,m=>/pollinations|sponsor|\bad\b|🌸/i.test(m)?'':m).replace(/\*\*|__|^#+\s*/gm,'').trim();
async function askAI(prompt,onWait){for(let n=0;n<3;n++){await countdown(onWait);
    let r;try{r=await fetch('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'openai',messages:[{role:'system',content:RULES},{role:'user',content:prompt}]})});}catch(e){throw new Error('net');}
    NEXT=Date.now()+46000;
    if(r.status===402||r.status===429){let s=+r.headers.get('Retry-After')||0;try{const j=await r.json();const m=/after\s+(\d+)/i.exec(j&&j.error&&j.error.message||'');if(m)s=+m[1];}catch(e){}NEXT=Date.now()+(s||45)*1000+500;continue;}
    if(!r.ok)throw new Error('http '+r.status);
    const j=await r.json();const t=clean(j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content);if(t)return t;throw new Error('empty');}
  throw new Error('busy');}
const CHATS={};
window.freeAI=askAI;

window.mountPad=function(host,step){const K=keyOf();const st=SAVE[K]||(SAVE[K]={hist:[[]],at:0});
  host.innerHTML='<div class="pad"><div class="tools"><button class="tb on" data-t="pen" aria-label="Στυλό">✏️</button><button class="tb" data-t="eraser" aria-label="Γόμα">🧽</button>'+
   '<div class="size"><span class="dot"><i></i></span><input type="range" min="2" max="14" value="'+(+localStorage.getItem('pad.size')||4)+'" aria-label="Μέγεθος"></div>'+
   '<button class="tb" data-a="undo" aria-label="Ένα βήμα πίσω">↶</button><button class="tb" data-a="redo" aria-label="Ένα βήμα μπροστά">↷</button><button class="tb" data-a="clear" aria-label="Καθάρισμα">🗑</button></div>'+
   '<div class="slate"><canvas></canvas><div class="ph">✍️ Γράψε εδώ τη λύση σου.<br>Κάθε βήμα σε δική του γραμμή, την απάντηση στην τελευταία.</div></div>'+
   '<div class="btns ai"><button class="btn pri" data-a="read">✅ Έλεγχος: σωστό ή λάθος;</button><button class="btn" data-a="fix">🔧 Δείξε το λάθος & διόρθωσε</button></div>'+
   '<div class="small muted" style="text-align:center">Χωρίς σύνδεση, χωρίς λογαριασμό.</div><div class="out"></div>'+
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

  /* 💬 chat about this step */
  const chat=CHATS[K]||(CHATS[K]=[]);const msgs=host.querySelector('.msgs');
  const paint=()=>{msgs.innerHTML='';chat.forEach(m=>{const d=document.createElement('div');d.className='hint';d.style.cssText=m.u?'background:#FF7A1A22;align-self:flex-end':'';d.style.whiteSpace='pre-wrap';d.style.marginTop='6px';d.textContent=(m.u?'Εσύ: ':'🤖 ')+m.t;msgs.appendChild(d);});};paint();
  const sendB=host.querySelector('[data-a=send]');
  sendB.onclick=async()=>{const ta=host.querySelector('.aiq'),q=ta.value.trim();if(!q||sendB.disabled)return;ta.value='';sendB.disabled=true;
    chat.push({u:1,t:q});paint();const a={t:'σκέφτομαι…'};chat.push(a);paint();const el=msgs.lastChild;
    const ctx='Απαντάς σε απορίες για αυτό το σημείο, σύντομα (έως 6 μικρές προτάσεις), βήμα-βήμα, με ένα μικρό παράδειγμα αν βοηθά.\nΜάθημα: '+C().name+'. Άσκηση: '+plainQ(RUN.ex.st).slice(0,1200)+'\nΤρέχον βήμα: '+plainQ(step.q)+'\nΛύση βήματος: '+plainQ(step.sol).slice(0,600)+'\n\nΣυζήτηση:\n'+chat.filter(m=>m!==a).slice(-8).map(m=>(m.u?'Φοιτητής: ':'Καθηγητής: ')+m.t).join('\n')+'\nΚαθηγητής:';
    try{a.t=await askAI(ctx,n=>{el.textContent='🤖 Το δωρεάν AI απαντά σε '+n+'″…';});}catch(e){a.t='Το AI δεν απάντησε (θέλει ίντερνετ). Δοκίμασε ξανά σε λίγο.';}sendB.disabled=false;paint();};

  /* ✅ / 🔧 : Google reads the handwriting (free, no account), the app judges the number itself */
  let last=null;                                // reading of the current drawing, so 🔧 after ✅ doesn't read or count twice
  const bs=[...host.querySelectorAll('.ai .btn')];
  async function readNow(){const cur=strokes();if(last&&last.strokes===cur)return last;
    out.innerHTML='<div class="hint">📖 Διαβάζω τα γράμματά σου…</div>';
    const res=await Promise.all(lines(cur).map(read));last={strokes:cur,res,counted:false};return last;}
  async function go(fix){if(!strokes().length){out.innerHTML='<div class="fb bad">Γράψε πρώτα κάτι στον πίνακα ✍️</div>';return;}
    bs.forEach(b=>b.disabled=true);let L;try{L=await readNow();}catch(e){bs.forEach(b=>b.disabled=false);out.innerHTML='<div class="fb bad">Δεν μπόρεσα να διαβάσω (θέλει ίντερνετ). Γράψε την απάντηση στο κουτί από πάνω.</div>';return;}
    bs.forEach(b=>b.disabled=false);show(L,null,fix);}
  host.querySelector('[data-a=read]').onclick=()=>go(false);host.querySelector('[data-a=fix]').onclick=()=>go(true);
  function show(L,pick,fix){const res=L.res;const chosen=res.map((c,i)=>i===res.length-1&&pick!=null?pick:(i===res.length-1?(c.find(t=>!isNaN(numFrom(t)))||c[0]):c[0])||'');
    const r=RUN.res[RUN.k];let h='';
    chosen.forEach((t,i)=>{const a=arith(t);h+='<div class="ln '+(a?(a.ok?'ok':'bad'):'')+'"><span class="n">'+(i+1)+'</span><span class="tx"></span>'+(a?(a.ok?' <b style="color:#3DDC84">✓ σωστή πράξη</b>':' <b style="color:#FF5A5F">✗ λάθος πράξη</b>'):'')+'</div>';});
    const u=numFrom(chosen[chosen.length-1]||'');let wrong=false;
    if(isNaN(u)){h+='<div class="fb bad">Δεν βρήκα αριθμό στην τελευταία γραμμή. Γράψε την απάντηση πιο καθαρά (π.χ. Y = 7,5), ή διάλεξε τι εννοούσες:</div><div class="alts"></div>';wrong=fix;}
    else{const j=judge(u,step.ans,step.tol||0.01);
      if(j.ok)h+='<div class="verdict ok">✅ Σωστό! Η απάντησή σου: '+fmt(u,4)+'</div>';
      else{wrong=true;if(pick==null&&!L.counted){L.counted=true;r.tries++;r.mk.push(j.mk||'other');}
        h+='<div class="verdict bad">❌ Η απάντησή σου ('+fmt(u,4)+') δεν είναι σωστή.</div>'+(j.mk&&j.mk!=='other'?'<div class="hint">'+j.msg+'</div>':'')+
          (fix?'':'<div class="small muted">Δες ποια γραμμή έχει ✗, ξαναδοκίμασε, ή πάτα 🔧 για να δεις το λάθος.</div><div class="btns"><button class="btn" data-a="tofix">🔧 Δείξε μου το λάθος & διόρθωσε</button></div>');}
      h+='<div class="small muted">Διάβασα λάθος; Διάλεξε τι έγραψες στην τελευταία γραμμή:</div><div class="alts"></div>';
      if(j.ok){setTimeout(()=>{const inp=document.getElementById('ans');if(inp)inp.value=String(u).replace('.',',');if(RUN&&RUN.ex.steps[RUN.k]===step)check();},1300);}}
    if(fix&&wrong)h+='<div class="ln ok" style="flex-direction:column;align-items:stretch"><b style="color:#FF7A1A">🔧 Η σωστή λύση του βήματος:</b><div class="sol" style="margin-top:6px"></div></div><div class="hint aiexp">🤖 Ετοιμάζω εξήγηση για το δικό σου λάθος…</div>';
    out.innerHTML=h;
    out.querySelectorAll('.ln .tx').forEach((el,i)=>el.textContent=chosen[i]);
    const alts=out.querySelector('.alts');if(alts)(res[res.length-1]||[]).slice(0,6).forEach(t=>{const b=document.createElement('button');b.className='alt';b.textContent=t;b.onclick=()=>show(L,t,fix);alts.appendChild(b);});
    const tf=out.querySelector('[data-a=tofix]');if(tf)tf.onclick=()=>show(L,pick,true);
    if(fix&&wrong){out.querySelector('.sol').innerHTML=step.sol||'';const ex=out.querySelector('.aiexp'),me=out;
      const prompt='Μάθημα: '+C().name+'\nΆσκηση: '+plainQ(RUN.ex.st).slice(0,1500)+'\nΒήμα '+(RUN.k+1)+': '+plainQ(step.q)+'\nΣωστή απάντηση: '+fmt(step.ans,4)+'\nΕπίσημη λύση του βήματος: '+plainQ(step.sol).slice(0,800)+
        '\n\nΟ φοιτητής έγραψε με το δάχτυλο (ο υπολογιστής το διάβασε γραμμή-γραμμή, μπορεί να έχει μικρά λάθη ανάγνωσης):\n'+chosen.map((t,i)=>(i+1)+') '+t).join('\n')+
        '\n\nΠες του σε ποια γραμμή είναι το λάθος και γιατί, πολύ απλά (2-4 μικρές προτάσεις). Μετά γράψε «Διορθωμένο:» και τη σωστή λύση γραμμή-γραμμή, κρατώντας ό,τι σωστό έγραψε. Απλό κείμενο.';
      askAI(prompt,n=>{if(ex.isConnected)ex.textContent='🤖 Το δωρεάν AI εξηγεί σε '+n+'″… (η σωστή λύση είναι ήδη από πάνω)';}).then(t=>{if(ex.isConnected){ex.style.whiteSpace='pre-wrap';ex.textContent='🤖 '+t;}}).catch(()=>{if(ex.isConnected)ex.textContent='🤖 Το AI δεν απάντησε τώρα. Η σωστή λύση είναι από πάνω.';});}
  }
};
})();
