/* 🎬 Reels: θεωρία σε 30-60'' με κινούμενες σκηνές και φωνή (speechSynthesis) + 🧠 κουίζ θεωρίας */
(function(){
const LANG=(()=>{try{return localStorage.getItem('microApp.lang')||'el';}catch(e){return 'el';}})();
const HUE={m1:228,m2:262,nom:200,kost:28,stat:170,dpxa:330,for:12,pliro:190,diet:150,parag:285,mix:45,akin:95,xeni:310};
const PREF={rate:1,mute:false,calm:2,music:false};try{Object.assign(PREF,JSON.parse(localStorage.getItem('microApp.reelPref'))||{});}catch(e){}
const savePref=()=>{try{localStorage.setItem('microApp.reelPref',JSON.stringify(PREF));}catch(e){}};
const course=id=>COURSES.find(c=>c.id===id);
const key=r=>r.c+':'+r.i;
const rTitle=r=>{const c=course(r.c);return c&&c.theory[r.i]?c.theory[r.i].t:'';};

/* ---------- γραφήματα (SVG) ---------- */
const AX='<path class="ax" d="M40 20V190H285"/>';
const T=(x,y,s,c)=>'<text x="'+x+'" y="'+y+'"'+(c?' class="'+c+'"':'')+'>'+s+'</text>';
const P=(d,c,dl)=>'<path class="dr '+(c||'')+'" d="'+d+'" style="animation-delay:'+(dl||0)+'s"/>';
const DOT=(x,y,c,dl)=>'<circle class="dot '+(c||'')+'" cx="'+x+'" cy="'+y+'" r="6" style="animation-delay:'+(dl||0)+'s"/>';
const G={
 ppf:()=>AX+P('M40 40 Q230 45 250 190','c1')+DOT(205,95,'ok',1.2)+T(212,90,'πάνω = ✓')+DOT(120,140,'mid',1.6)+T(80,165,'μέσα = σπατάλη')+DOT(250,60,'bad',2)+T(205,40,'έξω = ✗')+T(8,30,'Y')+T(275,208,'X'),
 budget:()=>AX+P('M40 50 L250 190','c1')+DOT(40,50,'mid',1)+DOT(250,190,'mid',1.2)+T(46,46,'m/p₂')+T(232,182,'m/p₁')+T(140,105,'κλίση −p₁/p₂','lab')+'<path class="fill" d="M40 50 L250 190 L40 190Z"/>'+T(70,170,'προσιτό'),
 ic:()=>AX+P('M70 40 Q85 160 260 170','c1')+P('M100 30 Q115 130 270 140','c2',.5)+P('M135 25 Q150 100 275 108','c3',1)+T(245,165,'U₁')+T(255,135,'U₂')+T(258,100,'U₃')+P('M120 160 L200 80','arw',1.6)+T(160,150,'καλύτερα ↗','lab'),
 opt:()=>AX+P('M40 50 L250 190','c1')+P('M85 40 Q110 140 270 150','c2',.6)+DOT(150,123,'ok',1.5)+T(156,116,'E: MRS = p₁/p₂','lab')+T(46,46,'ΓΕΠ'),
 sd:()=>AX+P('M60 40 L260 180','c1')+P('M60 180 L260 40','c2',.5)+DOT(160,110,'ok',1.3)+'<path class="gd" d="M40 110H160V190"/>'+T(8,114,'P*')+T(150,206,'Q*')+T(262,178,'D')+T(262,46,'S')+T(8,30,'P')+T(275,208,'Q'),
 cost:()=>AX+P('M60 60 Q150 230 270 50','c1')+P('M60 100 Q150 200 270 70','c2',.5)+P('M80 170 Q120 175 150 140 Q190 80 220 30','c3',1)+T(265,46,'ATC')+T(262,80,'AVC')+T(222,28,'MC')+T(110,215,'το MC κόβει τα ελάχιστα','lab'),
 mono:()=>AX+P('M50 40 L270 180','c1')+P('M50 40 L160 180','c2',.4)+P('M60 160 Q140 150 260 60','c3',.8)+DOT(117,128,'mid',1.4)+'<path class="gd" d="M117 128V83H40"/>'+DOT(117,83,'ok',1.7)+T(8,87,'Pm')+T(108,206,'Qm')+T(262,176,'D')+T(150,176,'MR')+T(255,56,'MC'),
 call:()=>AX+'<path class="gd" d="M40 140H285"/>'+P('M40 160 L150 160 L270 40','c1')+T(140,180,'K')+T(170,70,'κέρδος ↗','lab')+T(50,152,'−premium')+T(248,208,'S_T'),
 put:()=>AX+'<path class="gd" d="M40 140H285"/>'+P('M40 40 L160 160 L270 160','c1')+T(150,180,'K')+T(55,70,'↖ κέρδος','lab')+T(200,152,'−premium')+T(248,208,'S_T'),
 straddle:()=>AX+'<path class="gd" d="M40 130H285"/>'+P('M45 40 L160 175 L275 40','c1')+T(150,196,'K')+T(70,120,'BE₁')+T(220,120,'BE₂')+T(105,60,'μεγάλη κίνηση = κέρδος','lab'),
 hs:()=>AX+P('M40 60 L170 190','c1')+P('M40 60 L270 190','c2',.4)+P('M40 95 L230 190','c3',.8)+DOT(105,125,'mid',1.2)+T(111,121,'A')+DOT(130,140,'bad',1.5)+T(136,136,'B')+DOT(160,128,'ok',1.8)+T(166,124,'Γ')+T(80,210,'A→B υποκατ. · B→Γ εισοδ.','lab'),
 subst:()=>AX+P('M40 90 L140 190','c1')+P('M40 60 L170 190','c2',.3)+P('M40 30 L200 190','c3',.6)+T(130,90,'ευθείες: τέλεια υποκατάστατα','lab'),
 compl:()=>AX+P('M80 30 L80 150 L270 150','c1')+P('M120 25 L120 110 L275 110','c2',.4)+'<path class="gd" d="M40 190L170 60"/>'+T(140,180,'σχήμα L: συμπληρωματικά','lab'),
 reg:()=>AX+[[60,170],[80,150],[95,160],[115,130],[130,135],[150,110],[170,115],[190,90],[210,95],[235,70],[255,60]].map((p,i)=>DOT(p[0],p[1],'mid',i*.1)).join('')+P('M50 172 L265 55','c1',1.2)+T(150,200,'ŷ = b₀ + b₁x','lab'),
 norm:()=>'<path class="ax" d="M20 190H290"/>'+P('M25 188 C90 186 110 40 155 40 C200 40 220 186 285 188','c1')+'<path class="fill bad" d="M25 188 C50 187 65 184 75 178 L75 190 L25 190Z"/><path class="fill bad" d="M285 188 C260 187 245 184 235 178 L235 190 L285 190Z"/>'+T(140,32,'μ')+T(30,170,'α/2')+T(250,170,'α/2')+T(100,212,'|z| > 1,96 → απόρριψη H₀','lab'),
 isoq:()=>AX+P('M70 35 Q90 150 270 165','c1')+P('M40 70 L230 190','c2',.5)+DOT(122,122,'ok',1.3)+T(128,116,'MRTS = w/r','lab')+T(262,160,'Q₀')+T(8,30,'K')+T(275,208,'L'),
 flow:()=>'<rect class="bx" x="20" y="80" width="95" height="56" rx="10"/><rect class="bx" x="185" y="80" width="95" height="56" rx="10"/>'+T(30,113,'Νοικοκυριά')+T(190,113,'Επιχειρήσεις')+P('M70 75 Q150 10 230 75','c1')+P('M230 142 Q150 210 70 142','c2',.6)+T(110,30,'€ → αγαθά','lab')+T(100,200,'εργασία → μισθός','lab'),
 bars:()=>AX+[[60,120],[100,80],[140,140],[180,60],[220,100]].map((b,i)=>'<rect class="bar1" x="'+b[0]+'" y="'+b[1]+'" width="28" height="'+(190-b[1])+'" style="animation-delay:'+(i*.2)+'s"/>').join(''),
 scatter:()=>AX+[[60,60],[90,80],[110,70],[140,110],[160,105],[190,140],[220,150],[250,175]].map((p,i)=>DOT(p[0],p[1],'mid',i*.12)).join('')+T(150,40,'r < 0: αρνητική','lab'),
 tri:()=>'<circle class="bx" cx="150" cy="40" r="26"/><circle class="bx" cx="60" cy="170" r="26"/><circle class="bx" cx="240" cy="170" r="26"/>'+T(138,46,'€')+T(48,176,'$')+T(228,176,'£')+P('M130 60 L80 150','c1')+P('M88 172 L212 172','c2',.5)+P('M222 150 L170 60','c3',1)+T(105,110,'1 → 2 → 3 → πίσω με κέρδος','lab'),
 cloud:()=>P('M70 150 Q40 150 45 120 Q50 92 85 98 Q95 60 140 65 Q175 40 205 80 Q250 78 252 115 Q258 150 220 150Z','c1')+T(95,128,'IaaS · PaaS · SaaS','lab')+T(90,185,'πληρώνεις όσο χρησιμοποιείς'),
};
function svg(name){const f=G[name]||G.bars;return '<svg viewBox="0 0 300 220" class="rg">'+f()+'</svg>';}

/* ---------- κινούμενα emoji ---------- */
const emoCP=e=>Array.from(String(e)).map(c=>c.codePointAt(0).toString(16)).filter(cp=>cp!=='fe0f'&&cp!=='200d').join('_');
const NOTO='https://fonts.gstatic.com/s/e/notoemoji/latest/';
function emo(e,cls){const cp=emoCP(e);if(!/^[0-9a-f_]+$/.test(cp)||!/^(1f|2[67]|2b|23|21)/.test(cp))return '<span class="'+(cls||'em')+' emt">'+e+'</span>';
  return '<span class="'+(cls||'em')+' emi"><img alt="'+e+'" src="'+NOTO+cp+'/512.webp" data-cp="'+cp+'" data-e="'+e+'" onerror="emoErr(this)" decoding="async"></span>';}
window.emoErr=img=>{if(!img.dataset.svg){img.dataset.svg=1;img.src=NOTO+img.dataset.cp+'/emoji.svg';return;}const sp=img.parentNode;sp.classList.remove('emi');sp.classList.add('emt');sp.textContent=img.dataset.e;};
/* ---------- σκηνές ---------- */
const HOOKS=[['ΞΕΡΕΙΣ ΤΗΝ ΑΠΑΝΤΗΣΗ; 👀','Γρήγορη ερώτηση.'],['ΜΑΝΤΕΨΕ ΠΡΙΝ ΤΟ ΔΕΙΣ 🤔','Μάντεψε πριν το δεις.'],['ΠΟΛΛΟΙ ΤΟ ΜΠΕΡΔΕΥΟΥΝ 😬','Αυτό το μπερδεύουν πολλοί.'],['ΣΕ 60\'\' ΤΟ ΜΑΘΑΙΝΕΙΣ ⏱️','Σε ένα λεπτό θα το ξέρεις.'],['ΤΕΣΤ: ΤΟ ΞΕΡΕΙΣ; 🧠','Μικρό τεστ.'],['ΑΥΤΟ ΠΕΦΤΕΙ ΣΥΧΝΑ 🎯','Αυτό έχει πέσει σε θέματα.']];
const hookOf=r=>HOOKS[(r.i*7+r.c.length*3+(r.p||0))%HOOKS.length];
const KICK={'=':'ΤΥΠΟΣ','≡':'ΒΗΜΑ ΒΗΜΑ','!':'ΠΑΓΙΔΑ','✓':'ΚΑΝΟΝΑΣ','g':'ΔΙΑΓΡΑΜΜΑ'};
const CAMS=['cam-in','cam-l','cam-up','cam-r'];
function sceneHTML(s,D,k,r){const [t,scr]=s;const lines=String(scr).split('|');const v=((k||0)+((r&&r.i)||0))%4;const cam=' '+CAMS[((k||0)+((r&&r.i)||0)*3)%4];const camS=' style="--cd:'+(D+1).toFixed(1)+'s"';const n=r?r.sc.length:0;
  if(t==='?'){const h=r?hookOf(r):HOOKS[0];return '<div class="sc hook'+cam+'"'+camS+'><div class="hk">'+h[0]+'</div><div class="tx">'+scr+'</div><div class="hs">σε 1 λεπτό θα την ξέρεις ⬇</div></div>';}
  const kick=(lab)=>'<div class="kick"><b>'+String(k).padStart(2,'0')+'</b><i></i>'+lab+'</div>';
  if(t==='='||t==='≡'){const cls=t==='='?'eq':'ls';return '<div class="sc '+cls+cam+'"'+camS+'>'+kick(KICK[t])+lines.map((l,j)=>'<div class="'+(t==='='?'ln':'li')+'" style="animation-delay:'+(0.15+j*D*.72/lines.length).toFixed(2)+'s">'+(t==='≡'?'<span class="nb">'+(j+1)+'</span>':'')+'<span>'+l+'</span></div>').join('')+'</div>';}
  if(t==='!'||t==='✓')return '<div class="sc '+(t==='!'?'trap':'key')+cam+'"'+camS+'><div class="badge">'+(t==='!'?'⚠️ ΠΑΓΙΔΑ':'⭐ ΚΑΝΟΝΑΣ')+'</div><div class="tx">'+lines.join('<br>')+'</div></div>';
  if(t.indexOf('g:')===0)return '<div class="sc gr'+cam+'"'+camS+'>'+kick(KICK.g)+svg(t.slice(2))+'<div class="tx">'+lines.join('<br>')+'</div></div>';
  const txt='<div class="tx">'+lines.join('<br>')+'</div>';
  if(v===1)return '<div class="sc big v1'+cam+'"'+camS+'><div class="ring">'+emo(t)+'</div>'+txt+'</div>';
  if(v===2)return '<div class="sc big v2'+cam+'"'+camS+'><div class="num">'+String(k).padStart(2,'0')+'<small>/'+String(n-1).padStart(2,'0')+'</small></div>'+emo(t,'em stk')+txt+'</div>';
  if(v===3)return '<div class="sc big v3'+cam+'"'+camS+'><div class="cardx">'+emo(t,'em flo')+txt+'</div></div>';
  if(t==='=')return '<div class="sc eq">'+lines.map((l,j)=>'<div class="ln" style="animation-delay:'+(j*D*.75/lines.length).toFixed(2)+'s">'+l+'</div>').join('')+'</div>';
  if(t==='≡')return '<div class="sc ls">'+lines.map((l,j)=>'<div class="li" style="animation-delay:'+(j*D*.75/lines.length).toFixed(2)+'s">'+l+'</div>').join('')+'</div>';
  if(t==='!')return '<div class="sc trap"><div class="em">⚠️</div><div class="tx">'+lines.join('<br>')+'</div></div>';
  if(t==='✓')return '<div class="sc key"><div class="em">⭐</div><div class="tx">'+lines.join('<br>')+'</div></div>';
  if(t.indexOf('g:')===0)return '<div class="sc gr">'+svg(t.slice(2))+'<div class="tx">'+lines.join('<br>')+'</div></div>';
  return '<div class="sc big v0'+cam+'"'+camS+'>'+emo(t)+txt+'</div>';}
function quizHTML(q,qi,n){return '<div class="sc qz"><div class="qn">🧠 Κουίζ '+(qi+1)+'/'+n+'</div><div class="tx">'+q[0]+'</div><div class="qo">'+QORD(q).map(o=>'<button class="qb" data-ok="'+(o===q[1]?1:0)+'">'+o+'</button>').join('')+'</div><div class="qw" hidden></div></div>';}
const QORD=q=>{if(!q._o)q._o=shuffle([q[1]].concat(q[2]));return q._o;};
const plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/\|/g,'. ');
REELS.forEach(r=>{if(r.hooked||!r.qz.length)return;r.hooked=1;const q=r.qz[0];r.sc.unshift(['?',q[0],(LANG==='en'?'Quick question. ':hookOf(r)[1]+' ')+plain(q[0]).replace(/[…;:]+\s*$/,'')+'; '+(LANG==='en'?'':'Αν δεν το ξέρεις, σε ένα λεπτό θα το ξέρεις. Πάμε!')]);});

const toks=t=>new Set(plain(t).toLowerCase().replace(/[^0-9a-zα-ωάέήίόύώϊϋΐΰ%,.]+/g,' ').split(' ').filter(w=>w.length>2||/\d/.test(w)));
function bestScene(r,q){const qt=toks(q[0]+' '+q[1]+' '+(q[3]||''));let best=0,bs=-1;r.sc.forEach((s,j)=>{if(r.hooked&&j===0)return;const st=toks(s[1]+' '+(s[2]||''));let n=0;qt.forEach(w=>{if(st.has(w))n++;});if(n>bs){bs=n;best=j;}});return best;}
/* ---------- φωνή ---------- */
let VOICE=null;const langVoices=()=>{const want=LANG==='en'?'en':'el';return speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().replace('_','-').startsWith(want));};
const vScore=v=>(/premium/i.test(v.name)?4:0)+(/enhanced|βελτιωμ|natural|neural|online/i.test(v.name)?3:0)+(/google/i.test(v.name)?2:0)+(v.localService===false?1:0);
function pickVoice(){const vs=langVoices();VOICE=vs.find(v=>v.name===PREF.voice)||vs.slice().sort((a,b)=>vScore(b)-vScore(a))[0]||null;}
const HAS_TTS='speechSynthesis' in window;
if(HAS_TTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}
let TOK=0;
let CAPEL=null,CAPST=null,CT=null;
function capSet(words,idx){if(!CAPEL)return;if(!words){CAPEL.innerHTML='';return;}const st=Math.floor(idx/4)*4;CAPEL.innerHTML=words.slice(st,st+4).map((w,j)=>'<span'+(st+j===idx?' class="on"':'')+'>'+esc(w)+'</span>').join(' ');}
function capDrive(text,ms,my){clearInterval(CT);const words=plain(text).split(/\s+/).filter(Boolean);if(!words.length)return null;const b=[];let a=0;words.forEach(w=>{b.push(a);a+=w.length+1;});
  const st={t0:Date.now(),per:ms/a,i:-1,pa:0,words,b};CAPST=st;const show=j=>{if(j!==st.i){st.i=j;capSet(words,j);}};show(0);
  CT=setInterval(()=>{if(my!==TOK||CAPST!==st){clearInterval(CT);return;}if(st.pa)return;const el=(Date.now()-st.t0)/st.per;let j=0;while(j+1<words.length&&b[j+1]<=el)j++;show(j);},70);
  st.sync=ci=>{let j=0;while(j+1<words.length&&b[j+1]<=ci)j++;st.t0=Date.now()-b[j]*st.per;show(j);};return st;}
