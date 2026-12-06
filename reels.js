/* 🎬 Reels: θεωρία σε 30-60'' με κινούμενες σκηνές και φωνή (speechSynthesis) + 🧠 κουίζ θεωρίας */
(function(){
const LANG=(()=>{try{return localStorage.getItem('microApp.lang')||'el';}catch(e){return 'el';}})();
const HUE={m1:228,m2:262,nom:200,kost:28,stat:170,dpxa:330,for:12,pliro:190,diet:150,parag:285,mix:45,akin:95,xeni:310};
const PREF={rate:1,mute:false,calm:2,music:true};try{Object.assign(PREF,JSON.parse(localStorage.getItem('microApp.reelPref'))||{});}catch(e){}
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
/* Hicks/Slutsky: 4 εκδοχές + κατώτερο + Giffen (υπολογισμένα σχήματα) */
(function(){const HS=(up,h,kind,title)=>()=>{const V=110,Uo=up?210:110,Un=up?110:210,s=V/Un,X=u=>(40+u).toFixed(1),Y=v=>(190-v).toFixed(1);
 const A=[Uo/2,V/2];let B,M;if(!h){M=A[1]+s*A[0];B=[M/s/2,M/2];}else{const u=Math.sqrt(A[0]*A[1]/s);B=[u,s*u];M=2*s*u;}
 let Gm=[Un/2,V/2];if(kind){const du=B[0]-A[0],ug=kind===1?A[0]+du*.45:A[0]-du*.35;Gm=[ug,V-s*ug];}
 const cur=(p,sl,dl,dash)=>{const a=p[0]-p[1]/sl,k=p[1]*p[1]/sl;let d='';const u0=Math.max(a+k/165,a+2,2);for(let i=0;i<=30;i++){const u=u0+(245-u0)*i/30;d+=(i?'L':'M')+X(u)+' '+Y(k/(u-a))+' ';}
  return '<path class="dr" d="'+d+'" style="stroke:#3DDC84;stroke-width:'+(dash?2:3)+';animation-delay:'+dl+'s'+(dash?';opacity:.65':'')+'"/>';};
 const ln=(u1,v1,u2,v2)=>'M'+X(u1)+' '+Y(v1)+' L'+X(u2)+' '+Y(v2);
 const L=(d,col,dl)=>'<path class="dr" d="'+d+'" style="stroke:'+col+';animation-delay:'+dl+'s"/>';
 const vg=p=>'<path class="gd" d="M'+X(p[0])+' '+Y(p[1])+'V190"/>';
 const arr=(u1,u2,y,c,dl)=>{const d=u2>u1?1:-1,x2=(40+u2-2*d).toFixed(1);return '<path d="M'+X(u1+2*d)+' '+y+'H'+x2+'M'+x2+' '+y+'l'+(-5*d)+' -4M'+x2+' '+y+'l'+(-5*d)+' 4" style="fill:none;stroke:'+c+';stroke-width:2.5;stroke-linecap:round;opacity:0;animation:rlpop .4s '+dl+'s forwards;transform-box:fill-box"/>';};
 const curK=(p,sl,dl)=>{const a=p[0]*.6,k=sl*(p[0]-a)*(p[0]-a),b=p[1]-sl*(p[0]-a);let d='';const u0=a+k/(165-b);for(let i=0;i<=30;i++){const u=u0+(245-u0)*i/30;d+=(i?'L':'M')+X(u)+' '+Y(b+k/(u-a))+' ';}return '<path class="dr" d="'+d+'" style="stroke:#3DDC84;stroke-width:3;animation-delay:'+dl+'s"/>';};
 let o=AX+T(47,30,title,'lab')+L(ln(0,V,Uo,0),'#9A9AA0',0)+cur(A,V/Uo,.2)+L(ln(0,V,Un,0),'#FF7A1A',.6)+(kind?curK(Gm,s,.8):cur(Gm,s,.8))
  +'<path d="'+ln(0,M,M/s,0)+'" style="fill:none;stroke:#B49CFF;stroke-width:3;stroke-dasharray:8 6;opacity:0;animation:rlpop .5s 1.5s forwards;transform-box:fill-box"/>'+(h?'':cur(B,s,1.7,1))
  +vg(A)+vg(B)+vg(Gm)+DOT(X(A[0]),Y(A[1]),'',1)+'<circle class="dot" cx="'+X(B[0])+'" cy="'+Y(B[1])+'" r="6" style="fill:#B49CFF;animation-delay:1.9s"/>'+DOT(X(Gm[0]),Y(Gm[1]),'mid',1.2)
  +[[A,'A',up?[8,-10]:[-16,-8]],[B,'B',up?[-4,-12]:[8,16]],[Gm,'Γ',up?[-18,-8]:[8,-9]]].map(([p,n,o2])=>T((+X(p[0])+o2[0]).toFixed(0),(+Y(p[1])+o2[1]).toFixed(0),n)).join('')
  +arr(A[0],B[0],200,'#B49CFF',2.2)+arr(B[0],Gm[0],213,'#FF7A1A',2.5);
 const lx=(40+Math.max(A[0],B[0],Gm[0])+10).toFixed(0);o+=T(lx,204,'A→B υποκατ.')+T(lx,217,'B→Γ εισοδ.');return o;};
 Object.assign(G,{hsSd:HS(0,0,0,'Slutsky · Px ↓'),hsSu:HS(1,0,0,'Slutsky · Px ↑'),hsHd:HS(0,1,0,'Hicks · Px ↓'),hsHu:HS(1,1,0,'Hicks · Px ↑'),hsInf:HS(0,0,1,'Κατώτερο · Px ↓'),hsGif:HS(0,0,2,'Giffen · Px ↓')});})();
function svg(name){const f=G[name]||G.bars;return '<svg viewBox="0 0 300 220" class="rg">'+f()+'</svg>';}

/* ---------- κινούμενα emoji ---------- */
const emoCP=e=>Array.from(String(e)).map(c=>c.codePointAt(0).toString(16)).filter(cp=>cp!=='fe0f'&&cp!=='200d').join('_');
const NOTO='https://fonts.gstatic.com/s/e/notoemoji/latest/';
const A3D={'💰':'coin','💶':'coin','💸':'coin','🪙':'coin','📈':'chart','📉':'chart','📊':'chart','⚖️':'scale','🏆':'trophy','🛒':'cart','🛍️':'cart','🏦':'bank','🏛️':'bank','🏢':'bank','🏠':'house','🏗️':'house','🏘️':'house','🧮':'calc','➗':'calc','🎲':'dice'};
function emo(e,cls){if(A3D[e])return '<span class="'+(cls||'em')+' emi a3d"><img alt="'+e+'" src="assets/'+A3D[e]+'.webp?v=1" decoding="async"></span>';const cp=emoCP(e);if(!/^[0-9a-f_]+$/.test(cp)||!/^(1f|2[67]|2b|23|21)/.test(cp))return '<span class="'+(cls||'em')+' emt">'+e+'</span>';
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
function quizHTML(q,qi,n){return '<div class="sc qz"><div class="qn">🧠 Κουίζ '+(qi+1)+'/'+n+'</div><div class="tx">'+q[0]+'</div><div class="qo">'+QORD(q).map(o=>'<button class="qb" data-ok="'+(o===q[1]?1:0)+'">'+o+'</button>').join('')+'</div><button class="qchk" disabled>Διάλεξε απάντηση</button><div class="qw" hidden></div></div>';}
const QORD=q=>{if(!q._o)q._o=shuffle([q[1]].concat(q[2]));return q._o;};
const plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/\|/g,'. ');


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
function hush(){TOK++;if(AUD)try{AUD.pause();}catch(e){}clearInterval(CT);capSet(null);if(HAS_TTS)try{speechSynthesis.cancel();}catch(e){}}
const trv=t=>LANG==='en'&&window.trTexts?window.trTexts([t]).then(a=>a[0]).catch(()=>t):Promise.resolve(t);

/* ---------- θυμάμαι / δεν θυμάμαι ---------- */
function mem(){DATA.mem=DATA.mem||{};return DATA.mem;}
function memOf(r){const m=mem()[r.c+':'+r.i];return m?m.m:null;}
function setMem(cid,ti,v){mem()[cid+':'+ti]={m:v,ts:Date.now()};save();}
window.memOfTopic=(cid,ti)=>{const m=mem()[cid+':'+ti];return m?m.m:null;};window.setMem=setMem;
/* ---------- ήχοι & streak ---------- */
let AC=null;function sfx(kind){if(PREF.mute||PREF.sfx===false)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime;
  const tone=(f,st,d,type,vol)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t+st);g.gain.exponentialRampToValueAtTime(vol||0.1,t+st+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+st+d);o.connect(g);g.connect(AC.destination);o.start(t+st);o.stop(t+st+d+0.03);};
  if(kind==='ok'){tone(880,0,.12);tone(1320,.09,.2);}else if(kind==='no'){tone(196,0,.22,'triangle',.08);tone(147,.12,.25,'triangle',.07);}else if(kind==='win'){[660,880,1100,1320].forEach((f,i)=>tone(f,i*.08,.16,'sine',.08));}else if(kind==='like'){tone(1046,0,.08,'sine',.06);tone(1568,.06,.12,'sine',.05);}
  else if(kind==='tick'){tone(1900,0,.035,'sine',.018);}
  else if(kind==='pop'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(980,t+.07);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.14);}
  else if(kind==='whoosh'||kind==='hit'){const n=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const sN=AC.createBufferSource();sN.buffer=n;const f=AC.createBiquadFilter();const g=AC.createGain();
    if(kind==='whoosh'){f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(350,t);f.frequency.exponentialRampToValueAtTime(2600,t+.32);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+.38);}
    else{f.type='lowpass';f.frequency.value=380;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.0001,t+.3);const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(48,t+.25);og.gain.setValueAtTime(.16,t);og.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(og);og.connect(AC.destination);o.start(t);o.stop(t+.34);}
    sN.connect(f);f.connect(g);g.connect(AC.destination);sN.start(t);sN.stop(t+.45);}}catch(e){}}
