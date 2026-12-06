/* Builds c/m1_lagr_cards.js: picture cards for Lagrange (Jenny: U = 4X^0.5·Y^0.5, Px = 25, Py = 50, M = 750).
   Run: node tools/build_lagr_cards.js  (from the micro-study folder). Same look as tools/build_hs_guide.js */
const fs=require('fs');
const C={bg:'#0B0B0C',card:'#141416',line:'#2A2A2E',ink:'#F5F5F5',mut:'#9A9AA0',or:'#FF7A1A',gr:'#3DDC84',bl:'#5AB0FF',rd:'#FF5A5F',pu:'#C58BFF'};
/* ---------- diagram: X 0..32, Y 0..16 ---------- */
const XM=32,YM=16,L=44,B=262,W=280,Hh=236,sx=x=>L+x*W/XM,sy=y=>B-y*Hh/YM,f=n=>Math.round(n*10)/10;
const tx=(x,y,s,col,size=12,anchor='start',w=600)=>`<text x="${x}" y="${y}" fill="${col}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}">${s}</text>`;
function hyper(k,col,op=1){let d='';const x0=k/YM;for(let i=0;i<=70;i++){const x=x0+(XM-x0)*i/70;d+=(i?'L':'M')+f(sx(x))+' '+f(sy(k/x));}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" opacity="${op}"/>`;}
const line=(x0,y0,x1,y1,col,dash='')=>`<line x1="${f(sx(x0))}" y1="${f(sy(y0))}" x2="${f(sx(x1))}" y2="${f(sy(y1))}" stroke="${col}" stroke-width="2.8" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linecap="round"/>`;
function axes(){let s=`<line x1="${L}" y1="${B}" x2="${L+W+8}" y2="${B}" stroke="${C.mut}" stroke-width="1.6"/><line x1="${L}" y1="${B}" x2="${L}" y2="${B-Hh-8}" stroke="${C.mut}" stroke-width="1.6"/>`;
  s+=tx(L+W+10,B+4,'X',C.ink,14)+tx(L-4,B-Hh-12,'Y',C.ink,14,'middle')+tx(L+W,B+30,'παπούτσια',C.mut,11,'end',500)+tx(L+6,B-Hh-12,'τσάντες',C.mut,11,'start',500);
  [10,20,30].forEach(v=>s+=tx(sx(v),B+15,v,C.mut,10.5,'middle',500));[5,10,15].forEach(v=>s+=tx(L-8,sy(v)+4,v,C.mut,10.5,'end',500));return s;}
const E={x:15,y:7.5},k=E.x*E.y;
const diagram=`<svg viewBox="0 0 360 380" width="100%" style="display:block;max-width:420px;margin:6px auto 0;font-family:inherit" role="img">`+axes()+
  hyper(k*0.45,C.gr,.35)+hyper(k,C.gr)+hyper(k*1.9,C.gr,.35)+line(0,15,30,0,C.or)+
  `<line x1="${f(sx(E.x))}" y1="${f(sy(E.y))}" x2="${f(sx(E.x))}" y2="${B}" stroke="${C.ink}" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/><line x1="${L}" y1="${f(sy(E.y))}" x2="${f(sx(E.x))}" y2="${f(sy(E.y))}" stroke="${C.ink}" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/>`+
  `<circle cx="${f(sx(E.x))}" cy="${f(sy(E.y))}" r="7" fill="${C.ink}" stroke="${C.bg}" stroke-width="2"/>`+tx(sx(E.x)+10,sy(E.y)-10,'E (15 ; 7,5)',C.ink,14,'start',800)+
  tx(sx(15),B+15,'15',C.ink,11,'middle',800)+tx(L-8,sy(7.5)+4,'7,5',C.ink,11,'end',800)+
  [[C.or,'ΓΕΠ: 25X + 50Y = 750 (ό,τι μπορεί να αγοράσει)',1],[C.gr,'η καλύτερη χαρά που φτάνει',1],[C.gr,'χειρότερη, ή δεν τη φτάνει',.35]].map((it,i)=>`<g transform="translate(40,${B+58+i*20})"><line x1="0" y1="-4" x2="18" y2="-4" stroke="${it[0]}" stroke-width="3" opacity="${it[2]}"/>${tx(24,0,it[1],C.ink,11.5,'start',500)}</g>`).join('')+'</svg>';

const css=`<style>
.lg2{color:${C.ink};font-size:16px;line-height:1.5}
.lg2 .hc{background:${C.card};border:1px solid ${C.line};border-radius:18px;padding:18px 16px;margin:14px 0}
.lg2 .hn{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.08em;color:${C.or};text-transform:uppercase;margin-bottom:4px}
.lg2 h3{margin:0 0 8px;font-size:21px;line-height:1.25}
.lg2 p{margin:8px 0}
.lg2 .eq{font-family:ui-monospace,Menlo,Consolas,monospace;background:#0B0B0C;border:1px solid ${C.line};border-radius:12px;padding:10px 12px;margin:8px 0;font-size:15px;line-height:1.8}
.lg2 .eq b,.lg2 .O{color:${C.or}} .lg2 .B,.lg2 .eq .B{color:${C.bl}} .lg2 .G,.lg2 .eq .G{color:${C.gr}} .lg2 .P,.lg2 .eq .P{color:${C.pu}}
.lg2 .why{color:${C.mut};font-size:14px}
.lg2 .big{font-size:18px;font-weight:800}
.lg2 .steps{counter-reset:s;list-style:none;padding:0;margin:8px 0}
.lg2 .steps li{counter-increment:s;position:relative;padding:8px 0 8px 42px;border-bottom:1px dashed ${C.line}}
.lg2 .steps li:last-child{border:0}
.lg2 .steps li::before{content:counter(s);position:absolute;left:0;top:7px;width:30px;height:30px;border-radius:50%;background:${C.or};color:#000;font-weight:900;display:flex;align-items:center;justify-content:center}
.lg2 .rule{border:2px solid ${C.line};border-radius:14px;padding:10px 12px;margin:10px 0}
.lg2 .rule b.n{color:${C.or};margin-right:6px}
.lg2 .trap{border-left:4px solid ${C.rd};padding:6px 10px;margin:8px 0;background:#FF5A5F14;border-radius:0 10px 10px 0}
.lg2 .keys{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
.lg2 .keys span{background:#26262B;border:1px solid #3A3A40;border-bottom-width:3px;border-radius:8px;padding:3px 9px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace}
.lg2 details summary{cursor:pointer;color:${C.or};font-weight:700;margin-top:8px}
</style>`;
const cards=[
`<span class="hn">Lagrange · 1/7</span><h3>Τι ψάχνουμε;</h3>
<p>Η Τζένη έχει <b>750€</b> για παπούτσια (X, <b>25€</b>) και τσάντες (Y, <b>50€</b>). Η χαρά της: <b>U = 4X<sup>0,5</sup>Y<sup>0,5</sup></b>.</p>
<p>Ψάχνουμε το <b>καλύτερο καλάθι</b>: πόσα X και πόσα Y να πάρει για να είναι όσο πιο χαρούμενη γίνεται, <b>χωρίς να ξεπεράσει τα 750€</b>.</p>
${diagram}
<p>Στο σχήμα: η <b class="O">πορτοκαλί γραμμή</b> είναι ό,τι μπορεί να αγοράσει. Η <b class="G">πράσινη καμπύλη</b> που μόλις την <b>ακουμπά</b> είναι η καλύτερη χαρά που φτάνει. Το σημείο που ακουμπιούνται είναι η απάντηση.</p>
<p>Ο <b>Lagrange</b> είναι απλώς μια <b>συνταγή</b> που βρίσκει αυτό το σημείο με πράξεις, χωρίς σχήμα.</p>`,

`<span class="hn">Τα μαθηματικά · 2/7</span><h3>Μόνο 3 κανόνες χρειάζεσαι</h3>
<div class="rule"><b class="n">①</b><b>Παράγωγος δύναμης:</b> «κατεβάζω τη δύναμη μπροστά, και της αφαιρώ 1».<div class="eq">a·X<sup>n</sup> → a·n·X<sup>n−1</sup><br>4X<sup>0,5</sup> → 4·0,5·X<sup>0,5−1</sup> = <b>2X<sup>−0,5</sup></b></div></div>
<div class="rule"><b class="n">②</b><b>Το άλλο γράμμα είναι σαν αριθμός.</b> Όταν παραγωγίζω ως προς X, το Y<sup>0,5</sup> μένει όπως είναι (σαν να ήταν 3).<div class="eq">4X<sup>0,5</sup><span class="B">Y<sup>0,5</sup></span> → 2X<sup>−0,5</sup><span class="B">Y<sup>0,5</sup></span></div></div>
<div class="rule"><b class="n">③</b><b>Διαίρεση ίδιου γράμματος:</b> αφαιρώ τις δυνάμεις.<div class="eq">X<sup>a</sup> / X<sup>b</sup> = X<sup>a−b</sup><br>X<sup>−0,5</sup> / X<sup>0,5</sup> = X<sup>−1</sup> = 1/X<br>Y<sup>0,5</sup> / Y<sup>−0,5</sup> = Y<sup>1</sup> = Y</div></div>
<p class="why">Χρήσιμο: X<sup>0,5</sup> = √X και X<sup>−0,5</sup> = 1/√X. Το μείον στη δύναμη σημαίνει «γύρνα το ανάποδα».</p>`,

`<span class="hn">Η συνταγή · 3/7</span><h3>5 βήματα, πάντα τα ίδια</h3>
<ol class="steps">
<li><b>Γράφω το ℒ:</b> ℒ = U + λ·(M − P<sub>x</sub>X − P<sub>y</sub>Y)<br><span class="why">μέσα στην παρένθεση: «τα λεφτά που περισσεύουν»</span></li>
<li><b>3 παράγωγοι = 0:</b> ως προς X, ως προς Y, ως προς λ.</li>
<li><b>Διαιρώ</b> την πρώτη με τη δεύτερη. Το λ φεύγει και βγαίνει <b>Y σε σχέση με X</b>.</li>
<li><b>Βάζω</b> αυτό στον προϋπολογισμό → βρίσκω <b>X*</b>, μετά <b>Y*</b>.</li>
<li><b>Βρίσκω το λ</b> από την πρώτη παράγωγο.</li>
</ol>
<div class="trap">Το βήμα 3 είναι το ίδιο με το «MU<sub>x</sub>/MU<sub>y</sub> = P<sub>x</sub>/P<sub>y</sub>» που κάνεις στον Hicks/Slutsky. Ο Lagrange απλώς το γράφει πιο «επίσημα».</div>`,

`<span class="hn">Βήματα 1–2 · 4/7</span><h3>ℒ και οι 3 παράγωγοι</h3>
<p class="big">① Το ℒ</p>
<div class="eq">ℒ = 4X<sup>0,5</sup>Y<sup>0,5</sup> + λ(750 − 25X − 50Y)</div>
<p class="big">② Παράγωγοι = 0</p>
<div class="eq"><span class="B">ως προς X:</span> 2X<sup>−0,5</sup>Y<sup>0,5</sup> − 25λ = 0 → <b>2X<sup>−0,5</sup>Y<sup>0,5</sup> = 25λ</b> (Ι)<br><span class="P">ως προς Y:</span> 2X<sup>0,5</sup>Y<sup>−0,5</sup> − 50λ = 0 → <b>2X<sup>0,5</sup>Y<sup>−0,5</sup> = 50λ</b> (ΙΙ)<br><span class="G">ως προς λ:</span> <b>750 − 25X − 50Y = 0</b> (ΙΙΙ)</div>
<p><b>Από πού βγαίνει το 25λ;</b> Μέσα στο λ(750 − 25X − 50Y), ως προς X: το 750 και το 50Y δεν έχουν X, οπότε γίνονται 0. Μένει <b>−25λ</b>.</p>
<p class="why">Η (ΙΙΙ) είναι απλώς ο προϋπολογισμός: «ξοδεύω όλα τα 750€».</p>`,

`<span class="hn">Βήματα 3–4 · 5/7</span><h3>Διαιρώ, και βάζω στα 750€</h3>
<p class="big">③ (Ι) ÷ (ΙΙ): το λ φεύγει</p>
<div class="eq">2X<sup>−0,5</sup>Y<sup>0,5</sup> / 2X<sup>0,5</sup>Y<sup>−0,5</sup> = 25λ / 50λ<br>X<sup>−1</sup> · Y<sup>1</sup> = 1/2 <span class="why">(κανόνας ③)</span><br>Y / X = 1/2<br><b>X = 2Y</b></div>
<p class="why">Σημαίνει: «η Τζένη αγοράζει διπλάσια παπούτσια από τσάντες» (γιατί τα παπούτσια κοστίζουν τα μισά).</p>
<p class="big">④ Στον προϋπολογισμό (ΙΙΙ)</p>
<div class="eq">25X + 50Y = 750<br>25·(2Y) + 50Y = 750<br>50Y + 50Y = 750<br>100Y = 750 → <b>Y* = 7,5</b><br>X = 2·7,5 → <b>X* = 15</b></div>
<div class="eq">έλεγχος: 25·15 + 50·7,5 = 375 + 375 = 750 ✓</div>`,

`<span class="hn">Βήμα 5 · 6/7</span><h3>Το λ, και έλεγχος σε 10″</h3>
<p class="big">⑤ λ από την (Ι)</p>
<div class="eq">λ = 2X<sup>−0,5</sup>Y<sup>0,5</sup> / 25<br>λ = 2·√(Y/X) / 25 = 2·√(7,5/15) / 25<br>λ = 2·√0,5 / 25 = 2·0,707 / 25 ≈ <b>0,057</b></div>
<p>Στο κομπιουτεράκι:</p>
<div class="keys"><span>2</span><span>×</span><span>√</span><span>(</span><span>0.5</span><span>)</span><span>÷</span><span>25</span><span>=</span> → 0,0566</div>
<p><b>Τι σημαίνει το λ;</b> Αν η Τζένη πάρει <b>1€ παραπάνω</b>, η χαρά της ανεβαίνει περίπου <b>0,057</b>. Λέγεται <b>οριακή χρησιμότητα του εισοδήματος</b>.</p>
<p class="big G">✓ Έλεγχος σε 10 δευτερόλεπτα</p>
<p>Όταν U = A·X<sup>a</sup>Y<sup>b</sup> και a + b = 1:</p>
<div class="eq">X* = a·M / P<sub>x</sub> = 0,5·750/25 = <b>15</b> ✓<br>Y* = b·M / P<sub>y</sub> = 0,5·750/50 = <b>7,5</b> ✓</div>
<div class="trap">Αυτό είναι μόνο για <b>έλεγχο</b>. Στο γραπτό γράψε τα 5 βήματα, αλλιώς χάνεις μονάδες.</div>`,

`<span class="hn">Σειρά σου · 7/7</span><h3>Λύσε το μόνος σου</h3>
<p><b>U = 2X<sup>0,4</sup>Y<sup>0,6</sup></b>, P<sub>x</sub> = <b>4</b>, P<sub>y</sub> = <b>1</b>, M = <b>240</b>. Βρες X*, Y* και λ με Lagrange.</p>
<ol class="steps"><li>ℒ = 2X<sup>0,4</sup>Y<sup>0,6</sup> + λ(240 − 4X − Y)</li><li>ως προς X: 0,8X<sup>−0,6</sup>Y<sup>0,6</sup> = ;λ <br>ως προς Y: ;X<sup>0,4</sup>Y<sup>−0,4</sup> = λ</li><li>Διαίρεση → Y = ; · X</li><li>240 = 4X + Y → X* = ; , Y* = ;</li><li>λ = ;</li></ol>
<p class="why">Είναι η ίδια άσκηση με τον πίνακα γραφής της εφαρμογής: λύσε την εκεί και ο ✅ σου λέει αν είναι σωστό.</p>
<details><summary>👀 Απαντήσεις (μόνο αφού το λύσεις)</summary><div class="eq">ως προς X: 0,8X<sup>−0,6</sup>Y<sup>0,6</sup> = 4λ · ως προς Y: 1,2X<sup>0,4</sup>Y<sup>−0,4</sup> = λ<br>διαίρεση: (0,8/1,2)·(Y/X) = 4 → (2/3)(Y/X) = 4 → <b>Y = 6X</b><br>240 = 4X + 6X = 10X → <b>X* = 24</b>, <b>Y* = 144</b><br>λ = 1,2·(24/144)<sup>0,4</sup> = 1,2·(1/6)<sup>0,4</sup> ≈ <b>0,586</b><br>έλεγχος 10″: X* = 0,4·240/4 = 24 ✓ · Y* = 0,6·240/1 = 144 ✓</div></details>`
];
const html=css+'<div class="lg2">'+cards.map((c,i)=>`<div class="hc" id="lg${i+1}">${c}</div>`).join('\n')+'</div>';
fs.writeFileSync('c/m1_lagr_cards.js','/* Κάρτες με εικόνες: Lagrange (Τζένη). Built by tools/build_lagr_cards.js */\nwindow.M1_LAGR='+JSON.stringify(html).replace(/</g,'\\u003c')+';\n');
console.log('ok',html.length);