function say(text,done){const my=++TOK;const T=plain(text);const est=Math.max(2600,T.length*78/PREF.rate);let fin=false;
  const end=()=>{if(fin||my!==TOK)return;fin=true;clearTimeout(stt);done();};
  const stt=setTimeout(end,PREF.mute||!HAS_TTS?est:est*1.8+2500);
  if(PREF.mute||!HAS_TTS){capDrive(T,est-400,my);return est;}
  try{speechSynthesis.cancel();const parts=(T.match(/[^.!;?]+[.!;?]*/g)||[T]).map(x=>x.trim()).filter(Boolean);let i=0;
    const one=()=>{if(my!==TOK)return;if(i>=parts.length)return setTimeout(end,300);const txt=parts[i++];const u=new SpeechSynthesisUtterance(txt);u.lang=LANG==='en'?'en-US':'el-GR';if(VOICE)u.voice=VOICE;u.rate=PREF.rate*0.95;u.pitch=1;u.volume=0.85;
      let cs=null;u.onstart=()=>{if(my===TOK)cs=capDrive(txt,txt.length*74/(PREF.rate*0.95),my);};u.onboundary=e=>{if(cs&&my===TOK&&e.charIndex!=null)cs.sync(e.charIndex);};
      u.onend=()=>setTimeout(one,220);u.onerror=()=>{};speechSynthesis.speak(u);};one();}catch(e){}
  return est;}