function d0done(k){const d=DATA.reels[k];return !!(d&&d.w);}
function xpLvl(){const x=DATA.xp||0;return {x,l:Math.floor(x/100)+1,p:x%100};}
function addXP(n,el){DATA.xp=(DATA.xp||0)+n;save();const t=document.getElementById('xpc');if(t){const v=xpLvl();t.textContent='⚡ '+v.x+' · Lv '+v.l;t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump');}if(el)confetti(el);}
function confetti(el){const rc=el.getBoundingClientRect(),fr=FEED.getBoundingClientRect();for(let i=0;i<14;i++){const c=document.createElement('span');c.className='cf';c.textContent=['✨','⭐','🎉','🧡','✦'][i%5];c.style.left=(rc.left-fr.left+rc.width/2)+'px';c.style.top=(rc.top-fr.top+rc.height/2)+'px';const a=Math.random()*Math.PI*2,d=70+Math.random()*90;c.style.setProperty('--dx',Math.cos(a)*d+'px');c.style.setProperty('--dy',(Math.sin(a)*d-60)+'px');FEED.appendChild(c);setTimeout(()=>c.remove(),1000);}}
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

.ov{position:absolute;inset:0;z-index:3;pointer-events:none}.ov .rl-side,.ov .rl-side *{pointer-events:auto}
.feed.inq .rl-words{display:none}.feed.inq .rl-side{opacity:.35}
.qpage .rl-stage{right:0;padding-right:18px}
.rl-tap{display:none}
.qb.sel{border-color:#FF7A1A;background:#FF7A1A22}
.qchk{width:100%;border:0;border-radius:16px;padding:16px;font:800 17px var(--f);background:#FF7A1A;color:#0B0B0C;margin-top:4px;touch-action:manipulation}
.qchk:disabled{background:#2A2A2E;color:#7A7A80}
.qo{gap:12px}

.streak.xp{color:#F5F5F5;background:#ffffff12;border-color:#ffffff26}.streak.bump{animation:xpb .5s ease}
@keyframes xpb{40%{transform:scale(1.25);color:#FF7A1A}}
.cf{position:absolute;z-index:30;pointer-events:none;font-size:20px;animation:cf 1s ease-out forwards}
@keyframes cf{from{transform:translate(-50%,-50%) scale(.4);opacity:1}to{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1) rotate(200deg);opacity:0}}
.em.a3d img{width:230px;height:230px;margin:-30px 0;filter:drop-shadow(0 14px 30px #FF7A1A33)}.v1 .ring .em.a3d img{width:220px;height:220px;margin:0}.v1 .ring:has(.a3d){width:170px;height:170px}.v2 .stk.a3d{right:-20px;top:-40px}.v2 .stk.a3d img{width:150px;height:150px;margin:0}.v3 .flo.a3d img{width:180px;height:180px;margin:0}.v3 .flo.a3d{top:-110px}.v3 .cardx:has(.a3d){padding-top:80px;margin-top:80px}

/* === directed motion (GSAP-style easing) === */
:root{--eo:cubic-bezier(.16,1,.3,1);--spring:cubic-bezier(.34,1.56,.64,1)}
.sc .tx .w{display:inline;opacity:0;filter:blur(5px);animation:wIn .55s var(--eo) forwards;animation-delay:calc(var(--d0) + var(--i)*0.055s)}
@keyframes wIn{to{opacity:1;filter:none}}
.sc .tx{overflow-wrap:anywhere}
.sc .tx b{background:linear-gradient(#FF7A1A,#FF7A1A) no-repeat 0 100%/0% 3px;padding-bottom:2px;animation:hlSweep .7s var(--eo) 1s forwards}
@keyframes hlSweep{to{background-size:100% 3px}}
.sc.eq .ln{animation:writeOn .8s var(--eo) forwards;clip-path:inset(0 100% 0 0)}
@keyframes writeOn{0%{opacity:1;clip-path:inset(0 100% 0 0)}100%{opacity:1;clip-path:inset(0 0 0 0)}}
.sc.ls .li{animation:liIn .6s var(--spring) forwards;transform:translateX(-24px)}
@keyframes liIn{to{opacity:1;transform:none}}
.sc .em,.sc .a3d,.sc .ring,.sc .num{animation:emIn .8s var(--spring) both}
@keyframes emIn{0%{opacity:0;transform:scale(.3) rotate(-8deg)}100%{opacity:1;transform:none}}
/* camera moves that land: pull back, crane up, dolly in, slide */
.sc.cam-in{animation:camPull .9s var(--eo) both,camin var(--cd,5s) linear .9s both}
.sc.cam-up{animation:camCrane .9s var(--eo) both,camup var(--cd,5s) linear .9s both}
.sc.cam-l{animation:camDolly .9s var(--eo) both,caml var(--cd,5s) linear .9s both}
.sc.cam-r{animation:camSlide .9s var(--eo) both,camr var(--cd,5s) linear .9s both}
@keyframes camPull{0%{opacity:0;transform:scale(1.22);filter:blur(10px)}70%{opacity:1;transform:scale(.985);filter:none}100%{opacity:1;transform:none}}
@keyframes camCrane{0%{opacity:0;transform:translateY(70px) scale(.94)}70%{opacity:1;transform:translateY(-5px)}100%{opacity:1;transform:none}}
@keyframes camDolly{0%{opacity:0;transform:perspective(600px) translateZ(-160px)}70%{opacity:1;transform:perspective(600px) translateZ(8px)}100%{opacity:1;transform:none}}
@keyframes camSlide{0%{opacity:0;transform:translateX(60px) rotate(1.5deg)}70%{opacity:1;transform:translateX(-4px)}100%{opacity:1;transform:none}}
/* one light that comes on */
.pg .rl-bg::before{opacity:.15;transition:opacity 1.4s ease}.pg.lit .rl-bg::before{opacity:1}
.pg .rl-bg{background:radial-gradient(60% 45% at 50% 42%,#ffffff0a,transparent 70%),#0B0B0C}
/* breath, then hit */
.sc.key,.sc.trap{animation:hitIn .5s var(--spring) .38s both}
@keyframes hitIn{0%{opacity:0;transform:scale(.86)}100%{opacity:1;transform:none}}
.flash{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(circle at 50% 45%,#FF7A1A55,transparent 60%);animation:flashA .5s ease-out forwards}
@keyframes flashA{from{opacity:1}to{opacity:0}}
.rl-stage.shake{animation:shk .32s ease-out}
@keyframes shk{20%{transform:translate(-4px,2px)}40%{transform:translate(4px,-2px)}60%{transform:translate(-2px,1px)}80%{transform:translate(1px,0)}}
`;document.head.appendChild(css);

let FEED=null,CUR=null,FILTER='all',IO=null,IO2=null,START_SC=null,PAGES=[],PIDX={},BOOT=null;let HINTED=false;try{HINTED=!!localStorage.getItem('microApp.hint');}catch(e){}
const pidx=(ix,k)=>PIDX[ix+':'+k];
function pageSec(ix,k){return FEED&&FEED.querySelector('.pg[data-p="'+pidx(ix,k)+'"]');}
function sec(ix){return CUR&&CUR.ix===ix?pageSec(ix,CUR.k):pageSec(ix,0);}
function goPage(p){const sc=FEED&&FEED.querySelector('#fds');if(!sc||p==null||p<0||p>=PAGES.length)return;sc.scrollTo({top:p*sc.clientHeight,behavior:'smooth'});}
function goReel(ix){goPage(pidx(ix,0));}
function list(){let L=REELS.filter(r=>course(r.c)&&course(r.c).theory[r.i]);
  const W=r=>!!(DATA.reels[key(r)]||{}).w;if(FILTER==='saved')L=L.filter(r=>(DATA.reels[key(r)]||{}).s);else if(FILTER==='new')L=L.filter(r=>!W(r));else if(FILTER==='seen')L=L.filter(W);else if(FILTER==='review')L=L.filter(r=>memOf(r)==='n');else if(FILTER==='grid'){}else if(FILTER!=='all')L=L.filter(r=>r.c===FILTER);
  const pr=r=>course(r.c).prio;L=L.slice().sort((a,b)=>{const wa=!!(DATA.reels[key(a)]||{}).w,wb=!!(DATA.reels[key(b)]||{}).w;const ma=memOf(a)==='n',mb=memOf(b)==='n';if(FILTER==='all'&&ma!==mb)return ma?-1:1;if(FILTER==='all'&&wa!==wb)return wa?1:-1;return pr(a)-pr(b)||a.i-b.i||(a.p||0)-(b.p||0);});return L;}
function chips(){const ids=[...new Set(REELS.map(r=>r.c))].filter(course).sort((a,b)=>course(a).prio-course(b).prio);
  return [['all','🔥 Για σένα'],['grid','▦ Όλα τα reels'],['review','🤔 Να ξαναδώ'],['new','🆕 Δεν τα είδα'],['seen','✅ Τα είδα'],['saved','🔖 Αποθηκευμένα']].concat(ids.map(id=>[id,course(id).name])).map(([id,n])=>'<button class="chip'+(FILTER===id?' on':'')+'" data-f="'+id+'">'+n+'</button>').join('');}
const topBar=()=>'<div class="fd-top"><button class="x" id="fdx" aria-label="Κλείσιμο">✕</button><span class="streak" id="stk">'+streakTxt()+'</span><span class="streak xp" id="xpc">⚡ '+xpLvl().x+' · Lv '+xpLvl().l+'</span><div class="chips">'+chips()+'</div></div>';
function overlayHTML(){return '<div class="ov" id="ov"><div class="rl-prog" id="ovprog"></div><div class="rl-seen" id="ovseen" hidden>✓ ΤΟ ΕΙΔΕΣ</div><div class="rl-words" id="ovwords"></div>'+
  '<div class="rl-side"><button class="wd" aria-label="Το είδα">👁</button><button class="lk" aria-label="Μου αρέσει">🤍</button><button class="sv" aria-label="Αποθήκευση">🔖</button><button class="fbk" aria-label="Ρώτα τον Claude / Η γνώμη μου">💬</button><button class="th" aria-label="Άνοιγμα θεωρίας">📖</button><button class="mu" aria-label="Ήχος">'+(PREF.mute?'🔇':'🔊')+'</button><button class="st" aria-label="Ρυθμίσεις">⚙️</button><div class="rl-nav"><button class="up" aria-label="Προηγούμενη σκηνή">⌃</button><button class="dn" aria-label="Επόμενη σκηνή">⌄</button></div></div>'+
  '<div class="rl-cap" id="ovcap"></div>'+(!HINTED?'<div class="rl-hint" id="ovhint">⬆ Σύρε πάνω για την επόμενη σκηνή</div>':'')+'</div>';}
function pageHTML(p){const {ix,k}=PAGES[p];const r=L[ix];const q=k<total(r)&&ord(r)[k].t==='q';return '<section class="reel pg'+(q?' qpage':'')+(k===total(r)?' endpage':'')+(k===0?' first':'')+'" data-p="'+p+'" data-ix="'+ix+'" data-k="'+k+'"><div class="rl-bg"></div><div class="rl-stage"></div></section>';}
function fill(s){if(s._filled)return;s._filled=1;const ix=+s.dataset.ix,k=+s.dataset.k,r=L[ix],st=s.querySelector('.rl-stage');
  const it=k<total(r)?ord(r)[k]:null;if(it&&it.t==='s')st.innerHTML=sceneHTML(r.sc[it.i],3,it.i,r);else if(it)st.innerHTML=quizHTML(r.qz[it.i],it.i,r.qz.length);else st.innerHTML='<div class="sc end big">'+emo('🎉')+'<div class="tx">Τέλος reel</div></div>';}
let L=[];
function setReelUI(ix){const r=L[ix],d=DATA.reels[key(r)]||{},c=course(r.c);const ov=FEED.querySelector('#ov');if(!ov)return;
  ov.querySelector('#ovprog').innerHTML=r.sc.concat(r.qz).map(()=>'<i><b></b></i>').join('');
  ov.querySelector('#ovcap').innerHTML='<b>'+r.e+' '+rTitle(r)+(r.p?' ('+r.p+')':'')+'</b><span>'+c.name+' · '+r.sc.length+' σκηνές + '+r.qz.length+' κουίζ</span>';
  const lk=ov.querySelector('.lk');lk.classList.toggle('on',!!d.l);lk.textContent=d.l?'❤️':'🤍';ov.querySelector('.sv').classList.toggle('on',!!d.s);ov.querySelector('.fbk').classList.toggle('on',!!d.fb);seenUI(null,key(r));}
function seenUI(_s,k){const ov=FEED&&FEED.querySelector('#ov');if(!ov)return;const d=DATA.reels[k]||{};const b=ov.querySelector('.wd');b.classList.toggle('on',!!d.w);b.textContent=d.w?'✅':'👁';ov.querySelector('#ovseen').hidden=!d.w;
  const cap=ov.querySelector('#ovcap');cap.querySelectorAll('.seen,br').forEach(x=>x.remove());if(d.w)cap.insertAdjacentHTML('beforeend','<br><span class="seen">✓ Το είδες'+(d.sc?' · κουίζ '+d.sc:'')+'</span>');}
function openFeed(filter,startKey,startP,startScene){FILTER=filter||'all';
  if(HAS_TTS&&!PREF.mute){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}catch(e){}}
  unlockAudio();
  if(!FEED){FEED=document.createElement('div');FEED.id='feed';FEED.className='feed';document.body.appendChild(FEED);}
  FEED.hidden=false;document.body.style.overflow='hidden';build(startKey,startP,startScene);if(PREF.music)music(true);}
function buildGrid(){stopCur();L=list();const ids=[...new Set(L.map(r=>r.c))];
  FEED.innerHTML='<div class="rgrid">'+ids.map(id=>{const R2=L.filter(r=>r.c===id),w=R2.filter(r=>(DATA.reels[key(r)]||{}).w).length;return '<h3>'+course(id).name+'<span>'+w+'/'+R2.length+' ✓</span></h3><div class="tiles">'+R2.map(r=>{const d=DATA.reels[key(r)]||{};return '<button class="tile'+(d.w?' w':'')+'" data-k="'+key(r)+'" data-p="'+(r.p||'')+'">'+(d.w?'<span class="tk">✓'+(d.sc?' '+d.sc:'')+'</span>':'')+'<span class="te">'+r.e+'</span><span class="tl">'+rTitle(r)+(r.p?' ('+r.p+')':'')+'</span></button>';}).join('')+'</div>';}).join('')+'</div>'+topBar();
  FEED.querySelector('#fdx').onclick=closeFeed;FEED.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{FILTER=b.dataset.f;build();});
  FEED.querySelectorAll('.tile').forEach(t=>t.onclick=()=>{const r=L.find(x=>key(x)===t.dataset.k&&String(x.p||'')===t.dataset.p);FILTER=r.c;build(t.dataset.k,r.p);});}
function build(startKey,startP,startScene){if(FILTER==='grid')return buildGrid();stopCur();L=list();PAGES=[];PIDX={};
  L.forEach((r,ix)=>{for(let k=0;k<=total(r);k++){PIDX[ix+':'+k]=PAGES.length;PAGES.push({ix,k});}});
  FEED.innerHTML=topBar()+'<div class="fd-scroll" id="fds">'+(PAGES.length?PAGES.map((_,p)=>pageHTML(p)).join(''):'<section class="reel"><div class="rl-bg"></div><div class="rl-stage"><div class="sc big">'+emo('🔖')+'<div class="tx">Δεν υπάρχουν reels εδώ ακόμα.</div></div></div></section>')+'</div>'+(PAGES.length?overlayHTML():'');
  FEED.querySelector('#fdx').onclick=closeFeed;FEED.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{FILTER=b.dataset.f;build();});
  if(!PAGES.length)return;wireOverlay();const sc=FEED.querySelector('#fds');wirePages(sc);
  let p0=0;if(startKey){const ix=L.findIndex(r=>key(r)===startKey&&(startP==null||r.p===startP));if(ix>=0)p0=pidx(ix,startScene!=null?spos(L[ix],Math.min(startScene,L[ix].sc.length-1)):0);}
  BOOT=p0;
  if(IO)IO.disconnect();IO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6)activate(+e.target.dataset.p);});},{root:sc,threshold:[.6]});
  if(IO2)IO2.disconnect();IO2=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)fill(e.target);});},{root:sc,rootMargin:'120% 0px 120% 0px'});
  FEED.querySelectorAll('.pg').forEach(s=>{IO.observe(s);IO2.observe(s);});
  if(p0>0)requestAnimationFrame(()=>{sc.scrollTop=p0*sc.clientHeight;});}
function activate(p){if(BOOT!=null){if(p!==BOOT)return;BOOT=null;}const pg=PAGES[p];if(!pg||(CUR&&CUR.p===p))return;
  if(!HINTED&&CUR&&p!==CUR.p){HINTED=true;try{localStorage.setItem('microApp.hint','1');}catch(_){}const h=FEED.querySelector('#ovhint');if(h)h.remove();}
  if(!CUR||CUR.ix!==pg.ix){stopCur();const r=L[pg.ix];CUR={ix:pg.ix,r,k:pg.k,right:0,ans:{},t:null,ts:Date.now()};setReelUI(pg.ix);
    if(LANG==='en'&&window.trTexts&&!r._en){window.trTexts(r.sc.map(s=>plain(s[2]||s[1]))).then(a=>{r._en=a;}).catch(()=>{});}}
  sfx('whoosh');CUR.p=p;showScene(pg.k);}
function closeFeed(){music(false);['rlsheet','rlfb'].forEach(id=>{const sh=document.getElementById(id);if(sh)sh.remove();});stopCur();if(IO)IO.disconnect();if(IO2)IO2.disconnect();FEED.hidden=true;FEED.innerHTML='';document.body.style.overflow='';if(S.view&&S.view.type==='run')renderRun();else render();}
function wireOverlay(){const ov=FEED.querySelector('#ov');const k=()=>CUR&&key(CUR.r);
  const upd=(f,v)=>{const d=DATA.reels[k()]||{};d[f]=v;DATA.reels[k()]=d;save();};
  ov.querySelector('.lk').onclick=e=>{if(!CUR)return;const on=!(DATA.reels[k()]||{}).l;upd('l',on?1:0);e.currentTarget.classList.toggle('on',on);e.currentTarget.textContent=on?'❤️':'🤍';if(on)sfx('like');};
  ov.querySelector('.wd').onclick=()=>{if(!CUR)return;const d=DATA.reels[k()]||{};if(d.w){delete d.w;}else{d.w=Date.now();d.n=(d.n||0)+1;}DATA.reels[k()]=d;save();seenUI(null,k());};
  ov.querySelector('.sv').onclick=e=>{if(!CUR)return;const on=!(DATA.reels[k()]||{}).s;upd('s',on?1:0);e.currentTarget.classList.toggle('on',on);};
  ov.querySelector('.fbk').onclick=()=>{if(CUR)fbSheet();};
  ov.querySelector('.th').onclick=()=>{if(!CUR)return;const r=CUR.r;closeFeed();go(()=>{S.cid=r.c;S.t='theory';S.view={type:'topic',i:r.i};});};
  ov.querySelector('.mu').onclick=e=>{PREF.mute=!PREF.mute;savePref();music(PREF.music&&!PREF.mute);e.currentTarget.textContent=PREF.mute?'🔇':'🔊';if(CUR)showScene(CUR.k);};
  ov.querySelector('.st').onclick=()=>sheet(CUR?CUR.ix:0);
  ov.querySelector('.up').onclick=()=>{if(CUR)goPage(CUR.p-1);};ov.querySelector('.dn').onclick=()=>{if(CUR)goPage(CUR.p+1);};}
function wirePages(sc){let lastTap=0,hold=null,held=false,heldAt=0;
  const pgOf=e=>e.target.closest('.pg');
  sc.addEventListener('click',e=>{if(e.target.closest('button'))return;const s=pgOf(e);if(!s||Date.now()-heldAt<450)return;const now=Date.now();
    if(now-lastTap<300){lastTap=0;const rc=s.getBoundingClientRect();const h=document.createElement('div');h.className='rl-heart';h.textContent='❤️';h.style.left=(e.clientX-rc.left)+'px';h.style.top=(e.clientY-rc.top)+'px';s.appendChild(h);setTimeout(()=>h.remove(),950);
      if(CUR){const d=DATA.reels[key(CUR.r)]||{};if(!d.l){d.l=1;DATA.reels[key(CUR.r)]=d;save();const lb=FEED.querySelector('#ov .lk');lb.classList.add('on');lb.textContent='❤️';}}sfx('like');return;}lastTap=now;});
  sc.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;held=false;hold=setTimeout(()=>{held=true;pause(true);},300);});
  const up=()=>{clearTimeout(hold);if(held){held=false;heldAt=Date.now();pause(false);}};['pointerup','pointercancel'].forEach(ev=>sc.addEventListener(ev,up));
  sc.addEventListener('scroll',()=>{clearTimeout(hold);},{passive:true});}
const FBTAGS=['😍 Τέλειο','➕ Θέλω πιο αναλυτικό','🤯 Δεν κατάλαβα','⚡ Πολύ γρήγορο','🐢 Πολύ αργό','😴 Βαρετό','🎨 Ωραίο design','🎨 Άσχημο design','🔊 Θέλω άλλη φωνή','🧮 Λάθος / ασαφές'];
function fbSheet(){let el=document.getElementById('rlfb');if(el){el.remove();return;}const k=key(CUR.r),d=DATA.reels[k]||{},fb=d.fb||{tags:[],txt:''};pause(true);
  el=document.createElement('div');el.id='rlfb';el.className='sheet';
  el.innerHTML='<div class="sh-in"><b>🤖 Ρώτα το AI</b><span class="small" style="color:#9A9AA0">Απαντά εδώ, χωρίς σύνδεση. Γράψε τι δεν κατάλαβες:</span><textarea id="aiq" rows="2" placeholder="π.χ. γιατί το 750 γίνεται 0;" style="width:100%;background:#0B0B0C;color:#F5F5F5;border:1.5px solid #2A2A2E;border-radius:12px;padding:10px;font:15px var(--f)"></textarea><button class="btn pri" id="aigo">🤖 Ρώτα</button><hr style="border:0;border-top:1px solid #2A2A2E;width:100%;margin:6px 0"><b>💬 Η γνώμη σου για αυτό το reel</b><span class="small" style="color:#9A9AA0">'+esc(strip(rTitle(CUR.r)))+' · σκηνή '+(CUR.k+1)+'</span><label>Γρήγορα</label><div class="seg2">'+FBTAGS.map(t=>'<button data-t="'+esc(t)+'"'+(fb.tags.includes(t)?' class="on"':'')+'>'+t+'</button>').join('')+'</div>'+
    '<label>Γράψε μου (animation, template, τι να αλλάξω…)</label><textarea id="fbtxt" rows="4" style="width:100%;background:#0B0B0C;color:#F5F5F5;border:1.5px solid #2A2A2E;border-radius:12px;padding:10px;font:15px var(--f)">'+esc(fb.txt||'')+'</textarea><button class="btn pri" id="fbok">Αποθήκευση</button><p class="tip">Μπαίνει στην 📊 Αναφορά: την αντιγράφεις στον Claude και τα αλλάζει.</p></div>';
  FEED.appendChild(el);el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
  const close=()=>{el.remove();pause(false);};
  el.querySelector('#aigo').onclick=()=>{const c=curCtx();if(c)askClaude(c,el.querySelector('#aiq').value.trim());};
  el.querySelector('#fbok').onclick=()=>{const tags=[...el.querySelectorAll('[data-t].on')].map(b=>b.dataset.t),txt=el.querySelector('#fbtxt').value.trim();const dd=DATA.reels[k]||{};dd.fb={tags,txt,sc:CUR?CUR.k+1:0,ts:Date.now()};DATA.reels[k]=dd;save();FEED.querySelector('#ov .fbk').classList.add('on');toast('✓ Αποθηκεύτηκε. Θα το δω στην αναφορά.');close();};
  el.onclick=e=>{if(e.target===el)close();};}

function sheet(ix){let el=document.getElementById('rlsheet');if(el){el.remove();return;}el=document.createElement('div');el.id='rlsheet';el.className='sheet';
  const vs=HAS_TTS?langVoices():[];
  el.innerHTML='<div class="sh-in"><b>Ρυθμίσεις reels</b><label>Ταχύτητα</label><div class="seg2">'+[0.8,1,1.25,1.5].map(v=>'<button data-sp="'+v+'"'+(PREF.rate==v?' class="on"':'')+'>'+v+'×</button>').join('')+'</div>'+
   '<label>Φωνή</label><div class="seg2 col">'+(vs.length?vs.map(v=>'<button data-vc="'+esc(v.name)+'"'+(VOICE&&VOICE.name===v.name?' class="on"':'')+'>'+esc(v.name)+'</button>').join(''):'<span class="small">Δεν βρέθηκε φωνή</span>')+'</div>'+
   '<p class="tip">💡 Για πιο φυσική φωνή στο iPhone: Ρυθμίσεις → Προσβασιμότητα → Εκφωνούμενο περιεχόμενο → Φωνές → Ελληνικά → «Melina (Βελτιωμένη)».</p>'+
   '<label>Ήχοι εφέ (whoosh, κλικ)</label><div class="seg2"><button data-fx="1"'+(PREF.sfx!==false?' class="on"':'')+'>Ναι</button><button data-fx="0"'+(PREF.sfx===false?' class="on"':'')+'>Όχι</button></div><label>Ήρεμη μουσική</label><div class="seg2"><button data-mz="1"'+(PREF.music?' class="on"':'')+'>🎵 Ναι</button><button data-mz="0"'+(!PREF.music?' class="on"':'')+'>Όχι</button></div><button class="btn pri" id="shx">Τέλος</button></div>';
  FEED.appendChild(el);const rer=()=>{if(CUR&&CUR.k<CUR.r.sc.length)showScene(CUR.k);};
  el.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{PREF.rate=+b.dataset.sp;savePref();el.querySelectorAll('[data-sp]').forEach(x=>x.classList.toggle('on',x===b));rer();});
  el.querySelectorAll('[data-vc]').forEach(b=>b.onclick=()=>{VOICE=vs.find(v=>v.name===b.dataset.vc)||VOICE;PREF.voice=VOICE&&VOICE.name;savePref();el.querySelectorAll('[data-vc]').forEach(x=>x.classList.toggle('on',x===b));rer();});
  el.querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{PREF.sfx=b.dataset.fx==='1';savePref();el.querySelectorAll('[data-fx]').forEach(x=>x.classList.toggle('on',x===b));});
  el.querySelectorAll('[data-mz]').forEach(b=>b.onclick=()=>{PREF.music=b.dataset.mz==='1';savePref();el.querySelectorAll('[data-mz]').forEach(x=>x.classList.toggle('on',x===b));music(PREF.music);});
  el.querySelector('#shx').onclick=()=>el.remove();el.onclick=e=>{if(e.target===el)el.remove();};}
function toast(t){let el=document.getElementById('rltoast');if(!el){el=document.createElement('div');el.id='rltoast';el.style.cssText='position:fixed;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 70px);z-index:80;background:#000d;color:#fff;font:600 14px/1.4 var(--f);border-radius:14px;padding:12px 14px;text-align:center';document.body.appendChild(el);}el.textContent=t;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>{el.hidden=true;},t.length>60?7000:2200);}
/* recorded voice (Nestoras) with phone-voice fallback */
let AUD=null;
function unlockAudio(){try{if(!AUD){AUD=new Audio();AUD.preload='auto';}const n=800,b=new ArrayBuffer(44+n*2),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  AUD.src=URL.createObjectURL(new Blob([b],{type:'audio/wav'}));AUD.play().catch(()=>{});}catch(e){}}
function speak(text,done){const T=vplain(text);const h=window.VFILES&&LANG!=='en'&&!PREF.mute&&AUD?vhash(T):null;
  if(!h||!VFILES.has(h))return say(text,done);
  const my=++TOK;if(HAS_TTS)try{speechSynthesis.cancel();}catch(e){}let fin=false;const est=Math.max(2600,T.length*90/PREF.rate);
  const end=()=>{if(fin||my!==TOK)return;fin=true;clearTimeout(st);done();};const st=setTimeout(end,est*2+4000);
  AUD.onended=()=>setTimeout(end,250);AUD.onerror=()=>{if(my===TOK&&!fin){fin=true;clearTimeout(st);say(text,done);}};
  AUD.onloadedmetadata=()=>{if(my===TOK)capDrive(T,(AUD.duration||est/1000)*1000/PREF.rate,my);};
  AUD.src='audio/'+h+'.mp3';AUD.playbackRate=PREF.rate;AUD.play().catch(()=>{if(my===TOK&&!fin){fin=true;clearTimeout(st);say(text,done);}});return est;}
function total(r){return r.sc.length+r.qz.length;}
function ord(r){if(r._ord)return r._ord;const o=[],sp=[],n=r.sc.length,m=r.qz.length;const after=r.qz.map((_,j)=>Math.max(1,Math.round((j+1)*n/m)-1));for(let i=0;i<n;i++){sp[i]=o.length;o.push({t:'s',i});r.qz.forEach((_,j)=>{if(after[j]===i)o.push({t:'q',i:j});});}r._ord=o;r._sp=sp;return o;}
const spos=(r,i)=>{ord(r);return r._sp[i]||0;};
function bars(k,D){const ov=FEED.querySelector('#ovprog');if(!ov)return;ov.querySelectorAll('i').forEach((b,j)=>{b.className=j<k?'done':j===k?'cur':'';const bb=b.firstChild;bb.style.animation='none';if(j===k){void bb.offsetWidth;bb.style.animation='';bb.style.animationDuration=D?(D/1000)+'s':'0s';if(!D)bb.style.width='0';}else bb.style.width='';});}
function wtick(){const c=CUR;if(!c||!c.ts)return;const now=Date.now();if(!c.paused){const d=DATA.reels[key(c.r)]||{};d.t=Math.round(((d.t||0)+(now-c.ts)/1000)*10)/10;DATA.reels[key(c.r)]=d;}c.ts=now;}
function stopCur(){if(CUR){wtick();save();clearTimeout(CUR.t);const s=FEED&&pageSec(CUR.ix,CUR.k);if(s)s.classList.remove('rl-paused');}hush();CUR=null;}
function play(ix){goReel(ix);}
function showScene(k){const c=CUR;if(!c)return;clearTimeout(c.t);hush();c.k=k;const r=c.r,s=pageSec(c.ix,k);if(!s)return;s._filled=1;s.classList.remove('rl-paused');
  const it=k<total(r)?ord(r)[k]:null;const inq=!!it&&it.t==='q';FEED.classList.toggle('inq',inq);CAPEL=FEED.querySelector('#ovwords');const st=s.querySelector('.rl-stage');
  if(k>=total(r))return endCard();
  if(it.t==='s'){const si=it.i,sc=r.sc[si],voice=(LANG==='en'&&r._en)?r._en[si]:(sc[2]||plain(sc[1]));const D=Math.max(2600,plain(voice).length*80/PREF.rate);
    st.innerHTML=sceneHTML(sc,D/1000,si,r);bars(k,D);direct(s,st,sc,c,k);
    if(LANG==='en'&&!r._en&&!PREF.mute){c.t=setTimeout(()=>{if(CUR===c&&c.k===k)next();},D);return;}
    speak(voice,()=>{if(CUR===c&&c.k===k)c.t=setTimeout(()=>{if(CUR===c&&c.k===k)next();},500);});return;}
  const qi=it.i,q=r.qz[qi];st.innerHTML=quizHTML(q,qi,r.qz.length);bars(k,0);
  CAPEL=null;speak(LANG==='en'?'Quiz':'Κουίζ. '+plain(q[0]),()=>{});
  let sel=null;const chk=st.querySelector('.qchk');
  st.querySelectorAll('.qb').forEach(b=>b.onclick=()=>{if(st.querySelector('.qb.ok,.qb.no'))return;sel=b;st.querySelectorAll('.qb').forEach(x=>x.classList.toggle('sel',x===b));chk.disabled=false;chk.textContent='✓ Έλεγχος';});
  chk.onclick=()=>{if(!sel||st.querySelector('.qb.ok,.qb.no'))return;const b=sel;chk.hidden=true;const ok=b.dataset.ok==='1';markQ(r,qi,ok);sfx(ok?'ok':'no');b.classList.remove('sel');b.classList.add(ok?'ok':'no');if(!ok)st.querySelector('.qb[data-ok="1"]').classList.add('ok');if(ok&&!c.ans[qi]){c.right++;addXP(10,b);}c.ans[qi]=1;
    const w=st.querySelector('.qw');w.hidden=false;w.innerHTML=(ok?'✅ Σωστό! ':'❌ Όχι. Σωστό: <b>'+q[1]+'</b>. ')+(q[3]||'');
    if(!ok){const bsI=bestScene(r,q);w.insertAdjacentHTML('afterend','<div class="qnext"><button id="qexp">🎬 Δες την εξήγηση</button><button class="alt" id="qgo">Συνέχεια ⬇</button></div>');st.querySelector('#qexp').onclick=()=>{c.ret=k;goPage(pidx(c.ix,spos(r,bsI)));};st.querySelector('#qgo').onclick=()=>next();bars(k,0);speak(LANG==='en'?'No.':'Όχι. Σωστό είναι: '+plain(q[1])+'. '+plain(q[3]||''),()=>{});return;}
    const D=Math.max(3500,plain(q[3]||'').length*70/PREF.rate+1500);bars(k,D);speak(LANG==='en'?'Correct!':'Σωστό! '+plain(q[3]||''),()=>{if(CUR===c&&c.k===k)c.t=setTimeout(()=>{if(CUR===c&&c.k===k)next();},700);});};}
function wordify(el,d0){let i=0;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];let n;while((n=w.nextNode()))ns.push(n);
  ns.forEach(t=>{const parts=t.nodeValue.split(/(\s+)/);if(parts.length<2&&!parts[0].trim())return;const fr=document.createDocumentFragment();parts.forEach(pt=>{if(!pt)return;if(/^\s+$/.test(pt)){fr.appendChild(document.createTextNode(pt));return;}const sp=document.createElement('span');sp.className='w';sp.style.setProperty('--i',i++);sp.style.setProperty('--d0',d0+'s');sp.textContent=pt;fr.appendChild(sp);});t.parentNode.replaceChild(fr,t);});return i;}
function direct(s,st,sc,c,k){FEED.querySelectorAll('.pg.lit').forEach(x=>{if(x!==s)x.classList.remove('lit');});s.classList.remove('lit');void s.offsetWidth;s.classList.add('lit');
  const t=sc[0];const isHit=t==='✓'||t==='!';const d0=isHit?0.55:(t==='='||t==='≡')?0.1:0.3;
  st.querySelectorAll('.tx').forEach(el=>wordify(el,d0));
  const lines=[...st.querySelectorAll('.ln,.li')];lines.forEach(l=>{const dl=parseFloat(l.style.animationDelay)||0;setTimeout(()=>{if(CUR===c&&c.k===k)sfx('tick');},dl*1000+80);});
  if(st.querySelector('.em,.a3d'))setTimeout(()=>{if(CUR===c&&c.k===k)sfx('pop');},260);
  if(isHit)setTimeout(()=>{if(CUR!==c||c.k!==k)return;sfx('hit');const fl=document.createElement('div');fl.className='flash';s.appendChild(fl);setTimeout(()=>fl.remove(),500);st.classList.remove('shake');void st.offsetWidth;st.classList.add('shake');},420);}
function next(){if(!CUR)return;if(CUR.ret!=null&&CUR.k<total(CUR.r)&&ord(CUR.r)[CUR.k].t==='s'){const k=CUR.ret;CUR.ret=null;return goPage(pidx(CUR.ix,k));}goPage(CUR.p+1);}
function pause(on){const c=CUR;if(!c)return;wtick();const s=pageSec(c.ix,c.k);if(s)s.classList.toggle('rl-paused',on);const b=FEED.querySelector('#ovprog i.cur b');if(b)b.style.animationPlayState=on?'paused':'running';
  if(AUD&&AUD.src&&!AUD.ended&&AUD.currentTime>0){try{on?AUD.pause():AUD.play();}catch(e){}}
  if(HAS_TTS){try{on?speechSynthesis.pause():speechSynthesis.resume();}catch(e){}}c.paused=on;if(CAPST){if(on)CAPST.pa=Date.now();else if(CAPST.pa){CAPST.t0+=Date.now()-CAPST.pa;CAPST.pa=0;}}}
const ENDW=['Τέλεια! Όλα σωστά.','Άψογο! Τα ήξερες όλα.','Καθαρό δεκάρι σε αυτό!'],ENDO=['Μπράβο, ένα ακόμα έφυγε!','Ωραία, πάμε στο επόμενο.','Το τελείωσες, συνέχισε έτσι!'];
function endCard(){const c=CUR,r=c.r,k=key(r),s=pageSec(c.ix,total(r));FEED.classList.remove('inq');bars(total(r),0);FEED.querySelectorAll('#ovprog i').forEach(b=>b.className='done');
  wtick();if(!d0done(k))addXP(5);if(c.right<r.qz.length/2&&!memOf(r))setMem(r.c,r.i,'n');const d=DATA.reels[k]||{};d.w=Date.now();d.n=(d.n||0)+1;d.sc=c.right+'/'+r.qz.length;DATA.reels[k]=d;save();
  const nxt=pidx(c.ix+1,0)!=null;
  s.querySelector('.rl-stage').innerHTML='<div class="sc end big">'+emo(c.right===r.qz.length?'🏆':'🎉')+'<div class="tx">Το είδες!<br>Κουίζ: '+c.right+'/'+r.qz.length+'</div><div class="ask"><span>Σου άρεσε;</span><div class="rt">'+[['3','😍'],['2','🙂'],['1','😴']].map(([v,e])=>'<button data-rt="'+v+'"'+(d.rt==v?' class="on"':'')+'>'+e+'</button>').join('')+'</div></div><div class="ask"><span>Το θυμάσαι;</span><div class="mm"><button data-m="y"'+(memOf(r)==='y'?' class="on"':'')+'>🧠 Το θυμάμαι</button><button data-m="n"'+(memOf(r)==='n'?' class="on"':'')+'>🤔 Όχι ακόμα</button></div></div><div class="btns" style="justify-content:center"><button class="btn pri" id="rlnx">'+(nxt?'Επόμενο reel ⬇':'Τέλος ✓')+'</button><button class="btn" id="rlag">↺ Ξανά</button><button class="btn" id="rlfb">💬 Γνώμη</button></div></div>';
  seenUI(null,k);const sk=document.getElementById('stk');if(sk)sk.textContent=streakTxt();CAPEL=null;sfx(c.right===r.qz.length?'win':'ok');
  speak(LANG==='en'?(c.right===r.qz.length?'Perfect!':'Done!'):R(c.right===r.qz.length?ENDW:ENDO),()=>{});
  const go2=()=>{if(nxt)goPage(c.p+1);else closeFeed();};const stEl=s.querySelector('.rl-stage');
  stEl.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{clearTimeout(c.t);const dd=DATA.reels[k]||{};dd.rt=+b.dataset.rt;DATA.reels[k]=dd;save();stEl.querySelectorAll('[data-rt]').forEach(x=>x.classList.toggle('on',x===b));sfx('like');});
  stEl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{clearTimeout(c.t);setMem(r.c,r.i,b.dataset.m);stEl.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));sfx(b.dataset.m==='y'?'ok':'like');});
  stEl.querySelector('#rlnx').onclick=go2;stEl.querySelector('#rlag').onclick=()=>{c.right=0;c.ans={};r.qz.forEach(q=>delete q._o);goPage(pidx(c.ix,0));};stEl.querySelector('#rlfb').onclick=()=>{clearTimeout(c.t);fbSheet();};
  c.t=setTimeout(()=>{if(CUR===c&&nxt)go2();},14000);}
/* very calm lo-fi: soft chords + gentle brushed beat + vinyl hiss */
let MZ=null;function music(on){try{if(!on||PREF.mute){if(MZ){const m=MZ;MZ=null;clearInterval(m.iv);m.g.gain.setTargetAtTime(0,AC.currentTime,.5);setTimeout(()=>{try{m.src.forEach(o=>o.stop());}catch(e){}},2500);}return;}
  if(MZ)return;AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const g=AC.createGain();g.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;lp.connect(g);g.connect(AC.destination);
  const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=(Math.random()*2-1)*(Math.random()<0.002?0.9:0.25);
  const hiss=AC.createBufferSource();hiss.buffer=nb;hiss.loop=true;const hg=AC.createGain();hg.gain.value=0.035;const hf=AC.createBiquadFilter();hf.type='bandpass';hf.frequency.value=3500;hiss.connect(hf);hf.connect(hg);hg.connect(lp);hiss.start();
  const bpm=72,beat=60/bpm,bar=beat*4;const CH=[[174.6,220,261.6,329.6],[164.8,196,246.9,293.7],[146.8,174.6,220,261.6],[130.8,164.8,196,246.9]];
  const note=(f,t,d,vol)=>{[['sine',1],['triangle',2]].forEach(([ty,m],j)=>{const o=AC.createOscillator(),ga=AC.createGain();o.type=ty;o.frequency.value=f*m;o.detune.value=(Math.random()-.5)*8;ga.gain.setValueAtTime(0.0001,t);ga.gain.exponentialRampToValueAtTime(vol*(j?0.25:1),t+0.08);ga.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(ga);ga.connect(lp);o.start(t);o.stop(t+d+0.05);});};
  const kick=t=>{const o=AC.createOscillator(),ga=AC.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+0.18);ga.gain.setValueAtTime(0.5,t);ga.gain.exponentialRampToValueAtTime(0.0001,t+0.28);o.connect(ga);ga.connect(lp);o.start(t);o.stop(t+0.3);};
  const hat=(t,v)=>{const s=AC.createBufferSource();s.buffer=nb;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const ga=AC.createGain();ga.gain.setValueAtTime(v,t);ga.gain.exponentialRampToValueAtTime(0.0001,t+0.05);s.connect(f);f.connect(ga);ga.connect(lp);s.start(t,Math.random());s.stop(t+0.06);};
  let nextBar=AC.currentTime+0.3,bi=0;const sched=()=>{while(nextBar<AC.currentTime+1.5){const t=nextBar,ch=CH[bi%4];ch.forEach((f,j)=>note(f,t+j*0.03,bar*0.95,0.11));note(ch[0]/2,t,bar*0.9,0.12);
    [0,2].forEach(b=>kick(t+b*beat));for(let e=0;e<8;e++)hat(t+e*beat/2+(e%2?beat*0.08:0),e%2?0.05:0.08);nextBar+=bar;bi++;}};
  sched();MZ={g,iv:setInterval(sched,400),src:[hiss]};g.gain.setTargetAtTime(0.05,AC.currentTime,1.5);}catch(e){}}

/* ---------- 🤖 Ρώτα το AI (free, answers in the app) ---------- */
window.askClaude=(ctx,q)=>{const pr=('Διαβάζω για εξετάσεις: «'+ctx.course+' — '+ctx.topic+'».'+(ctx.scene?' Στο σημείο που βλέπω λέει: «'+ctx.scene+'».':'')+' Εξήγησέ μου πολύ απλά, βήμα-βήμα, σαν να είμαι παιδάκι, με ένα παράδειγμα: '+(q||'Τι σημαίνει αυτό;')).slice(0,1800);
  let el=document.getElementById('aians');if(el)el.remove();el=document.createElement('div');el.id='aians';
  el.style.cssText='position:fixed;inset:0;z-index:10000;background:#000b;display:flex;align-items:flex-end;justify-content:center';
  el.innerHTML='<div style="background:#141416;color:#F5F5F5;border-radius:20px 20px 0 0;padding:18px 16px 22px;width:100%;max-width:560px;max-height:82vh;overflow:auto;border-top:2px solid #FF7A1A"><b style="color:#FF7A1A">🤖 AI</b><div class="q small" style="color:#9A9AA0;margin:6px 0 10px"></div><div class="a" style="white-space:pre-wrap;line-height:1.5;font-size:16px">σκέφτομαι…</div><div class="btns" style="margin-top:14px"><button class="btn pri" data-x>Κλείσιμο</button></div></div>';
  document.body.appendChild(el);el.querySelector('.q').textContent=(q||'Τι σημαίνει αυτό;');const A=el.querySelector('.a');
  const close=()=>el.remove();el.querySelector('[data-x]').onclick=close;el.onclick=e=>{if(e.target===el)close();};
  if(!window.freeAI){A.textContent='Το AI δεν φόρτωσε. Ανανέωσε τη σελίδα.';return;}
  freeAI(pr,n=>{if(A.isConnected)A.textContent='Το δωρεάν AI απαντά σε '+n+'″…';}).then(t=>{if(A.isConnected)A.textContent=t;}).catch(()=>{if(A.isConnected)A.textContent='Το AI δεν απάντησε (θέλει ίντερνετ). Δοκίμασε ξανά σε λίγο.';});};
function curCtx(){if(!CUR)return null;const r=CUR.r,it=CUR.k<total(r)?ord(r)[CUR.k]:null;let scene='';if(it&&it.t==='s')scene=plain(r.sc[it.i][1]);else if(it)scene=plain(r.qz[it.i][0]);return {course:course(r.c).name,topic:strip(rTitle(r)),scene:scene.slice(0,400)};}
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
let RA=null;window.readAloud=(html,btn)=>{unlockAudio();if(RA===html){hush();if(AUD)try{AUD.pause();}catch(e){}RA=null;return;}RA=html;CAPEL=null;speak(html,()=>{RA=null;});};
window.reelBtn=ref=>'<button class="btn pri" data-reel="'+ref+'" style="margin-top:6px">🎬 Δες το reel που το εξηγεί</button>';
window.openReelRef=ref=>{const [k,p,sc]=ref.split('|');const cid=k.split(':')[0];openFeed(cid,k,p?+p:undefined,+sc);};window.reelCount=cid=>{const R2=REELS.filter(r=>r.c===cid);return {n:R2.length,w:R2.filter(r=>(DATA.reels[key(r)]||{}).w).length};};
window.reelSeen=(cid,ti)=>{const R2=REELS.filter(r=>r.c===cid&&r.i===ti);if(!R2.length)return null;return R2.every(r=>(DATA.reels[key(r)]||{}).w);};
window.reelFor=(cid,ti)=>REELS.find(r=>r.c===cid&&r.i===ti);
window.reelReport=c=>{const R2=REELS.filter(r=>r.c===c.id);if(!R2.length)return '';const w=R2.filter(r=>(DATA.reels[key(r)]||{}).w);let t='  🎬 Reels: είδε '+w.length+'/'+R2.length+'\n';
  const tt=R2.reduce((a,r)=>a+((DATA.reels[key(r)]||{}).t||0),0);t+='   ⏱️ χρόνος παρακολούθησης: '+Math.round(tt/60)+'′'+Math.round(tt%60)+'″\n';
  w.forEach(r=>{const d=DATA.reels[key(r)];const m=memOf(r);t+='   ✓ '+strip(rTitle(r))+(r.p?' ('+r.p+')':'')+' · κουίζ '+d.sc+' · '+Math.round(d.t||0)+'″'+(d.rt?' · '+({3:'😍',2:'🙂',1:'😴'})[d.rt]:'')+(d.l?' ❤️':'')+(m?' · '+(m==='y'?'🧠 θυμάται':'🤔 δεν θυμάται'):'')+' ('+dt(d.w)+')\n';});
  const fbs=R2.filter(r=>(DATA.reels[key(r)]||{}).fb);if(fbs.length)t+='  💬 Feedback:\n'+fbs.map(r=>{const f=DATA.reels[key(r)].fb;return '   - '+strip(rTitle(r))+(r.p?' ('+r.p+')':'')+' [σκηνή '+f.sc+']: '+(f.tags||[]).join(', ')+(f.txt?' — '+f.txt.replace(/\s+/g,' ').slice(0,400):'')+'\n';}).join('');
  const nm=Object.entries(mem()).filter(([k,v])=>k.split(':')[0]===c.id&&v.m==='n').map(([k])=>strip((course(c.id).theory[+k.split(':')[1]]||{}).t||k));if(nm.length)t+='  🤔 Δεν θυμάται: '+nm.join('; ')+'\n';
  const tq=DATA.att.filter(x=>x.c===c.id&&String(x.id).indexOf('tq:')===0);const ML=missList(c.id);if(ML.length)t+='  ❌ Λάθη που μένουν ('+ML.length+'):\n'+ML.map(x=>'   - '+plain(x.q[0])+' → σωστό: '+plain(x.q[1])+' ('+x.m.n+'× λάθος, θέμα: '+strip(rTitle(x.r))+')\n').join('');
  const fixed=Object.entries(miss()).filter(([id,m])=>m.done&&id.split(':')[0]===c.id).length;if(fixed)t+='  ✅ Λάθη που διόρθωσες: '+fixed+'\n';
  if(tq.length)t+='  🧠 Κουίζ θεωρίας: '+tq.map(x=>x.st.filter(s=>s==='first').length+'/'+x.st.length+' ('+dt(x.ts)+')').join(' · ')+'\n';return t;};
})();
