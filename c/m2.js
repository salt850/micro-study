/* Μικροοικονομική ΙΙ */
(function(){
const G2=[];

G2.push({id:'prod',title:'Συνάρτηση παραγωγής: APL, MPL',sub:'Ιαν. 21 Θ4 (q = kl − αk² − βl²)',w:2,make(){
  const [al,be]=R([[0.8,0.2],[0.9,0.1],[0.2,0.8]]),k=R([10,20]);const ls=k*Math.sqrt(al/be),ap=k-2*k*Math.sqrt(al*be),q=ap*ls,l0=k/(2*be);
  return {st:`q = k·l − ${fmt(al)}k² − ${fmt(be)}l² · k = ${k}`,steps:[
    mc('APL = q/l = ;',`${k} − ${fmt(al*k*k)}/l − ${fmt(be)}l`,[`${k} − ${fmt(2*be)}l`,`${k}l − ${fmt(al*k*k)}`,`${fmt(al*k*k)}/l`],['Διαίρεσε κάθε όρο με l.']),
    num('Σε ποιο l μεγιστοποιείται το APL; (dAPL/dl = 0)',ls,[`dAPL/dl = ${fmt(al*k*k)}/l² − ${fmt(be)} = 0`,`l² = ${fmt(al*k*k)}/${fmt(be)}`],`l = <span class="res">${fmt(ls)}</span>`),
    num('Πόσο είναι το μέγιστο APL;',ap,[`APL = ${k} − ${fmt(al*k*k)}/${fmt(ls)} − ${fmt(be)}·${fmt(ls)}`],`APL<sub>max</sub> = <span class="res">${fmt(ap)}</span>`),
    num('Πόσο παράγεται εκεί (q = APL·l);',q,[`q = ${fmt(ap)}·${fmt(ls)}`],`q = <span class="res">${fmt(q)}</span>`),
    num('MPL = ' + k + ' − ' + fmt(2*be) + 'l. Σε ποιο l είναι MPL = 0;',l0,['Εκεί μεγιστοποιείται η TP.'],`l = <span class="res">${fmt(l0)}</span>`),
    mc('Αποδόσεις κλίμακας (q(tk,tl) = t²q);','Αύξουσες',['Σταθερές','Φθίνουσες','Δεν ορίζονται'],['Ομογενής βαθμού 2 > 1.'])]};}});
G2.push({id:'cost',title:'Κόστη: FC, AVC, ATC, MC, κλείσιμο',sub:'Σημειώσεις 2',w:2,make(){
  const b=R([2,4,6,8]),a=b*b/4+R([2,5,10]),F=R([50,100,200]),Q0=R([2,4,5,10]);const VC=a*Q0-b*Q0*Q0+Q0**3,MC=a-2*b*Q0+3*Q0*Q0,qm=b/2,avm=a-b*qm+qm*qm;
  return {st:`TC = ${F} + ${fmt(a)}Q − ${b}Q² + Q³`,steps:[
    num('Σταθερό κόστος FC;',F,['Ο όρος χωρίς Q.'],`FC = <span class="res">${F}</span>`),
    num(`VC στο Q = ${Q0};`,VC,['VC = TC − FC',`VC = ${fmt(a)}·${Q0} − ${b}·${Q0}² + ${Q0}³`],`VC = <span class="res">${fmt(VC)}</span>`),
    num(`ATC στο Q = ${Q0};`,(F+VC)/Q0,['ATC = TC/Q'],`ATC = ${fmt(F+VC)}/${Q0} = <span class="res">${fmt((F+VC)/Q0)}</span>`),
    num(`MC στο Q = ${Q0}; (MC = dTC/dQ)`,MC,[`MC = ${fmt(a)} − ${2*b}Q + 3Q²`],`MC = <span class="res">${fmt(MC)}</span>`),
    num('Σε ποιο Q ελαχιστοποιείται το AVC;',qm,[`AVC = ${fmt(a)} − ${b}Q + Q²`,`dAVC/dQ = −${b} + 2Q = 0`],`Q = <span class="res">${fmt(qm)}</span>`),
    num('Ελάχιστο AVC (= τιμή κλεισίματος);',avm,[`AVC(${fmt(qm)})`],`min AVC = <span class="res">${fmt(avm)}</span>`),
    mc('Η επιχείρηση κλείνει βραχυχρόνια όταν:','P < min AVC',['P < min ATC','P < MC','P > ATC']),
    mc('Η MC τέμνει AVC και ATC:','Στα ελάχιστά τους',['Στα μέγιστά τους','Ποτέ','Μόνο στο Q = 0'])]};}});
G2.push({id:'pc',title:'Τέλειος ανταγωνισμός: Q*, κέρδος',sub:'Σημειώσεις 4',w:2,make(){
  let c,F,P,Q;for(;;){[c,F]=R([[1,25],[1,100],[1,400],[2,50],[2,200],[0.5,50]]);P=R([10,20,30,40,60,80]);Q=P/(2*c);if(nice(Q))break;}
  const TR=P*Q,TC=F+c*Q*Q,pr=TR-TC,be=2*Math.sqrt(F*c);
  return {st:`Επιχείρηση σε τέλειο ανταγωνισμό · TC = ${F} + ${fmt(c)}Q² · P = ${P}`,steps:[
    num('MR = ;',P,['Λήπτης τιμής: MR = P.'],`MR = <span class="res">${P}</span>`),
    num('Q* (P = MC);',Q,[`MC = ${fmt(2*c)}Q`,`${P} = ${fmt(2*c)}Q`],`Q* = <span class="res">${fmt(Q)}</span>`),
    num('Κέρδος π = TR − TC;',pr,[`TR = ${P}·${fmt(Q)} = ${fmt(TR)}`,`TC = ${F} + ${fmt(c)}·${fmt(Q)}² = ${fmt(TC)}`],`π = <span class="res">${fmt(pr)}</span>`),
    mc('Η επιχείρηση έχει:',pr>0?'Κέρδος':pr<0?'Ζημία':'Νεκρό σημείο',[],[],null,['Κέρδος','Ζημία','Νεκρό σημείο']),
    num('Τιμή νεκρού σημείου (= min ATC);',be,['ATC = '+F+'/Q + '+fmt(c)+'Q, ελάχιστο όταν ATC = MC.',`Q = √(${F}/${fmt(c)})`],`P = <span class="res">${fmt(be)}</span>`),
    mc('Μακροχρόνια στον τέλειο ανταγωνισμό:','Μηδενικό οικονομικό κέρδος (P = min ATC)',['Πάντα κέρδος','Πάντα ζημία','P > ATC'])]};}});
G2.push({id:'mono',title:'Μονοπώλιο: MR = MC, τιμή, Lerner',sub:'Σημειώσεις 5',w:2,make(){
  let a,b,c,Q;for(;;){a=R([60,100,120,200]);b=R([0.5,1,2,4]);c=R([10,20,40]);Q=(a-c)/(2*b);if(Q>0&&Number.isInteger(Q))break;}
  const F=R([0,100,200]),P=a-b*Q,pr=(P-c)*Q-F,e=-(1/b)*(P/Q),Le=(P-c)/P;
  return {st:`Μονοπώλιο · P = ${a} − ${fmt(b)}Q · TC = ${F?F+' + ':''}${c}Q`,steps:[
    mc('MR = ;',`${a} − ${fmt(2*b)}Q`,[`${a} − ${fmt(b)}Q`,`${a}`,`${2*a} − ${fmt(b)}Q`],['Γραμμική ζήτηση: MR έχει διπλάσια κλίση.']),
    num('Q* (MR = MC);',Q,[`MC = ${c}`,`${a} − ${fmt(2*b)}Q = ${c}`],`Q* = <span class="res">${Q}</span>`),
    num('P* (από τη ζήτηση!);',P,[`P = ${a} − ${fmt(b)}·${Q}`],`P* = <span class="res">${fmt(P)}</span>`),
    num('Κέρδος;',pr,[`π = (P − MC)·Q − FC`],`π = <span class="res">${fmt(pr)}</span>`),
    num('Ελαστικότητα στο άριστο e = (dQ/dP)·(P/Q);',e,[`Q = (${a} − P)/${fmt(b)} → dQ/dP = −1/${fmt(b)}`],`e = <span class="res">${fmt(e)}</span>`),
    num('Δείκτης Lerner (P − MC)/P;',Le,[`(${fmt(P)} − ${c})/${fmt(P)}`],`L = <span class="res">${fmt(Le)}</span>`),
    mc('Ισχύει:','Lerner = 1/|e|',['Lerner = |e|','Lerner = MC/P','Lerner = 0'])]};}});
G2.push({id:'disc',title:'Διάκριση τιμών σε 2 αγορές',sub:'Απαλλακτική Α & Β Θ2',w:3,make(){
  let c,b1,b2,q1,q2;for(;;){c=R([1,2,10]);b1=R([0.5,1,2]);b2=R([0.5,1,2]);q1=R([1,2,3,4,5,6]);q2=R([1,2,3,4,5,6]);if(!near(c+b1*q1,c+b2*q2))break;}
  const a1=c+2*b1*q1,a2=c+2*b2*q2,p1=a1-b1*q1,p2=a2-b2*q2,e1=-(1/b1)*(p1/q1),e2=-(1/b2)*(p2/q2),F=R([0,5,10]),pr=(p1-c)*q1+(p2-c)*q2-F;
  return {st:`Αγορά 1: P<sub>1</sub> = ${fmt(a1)} − ${fmt(b1)}Q<sub>1</sub> · Αγορά 2: P<sub>2</sub> = ${fmt(a2)} − ${fmt(b2)}Q<sub>2</sub> · TC = ${F?F+' + ':''}${c}(Q<sub>1</sub>+Q<sub>2</sub>)`,steps:[
    mc('Συνθήκη:','MR<sub>1</sub> = MR<sub>2</sub> = MC',['P<sub>1</sub> = P<sub>2</sub>','MR<sub>1</sub> + MR<sub>2</sub> = MC','P = MC']),
    num('Q<sub>1</sub>;',q1,[`MR<sub>1</sub> = ${fmt(a1)} − ${fmt(2*b1)}Q<sub>1</sub> = ${c}`],`Q<sub>1</sub> = <span class="res">${q1}</span>`),
    num('P<sub>1</sub>;',p1,[`P<sub>1</sub> = ${fmt(a1)} − ${fmt(b1)}·${q1}`],`P<sub>1</sub> = <span class="res">${fmt(p1)}</span>`),
    num('Q<sub>2</sub>;',q2,[`MR<sub>2</sub> = ${fmt(a2)} − ${fmt(2*b2)}Q<sub>2</sub> = ${c}`],`Q<sub>2</sub> = <span class="res">${q2}</span>`),
    num('P<sub>2</sub>;',p2,[`P<sub>2</sub> = ${fmt(a2)} − ${fmt(b2)}·${q2}`],`P<sub>2</sub> = <span class="res">${fmt(p2)}</span>`),
    num('Ελαστικότητα αγοράς 1;',e1,[`e = −(1/${fmt(b1)})·(P<sub>1</sub>/Q<sub>1</sub>)`],`e<sub>1</sub> = <span class="res">${fmt(e1)}</span>`),
    num('Ελαστικότητα αγοράς 2;',e2,[`e = −(1/${fmt(b2)})·(P<sub>2</sub>/Q<sub>2</sub>)`],`e<sub>2</sub> = <span class="res">${fmt(e2)}</span>`),
    mc('Η μεγαλύτερη τιμή χρεώνεται:','Στην αγορά με τη λιγότερο ελαστική ζήτηση',['Στην πιο ελαστική','Ίδια τιμή','Στη μεγαλύτερη αγορά']),
    num('Συνολικό κέρδος;',pr,['π = P1Q1 + P2Q2 − TC'],`π = <span class="res">${fmt(pr)}</span>`)]};}});
function game(){let A,Bm;for(let t=0;t<500;t++){A=[[0,0],[0,0]].map(r=>r.map(()=>Math.floor(Math.random()*10)));Bm=[[0,0],[0,0]].map(r=>r.map(()=>Math.floor(Math.random()*10)));
  if(A[0][0]===A[1][0]||A[0][1]===A[1][1]||Bm[0][0]===Bm[0][1]||Bm[1][0]===Bm[1][1])continue;
  const ne=[];for(let r=0;r<2;r++)for(let c=0;c<2;c++)if(A[r][c]>A[1-r][c]&&Bm[r][c]>Bm[r][1-c])ne.push([r,c]);if(ne.length>=1)return {A,B:Bm,ne};}
  return game();}
G2.push({id:'game',title:'Παίγνια: κυρίαρχη, Nash, διαδοχικό',sub:'Παίγνιο χάλυβα (Σεπ. 2023)',w:2,make(){
  const g=game(),rn=['Πάνω','Κάτω'],cn=['Αριστερά','Δεξιά'],cell=(r,c)=>rn[r]+'–'+cn[c];const A=g.A,B=g.B;
  const d1=A[0][0]>A[1][0]&&A[0][1]>A[1][1]?'Πάνω':A[1][0]>A[0][0]&&A[1][1]>A[0][1]?'Κάτω':'Καμία';
  const d2=B[0][0]>B[0][1]&&B[1][0]>B[1][1]?'Αριστερά':B[0][1]>B[0][0]&&B[1][1]>B[1][0]?'Δεξιά':'Καμία';
  const cells=[[0,0],[0,1],[1,0],[1,1]];let neC,neO;
  if(g.ne.length===1){neC=cell(...g.ne[0]);neO=cells.map(x=>cell(...x));}else{neC='Δύο: '+cell(...g.ne[0])+' και '+cell(...g.ne[1]);neO=[neC].concat(cells.filter(x=>!g.ne.some(n=>n[0]===x[0]&&n[1]===x[1])).map(x=>cell(...x))).concat([cell(...g.ne[0])]);}
  const br=r=>B[r][0]>B[r][1]?0:1;const r1=A[0][br(0)]>A[1][br(1)]?0:1;const seq=cell(r1,br(r1));
  const tb=`<div class="tw"><table><tr><th>Π1 \\ Π2</th><th>Αριστερά</th><th>Δεξιά</th></tr><tr><th>Πάνω</th><td>(${A[0][0]}, ${B[0][0]})</td><td>(${A[0][1]}, ${B[0][1]})</td></tr><tr><th>Κάτω</th><td>(${A[1][0]}, ${B[1][0]})</td><td>(${A[1][1]}, ${B[1][1]})</td></tr></table></div><p class="small muted">(απολαβή Π1, απολαβή Π2)</p>`;
  return {st:'Πίνακας απολαβών:'+tb,steps:[
    mc('Κυρίαρχη στρατηγική του Παίκτη 1;',d1,[],['Σύγκρινε τον 1ο αριθμό σε κάθε στήλη: Πάνω vs Κάτω.'],null,['Πάνω','Κάτω','Καμία']),
    mc('Κυρίαρχη στρατηγική του Παίκτη 2;',d2,[],['Σύγκρινε τον 2ο αριθμό σε κάθε γραμμή: Αριστερά vs Δεξιά.'],null,['Αριστερά','Δεξιά','Καμία']),
    mc('Ισορροπία/ες Nash σε καθαρές στρατηγικές;',neC,[],['Κελί όπου κανείς δεν θέλει να αλλάξει μόνος του.'],null,neO),
    mc('Αν ο Παίκτης 1 κινείται πρώτος (οπισθογενής επαγωγή), αποτέλεσμα;',seq,[],['Βρες τι απαντά ο Π2 σε Πάνω και σε Κάτω, μετά διαλέγει ο Π1.'],null,cells.map(x=>cell(...x)))]};}});
G2.push({id:'mixed',title:'Μεικτές στρατηγικές (Μάχη των Φύλων)',sub:'Απαλλακτική Α Θ3',w:1,make(){
  const K=R([2,3,4,5,9]);const p=K/(1+K),q=1/(1+K);
  return {st:`Μάχη των Φύλων (Γυναίκα, Άνδρας): (Μπ, Μπ) = (${K}, 1) · (Μπ, Πυγ) = (0, 0) · (Πυγ, Μπ) = (0, 0) · (Πυγ, Πυγ) = (1, ${K})`,steps:[
    mc('Ισορροπίες σε καθαρές στρατηγικές;','Δύο: (Μπ, Μπ) και (Πυγ, Πυγ)',['Καμία','Μόνο (Μπ, Μπ)','(Μπ, Πυγ) και (Πυγ, Μπ)']),
    num('p = πιθανότητα η Γυναίκα να διαλέξει Μπαλέτο (κάνει τον Άνδρα αδιάφορο);',p,['p·1 = (1 − p)·'+K],`p = ${K}/(1+${K}) = <span class="res">${fmt(p)}</span>`),
    num('q = πιθανότητα ο Άνδρας να διαλέξει Μπαλέτο;',q,['q·'+K+' = (1 − q)·1'],`q = 1/(1+${K}) = <span class="res">${fmt(q)}</span>`),
    mc('Όσο μεγαλώνει το K:','Ο καθένας παίζει όλο και πιο συχνά τη δική του προτίμηση',['Συντονίζονται πιο συχνά','p και q μένουν 1/2','Η ισορροπία εξαφανίζεται'])]};}});
G2.push({id:'oligo',title:'Ολιγοπώλιο: Cournot, Stackelberg, καρτέλ, Bertrand',sub:'Σεπ. 2023 Θ1 (σημ. 7, όχι ακόμα στο eClass)',w:1,make(){
  const m=R(['Cournot','Stackelberg','Καρτέλ','Bertrand']),diff=R([60,120,240]),b=R([1,2]),c=R([10,20,30]),a=c+diff;let steps=[];
  if(m==='Cournot'){const qi=diff/(3*b),P=a-b*2*qi;steps=[num('Ποσότητα κάθε επιχείρησης q<sub>i</sub> = (a − c)/3b;',qi,[`(${a} − ${c})/(3·${b})`],`q<sub>i</sub> = <span class="res">${fmt(qi)}</span>`),num('Τιμή P;',P,[`P = ${a} − ${b}·(2·${fmt(qi)})`],`P = <span class="res">${fmt(P)}</span>`)];}
  if(m==='Stackelberg'){const qL=diff/(2*b),qF=diff/(4*b),P=a-b*(qL+qF);steps=[num('Ηγέτης q<sub>H</sub> = (a − c)/2b;',qL,[],`q<sub>H</sub> = <span class="res">${fmt(qL)}</span>`),num('Ακόλουθος q<sub>A</sub> = (a − c)/4b;',qF,[],`q<sub>A</sub> = <span class="res">${fmt(qF)}</span>`),num('Τιμή P;',P,[`P = ${a} − ${b}·(${fmt(qL)} + ${fmt(qF)})`],`P = <span class="res">${fmt(P)}</span>`)];}
  if(m==='Καρτέλ'){const Q=diff/(2*b),P=a-b*Q;steps=[num('Συνολική ποσότητα Q = (a − c)/2b (σαν μονοπώλιο);',Q,[],`Q = <span class="res">${fmt(Q)}</span>`),num('Τιμή P;',P,[],`P = <span class="res">${fmt(P)}</span>`)];}
  if(m==='Bertrand'){steps=[num('Τιμή P (ομοιογενές προϊόν);',c,['Οι τιμές πέφτουν μέχρι το MC.'],`P = MC = <span class="res">${c}</span>`),num('Συνολική ποσότητα Q;',diff/b,[`${c} = ${a} − ${b}Q`],`Q = <span class="res">${fmt(diff/b)}</span>`)];}
  steps.push(mc('Κατάταξη συνολικών ποσοτήτων:','Καρτέλ < Cournot < Stackelberg < Bertrand',['Bertrand < Cournot < Καρτέλ','Cournot < Καρτέλ < Bertrand','Όλες ίσες']));
  return {st:`Δυοπώλιο · P = ${a} − ${b}Q · MC = ${c} · Μοντέλο: <b>${m}</b>`,steps};}});
const Q2=[['APL μέγιστο όταν:','MPL = APL',['MPL = 0','TP μέγιστο','MPL μέγιστο']],['TP μέγιστο όταν:','MPL = 0',['MPL = APL','APL = 0','MPL μέγιστο']],['Νόμος φθίνουσας απόδοσης:','Βραχυχρόνια, λόγω σταθερού συντελεστή',['Μόνο μακροχρόνια','Πάντα από την αρχή','Λόγω τιμών']],['Στάδιο ΙΙ παραγωγής:','Από max APL μέχρι MPL = 0',['Από 0 μέχρι max APL','Μετά το MPL = 0','Όλο το εύρος']],['TC =','FC + VC',['FC − VC','AVC + MC','VC/Q']],['AFC καθώς αυξάνεται το Q:','Μειώνεται συνεχώς',['Αυξάνεται','Σταθερό','Σχήμα U']],['Σημείο κλεισίματος:','P = min AVC',['P = min ATC','P = MC max','P = 0']],['Νεκρό σημείο:','P = min ATC',['P = min AVC','P = AFC','MR = 0']],['Καμπύλη προσφοράς τέλειου ανταγωνισμού:','Η MC πάνω από το min AVC',['Η ATC','Η AVC','Η ζήτηση']],['Αποδόσεις κλίμακας K<sup>a</sup>L<sup>b</sup>:','a+b>1 αύξουσες, =1 σταθερές, <1 φθίνουσες',['Πάντα σταθερές','Εξαρτώνται από τις τιμές','a > b αύξουσες']],['Ελαχιστοποίηση κόστους:','MPL/w = MPK/r',['MPL = MPK','w = r','MPL·w = MPK·r']],['Ο μονοπωλητής βρίσκει την τιμή από:','Την καμπύλη ζήτησης στο Q*',['Την MR','Την MC','Την ATC']],['Καμπύλη προσφοράς μονοπωλίου:','Δεν υπάρχει',['Η MC','Η MR','Η ATC']],['Δείκτης Lerner:','(P − MC)/P = 1/|e|',['P/MC','MC/P','|e|']],['Κυρίαρχη στρατηγική:','Η καλύτερη ό,τι κι αν κάνει ο αντίπαλος',['Η πιο κερδοφόρα μία φορά','Η ισορροπία Nash πάντα','Η πρώτη κίνηση']],['Ισορροπία Nash:','Κανείς δεν θέλει να αλλάξει μόνος του',['Και οι δύο κερδίζουν το μέγιστο','Υπάρχει πάντα μία','Συνεργασία']],['Δίλημμα κρατουμένου:','Η ισορροπία είναι χειρότερη για όλους από τη συνεργασία',['Δεν έχει ισορροπία','Συνεργάζονται πάντα','Έχει μεικτή μόνο']],['Bertrand (ομοιογενές):','P = MC',['P = μονοπωλιακή','P > ATC','Q = 0']],['Κυρτωμένη ζήτηση (Sweezy):','Ακαμψία τιμών',['Πόλεμος τιμών','Καρτέλ','Τέλειος ανταγωνισμός']],['Οικονομίες κλίμακας:','Το LRAC μειώνεται όσο αυξάνεται η παραγωγή',['Το LRAC αυξάνεται','Το MC σταθερό','Βραχυχρόνιο φαινόμενο']],['Κλίση ισοδαπάνης:','−w/r',['−r/w','−MPL/MPK πάντα','w·r']],['Μονοπωλητής λειτουργεί:','Στην ελαστική περιοχή της ζήτησης',['Στην ανελαστική','Όπου e = 0','Παντού']]];
G2.push({id:'quiz2',title:'Γρήγορο κουίζ θεωρίας',sub:'Παραγωγή, κόστος, αγορές, παίγνια',w:1,make:()=>quiz(Q2)});

const TH=[
{t:'Τι πέφτει στις 16/12',s:'Ύλη, μορφή εξέτασης',h:`<div class="card given"><b>Απαλλακτική Μικρο ΙΙ · Τετ 16/12 · 13:30–15:00 (Κ–Ω)</b><p>1,5 ώρα. Ύλη: Sloman κεφ. 6, 7 και μόνο 8.2 + σημειώσεις eClass 1, 2, 3, 4, 5 και 7.</p></div>
<div class="trap"><b>Η σημείωση 7 δεν έχει ανέβει ακόμα στο eClass</b> (πιθανότατα ολιγοπώλιο/παίγνια, όπως στο Sloman 8.2).</div>
<div class="card"><h3>Θέματα στα παλιά γραπτά</h3><p>TP/MPL/APL (διάγραμμα), διάκριση τιμών σε 2 αγορές (και στα δύο γραπτά), μορφές ολιγοπωλίου, παίγνια (Μάχη των Φύλων με μεικτές, παίγνιο χάλυβα με διαδοχικές κινήσεις).</p></div>`},
{t:'Συνάρτηση παραγωγής',s:'Σημειώσεις 1 · Ιαν. 21 Θ4',h:`<div class="key"><b>APL = TP/L · MPL = dTP/dL</b></div>
<div class="card"><p>Βραχυχρόνια: ένας συντελεστής σταθερός → <b>νόμος φθίνουσας απόδοσης</b>. MPL max στο σημείο καμπής της TP. <b>APL max όταν MPL = APL.</b> <b>TP max όταν MPL = 0.</b></p><p><b>Στάδια:</b> Ι (0 → max APL) · ΙΙ (max APL → MPL = 0, ορθολογική περιοχή) · ΙΙΙ (MPL < 0).</p><p>"A με A": max AP ↔ min AVC · "M με M": max MP ↔ min MC.</p></div>
<div class="card given"><b>q = kl − 0,8k² − 0,2l², k = 10</b></div>
<div class="card step"><div class="f"><div>q = 10l − 80 − 0,2l² · APL = 10 − 80/l − 0,2l</div><div>dAPL/dl = 80/l² − 0,2 = 0 → <span class="res">l = 20</span>, APmax = <span class="res">2</span>, q = 40</div><div>MPL = 10 − 0,4l = 0 → <span class="res">l = 25</span> (TP max) · στο l = 20: MPL = 2 = APL ✓</div><div>k = 20 → l = 40, APmax = 4 · q(tk,tl) = t²q → <span class="res">αύξουσες αποδόσεις</span></div></div></div>
<div class="ok"><b>Cobb-Douglas q = A·K<sup>a</sup>L<sup>b</sup>:</b> a+b > 1 αύξουσες · = 1 σταθερές · < 1 φθίνουσες. MPL = b·A·K<sup>a</sup>L<sup>b−1</sup> (φθίνον αν b < 1).</div>`},
{t:'Κόστος βραχυχρόνια',s:'Σημειώσεις 2',h:`<div class="card"><div class="tw"><table><tr><th>Κόστος</th><th>Τύπος</th></tr><tr><td>Συνολικό</td><td>TC = FC + VC</td></tr><tr><td>Μέσο σταθερό</td><td>AFC = FC/Q (πέφτει συνεχώς)</td></tr><tr><td>Μέσο μεταβλητό</td><td>AVC = VC/Q</td></tr><tr><td>Μέσο συνολικό</td><td>ATC = TC/Q = AFC + AVC</td></tr><tr><td>Οριακό</td><td>MC = ΔTC/ΔQ = dTC/dQ</td></tr></table></div></div>
<div class="key"><b>Η MC τέμνει AVC και ATC στα ελάχιστά τους.</b> MC ανεβαίνει λόγω φθίνουσας απόδοσης.</div>
<div class="card step"><span class="lbl">Παράδειγμα: TC = 50 + 20Q − 6Q² + Q³</span><div class="f"><div>FC = 50 · VC = 20Q − 6Q² + Q³ · AVC = 20 − 6Q + Q²</div><div>MC = 20 − 12Q + 3Q²</div><div>min AVC: −6 + 2Q = 0 → <span class="res">Q = 3</span>, AVC = <span class="res">11</span> = τιμή κλεισίματος</div></div></div>`},
{t:'Μακροχρόνια: κλίμακα, ισοπαραγωγή',s:'Σημειώσεις 3',h:`<div class="card"><p>Μακροχρόνια όλοι οι συντελεστές μεταβλητοί. <b>Αποδόσεις κλίμακας:</b> αύξουσες / σταθερές / φθίνουσες.</p><p><b>Οικονομίες κλίμακας</b> (LRAC ↓): εξειδίκευση, αδιαιρετότητα, αρχή του κιβωτίου. <b>Αντιοικονομίες:</b> διαχειριστική πολυπλοκότητα, αποξένωση, εργασιακά προβλήματα.</p></div>
<div class="key"><b>Ελάχιστο κόστος: MPL/w = MPK/r</b> (αρχή οριακής ισότητας) · Ισοπαραγωγή: κλίση = −MRTS = −MPL/MPK · Ισοδαπάνη: κλίση = −w/r · Επαφή: MPL/MPK = w/r</div>
<div class="card step"><span class="lbl">Παράδειγμα: q = √(KL), w = 4, r = 1, q = 20</span><div class="f"><div>MPL/MPK = K/L = w/r = 4 → <span class="res">K = 4L</span></div><div>20 = √(4L²) = 2L → <span class="res">L = 10, K = 40</span> · TC = 4·10 + 1·40 = <span class="res">80</span></div></div></div>
<div class="card"><p>Γραμμή επέκτασης → μακροχρόνιο κόστος. LRAC = περιβάλλουσα των SRAC.</p></div>`},
{t:'Τέλειος ανταγωνισμός',s:'Σημειώσεις 4',h:`<div class="card"><p><b>Χαρακτηριστικά:</b> πολλοί αγοραστές/πωλητές (λήπτες τιμής), τυποποιημένο προϊόν, ελεύθερη είσοδος/έξοδος.</p></div>
<div class="key"><b>MR = P · Κέρδος max: P = MC</b> · π = TR − TC</div>
<div class="card"><div class="tw"><table><tr><th>Περίπτωση</th><th>Τι κάνει</th></tr><tr><td>P > ATC</td><td>Κέρδος</td></tr><tr><td>P = min ATC</td><td>Νεκρό σημείο</td></tr><tr><td>min AVC < P < ATC</td><td>Ζημία, αλλά συνεχίζει βραχυχρόνια</td></tr><tr><td>P < min AVC</td><td>Κλείνει</td></tr></table></div><p><b>Καμπύλη προσφοράς</b> = MC πάνω από το min AVC. <b>Μακροχρόνια:</b> P = min ATC, μηδενικό οικονομικό κέρδος.</p></div>
<div class="card step"><span class="lbl">TC = 100 + Q², P = 40</span><div class="f"><div>MC = 2Q = 40 → <span class="res">Q = 20</span> · π = 800 − 500 = <span class="res">300</span></div><div>min ATC: Q = √100 = 10 → ATC = <span class="res">20</span> (νεκρό σημείο)</div></div></div>`},
{t:'Μονοπώλιο & διάκριση τιμών',s:'Σημειώσεις 5 · Απαλλακτική Θ2',h:`<div class="card"><p>Μόνος παραγωγός, χωρίς στενά υποκατάστατα, εμπόδια εισόδου, δύναμη αγοράς. MR κάτω από τη ζήτηση (αποτέλεσμα ποσότητας vs τιμής). <b>Δεν έχει καμπύλη προσφοράς.</b> Φυσικό μονοπώλιο → ρύθμιση τιμής.</p></div>
<div class="key"><b>1) Q από MR = MC · 2) P από τη ζήτηση</b> · P = a − bQ → MR = a − 2bQ · Lerner (P − MC)/P = 1/|e|</div>
<div class="card step"><span class="lbl">P = 100 − 2Q, MC = 20</span><div class="f"><div>100 − 4Q = 20 → <span class="res">Q = 20</span> · P = 100 − 40 = <span class="res">60</span></div><div>e = −(1/2)·(60/20) = −1,5 · Lerner = 40/60 = 2/3 = 1/1,5 ✓</div></div></div>
<div class="card step"><span class="lbl">Διάκριση: P1 = 3 − 0,5Q1 · P2 = 2 − 0,5Q2 · MC = 1</span><div class="f"><div>MR1 = MR2 = MC</div><div>3 − Q1 = 1 → <span class="res">Q1 = 2, P1 = 2</span> · 2 − Q2 = 1 → <span class="res">Q2 = 1, P2 = 1,5</span></div><div>e1 = −2, e2 = −3 → ψηλότερη τιμή στη <b>λιγότερο ελαστική</b> αγορά 1</div><div>π = 4 + 1,5 − 2/3 − 3 ≈ 1,83 · 2ης τάξης: −1 < 0, Hessian = 1 > 0 → μέγιστο</div></div></div>`},
{t:'Ολιγοπώλιο',s:'Σημ. 7 / Sloman 8.2 · Σεπ. 2023 Θ1',h:`<div class="card"><p>Λίγες επιχειρήσεις, αλληλεξάρτηση, εμπόδια εισόδου. Δυοπώλιο με P = a − bQ, MC = c:</p><div class="tw"><table><tr><th>Μοντέλο</th><th>Ποσότητα</th><th>Τιμή</th></tr><tr><td>Cournot (ταυτόχρονες ποσότητες)</td><td>qi = (a−c)/3b</td><td>(a+2c)/3</td></tr><tr><td>Stackelberg (ηγέτης πρώτος)</td><td>qH = (a−c)/2b, qA = (a−c)/4b</td><td>(a+3c)/4</td></tr><tr><td>Bertrand (τιμές, ομοιογενές)</td><td>Q = (a−c)/b</td><td>P = c</td></tr><tr><td>Καρτέλ (σαν μονοπώλιο)</td><td>Q = (a−c)/2b</td><td>(a+c)/2</td></tr></table></div><p><b>Κυρτωμένη ζήτηση (Sweezy):</b> ακολουθούν μειώσεις όχι αυξήσεις → ακαμψία τιμών. <b>Ηγεσία τιμής:</b> η κυρίαρχη θέτει τιμή.</p></div>
<div class="key">Ποσότητες: Καρτέλ < Cournot < Stackelberg < Bertrand · Τιμές: ανάποδα</div>`},
{t:'Θεωρία παιγνίων',s:'Παίγνιο χάλυβα, Μάχη των Φύλων',h:`<div class="card"><p><b>Κυρίαρχη:</b> η καλύτερη ό,τι κι αν κάνει ο άλλος. <b>Nash:</b> κανείς δεν θέλει να αλλάξει μόνος του. <b>Δίλημμα κρατουμένου:</b> η ισορροπία είναι χειρότερη για όλους. <b>Διαδοχικό:</b> οπισθογενής επαγωγή (από το τέλος).</p></div>
<div class="card step"><span class="lbl">Χάλυβας (Επιχ. 1, Επιχ. 2)</span><div class="tw"><table><tr><th></th><th>Επ</th><th>Παθ</th></tr><tr><th>Επ</th><td>(12,5, 4,5)</td><td>(16,5, 5)</td></tr><tr><th>Παθ</th><td>(15, 6,5)</td><td>(18, 6)</td></tr></table></div><div class="f"><div>Επιχ. 1: 15 > 12,5 και 18 > 16,5 → <span class="res">κυρίαρχη Παθητικά</span></div><div>Επιχ. 2: καμία κυρίαρχη → απαντά Επιθετικά → <span class="res">Nash (Παθ, Επ) = (15, 6,5)</span></div><div>1 πρώτη: Επ → 2 Παθ (16,5) vs Παθ → 2 Επ (15) → <span class="res">(Επ, Παθ) = (16,5, 5)</span> πλεονέκτημα πρώτης κίνησης</div></div></div>
<div class="card step"><span class="lbl">Μάχη των Φύλων με K</span><div class="f"><div>Καθαρές: (Μπ, Μπ) και (Πυγ, Πυγ)</div><div>Άνδρας αδιάφορος: p·1 = (1−p)K → <span class="res">p = K/(1+K)</span></div><div>Γυναίκα αδιάφορη: qK = 1 − q → <span class="res">q = 1/(1+K)</span></div></div></div>`}
];
const CARDS=[['APL','TP/L'],['MPL','dTP/dL'],['APL max','MPL = APL'],['TP max','MPL = 0'],['TC','FC + VC'],['ATC','TC/Q = AFC + AVC'],['MC','dTC/dQ'],['MC τέμνει','AVC και ATC στα ελάχιστα'],['Κλείσιμο','P < min AVC'],['Νεκρό σημείο','P = min ATC'],['Τέλειος ανταγωνισμός','P = MR = MC'],['Προσφορά επιχείρησης','MC πάνω από min AVC'],['Μακροχρόνια ΤΑ','P = min ATC, π = 0'],['Μονοπώλιο','MR = MC, τιμή από ζήτηση'],['P = a − bQ → MR','a − 2bQ'],['Lerner','(P − MC)/P = 1/|e|'],['Διάκριση τιμών','MR1 = MR2 = MC'],['Ελάχιστο κόστος','MPL/w = MPK/r'],['Ισοδαπάνη κλίση','−w/r'],['Αποδόσεις K<sup>a</sup>L<sup>b</sup>','a+b >1 αύξ., =1 σταθ., <1 φθίν.'],['Cournot qi','(a − c)/3b'],['Stackelberg','qH = (a−c)/2b, qA = (a−c)/4b'],['Καρτέλ Q','(a − c)/2b'],['Bertrand','P = MC'],['Nash','Κανείς δεν αλλάζει μόνος του'],['Μάχη Φύλων','p = K/(1+K), q = 1/(1+K)']];
const PAST=window.PAST_M2||[];
addCourse({id:"m2",name:"Μικροοικονομική ΙΙ",exam:"Απαλλακτική Τετ 16/12",prio:2,gens:G2,theory:TH,cards:CARDS,past:PAST});
})();