function hush(){TOK++;clearInterval(CT);capSet(null);if(HAS_TTS)try{speechSynthesis.cancel();}catch(e){}}
const trv=t=>LANG==='en'&&window.trTexts?window.trTexts([t]).then(a=>a[0]).catch(()=>t):Promise.resolve(t);

/* ---------- θυμάμαι / δεν θυμάμαι ---------- */
function mem(){DATA.mem=DATA.mem||{};return DATA.mem;}
function memOf(r){const m=mem()[r.c+':'+r.i];return m?m.m:null;}
function setMem(cid,ti,v){mem()[cid+':'+ti]={m:v,ts:Date.now()};save();}
window.memOfTopic=(cid,ti)=>{const m=mem()[cid+':'+ti];return m?m.m:null;};window.setMem=setMem;
/* ---------- ήχοι & streak ---------- */
let AC=null;function sfx(kind){if(PREF.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime;
  const tone=(f,st,d,type,vol)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t+st);g.gain.exponentialRampToValueAtTime(vol||0.1,t+st+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+st+d);o.connect(g);g.connect(AC.destination);o.start(t+st);o.stop(t+st+d+0.03);};
  if(kind==='ok'){tone(880,0,.12);tone(1320,.09,.2);}else if(kind==='no'){tone(196,0,.22,'triangle',.08);tone(147,.12,.25,'triangle',.07);}else if(kind==='win'){[660,880,1100,1320].forEach((f,i)=>tone(f,i*.08,.16,'sine',.08));}else if(kind==='like'){tone(1046,0,.08,'sine',.06);tone(1568,.06,.12,'sine',.05);}}catch(e){}}
