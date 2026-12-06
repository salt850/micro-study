/* Builds c/m1_hs_guide.js: the picture guide for Hicks & Slutsky (exercises 10 & 11, U = XY, M = 8, Py = 1, Px 1 → 2).
   Run: node tools/build_hs_guide.js  (from the micro-study folder) */
const fs=require('fs');
const C={bg:'#0B0B0C',card:'#141416',line:'#2A2A2E',ink:'#F5F5F5',mut:'#9A9AA0',or:'#FF7A1A',gr:'#3DDC84',bl:'#5AB0FF',rd:'#FF5A5F',pu:'#C58BFF'};
/* ---------- diagram helpers: X 0..8, Y 0..12 ---------- */
const L=44,B=262,W=280,Hh=236,sx=x=>L+x*W/8,sy=y=>B-y*Hh/12;
const f=n=>Math.round(n*10)/10;
function hyper(k,col,op=1,dash=''){let d='';for(let i=0;i<=60;i++){const x=k/12+(8-k/12)*i/60,y=k/x;d+=(i?'L':'M')+f(sx(x))+' '+f(sy(y));}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" opacity="${op}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;}
function line(x0,y0,x1,y1,col,dash='',w=2.6){return `<line x1="${f(sx(x0))}" y1="${f(sy(y0))}" x2="${f(sx(x1))}" y2="${f(sy(y1))}" stroke="${col}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linecap="round"/>`;}
function budget(px,m,col,dash){const xi=m/px,yi=m;const yE=Math.min(yi,12),xS=(m-yE)/px;return line(xS,yE,Math.min(xi,8),m-Math.min(xi,8)*px<0?0:m-Math.min(xi,8)*px,col,dash);}
function pt(x,y,col,lab,dx=8,dy=-8){return `<line x1="${f(sx(x))}" y1="${f(sy(y))}" x2="${f(sx(x))}" y2="${B}" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/><circle cx="${f(sx(x))}" cy="${f(sy(y))}" r="6.5" fill="${col}" stroke="${C.bg}" stroke-width="2"/><text x="${f(sx(x)+dx)}" y="${f(sy(y)+dy)}" fill="${col}" font-size="15" font-weight="800">${lab}</text>`;}
function tx(x,y,s,col,size=12,anchor='start',w=600){return `<text x="${x}" y="${y}" fill="${col}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}">${s}</text>`;}
function brace(x0,x1,y,col,lab){const a=sx(x0),b=sx(x1);return `<line x1="${f(a)}" y1="${y}" x2="${f(b)}" y2="${y}" stroke="${col}" stroke-width="3" marker-end="url(#ar${col.slice(1)})"/><text x="${f(a+8)}" y="${y+4.5}" fill="${col}" font-size="12.5" font-weight="800">${lab}</text>`;}
function axes(){let s=`<line x1="${L}" y1="${B}" x2="${L+W+8}" y2="${B}" stroke="${C.mut}" stroke-width="1.6"/><line x1="${L}" y1="${B}" x2="${L}" y2="${B-Hh-8}" stroke="${C.mut}" stroke-width="1.6"/>`;
  s+=tx(L+W+10,B+4,'X',C.ink,14)+tx(L-4,B-Hh-12,'Y',C.ink,14,'middle');
  [2,4,6,8].forEach(v=>s+=tx(sx(v),B+15,v,C.mut,10.5,'middle',500));[4,8,12].forEach(v=>s+=tx(L-8,sy(v)+4,v,C.mut,10.5,'end',500));return s;}
