/* Reusable Pencil board that sends pages to Claude through the ntfy.sh relay (no account).
   MathBoard(host,{id,label,onSent}) — id keeps the drawing per exercise on this device. */
(function(){
const RELAY='https://ntfy.sh/';
const hk=/[#&]k=([\w-]{8,64})/.exec(location.hash);if(hk){localStorage.setItem('board.k',hk[1]);history.replaceState(null,'',location.pathname+location.search);}
window.boardKey=()=>localStorage.getItem('board.k');
const css=document.createElement('style');css.textContent=`
.mb{border:1px solid #2A2A2E;border-radius:16px;overflow:hidden;background:#141416}
.mb .bar{display:flex;gap:6px;align-items:center;padding:8px;flex-wrap:wrap;border-bottom:1px solid #2A2A2E}
.mb .tb{min-width:44px;height:44px;border-radius:12px;border:1.5px solid #2A2A2E;background:#1C1C20;color:#F5F5F5;font-size:20px;cursor:pointer}
.mb .tb.on{border-color:#FF7A1A;background:#FF7A1A22}.mb .tb:disabled{opacity:.35}
.mb input[type=range]{width:100px;accent-color:#FF7A1A}
.mb .wrap{position:relative}
.mb .more{width:100%;height:44px;border:0;border-top:1px dashed #2A2A2E;background:#141416;color:#9A9AA0;font-size:15px;cursor:pointer}
.mb canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#101012;background-image:linear-gradient(#1b1b1f 1px,transparent 1px);background-size:100% 48px}
.mb .ph{position:absolute;inset:0 0 auto 0;height:min(100%,70vh);display:flex;align-items:center;justify-content:center;text-align:center;color:#9A9AA0;pointer-events:none;padding:20px;line-height:1.6}
.mb .act{display:flex;gap:6px;padding:8px;flex-wrap:wrap;border-top:1px solid #2A2A2E}
.mb .note{height:44px;border-radius:12px;border:1.5px solid #2A2A2E;background:#0B0B0C;color:#F5F5F5;padding:0 10px;font-size:15px;min-width:0;flex:1 1 100%}
.mb .go{height:46px;border-radius:12px;border:0;font-weight:800;font-size:15px;padding:0 14px;cursor:pointer;flex:1}
.mb .go.chk{background:#FF7A1A;color:#000}.mb .go.sos{background:#FF5A5F22;color:#FF8A8E;border:1.5px solid #FF5A5F}
.mb .go:disabled{opacity:.5}
.mb .st{padding:4px 10px 10px;font-size:14px;color:#9A9AA0;min-height:22px}.mb .st.ok{color:#3DDC84}.mb .st.bad{color:#FF5A5F}
html{touch-action:manipulation}.mb{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.mb .note{font-size:16px;-webkit-user-select:text;user-select:text}`;
document.head.appendChild(css);
/* Safari: no pinch-zoom on these pages */
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
function path(c,s,col){const p=s.p;c.lineCap=c.lineJoin='round';c.strokeStyle=col;
  if(p.length===1){c.beginPath();c.arc(p[0][0],p[0][1],s.w*(p[0][2]||.5),0,7);c.fillStyle=col;c.fill();return;}
  for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];c.lineWidth=Math.max(1,s.w*(.5+((a[2]+b[2])/2||.5)));c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();}}
function seg(c,s,a,b,col){c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=Math.max(1,s.w*(.5+((a[2]+b[2])/2||.5)));c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();}
let penSeen=false;
window.MathBoard=function(host,opt){const SK='mb.'+opt.id;
  host.innerHTML='<div class="mb"><div class="bar"><button class="tb on" data-t="pen" aria-label="Στυλό">✏️</button><button class="tb" data-t="eraser" aria-label="Γόμα">🧽</button><input type="range" min="1" max="12" value="'+(+localStorage.getItem('mb.size')||3)+'" aria-label="Μέγεθος"><button class="tb" data-a="undo" aria-label="Πίσω">↶</button><button class="tb" data-a="redo" aria-label="Μπροστά">↷</button><button class="tb" data-a="clear" aria-label="Καθάρισμα">🗑</button></div>'+
   '<div class="wrap"><canvas></canvas><div class="ph">✍️ Γράψε εδώ τη λύση σου με το Apple Pencil (ή το δάχτυλο).<br>Κάθε βήμα σε δική του γραμμή.<br><span style="font-size:14px">Μόλις γράψεις με το μολύβι, με το δάχτυλο σύρεις τη σελίδα πάνω-κάτω.</span></div></div><button class="more">⬇️ Περισσότερος χώρος</button>'+
   '<div class="act"><input class="note" placeholder="Γράψε μου κάτι (προαιρετικό): π.χ. «δεν καταλαβαίνω το (γ)»"><button class="go chk">📤 Έλεγξε τη λύση μου</button><button class="go sos">🆘 Κόλλησα</button></div><div class="st"></div></div>';
  const cv=host.querySelector('canvas'),ctx=cv.getContext('2d'),ph=host.querySelector('.ph'),sz=host.querySelector('input[type=range]'),st=host.querySelector('.st'),note=host.querySelector('.note');
  let S;try{S=JSON.parse(localStorage.getItem(SK))}catch(e){}S={hist:[S&&S.hist&&S.hist[S.at]||[]],at:0};
  let tool='pen',cur=null,scr=null;const strokes=()=>S.hist[S.at];
  const wrap=host.querySelector('.wrap');const HK=SK+'.h';let H=+localStorage.getItem(HK)||Math.max(900,Math.round(innerHeight*1.5));
  const lowest=()=>{let m=0;strokes().forEach(s=>s.p.forEach(q=>{if(q[1]>m)m=q[1];}));return m;};H=Math.max(H,lowest()+200);wrap.style.height=H+'px';
  host.querySelector('.more').onclick=()=>{H+=600;wrap.style.height=H+'px';try{localStorage.setItem(HK,H);}catch(e){}};
  let sT=0;const flush=()=>{clearTimeout(sT);sT=0;try{localStorage.setItem(SK,JSON.stringify({hist:[strokes()],at:0}));}catch(e){}};
  const save=()=>{clearTimeout(sT);sT=setTimeout(flush,700);};addEventListener('pagehide',()=>{if(sT)flush();});
  const commit=(a,drawn)=>{S.hist=S.hist.slice(0,S.at+1);S.hist.push(a);S.at++;if(S.hist.length>40){S.hist.shift();S.at--;}save();drawn?ui():draw();};
  function fit(){const r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,Math.sqrt(7e6/Math.max(1,r.width*r.height)));cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);draw();}
  const bU=host.querySelector('[data-a=undo]'),bR=host.querySelector('[data-a=redo]');
  function ui(){ph.hidden=strokes().length>0||!!cur;bU.disabled=S.at===0;bR.disabled=S.at>=S.hist.length-1;}
  function draw(list){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.restore();(list||strokes()).forEach(s=>path(ctx,s,'#F5F5F5'));if(cur&&!cur.erase)path(ctx,cur,'#F5F5F5');ui();}
  const pos=e=>{const r=cv.getBoundingClientRect();const pr=e.pointerType==='pen'?(e.pressure||.5):.5;return [Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10,Math.round(pr*100)/100];};
  const eraseAt=([x,y])=>{const R=+sz.value*3+8,k=cur.keep;const keep=k.filter(s=>!s.p.some(q=>Math.hypot(q[0]-x,q[1]-y)<R));if(keep.length!==k.length){cur.keep=keep;draw(keep);}};
  cv.addEventListener('pointerdown',e=>{if(e.pointerType==='pen')penSeen=true;if(e.pointerType==='touch'&&penSeen){if(!cur)scr={id:e.pointerId,y:e.clientY};return;}e.preventDefault();cv.setPointerCapture(e.pointerId);
    if(tool==='eraser'){cur={erase:1,id:e.pointerId,keep:strokes()};eraseAt(pos(e));return;}cur={w:+sz.value,p:[pos(e)],id:e.pointerId};path(ctx,cur,'#F5F5F5');ph.hidden=true;});
  cv.addEventListener('pointermove',e=>{if(scr&&e.pointerId===scr.id){if(cur){scr=null;return;}const dy=scr.y-e.clientY;if(Math.abs(dy)>2){window.scrollBy(0,dy);scr.y=e.clientY;}return;}if(!cur||e.pointerId!==cur.id)return;e.preventDefault();const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(cur.erase){ev.forEach(x=>eraseAt(pos(x)));return;}ev.forEach(x=>{const q=pos(x),l=cur.p[cur.p.length-1];if(Math.abs(q[0]-l[0])+Math.abs(q[1]-l[1])<0.6)return;cur.p.push(q);seg(ctx,cur,l,q,'#F5F5F5');});});
  const end=e=>{if(scr&&e.pointerId===scr.id){scr=null;return;}if(!cur||e.pointerId!==cur.id)return;const c=cur;cur=null;if(!c.erase){delete c.id;commit(strokes().concat([c]),1);if(lowest()>H-250){H+=500;wrap.style.height=H+'px';try{localStorage.setItem(HK,H);}catch(e){}}}else if(c.keep!==strokes())commit(c.keep);};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
  host.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;host.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));});
  sz.oninput=()=>{try{localStorage.setItem('mb.size',sz.value);}catch(e){}};
  host.querySelector('[data-a=undo]').onclick=()=>{if(S.at>0){S.at--;save();draw();}};
  host.querySelector('[data-a=redo]').onclick=()=>{if(S.at<S.hist.length-1){S.at++;save();draw();}};
  host.querySelector('[data-a=clear]').onclick=()=>{if(strokes().length)commit([]);};
  new ResizeObserver(fit).observe(cv);
  function png(){const ss=strokes();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ss.forEach(s=>s.p.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}));
    const pad=30,sc=2,w=Math.max(200,x1-x0+pad*2),h=Math.max(120,y1-y0+pad*2),o=document.createElement('canvas');o.width=Math.round(w*sc);o.height=Math.round(h*sc);
    const c=o.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,o.width,o.height);c.setTransform(sc,0,0,sc,(-x0+pad)*sc,(-y0+pad)*sc);ss.forEach(s=>path(c,{w:Math.max(2,s.w),p:s.p},'#111'));
    return new Promise(r=>o.toBlob(r,'image/png'));}
  const bs=[...host.querySelectorAll('.go')];
  async function send(kind){const K=boardKey();if(!K){st.className='st bad';st.textContent='🔑 Άνοιξε μία φορά τον σύνδεσμο που σου έδωσε ο Claude σε αυτή τη συσκευή.';return;}
    const txt=note.value.trim();if(!strokes().length&&!txt&&kind==='chk'){st.className='st bad';st.textContent='Γράψε πρώτα κάτι ✍️';return;}
    const m=(opt.label+' · '+(kind==='sos'?'🆘 ΚΟΛΛΗΣΑ':'📤 ΕΛΕΓΞΕ')+(txt?' · '+txt:'')).slice(0,400);
    bs.forEach(b=>b.disabled=true);st.className='st';st.textContent='📤 Στέλνω…';
    try{let r;if(strokes().length){r=await fetch(RELAY+K+'?message='+encodeURIComponent(m),{method:'PUT',headers:{'Filename':'page.png'},body:await png()});}
      else r=await fetch(RELAY,{method:'POST',body:JSON.stringify({topic:K,message:m})});
      if(!r.ok)throw new Error(r.status);note.value='';st.className='st ok';st.textContent=kind==='sos'?'🆘 Στάλθηκε! Ο Claude θα σου γράψει εδώ κάτω πώς να συνεχίσεις.':'✅ Στάλθηκε! Η απάντηση του Claude θα εμφανιστεί εδώ κάτω.';if(opt.onSent)opt.onSent(kind);}
    catch(e){st.className='st bad';st.textContent='Δεν στάλθηκε (θέλει ίντερνετ). Πάτα ξανά.';}
    bs.forEach(b=>b.disabled=false);}
  host.querySelector('.chk').onclick=()=>send('chk');host.querySelector('.sos').onclick=()=>send('sos');
};
/* replies: one live connection; subscribers get every message */
const subs=[];let es=null;const seen=new Set();
window.onClaudeReply=fn=>{subs.push(fn);const K=boardKey();if(!K||es)return;es=new EventSource(RELAY+K+'-r/sse?since='+(Math.floor(Date.now()/1000)-6*3600));
  es.onmessage=e=>{try{const d=JSON.parse(e.data);if(d.event!=='message'||seen.has(d.id))return;seen.add(d.id);subs.forEach(f=>f(d));}catch(x){}};};
})();