function streakTxt(){const td=new Date().toDateString();const n=Object.values(DATA.reels).filter(d=>d&&d.w&&new Date(d.w).toDateString()===td).length;return '🔥 '+n+' σήμερα';}
/* ---------- feed ---------- */
const css=document.createElement('style');css.textContent=`
.feed{position:fixed;inset:0;z-index:60;background:#000;color:#fff;display:flex;flex-direction:column}
.fd-top{position:absolute;top:0;left:0;right:0;z-index:4;display:flex;gap:8px;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:linear-gradient(#000c,#0000)}
.fd-top .x{border:0;background:#fff2;color:#fff;font:700 16px var(--f);border-radius:50%;width:38px;height:38px;flex:none}
.chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1}.chips::-webkit-scrollbar{display:none}
.chip{border:0;white-space:nowrap;background:#fff2;color:#fff;font:600 13px var(--f);border-radius:999px;padding:7px 12px}.chip.on{background:#fff;color:#000}
.fd-scroll{flex:1;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none}.fd-scroll::-webkit-scrollbar{display:none}
.fd-scroll{position:relative;-webkit-overflow-scrolling:touch}
.reel{height:100%;min-height:100%;scroll-snap-align:start;scroll-snap-stop:always;position:relative;overflow:hidden}
.rl-hint{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 70px);transform:translateX(-50%);z-index:4;background:#000a;color:#fff;font:700 14px var(--f);border-radius:999px;padding:9px 16px;white-space:nowrap;animation:rlhint 1.4s ease-in-out infinite;pointer-events:none}
@keyframes rlhint{50%{transform:translate(-50%,-10px)}}
.rl-nav{display:flex;flex-direction:column;gap:6px}.rl-side .rl-nav button{width:40px;height:34px;border-radius:10px;font-size:16px}
.qnext{display:flex;gap:8px;flex-wrap:wrap;width:100%}.qnext button{flex:1;border:0;border-radius:12px;padding:12px;font:700 15px var(--f);background:#fff;color:#000}.qnext button.alt{background:#fff2;color:#fff}
.rl-bg{position:absolute;inset:0;background:radial-gradient(120% 80% at 20% 10%,hsl(var(--h) 70% 38%),hsl(calc(var(--h) + 40) 60% 14%) 70%)}
.rl-prog{position:absolute;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 56px);display:flex;gap:3px;z-index:3}
.rl-prog i{flex:1;height:3px;border-radius:2px;background:#fff4;overflow:hidden}.rl-prog i b{display:block;height:100%;width:0;background:#fff}
.rl-prog i.done b{width:100%}.rl-prog i.cur b{animation:rlbar linear forwards}
@keyframes rlbar{to{width:100%}}
.rl-stage{position:absolute;left:0;right:64px;top:calc(env(safe-area-inset-top,0px) + 70px);bottom:calc(env(safe-area-inset-bottom,0px) + 96px);display:flex;align-items:center;justify-content:center;padding:0 16px 0 18px;z-index:1}
.rl-side{position:absolute;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 100px);display:flex;flex-direction:column;gap:14px;z-index:3;align-items:center}
.rl-side button{border:0;background:#0004;color:#fff;width:48px;height:48px;border-radius:50%;font:600 21px var(--f);display:flex;align-items:center;justify-content:center}
.rl-side button small{font-size:11px}.rl-side button.on{background:#fff;color:#e0245e}
.rl-cap{position:absolute;left:16px;right:72px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:3;text-shadow:0 1px 3px #0008}
.rl-cap b{display:block;font-size:15px}.rl-cap span{font-size:13px;opacity:.85}
.rl-cap .seen{display:inline-block;margin-top:4px;font:700 11px var(--f);background:#17804F;border-radius:6px;padding:2px 6px}
.sc{width:100%;max-width:520px;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;animation:rlin .45s ease-out both}
@keyframes rlin{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:none}}
.sc .em{font-size:76px;line-height:1;animation:rlpop .6s cubic-bezier(.3,1.6,.5,1) both}
@keyframes rlpop{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}
.sc .tx{font:800 clamp(21px,6.2vw,30px)/1.3 var(--f);text-wrap:balance}
.sc .tx b,.sc .ln b,.sc .li b{background:#FFE45C;color:#1B2440;padding:0 .2em;border-radius:5px}
.sc.eq .ln{font:700 clamp(19px,5.6vw,26px)/1.35 var(--m);background:#0005;border-radius:12px;padding:10px 14px;width:100%;opacity:0;animation:rlin .5s ease-out forwards}
.sc.eq{gap:10px}.sc.ls{gap:10px;align-items:stretch}
.sc.ls .li{font:700 clamp(18px,5.2vw,24px)/1.3 var(--f);text-align:left;background:#fff1;border-left:5px solid #FFE45C;border-radius:10px;padding:10px 14px;opacity:0;animation:rlin .45s ease-out forwards}
.sc.trap .em,.sc.key .em{font-size:60px}.sc.trap{background:#B4471B55;border:2px solid #F2915F;border-radius:20px;padding:22px 16px}
.sc.key{background:#17804F55;border:2px solid #55CF93;border-radius:20px;padding:22px 16px}
.sc.gr .tx{font-size:clamp(18px,5vw,23px)}
.rg{width:100%;max-width:400px;background:#0004;border-radius:16px}
.rg .ax{stroke:#fffa;stroke-width:2;fill:none}.rg text{fill:#fff;font:600 12px var(--f)}.rg text.lab{fill:#FFE45C;font-weight:800;font-size:13px}
.rg .dr{fill:none;stroke-width:4;stroke-linecap:round;stroke-dasharray:700;stroke-dashoffset:700;animation:rldraw 1.4s ease-out forwards}
.rg .c1{stroke:#7FB2FF}.rg .c2{stroke:#FF8FB1}.rg .c3{stroke:#7CE3B0}.rg .arw{stroke:#FFE45C;stroke-dasharray:6 6;animation:none;stroke-dashoffset:0}
.rg .gd{stroke:#fff8;stroke-dasharray:5 5;fill:none;stroke-width:1.5}.rg .fill{fill:#7FB2FF22;stroke:none}.rg .fill.bad{fill:#FF6B6B66}
.rg .bx{fill:#fff1;stroke:#fff8;stroke-width:2}.rg .bar1{fill:#7FB2FF;transform-origin:bottom;transform-box:fill-box;animation:rlgrow .7s ease-out both}
@keyframes rlgrow{from{transform:scaleY(0)}}
@keyframes rldraw{to{stroke-dashoffset:0}}
.rg .dot{fill:#fff;opacity:0;animation:rlpop .5s ease-out forwards;transform-box:fill-box;transform-origin:center}.rg .dot.ok{fill:#7CE3B0}.rg .dot.mid{fill:#FFE45C}.rg .dot.bad{fill:#FF6B6B}
.sc.qz .qn{font:700 13px var(--f);letter-spacing:.06em;background:#fff2;border-radius:999px;padding:5px 12px}
.sc.qz .tx{font-size:clamp(19px,5.4vw,25px)}
.qo{display:flex;flex-direction:column;gap:9px;width:100%}
.qb{border:2px solid #fff6;background:#fff2;color:#fff;font:700 17px/1.3 var(--f);border-radius:16px;padding:16px;min-height:58px;text-align:left;width:100%;touch-action:manipulation}.qb:active{transform:scale(.98);background:#fff4}
.reel.inq .rl-tap{display:none}.reel.inq .rl-stage{right:0;padding-right:18px}.reel.inq .rl-side{opacity:.35}
.qb.ok{background:#17804F;border-color:#55CF93}.qb.no{background:#B4471B;border-color:#F2915F}
.qw{font:600 15px/1.4 var(--f);background:#0006;border-radius:12px;padding:10px 12px;text-align:left;width:100%}
.end .tx{font-size:24px}.end .btn{font-size:16px;padding:12px 18px}
.rl-tap{position:absolute;top:110px;bottom:120px;z-index:2;width:28%}.rl-tap.l{left:0}.rl-tap.r{right:64px}
.rl-paused::after{content:"⏸";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:70px;z-index:2;pointer-events:none;opacity:.8}
.rl-start{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:#0008}
.rl-start button{border:0;background:#fff;color:#000;font:800 18px var(--f);border-radius:999px;padding:16px 26px}
.rl-seen{position:absolute;left:12px;top:calc(env(safe-area-inset-top,0px) + 66px);z-index:3;background:#17804F;color:#fff;font:800 12px var(--f);letter-spacing:.04em;border-radius:999px;padding:5px 10px;box-shadow:0 2px 8px #0006}
.rl-side button.wd.on{background:#17804F;color:#fff}
.rgrid{position:absolute;inset:0;overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 62px) 12px calc(env(safe-area-inset-bottom,0px) + 20px);background:#0b0f1c}
.rgrid h3{margin:16px 2px 8px;font-size:15px;display:flex;justify-content:space-between}.rgrid h3 span{font-weight:600;opacity:.8}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.tile{position:relative;aspect-ratio:9/14;border:0;border-radius:10px;color:#fff;padding:8px 6px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;text-align:left;font:700 11.5px/1.25 var(--f);background:radial-gradient(120% 80% at 20% 10%,hsl(var(--h) 70% 38%),hsl(calc(var(--h) + 40) 60% 14%) 70%);overflow:hidden}
.tile .te{position:absolute;top:22%;left:0;right:0;text-align:center;font-size:30px}
.tile.w{opacity:.55}.tile .tk{position:absolute;top:6px;right:6px;background:#17804F;border-radius:999px;padding:2px 6px;font-size:11px}
.tile .tl{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.reelbtn{background:linear-gradient(120deg,#5B2EFF,#E0245E);color:#fff;border:0;border-radius:14px;padding:14px 16px;font:800 16px var(--f);text-align:left;display:flex;gap:12px;align-items:center;width:100%}
.reelbtn span{display:block;font:500 13px var(--f);opacity:.9}

/* === PRO THEME: black · white · orange === */
.feed{background:#0B0B0C}
.rl-bg{background:#0B0B0C;overflow:hidden}
.rl-bg::before{content:"";position:absolute;inset:-25%;background:radial-gradient(38% 28% at 50% 18%,#FF7A1A38,transparent 70%),radial-gradient(30% 25% at 85% 85%,#FF7A1A1c,transparent 70%);animation:rlglow 9s ease-in-out infinite alternate}
.rl-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(#0B0B0C00 55%,#0B0B0Ccc)}
@keyframes rlglow{to{transform:translate(6%,5%) scale(1.15)}}
.fd-top{background:linear-gradient(#0B0B0C,#0B0B0C00)}
.fd-top .x{background:#ffffff14;border:1px solid #ffffff1f}
.streak{flex:none;font:800 12.5px var(--f);color:#FF7A1A;background:#FF7A1A1f;border:1px solid #FF7A1A55;border-radius:999px;padding:6px 10px;white-space:nowrap}
.chip{background:#ffffff10;border:1px solid #ffffff1f;color:#F5F5F5}.chip.on{background:#FF7A1A;color:#0B0B0C;border-color:#FF7A1A}
.rl-prog i{background:#ffffff22}.rl-prog i b{background:#FF7A1A}.rl-prog i.done b{background:#ffffffcc}
.rl-stage{bottom:calc(env(safe-area-inset-bottom,0px) + 142px)}
.sc .tx{color:#F5F5F5;letter-spacing:-.015em}
.sc .tx b,.sc .ln b,.sc .li b{background:none;color:#FF7A1A;padding:0}
.sc .em{filter:drop-shadow(0 8px 22px #FF7A1A55)}
.sc.eq .ln{background:#151517;border:1px solid #2A2A2E;border-left:4px solid #FF7A1A;color:#F5F5F5;box-shadow:0 8px 24px #0006}
.sc.ls .li{background:#151517;border:1px solid #2A2A2E;border-left:4px solid #FF7A1A;box-shadow:0 8px 24px #0006}
.sc.key{background:#FF7A1A12;border:1.5px solid #FF7A1A;box-shadow:0 0 40px #FF7A1A22}
.sc.trap{background:#FF5A5F12;border:1.5px solid #FF5A5F}
.sc.key .tx b{color:#FF7A1A}.sc.trap .tx b{color:#FF8A8D}
.rg{background:#141416;border:1px solid #2A2A2E}.rg .ax{stroke:#ffffff70}.rg text{fill:#D8D8DC}.rg text.lab{fill:#FF7A1A}
.rg .c1{stroke:#FF7A1A}.rg .c2{stroke:#F5F5F5}.rg .c3{stroke:#8A8A90}.rg .arw{stroke:#FF7A1A}
.rg .dot{fill:#F5F5F5}.rg .dot.mid{fill:#FF7A1A}.rg .dot.ok{fill:#3DDC84}.rg .dot.bad{fill:#FF5A5F}.rg .fill{fill:#FF7A1A1c}.rg .fill.bad{fill:#FF5A5F55}.rg .bar1{fill:#FF7A1A}.rg .bx{fill:#ffffff0a;stroke:#ffffff50}
.qb{background:#151517;border:1.5px solid #2A2A2E;color:#F5F5F5}.qb:active{background:#1F1F23}.qb.ok{background:#3DDC8424;border-color:#3DDC84}.qb.no{background:#FF5A5F24;border-color:#FF5A5F}
.sc.qz .qn{background:#FF7A1A;color:#0B0B0C}.qw{background:#151517;border:1px solid #2A2A2E}.qw b{color:#FF7A1A}
.qnext button{background:#FF7A1A;color:#0B0B0C}.qnext button.alt{background:#ffffff14;color:#F5F5F5}
.rl-side button{background:#ffffff12;border:1px solid #ffffff1f;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.rl-side button.on{background:#FF7A1A;color:#0B0B0C;border-color:#FF7A1A}.rl-side button.lk.on{background:#ffffff14;color:#fff}.rl-side button.wd.on{background:#3DDC84;border-color:#3DDC84}
.rl-seen,.rl-cap .seen{background:#3DDC84;color:#0B0B0C}
.rl-cap b{font-weight:800}.rl-cap span{color:#B8B8BE}
.rgrid{background:#0B0B0C}.tile{background:#151517;border:1px solid #2A2A2E}.tile .tk{background:#3DDC84;color:#0B0B0C}.tile .te{filter:drop-shadow(0 6px 14px #FF7A1A55)}
.end .btn.pri{background:#FF7A1A;color:#0B0B0C}.end .btn{background:#ffffff14;color:#F5F5F5}
.reelbtn{background:#151517;border:1px solid #FF7A1A66;color:#F5F5F5;box-shadow:0 0 30px #FF7A1A1a}.reelbtn b{filter:drop-shadow(0 4px 12px #FF7A1A88)}.reelbtn span{color:#B8B8BE}
.rl-hint{background:#FF7A1A;color:#0B0B0C}
/* hook */
.sc.hook{gap:18px}.sc.hook .hk{font:900 13px var(--f);letter-spacing:.14em;color:#0B0B0C;background:#FF7A1A;border-radius:999px;padding:8px 14px;animation:rlpop .55s cubic-bezier(.3,1.6,.5,1) both}
.sc.hook .tx{font-size:clamp(23px,6.6vw,32px);animation:rlin .6s .15s both}.sc.hook .hs{color:#9A9AA0;font:700 14px var(--f);animation:rlbob 1.4s ease-in-out infinite}
@keyframes rlbob{50%{transform:translateY(6px)}}
/* captions */
.rl-words{position:absolute;left:14px;right:70px;bottom:calc(env(safe-area-inset-bottom,0px) + 86px);z-index:3;text-align:center;font:900 clamp(19px,5.4vw,24px)/1.25 var(--f);color:#fff;text-shadow:0 2px 0 #000,0 0 10px #000;pointer-events:none;min-height:32px;text-transform:none}
.rl-words span{display:inline-block;transition:transform .12s ease,color .12s ease}.rl-words span.on{color:#FF7A1A;transform:scale(1.14) translateY(-1px)}
.reel.inq .rl-words{display:none}
/* double-tap heart */
.rl-heart{position:absolute;z-index:6;font-size:96px;pointer-events:none;animation:rlheart .95s ease-out forwards;filter:drop-shadow(0 6px 20px #0008)}
@keyframes rlheart{0%{transform:translate(-50%,-50%) scale(.3) rotate(-12deg);opacity:0}22%{transform:translate(-50%,-50%) scale(1.18) rotate(6deg);opacity:1}40%{transform:translate(-50%,-50%) scale(1) rotate(0)}100%{transform:translate(-50%,-110%) scale(.9);opacity:0}}
/* smoother, more cinematic scene cuts */
@keyframes rlin{0%{opacity:0;transform:translateY(14px) scale(1.06);filter:blur(8px)}55%{opacity:1;filter:blur(0)}100%{opacity:1;transform:none;filter:none}}
@keyframes rlpop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.1);opacity:1}100%{transform:none;opacity:1}}
.sc{animation-duration:.6s}

.em.emi{display:block;line-height:0}.em.emi img{width:96px;height:96px;object-fit:contain;filter:drop-shadow(0 10px 24px #FF7A1A44)}
.em.emt{font-size:76px;line-height:1}
.kick{display:flex;align-items:center;gap:10px;font:800 12px var(--f);letter-spacing:.16em;color:#9A9AA0;align-self:flex-start;margin-bottom:4px}
.kick b{color:#FF7A1A;font:900 13px var(--m)}.kick i{width:22px;height:2px;background:#FF7A1A;display:block}
.sc.ls .li{display:flex;gap:12px;align-items:flex-start}.nb{flex:none;width:26px;height:26px;border-radius:50%;background:#FF7A1A;color:#0B0B0C;font:900 14px/26px var(--f);text-align:center;margin-top:1px}
.badge{font:900 12px var(--f);letter-spacing:.14em;padding:6px 12px;border-radius:999px;animation:rlpop .5s both}
.sc.key .badge{background:#FF7A1A;color:#0B0B0C}.sc.trap .badge{background:#FF5A5F;color:#0B0B0C}
.v1 .ring{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;position:relative;background:radial-gradient(circle,#FF7A1A1f,transparent 70%)}
.v1 .ring::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px dashed #FF7A1Aaa;animation:rlspin 14s linear infinite}
.v1 .ring .em.emi img{width:88px;height:88px}
@keyframes rlspin{to{transform:rotate(360deg)}}
.v2{align-items:flex-start;text-align:left;position:relative}.v2 .num{font:900 64px/0.9 var(--f);color:#FF7A1A;letter-spacing:-.04em}.v2 .num small{font-size:20px;color:#5A5A60;letter-spacing:0}
.v2 .stk{position:absolute;right:0;top:-6px;transform:rotate(10deg)}.v2 .stk.emi img{width:72px;height:72px}.v2 .stk.emt{font-size:56px}
.v2 .tx{text-align:left;border-left:4px solid #FF7A1A;padding-left:14px}
.v3 .cardx{position:relative;background:#151517;border:1px solid #2A2A2E;border-top:3px solid #FF7A1A;border-radius:20px;padding:58px 18px 22px;margin-top:40px;box-shadow:0 20px 50px #000a}
.v3 .flo{position:absolute;left:50%;top:-44px;transform:translateX(-50%);animation:rlfloat 3s ease-in-out infinite}.v3 .flo.emi img{width:84px;height:84px}
@keyframes rlfloat{50%{transform:translate(-50%,-8px)}}
/* camera moves (each scene a different "shot") */
.sc.cam-in{animation:rlin .6s both,camin var(--cd,5s) linear .6s both}.sc.cam-l{animation:rlin .6s both,caml var(--cd,5s) linear .6s both}
.sc.cam-up{animation:rlin .6s both,camup var(--cd,5s) linear .6s both}.sc.cam-r{animation:rlin .6s both,camr var(--cd,5s) linear .6s both}
@keyframes camin{to{transform:scale(1.05)}}@keyframes caml{from{transform:translateX(6px)}to{transform:translateX(-6px) scale(1.03)}}
@keyframes camup{from{transform:translateY(6px)}to{transform:translateY(-8px) scale(1.02)}}@keyframes camr{from{transform:translateX(-6px)}to{transform:translateX(6px) scale(1.03)}}
/* end card asks */
.ask{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}.ask span{font:700 14px var(--f);color:#9A9AA0}
.rt,.mm{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.rt button{width:60px;height:52px;border-radius:14px;border:1.5px solid #2A2A2E;background:#151517;font-size:26px}
.mm button{border-radius:14px;border:1.5px solid #2A2A2E;background:#151517;color:#F5F5F5;font:700 15px var(--f);padding:12px 14px}
.rt button.on,.mm button.on{border-color:#FF7A1A;background:#FF7A1A22}
.sc.end{gap:14px}.sc.end .tx{font-size:22px}
/* settings sheet */
.sheet{position:absolute;inset:0;z-index:20;background:#0009;display:flex;align-items:flex-end}
.sh-in{width:100%;background:#151517;border-top:2px solid #FF7A1A;border-radius:20px 20px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 18px);display:flex;flex-direction:column;gap:10px;max-height:80%;overflow:auto;animation:shup .3s ease-out}
@keyframes shup{from{transform:translateY(100%)}}
.sh-in b{font-size:17px}.sh-in label{font:700 12px var(--f);letter-spacing:.1em;color:#9A9AA0;text-transform:uppercase;margin-top:4px}
.seg2{display:flex;gap:6px;flex-wrap:wrap}.seg2.col{flex-direction:column}.seg2 button{flex:1;border:1.5px solid #2A2A2E;background:#0B0B0C;color:#F5F5F5;border-radius:12px;padding:11px;font:700 14px var(--f);text-align:center}
.seg2 button.on{border-color:#FF7A1A;background:#FF7A1A22;color:#FF7A1A}.tip{font-size:13px;color:#9A9AA0;line-height:1.4;margin:0}
.sh-in .btn.pri{background:#FF7A1A;color:#0B0B0C;margin-top:6px}
`;document.head.appendChild(css);