function defs(){return '<defs>'+[C.bl,C.or,C.pu].map(c=>`<marker id="ar${c.slice(1)}" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('')+'</defs>';}
function svg(inner,h=330){return `<svg viewBox="0 0 360 ${h}" width="100%" style="display:block;max-width:420px;margin:6px auto 0;font-family:inherit" role="img">${defs()}${inner}</svg>`;}
const legend=(items,y)=>items.map((it,i)=>`<g transform="translate(40,${y+i*19})"><line x1="0" y1="-4" x2="18" y2="-4" stroke="${it[0]}" stroke-width="3" ${it[2]?'stroke-dasharray="5 4"':''}/>${tx(24,0,it[1],C.ink,11.5,'start',500)}</g>`).join('');

const r8=Math.sqrt(8);
const svgHicks=svg(axes()+hyper(16,C.gr)+hyper(8,C.gr,.45)+budget(1,8,C.mut)+budget(2,8,C.or)+budget(2,2*r8*2,C.bl,'7 5')+
  pt(4,4,C.ink,'A')+pt(r8,2*r8,C.bl,'H',-22,-6)+pt(2,4,C.or,'T',-20,10)+tx(sx(6.2),sy(16/6.2)-6,'U = 16',C.gr,11)+tx(sx(6.6),sy(8/6.6)-5,'U = 8',C.gr,11,'start',500)+
  brace(4,r8,B+32,C.bl,'υποκατάσταση −1,17')+brace(r8,2,B+54,C.or,'εισόδημα −0,83')+
  legend([[C.mut,'παλιά ΓΕΠ: X + Y = 8'],[C.or,'νέα ΓΕΠ: 2X + Y = 8'],[C.bl,'βοηθητική Hicks (ίδια U)',1],[C.gr,'καμπύλες αδιαφορίας']],B+84),B+164);
const svgSlut=svg(axes()+hyper(16,C.gr,.45)+hyper(18,C.pu)+hyper(8,C.gr,.45)+budget(1,8,C.mut)+budget(2,8,C.or)+budget(2,12,C.pu,'7 5')+
  pt(4,4,C.ink,'A',8,-10)+pt(3,6,C.pu,'S',-22,-6)+pt(2,4,C.or,'T',-20,10)+tx(sx(6.3),sy(18/6.3)-6,'U = 18',C.pu,11)+
  brace(4,3,B+32,C.pu,'υποκατάσταση −1')+brace(3,2,B+54,C.or,'εισόδημα −1')+
  legend([[C.mut,'παλιά ΓΕΠ: X + Y = 8'],[C.or,'νέα ΓΕΠ: 2X + Y = 8'],[C.pu,'βοηθητική Slutsky: 2X + Y = 12',1],[C.gr,'καμπύλες αδιαφορίας']],B+84),B+164);

/* ---------- the guide ---------- */
const css=`<style>
.hs{--or:${C.or};--gr:${C.gr};--bl:${C.bl};--pu:${C.pu};--rd:${C.rd};color:${C.ink};font-size:16px;line-height:1.5}
.hs .hc{background:${C.card};border:1px solid ${C.line};border-radius:18px;padding:18px 16px;margin:14px 0}
.hs .hn{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.08em;color:var(--or);text-transform:uppercase;margin-bottom:4px}
.hs h3{margin:0 0 8px;font-size:21px;line-height:1.25}
.hs p{margin:8px 0}
.hs .eq{font-family:ui-monospace,Menlo,Consolas,monospace;background:#0B0B0C;border:1px solid ${C.line};border-radius:12px;padding:10px 12px;margin:8px 0;font-size:15.5px;line-height:1.75}
.hs .eq b{color:var(--or)}
.hs .why{color:${C.mut};font-size:14px}
.hs .big{font-size:18px;font-weight:800}
.hs .H,.hs .eq .H{color:var(--bl)} .hs .S,.hs .eq .S{color:var(--pu)} .hs .T,.hs .eq .T{color:var(--or)} .hs .G{color:var(--gr)} .hs .R{color:var(--rd)}
.hs .steps{counter-reset:s;list-style:none;padding:0;margin:8px 0}
.hs .steps li{counter-increment:s;position:relative;padding:8px 0 8px 42px;border-bottom:1px dashed ${C.line}}
.hs .steps li:last-child{border:0}
.hs .steps li::before{content:counter(s);position:absolute;left:0;top:7px;width:30px;height:30px;border-radius:50%;background:var(--or);color:#000;font-weight:900;display:flex;align-items:center;justify-content:center}
.hs table{width:100%;border-collapse:collapse;font-size:14.5px}
.hs td,.hs th{border-bottom:1px solid ${C.line};padding:7px 6px;text-align:left}
.hs th{color:${C.mut};font-weight:600}
.hs .hook{display:flex;gap:10px;margin:10px 0}
.hs .hook div{flex:1;border-radius:14px;padding:10px;border:2px solid}
.hs .trap{border-left:4px solid var(--rd);padding:6px 10px;margin:8px 0;background:#FF5A5F14;border-radius:0 10px 10px 0}
.hs details summary{cursor:pointer;color:var(--or);font-weight:700;margin-top:8px}
</style>`;
const cards=[
`<span class="hn">Hicks & Slutsky · 1/7</span><h3>Η ιδέα σε 30 δευτερόλεπτα</h3>
<p>Το X ήταν <b>1€</b> και έγινε <b class="T">2€</b>. Πριν αγόραζες <b>4</b> X, τώρα αγοράζεις <b class="T">2</b>. Δηλαδή <b>−2</b>.</p>
<p>Γιατί αγοράζεις λιγότερο; Για <b>2 λόγους</b>:</p>
<p>🔄 <b>Υποκατάσταση:</b> το X έγινε ακριβό σε σχέση με το Y, οπότε «αλλάζεις» λίγο X με Y.</p>
<p>💸 <b>Εισόδημα:</b> με τα ίδια 8€ νιώθεις πιο φτωχός, οπότε αγοράζεις λιγότερα.</p>
<div class="eq">συνολικό = υποκατάσταση + εισόδημα<br><b>−2</b> = ; + ;</div>
<p>Hicks και Slutsky είναι <b>δύο τρόποι να μοιράσεις το −2</b> σε αυτά τα δύο κομμάτια. Διαφέρουν μόνο σε <b>ένα</b> βήμα.</p>
<div class="hook"><div style="border-color:var(--bl)"><b class="H">H</b>icks = <b class="H">H</b>appy<br><span class="why">κρατάμε την ίδια ευτυχία (χρησιμότητα U)</span></div><div style="border-color:var(--pu)"><b class="S">S</b>lutsky = <b class="S">S</b>ame basket<br><span class="why">κρατάμε το ίδιο καλάθι (σου δίνουμε λεφτά να το ξαναγοράσεις)</span></div></div>`,

`<span class="hn">Η συνταγή · 2/7</span><h3>4 βήματα, ίδια και για τους δύο</h3>
<ol class="steps">
<li><b>Σημείο A (αρχή):</b> λύνεις με την <b>παλιά</b> τιμή. Βρίσκεις X<sub>A</sub>, Y<sub>A</sub> και U<sub>A</sub> = X<sub>A</sub>·Y<sub>A</sub>.</li>
<li><b class="T">Σημείο T (τέλος):</b> λύνεις με τη <b>νέα</b> τιμή. Βρίσκεις X<sub>T</sub>.</li>
<li><b>Ενδιάμεσο σημείο:</b> νέα τιμή, αλλά<br><span class="H">Hicks: ίδια ευτυχία</span> → X·Y = U<sub>A</sub><br><span class="S">Slutsky: ίδιο καλάθι</span> → Μ' = P<sub>x</sub>'·X<sub>A</sub> + P<sub>y</sub>·Y<sub>A</sub></li>
<li><b>Αφαιρέσεις:</b><br>υποκατάσταση = X<sub>ενδιάμεσο</sub> − X<sub>A</sub><br>εισόδημα = X<sub>T</sub> − X<sub>ενδιάμεσο</sub></li>
</ol>
<div class="eq">Έλεγχος: υποκ. + εισόδ. = X<sub>T</sub> − X<sub>A</sub></div>
<p class="why">Το «λύνεις» στα βήματα 1–3 είναι πάντα το ίδιο κόλπο: <b>MU<sub>x</sub>/MU<sub>y</sub> = P<sub>x</sub>/P<sub>y</sub></b> σου δίνει το Y σε σχέση με το X, και μετά το βάζεις στον προϋπολογισμό.</p>`,

`<span class="hn">Βήματα 1–2 · 3/7</span><h3>A και T με τους αριθμούς σου</h3>
<p class="why">U = X·Y, M = 8, P<sub>y</sub> = 1, P<sub>x</sub>: 1 → 2. Για U = X·Y: MU<sub>x</sub> = Y, MU<sub>y</sub> = X, άρα MU<sub>x</sub>/MU<sub>y</sub> = Y/X.</p>
<p class="big">① Σημείο A (P<sub>x</sub> = 1)</p>
<div class="eq">Y/X = 1/1 → <b>Y = X</b><br>8 = 1·X + 1·Y = X + X = 2X<br><b>X<sub>A</sub> = 4, Y<sub>A</sub> = 4</b><br>U<sub>A</sub> = 4·4 = <b>16</b></div>
<p class="why">Το Y = X σημαίνει «αγοράζω ίσα από τα δύο» γιατί κοστίζουν το ίδιο.</p>
<p class="big T">② Σημείο T (P<sub>x</sub> = 2)</p>
<div class="eq">Y/X = 2/1 → <b>Y = 2X</b><br>8 = 2X + 1·Y = 2X + 2X = 4X<br><b>X<sub>T</sub> = 2</b>, Y<sub>T</sub> = 4</div>
<div class="eq">Συνολικό: X<sub>T</sub> − X<sub>A</sub> = 2 − 4 = <b>−2</b></div>
<p>Αυτά τα δύο βήματα είναι <b>ίδια</b> στην άσκηση 10 και στην 11. Αλλάζει μόνο το ③.</p>`,

`<span class="hn">Hicks · άσκηση 10 · 4/7</span><h3><span class="H">Hicks:</span> ίδια ευτυχία</h3>
<p>Ερώτηση: «Με τη <b class="T">νέα</b> τιμή, πόσο X θα αγόραζες αν έμενες <b class="H">εξίσου ευτυχισμένος</b> με πριν (U = 16);»</p>
<div class="eq">νέα τιμή → <b>Y = 2X</b><br>ίδια ευτυχία → X·Y = 16<br>X·(2X) = 16<br>2X² = 16<br>X² = 8<br><b class="H">X<sub>H</sub> = √8 ≈ 2,83</b>, Y<sub>H</sub> ≈ 5,66</div>
<div class="eq">υποκατάσταση = 2,83 − 4 = <b class="H">−1,17</b><br>εισόδημα = 2 − 2,83 = <b class="T">−0,83</b><br>έλεγχος: −1,17 − 0,83 = −2 ✓</div>
${svgHicks}
<p class="why">Ο καθηγητής το στρογγύλεψε σε −1,2 και −0,8. Στο κομπιουτεράκι: 8 √ → 2,828.</p>`,

`<span class="hn">Slutsky · άσκηση 11 · 5/7</span><h3><span class="S">Slutsky:</span> ίδιο καλάθι</h3>
<p>Ερώτηση: «Αν σου δώσω <b class="S">ακριβώς όσα λεφτά χρειάζεσαι για να ξαναγοράσεις το παλιό καλάθι (4, 4)</b> με τη νέα τιμή, πόσο X θα πάρεις;»</p>
<div class="eq">Μ' = P<sub>x</sub>'·X<sub>A</sub> + P<sub>y</sub>·Y<sub>A</sub><br>Μ' = 2·4 + 1·4 = <b class="S">12</b></div>
<p class="why">Γρήγορος τρόπος (αυτό έγραψε ο καθηγητής): ΔΜ = X<sub>A</sub>·ΔP<sub>x</sub> = 4·1 = 4, άρα Μ' = 8 + 4 = 12.</p>
<div class="eq">νέα τιμή → <b>Y = 2X</b><br>12 = 2X + 1·Y = 2X + 2X = 4X<br><b class="S">X<sub>S</sub> = 3</b>, Y<sub>S</sub> = 6</div>
<div class="eq">υποκατάσταση = 3 − 4 = <b class="S">−1</b><br>εισόδημα = 2 − 3 = <b class="T">−1</b><br>έλεγχος: −1 − 1 = −2 ✓</div>
${svgSlut}`,

`<span class="hn">Σύγκριση · 6/7</span><h3>Hicks vs Slutsky (ασκ. 10 vs 11)</h3>
<table><tr><th></th><th class="H">Hicks</th><th class="S">Slutsky</th></tr>
<tr><td>Κρατάμε ίδιο</td><td>την ευτυχία U = 16</td><td>το καλάθι (4, 4)</td></tr>
<tr><td>Βοηθητική ΓΕΠ</td><td><b>ακουμπά</b> την παλιά καμπύλη</td><td><b>περνά από</b> το A</td></tr>
<tr><td>Ενδιάμεσο X</td><td>2,83</td><td>3</td></tr>
<tr><td>Υποκατάσταση</td><td>−1,17</td><td>−1</td></tr>
<tr><td>Εισόδημα</td><td>−0,83</td><td>−1</td></tr>
<tr><td>Συνολικό</td><td>−2</td><td>−2</td></tr></table>
<p><b>Γιατί διαφέρουν;</b> Ο Slutsky σου δίνει λίγο <b>περισσότερα</b> λεφτά (12 αντί για 11,31 που αρκούν στον Hicks). Έτσι καταλήγεις λίγο πιο ευτυχισμένος (U = 18 αντί για 16). <b>Το συνολικό είναι πάντα το ίδιο</b>, αλλάζει μόνο το μοίρασμα.</p>
<div class="trap">Αφαίρεση πάντα <b>«μετά − πριν»</b>: ενδιάμεσο − A, και T − ενδιάμεσο. Το μείον σημαίνει «αγόρασε λιγότερο».</div>
<div class="trap">Στο ενδιάμεσο σημείο βάζεις τη <b>νέα</b> τιμή (Y = 2X), όχι την παλιά.</div>
<div class="trap">Hicks → σχεδόν πάντα βγαίνει <b>ρίζα</b> (X² = …). Slutsky → απλή διαίρεση.</div>`,

`<span class="hn">Σειρά σου · 7/7</span><h3>Λύσε το μόνος σου (ίδια συνταγή)</h3>
<p>U = X·Y, M = <b>16</b>, P<sub>y</sub> = <b>2</b>, και η P<sub>x</sub> ανεβαίνει από <b>2</b> σε <b>8</b>. Βρες υποκατάσταση και εισόδημα με Hicks <b>και</b> με Slutsky.</p>
<ol class="steps"><li>A: Y/X = 2/2 → Y = ; → X<sub>A</sub> = ; , U<sub>A</sub> = ;</li><li>T: Y/X = 8/2 → Y = 4X → X<sub>T</sub> = ;</li><li><span class="H">Hicks:</span> X·4X = U<sub>A</sub> → X<sub>H</sub> = ; <br><span class="S">Slutsky:</span> Μ' = 8·X<sub>A</sub> + 2·Y<sub>A</sub> = ; → X<sub>S</sub> = ;</li><li>Αφαιρέσεις + έλεγχος</li></ol>
<details><summary>👀 Απαντήσεις (μόνο αφού το λύσεις)</summary><div class="eq">A: Y = X → 16 = 4X → X<sub>A</sub> = 4, Y<sub>A</sub> = 4, U<sub>A</sub> = 16<br>T: 16 = 8X + 8X → X<sub>T</sub> = 1<br><span class="H">Hicks:</span> 4X² = 16 → X<sub>H</sub> = 2 → υποκ. −2, εισόδ. −1<br><span class="S">Slutsky:</span> Μ' = 32 + 8 = 40 → 40 = 16X → X<sub>S</sub> = 2,5 → υποκ. −1,5, εισόδ. −1,5<br>έλεγχος: συνολικό −3 και στα δύο ✓</div></details>`
];
const html=css+'<div class="hs">'+cards.map((c,i)=>`<div class="hc" id="hs${i+1}">${c}</div>`).join('\n')+'</div>';
fs.writeFileSync('c/m1_hs_guide.js','/* Οδηγός με εικόνες: Hicks & Slutsky (ασκ. 10 & 11). Built by tools/build_hs_guide.js */\nwindow.M1_HS='+JSON.stringify(html).replace(/</g,'\\u003c')+';\n');
console.log('ok',html.length);