let FEED=null,CUR=null,FILTER='all',IO=null,START_SC=null;let HINTED=false;try{HINTED=!!localStorage.getItem('microApp.hint');}catch(e){}
function goReel(ix){const sc=FEED.querySelector('#fds');if(!sc||ix<0||ix>=L.length)return;sc.scrollTo({top:ix*sc.clientHeight,behavior:'smooth'});}
function list(){let L=REELS.filter(r=>course(r.c)&&course(r.c).theory[r.i]);
  const W=r=>!!(DATA.reels[key(r)]||{}).w;if(FILTER==='saved')L=L.filter(r=>(DATA.reels[key(r)]||{}).s);else if(FILTER==='new')L=L.filter(r=>!W(r));else if(FILTER==='seen')L=L.filter(W);else if(FILTER==='review')L=L.filter(r=>memOf(r)==='n');else if(FILTER==='grid'){}else if(FILTER!=='all')L=L.filter(r=>r.c===FILTER);
  const pr=r=>course(r.c).prio;L=L.slice().sort((a,b)=>{const wa=!!(DATA.reels[key(a)]||{}).w,wb=!!(DATA.reels[key(b)]||{}).w;const ma=memOf(a)==='n',mb=memOf(b)==='n';if(FILTER==='all'&&ma!==mb)return ma?-1:1;if(FILTER==='all'&&wa!==wb)return wa?1:-1;return pr(a)-pr(b)||a.i-b.i||(a.p||0)-(b.p||0);});return L;}
function chips(){const ids=[...new Set(REELS.map(r=>r.c))].filter(course).sort((a,b)=>course(a).prio-course(b).prio);
  return [['all','🔥 Για σένα'],['grid','▦ Όλα τα reels'],['review','🤔 Να ξαναδώ'],['new','🆕 Δεν τα είδα'],['seen','✅ Τα είδα'],['saved','🔖 Αποθηκευμένα']].concat(ids.map(id=>[id,course(id).name])).map(([id,n])=>'<button class="chip'+(FILTER===id?' on':'')+'" data-f="'+id+'">'+n+'</button>').join('');}
function reelHTML(r,ix){const d=DATA.reels[key(r)]||{},c=course(r.c);
  return '<section class="reel" data-ix="'+ix+'" style="--h:'+(HUE[r.c]||220)+'"><div class="rl-bg"></div><div class="rl-prog">'+r.sc.concat(r.qz).map(()=>'<i><b></b></i>').join('')+'</div><div class="rl-stage"><div class="sc big v0">'+emo(r.e)+'<div class="tx">'+rTitle(r)+(r.p?' ('+r.p+')':'')+'</div></div></div>'+
  (d.w?'<div class="rl-seen">✓ ΤΟ ΕΙΔΕΣ</div>':'')+'<div class="rl-words"></div><div class="rl-tap l"></div><div class="rl-tap r"></div><div class="rl-side"><button class="wd'+(d.w?' on':'')+'" aria-label="Το είδα">'+(d.w?'✅':'👁')+'</button><button class="lk'+(d.l?' on':'')+'" aria-label="Μου αρέσει">'+(d.l?'❤️':'🤍')+'</button><button class="sv'+(d.s?' on':'')+'" aria-label="Αποθήκευση">🔖</button><button class="th" aria-label="Άνοιγμα θεωρίας">📖</button><button class="mu" aria-label="Ήχος">'+(PREF.mute?'🔇':'🔊')+'</button><button class="st" aria-label="Ρυθμίσεις">⚙️</button><div class="rl-nav"><button class="up" aria-label="Προηγούμενο reel">⌃</button><button class="dn" aria-label="Επόμενο reel">⌄</button></div></div>'+(ix===0&&!HINTED?'<div class="rl-hint">⬆ Σύρε πάνω: επόμενο · κάτω: προηγούμενο</div>':'')+
  '<div class="rl-cap"><b>'+r.e+' '+rTitle(r)+(r.p?' ('+r.p+')':'')+'</b><span>'+c.name+' · '+r.sc.length+' σκηνές + '+r.qz.length+' κουίζ</span>'+(d.w?'<br><span class="seen">✓ Το είδες'+(d.sc?' · κουίζ '+d.sc:'')+'</span>':'')+'</div></section>';}
let L=[];
function openFeed(filter,startKey,startP,startScene){FILTER=filter||'all';
  if(HAS_TTS&&!PREF.mute){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}catch(e){}}
  if(!FEED){FEED=document.createElement('div');FEED.id='feed';FEED.className='feed';document.body.appendChild(FEED);}
  FEED.hidden=false;document.body.style.overflow='hidden';build(startKey,startP,startScene);if(PREF.music)music(true);}
function buildGrid(){stopCur();L=list();const ids=[...new Set(L.map(r=>r.c))];
  FEED.innerHTML='<div class="rgrid">'+ids.map(id=>{const R2=L.filter(r=>r.c===id),w=R2.filter(r=>(DATA.reels[key(r)]||{}).w).length;return '<h3>'+course(id).name+'<span>'+w+'/'+R2.length+' ✓</span></h3><div class="tiles">'+R2.map(r=>{const d=DATA.reels[key(r)]||{};return '<button class="tile'+(d.w?' w':'')+'" data-k="'+key(r)+'" data-p="'+(r.p||'')+'" style="--h:'+(HUE[r.c]||220)+'">'+(d.w?'<span class="tk">✓'+(d.sc?' '+d.sc:'')+'</span>':'')+'<span class="te">'+r.e+'</span><span class="tl">'+rTitle(r)+(r.p?' ('+r.p+')':'')+'</span></button>';}).join('')+'</div>';}).join('')+'</div><div class="fd-top"><button class="x" id="fdx" aria-label="Κλείσιμο">✕</button><span class="streak" id="stk">'+streakTxt()+'</span><div class="chips">'+chips()+'</div></div>';
  FEED.querySelector('#fdx').onclick=closeFeed;FEED.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{FILTER=b.dataset.f;build();});
  FEED.querySelectorAll('.tile').forEach(t=>t.onclick=()=>{const r=L.find(x=>key(x)===t.dataset.k&&String(x.p||'')===t.dataset.p);FILTER=r.c;build(t.dataset.k,r.p);});}
function build(startKey,startP,startScene){if(FILTER==='grid')return buildGrid();stopCur();L=list();
  FEED.innerHTML='<div class="fd-top"><button class="x" id="fdx" aria-label="Κλείσιμο">✕</button><span class="streak" id="stk">'+streakTxt()+'</span><div class="chips">'+chips()+'</div></div><div class="fd-scroll" id="fds">'+(L.length?L.map(reelHTML).join(''):'<section class="reel" style="--h:220"><div class="rl-bg"></div><div class="rl-stage"><div class="sc big"><div class="em">🔖</div><div class="tx">Δεν έχεις αποθηκευμένα reels ακόμα.</div></div></div></section>')+'</div>';
  FEED.querySelector('#fdx').onclick=closeFeed;
  FEED.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{FILTER=b.dataset.f;build();});
  const sc=FEED.querySelector('#fds');
  FEED.querySelectorAll('.reel[data-ix]').forEach(sec=>wire(sec));
  if(IO)IO.disconnect();IO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){const ix=+e.target.dataset.ix;if(ix>0&&!HINTED){HINTED=true;try{localStorage.setItem('microApp.hint','1');}catch(_){}FEED.querySelectorAll('.rl-hint').forEach(h=>h.remove());}if(!CUR||CUR.ix!==ix)play(ix);}});},{root:sc,threshold:[.6]});
  FEED.querySelectorAll('.reel[data-ix]').forEach(s=>IO.observe(s));
  if(startKey){const ix=L.findIndex(r=>key(r)===startKey&&(startP==null||r.p===startP));if(ix>=0){if(startScene!=null)START_SC={ix,sc:startScene};if(ix>0)requestAnimationFrame(()=>{sc.scrollTop=ix*sc.clientHeight;});else if(startScene!=null)setTimeout(()=>play(0),50);}}}
function closeFeed(){music(false);const sh=document.getElementById('rlsheet');if(sh)sh.remove();stopCur();if(IO)IO.disconnect();FEED.hidden=true;FEED.innerHTML='';document.body.style.overflow='';if(S.view&&S.view.type==='run')renderRun();else render();}
function sec(ix){return FEED.querySelector('.reel[data-ix="'+ix+'"]');}
function wire(s){const ix=+s.dataset.ix,r=L[ix],k=key(r);
  const upd=(f,v)=>{const d=DATA.reels[k]||{};d[f]=v;DATA.reels[k]=d;save();};
  s.querySelector('.lk').onclick=e=>{const on=!(DATA.reels[k]||{}).l;upd('l',on?1:0);e.currentTarget.classList.toggle('on',on);e.currentTarget.textContent=on?'❤️':'🤍';};
  s.querySelector('.wd').onclick=()=>{const d=DATA.reels[k]||{};if(d.w){delete d.w;}else{d.w=Date.now();d.n=(d.n||0)+1;}DATA.reels[k]=d;save();seenUI(s,k);};
  s.querySelector('.sv').onclick=e=>{const on=!(DATA.reels[k]||{}).s;upd('s',on?1:0);e.currentTarget.classList.toggle('on',on);};
  s.querySelector('.th').onclick=()=>{closeFeed();go(()=>{S.cid=r.c;S.t='theory';S.view={type:'topic',i:r.i};});};
  s.querySelector('.mu').onclick=e=>{PREF.mute=!PREF.mute;savePref();music(PREF.music&&!PREF.mute);FEED.querySelectorAll('.mu').forEach(b=>b.textContent=PREF.mute?'🔇':'🔊');if(CUR&&CUR.ix===ix)showScene(CUR.k);};
  s.querySelector('.st').onclick=()=>sheet(ix);
  s.querySelector('.up').onclick=()=>goReel(ix-1);s.querySelector('.dn').onclick=()=>goReel(ix+1);
  let lastTap=0,navT=null;
  const heart=e=>{const rc=s.getBoundingClientRect();const h=document.createElement('div');h.className='rl-heart';h.textContent='❤️';h.style.left=(e.clientX-rc.left)+'px';h.style.top=(e.clientY-rc.top)+'px';s.appendChild(h);setTimeout(()=>h.remove(),950);
    const d=DATA.reels[k]||{};if(!d.l){d.l=1;DATA.reels[k]=d;save();const lb=s.querySelector('.lk');lb.classList.add('on');lb.textContent='❤️';}sfx('like');};
  const tapAt=(dir,e)=>{if(Date.now()-(s._held||0)<450)return;const now=Date.now();if(now-lastTap<300){clearTimeout(navT);lastTap=0;heart(e);return;}lastTap=now;
    if(dir)navT=setTimeout(()=>{if(!CUR||CUR.ix!==ix)return;if(dir<0){if(CUR.k>0)showScene(CUR.k-1);}else next();},280);};
  s.querySelector('.rl-tap.l').onclick=e=>tapAt(-1,e);s.querySelector('.rl-tap.r').onclick=e=>tapAt(1,e);
  s.querySelector('.rl-stage').addEventListener('click',e=>{if(e.target.closest('button'))return;tapAt(0,e);});
  const st=s.querySelector('.rl-stage');let hold=null,held=false;
  st.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;held=false;hold=setTimeout(()=>{held=true;pause(true);},280);});
  const up=()=>{clearTimeout(hold);if(held){held=false;s._held=Date.now();pause(false);}};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);st.addEventListener('pointerleave',up);}
function sheet(ix){let el=document.getElementById('rlsheet');if(el){el.remove();return;}el=document.createElement('div');el.id='rlsheet';el.className='sheet';
  const vs=HAS_TTS?langVoices():[];
  el.innerHTML='<div class="sh-in"><b>Ρυθμίσεις reels</b><label>Ταχύτητα</label><div class="seg2">'+[0.8,1,1.25,1.5].map(v=>'<button data-sp="'+v+'"'+(PREF.rate==v?' class="on"':'')+'>'+v+'×</button>').join('')+'</div>'+
   '<label>Φωνή</label><div class="seg2 col">'+(vs.length?vs.map(v=>'<button data-vc="'+esc(v.name)+'"'+(VOICE&&VOICE.name===v.name?' class="on"':'')+'>'+esc(v.name)+'</button>').join(''):'<span class="small">Δεν βρέθηκε φωνή</span>')+'</div>'+
   '<p class="tip">💡 Για πιο φυσική φωνή στο iPhone: Ρυθμίσεις → Προσβασιμότητα → Εκφωνούμενο περιεχόμενο → Φωνές → Ελληνικά → «Melina (Βελτιωμένη)».</p>'+
   '<label>Ήρεμη μουσική</label><div class="seg2"><button data-mz="1"'+(PREF.music?' class="on"':'')+'>🎵 Ναι</button><button data-mz="0"'+(!PREF.music?' class="on"':'')+'>Όχι</button></div><button class="btn pri" id="shx">Τέλος</button></div>';
  FEED.appendChild(el);const rer=()=>{if(CUR&&CUR.k<CUR.r.sc.length)showScene(CUR.k);};
  el.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{PREF.rate=+b.dataset.sp;savePref();el.querySelectorAll('[data-sp]').forEach(x=>x.classList.toggle('on',x===b));rer();});
  el.querySelectorAll('[data-vc]').forEach(b=>b.onclick=()=>{VOICE=vs.find(v=>v.name===b.dataset.vc)||VOICE;PREF.voice=VOICE&&VOICE.name;savePref();el.querySelectorAll('[data-vc]').forEach(x=>x.classList.toggle('on',x===b));rer();});
  el.querySelectorAll('[data-mz]').forEach(b=>b.onclick=()=>{PREF.music=b.dataset.mz==='1';savePref();el.querySelectorAll('[data-mz]').forEach(x=>x.classList.toggle('on',x===b));music(PREF.music);});
  el.querySelector('#shx').onclick=()=>el.remove();el.onclick=e=>{if(e.target===el)el.remove();};}
let MZ=null;function music(on){try{if(!on||PREF.mute){if(MZ){MZ.g.gain.setTargetAtTime(0,AC.currentTime,.4);const m=MZ;MZ=null;setTimeout(()=>{try{m.os.forEach(o=>o.stop());}catch(e){}},1500);}return;}
  if(MZ)return;AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const g=AC.createGain();g.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(g);g.connect(AC.destination);
  const chords=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,329.6]];const os=[0,1,2].map(()=>{const o=AC.createOscillator();o.type='sine';o.connect(lp);o.start();return o;});
  let ci=0;const step=()=>{if(!MZ)return;chords[ci%4].forEach((f,j)=>os[j].frequency.setTargetAtTime(f,AC.currentTime,.8));ci++;MZ.tm=setTimeout(step,4200);};MZ={g,os};g.gain.setTargetAtTime(0.03,AC.currentTime,1.2);step();}catch(e){}}
function toast(t){let el=document.getElementById('rltoast');if(!el){el=document.createElement('div');el.id='rltoast';el.style.cssText='position:fixed;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 70px);z-index:80;background:#000d;color:#fff;font:600 14px/1.4 var(--f);border-radius:14px;padding:12px 14px;text-align:center';document.body.appendChild(el);}el.textContent=t;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>{el.hidden=true;},t.length>60?7000:2200);}
function seenUI(s,k){const d=DATA.reels[k]||{},b=s.querySelector('.wd');if(b){b.classList.toggle('on',!!d.w);b.textContent=d.w?'✅':'👁';}let g=s.querySelector('.rl-seen');if(d.w&&!g){s.insertAdjacentHTML('beforeend','<div class="rl-seen">✓ ΤΟ ΕΙΔΕΣ</div>');}if(!d.w&&g)g.remove();const cap=s.querySelector('.rl-cap');if(cap){cap.querySelectorAll('.seen').forEach(x=>{const br=x.previousSibling;if(br&&br.nodeName==='BR')br.remove();x.remove();});if(d.w)cap.insertAdjacentHTML('beforeend','<br><span class="seen">✓ Το είδες'+(d.sc?' · κουίζ '+d.sc:'')+'</span>');}}
function wtick(){const c=CUR;if(!c||!c.ts)return;const now=Date.now();if(!c.paused){const d=DATA.reels[key(c.r)]||{};d.t=Math.round(((d.t||0)+(now-c.ts)/1000)*10)/10;DATA.reels[key(c.r)]=d;}c.ts=now;}
function stopCur(){if(CUR){wtick();save();clearTimeout(CUR.t);const s=FEED&&sec(CUR.ix);if(s)s.classList.remove('rl-paused');}hush();CUR=null;}
function play(ix){stopCur();const r=L[ix];if(!r)return;CUR={ix,r,k:0,right:0,t:null,ts:Date.now()};
  if(LANG==='en'&&window.trTexts&&!r._en){window.trTexts(r.sc.map(s=>plain(s[2]||s[1]))).then(a=>{r._en=a;}).catch(()=>{});}
  const st0=START_SC;START_SC=null;showScene(st0&&st0.ix===ix?st0.sc:0);}
function total(r){return r.sc.length+r.qz.length;}
function bars(k,D){const s=sec(CUR.ix);s.querySelectorAll('.rl-prog i').forEach((b,j)=>{b.className=j<k?'done':j===k?'cur':'';const bb=b.firstChild;bb.style.animation='none';if(j===k){void bb.offsetWidth;bb.style.animation='';bb.style.animationDuration=D?(D/1000)+'s':'0s';if(!D)bb.style.width='0';}else bb.style.width='';});}
function showScene(k){const c=CUR;if(!c)return;clearTimeout(c.t);hush();c.k=k;const r=c.r,s=sec(c.ix);if(!s)return;s.classList.remove('rl-paused');s.classList.toggle('inq',k>=r.sc.length&&k<total(r));CAPEL=s.querySelector('.rl-words');const st=s.querySelector('.rl-stage');
  if(k>=total(r))return endCard();
  if(k<r.sc.length){const sc=r.sc[k],voice=(LANG==='en'&&r._en)?r._en[k]:(sc[2]||plain(sc[1]));const D=Math.max(2600,plain(voice).length*78/PREF.rate);
    st.innerHTML=sceneHTML(sc,D/1000,k,r);bars(k,D);
    if(LANG==='en'&&!r._en&&!PREF.mute){c.t=setTimeout(()=>{if(CUR===c&&c.k===k)next();},D);return;}
    say(voice,()=>{if(CUR===c&&c.k===k)next();});return;}
  const qi=k-r.sc.length,q=r.qz[qi];st.innerHTML=quizHTML(q,qi,r.qz.length);bars(k,0);
  CAPEL=null;say(LANG==='en'?'Quiz':'Κουίζ. '+plain(q[0]),()=>{});
  st.querySelectorAll('.qb').forEach(b=>b.onclick=()=>{if(st.querySelector('.qb.ok,.qb.no'))return;const ok=b.dataset.ok==='1';markQ(r,qi,ok);sfx(ok?'ok':'no');b.classList.add(ok?'ok':'no');if(!ok)st.querySelector('.qb[data-ok="1"]').classList.add('ok');if(ok)c.right++;
    const w=st.querySelector('.qw');w.hidden=false;w.innerHTML=(ok?'✅ Σωστό! ':'❌ Όχι. Σωστό: <b>'+q[1]+'</b>. ')+(q[3]||'');
    if(!ok){const bsI=bestScene(r,q);w.insertAdjacentHTML('afterend','<div class="qnext"><button id="qexp">🎬 Δες την εξήγηση</button><button class="alt" id="qgo">Συνέχεια ›</button></div>');st.querySelector('#qexp').onclick=()=>{c.ret=k;showScene(bsI);};st.querySelector('#qgo').onclick=()=>next();bars(k,0);say((LANG==='en'?'No. ':'Όχι. Σωστό είναι: '+plain(q[1])+'. ')+(LANG==='en'?'':plain(q[3]||'')),()=>{});return;}
    const D=Math.max(3500,plain(q[3]||'').length*70/PREF.rate+1500);bars(k,D);say((ok?(LANG==='en'?'Correct! ':'Σωστό! '):(LANG==='en'?'No. ':'Όχι. Σωστό είναι: '+plain(q[1])+'. '))+(LANG==='en'?'':plain(q[3]||'')),()=>{if(CUR===c&&c.k===k)next();});});}
function next(){if(!CUR)return;if(CUR.ret!=null&&CUR.k<CUR.r.sc.length){const k=CUR.ret;CUR.ret=null;return showScene(k);}showScene(CUR.k+1);}
function pause(on){const c=CUR;if(!c)return;wtick();const s=sec(c.ix);s.classList.toggle('rl-paused',on);const b=s.querySelector('.rl-prog i.cur b');if(b)b.style.animationPlayState=on?'paused':'running';
  if(HAS_TTS){try{on?speechSynthesis.pause():speechSynthesis.resume();}catch(e){}}c.paused=on;if(CAPST){if(on)CAPST.pa=Date.now();else if(CAPST.pa){CAPST.t0+=Date.now()-CAPST.pa;CAPST.pa=0;}}}
function endCard(){const c=CUR,r=c.r,k=key(r),s=sec(c.ix);s.classList.remove('inq');bars(total(r),0);s.querySelectorAll('.rl-prog i').forEach(b=>b.className='done');
  wtick();if(c.right<r.qz.length/2&&!memOf(r))setMem(r.c,r.i,'n');const d=DATA.reels[k]||{};d.w=Date.now();d.n=(d.n||0)+1;d.sc=c.right+'/'+r.qz.length;DATA.reels[k]=d;save();
  const nxt=L[c.ix+1];
  s.querySelector('.rl-stage').innerHTML='<div class="sc end big">'+emo(c.right===r.qz.length?'🏆':'🎉')+'<div class="tx">Το είδες!<br>Κουίζ: '+c.right+'/'+r.qz.length+'</div><div class="ask"><span>Σου άρεσε;</span><div class="rt">'+[['3','😍'],['2','🙂'],['1','😴']].map(([v,e])=>'<button data-rt="'+v+'"'+(d.rt==v?' class="on"':'')+'>'+e+'</button>').join('')+'</div></div><div class="ask"><span>Το θυμάσαι;</span><div class="mm"><button data-m="y"'+(memOf(r)==='y'?' class="on"':'')+'>🧠 Το θυμάμαι</button><button data-m="n"'+(memOf(r)==='n'?' class="on"':'')+'>🤔 Όχι ακόμα</button></div></div><div class="btns" style="justify-content:center"><button class="btn pri" id="rlnx">'+(nxt?'Επόμενο ⬇':'Τέλος ✓')+'</button><button class="btn" id="rlag">↺ Ξανά</button></div></div>';
  seenUI(s,k);const sk=document.getElementById('stk');if(sk)sk.textContent=streakTxt();CAPEL=null;sfx(c.right===r.qz.length?'win':'ok');
  say(LANG==='en'?(c.right===r.qz.length?'Perfect!':'Done!'):R(c.right===r.qz.length?['Τέλεια! Όλα σωστά.','Άψογο! Τα ήξερες όλα.','Καθαρό δεκάρι σε αυτό!']:['Μπράβο, ένα ακόμα έφυγε!','Ωραία, πάμε στο επόμενο.','Το τελείωσες, συνέχισε έτσι!']),()=>{});
  const go2=()=>{if(nxt)goReel(c.ix+1);else closeFeed();};
  const stEl=s.querySelector('.rl-stage');stEl.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{clearTimeout(c.t);const dd=DATA.reels[k]||{};dd.rt=+b.dataset.rt;DATA.reels[k]=dd;save();stEl.querySelectorAll('[data-rt]').forEach(x=>x.classList.toggle('on',x===b));sfx('like');});
  stEl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{clearTimeout(c.t);setMem(r.c,r.i,b.dataset.m);stEl.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));sfx(b.dataset.m==='y'?'ok':'like');});
  s.querySelector('#rlnx').onclick=go2;s.querySelector('#rlag').onclick=()=>{c.right=0;r.qz.forEach(q=>delete q._o);showScene(0);};
  c.t=setTimeout(()=>{if(CUR===c&&nxt)go2();},12000);}

/* ---------- ❌ λάθη ---------- */
const qid=(r,qi)=>key(r)+'|'+(r.p||'')+'|'+qi;
function miss(){DATA.miss=DATA.miss||{};return DATA.miss;}
function markQ(r,qi,ok){const M=miss(),id=qid(r,qi);if(!ok){const m=M[id]||{n:0};m.n++;m.ts=Date.now();m.fix=0;M[id]=m;}else if(M[id]){M[id].fix=(M[id].fix||0)+1;if(M[id].fix>=1)M[id].done=Date.now();}save();}
function findQ(id){const [k,p,qi]=id.split('|');const r=REELS.find(x=>key(x)===k&&String(x.p||'')===p);return r&&r.qz[+qi]?{r,q:r.qz[+qi],qi:+qi}:null;}
window.missList=cid=>Object.entries(miss()).filter(([id,m])=>!m.done&&id.split(':')[0]===cid).map(([id,m])=>Object.assign({id,m},findQ(id))).filter(x=>x.r);
window.quizHook=(s,ok)=>{if(s.qref){const f=findQ(s.qref);if(f)markQ(f.r,f.qi,ok);}};
/* ---------- 🧠 κουίζ θεωρίας μέσα στην εφαρμογή ---------- */
function bank(cid,ti){if(ti==='miss')return missList(cid).map(x=>({q:x.q,r:x.r,qi:x.qi}));return REELS.filter(r=>r.c===cid&&(ti==null||r.i===ti)).flatMap(r=>r.qz.map((q,qi)=>({q,r,qi})));}
window.startTQuiz=function(ti){const cid=S.cid;let B=bank(cid,ti);B=shuffle(B).slice(0,ti==null?10:ti==='miss'?15:12);if(!B.length)return;
  const steps=B.map(({q,r,qi})=>Object.assign(mc(q[0],q[1],q[2],[],'✓ <span class="res">'+q[1]+'</span>'+(q[3]?'<br>'+q[3]:'')+(ti==null?'<br><span class="small muted">Θέμα: '+strip(rTitle(r))+'</span>':'')),{reel:key(r)+'|'+(r.p||'')+'|'+bestScene(r,q),qref:qid(r,qi)}));
  RUN={g:{id:'tq:'+(ti==null?'all':ti),title:ti==='miss'?'❌ Τα λάθη μου':'🧠 Κουίζ'+(ti==null?' θεωρίας':': '+strip(rTitle({c:cid,i:ti})))},i:-1,tq:ti,ex:{st:(ti==='miss'?'Οι ερωτήσεις που έχεις κάνει λάθος. Όταν απαντήσεις σωστά, φεύγει από τη λίστα.':ti==null?'10 τυχαίες ερωτήσεις από όλη τη θεωρία.':'Ερωτήσεις από αυτό το θέμα.')+' Πάτα την απάντηση.',steps},k:0,res:steps.map(()=>({st:null,tries:0,hints:0,mk:[]})),sel:null,msg:'',showHints:0,t0:Date.now(),saved:false};
  S.view={type:'run'};render();window.scrollTo(0,0);clearInterval(TIMER);TIMER=setInterval(()=>{const el=document.getElementById('tm');if(el)el.textContent=clock();},1000);};
window.openFeed=openFeed;
window.reelBtn=ref=>'<button class="btn pri" data-reel="'+ref+'" style="margin-top:6px">🎬 Δες το reel που το εξηγεί</button>';
window.openReelRef=ref=>{const [k,p,sc]=ref.split('|');const cid=k.split(':')[0];openFeed(cid,k,p?+p:undefined,+sc);};window.reelCount=cid=>{const R2=REELS.filter(r=>r.c===cid);return {n:R2.length,w:R2.filter(r=>(DATA.reels[key(r)]||{}).w).length};};
window.reelSeen=(cid,ti)=>{const R2=REELS.filter(r=>r.c===cid&&r.i===ti);if(!R2.length)return null;return R2.every(r=>(DATA.reels[key(r)]||{}).w);};
window.reelFor=(cid,ti)=>REELS.find(r=>r.c===cid&&r.i===ti);
window.reelReport=c=>{const R2=REELS.filter(r=>r.c===c.id);if(!R2.length)return '';const w=R2.filter(r=>(DATA.reels[key(r)]||{}).w);let t='  🎬 Reels: είδε '+w.length+'/'+R2.length+'\n';
  const tt=R2.reduce((a,r)=>a+((DATA.reels[key(r)]||{}).t||0),0);t+='   ⏱️ χρόνος παρακολούθησης: '+Math.round(tt/60)+'′'+Math.round(tt%60)+'″\n';
  w.forEach(r=>{const d=DATA.reels[key(r)];const m=memOf(r);t+='   ✓ '+strip(rTitle(r))+(r.p?' ('+r.p+')':'')+' · κουίζ '+d.sc+' · '+Math.round(d.t||0)+'″'+(d.rt?' · '+({3:'😍',2:'🙂',1:'😴'})[d.rt]:'')+(d.l?' ❤️':'')+(m?' · '+(m==='y'?'🧠 θυμάται':'🤔 δεν θυμάται'):'')+' ('+dt(d.w)+')\n';});
  const nm=Object.entries(mem()).filter(([k,v])=>k.split(':')[0]===c.id&&v.m==='n').map(([k])=>strip((course(c.id).theory[+k.split(':')[1]]||{}).t||k));if(nm.length)t+='  🤔 Δεν θυμάται: '+nm.join('; ')+'\n';
  const tq=DATA.att.filter(x=>x.c===c.id&&String(x.id).indexOf('tq:')===0);const ML=missList(c.id);if(ML.length)t+='  ❌ Λάθη που μένουν ('+ML.length+'):\n'+ML.map(x=>'   - '+plain(x.q[0])+' → σωστό: '+plain(x.q[1])+' ('+x.m.n+'× λάθος, θέμα: '+strip(rTitle(x.r))+')\n').join('');
  const fixed=Object.entries(miss()).filter(([id,m])=>m.done&&id.split(':')[0]===c.id).length;if(fixed)t+='  ✅ Λάθη που διόρθωσες: '+fixed+'\n';
  if(tq.length)t+='  🧠 Κουίζ θεωρίας: '+tq.map(x=>x.st.filter(s=>s==='first').length+'/'+x.st.length+' ('+dt(x.ts)+')').join(' · ')+'\n';return t;};
})();
