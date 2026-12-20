/* Λυμένες ασκήσεις από το φροντιστήριο (εβδομάδα πριν τις 20/12/2026): αντισταθμιστική & ισοδύναμη μεταβολή εισοδήματος, ελαστικότητα Ed=0. */
(function(){
if(typeof document!=='undefined'&&!document.getElementById('tut-css')){const s=document.createElement('style');s.id='tut-css';
s.textContent='.fr{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 3px;line-height:1.25}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 3px}.fr>span:last-child{padding:0 3px}'+
'.st{margin:12px 0 4px;font-weight:800;color:#FF7A1A}.eq{font-family:Cambria,"Times New Roman",serif;font-size:1.12em;margin:6px 0 6px 10px}.box{display:inline-block;border:2px solid #3DDC84;border-radius:10px;padding:4px 10px;color:#3DDC84;font-weight:800}'+
'.why{border-left:4px solid #5AB0FF;padding:6px 10px;background:#5AB0FF12;border-radius:0 10px 10px 0;margin:8px 0;font-size:.95em}';
(document.head||document.documentElement).appendChild(s);}
const F=(a,b)=>'<span class="fr"><span>'+a+'</span><span>'+b+'</span></span>';
const R=a=>'√<span style="border-top:1.5px solid currentColor">'+a+'</span>';
const H=(a)=>'<span style="font-size:1.6em;vertical-align:middle">(</span>'+a+'<span style="font-size:1.6em;vertical-align:middle">)</span>';
const P=(a)=>H(a)+'<sup>0,5</sup>';
window.TUTOR=[
{id:'t1',t:'Φροντιστήριο · CV & EV (γενική λύση)',s:'U = X<sup>0,5</sup>Y<sup>0,5</sup>, τιμές P<sub>X</sub>, P<sub>Y</sub> → P\'<sub>X</sub>, P\'<sub>Y</sub>',
q:'Έστω η συνάρτηση χρησιμότητας <b>U(X, Y) = X<sup>0,5</sup>Y<sup>0,5</sup></b>. Το αρχικό εισόδημα είναι <b>M</b> και οι αρχικές τιμές των X και Y είναι <b>P<sub>X</sub></b> και <b>P<sub>Y</sub></b>. Να βρεθεί η <b>αντισταθμιστική</b> και η <b>ισοδύναμη</b> μεταβολή εισοδήματος όταν το νέο ζεύγος τιμών είναι <b>P\'<sub>X</sub></b> και <b>P\'<sub>Y</sub></b>.',
sol:'<div class="st">Βήμα 1 · Συνθήκη ισορροπίας: MRS = λόγος τιμών</div>'+
'<div class="eq">MU<sub>X</sub> = 0,5 X<sup>−0,5</sup>Y<sup>0,5</sup> &nbsp;&nbsp; MU<sub>Y</sub> = 0,5 X<sup>0,5</sup>Y<sup>−0,5</sup></div>'+
'<div class="eq">'+F('MU<sub>X</sub>','MU<sub>Y</sub>')+' = X<sup>−1</sup>Y<sup>1</sup> = '+F('Y','X')+' = '+F('P<sub>X</sub>','P<sub>Y</sub>')+' &nbsp;⇒&nbsp; Y = '+F('P<sub>X</sub>','P<sub>Y</sub>')+'X &nbsp;και&nbsp; X = '+F('P<sub>Y</sub>','P<sub>X</sub>')+'Y</div>'+
'<div class="st">Βήμα 2 · Βάζω στον προϋπολογισμό M = P<sub>X</sub>X + P<sub>Y</sub>Y</div>'+
'<div class="eq">M = P<sub>X</sub>·'+F('P<sub>Y</sub>','P<sub>X</sub>')+'Y + P<sub>Y</sub>Y = 2P<sub>Y</sub>Y &nbsp;⇒&nbsp; <span class="box">Y = '+F('M','2P<sub>Y</sub>')+'</span> &nbsp; <span class="box">X = '+F('M','2P<sub>X</sub>')+'</span></div>'+
'<div class="why">Κανόνας Cobb-Douglas με εκθέτες 0,5 και 0,5: ξοδεύει το <b>μισό</b> εισόδημα σε κάθε αγαθό.</div>'+
'<div class="st">Βήμα 3 · Αντισταθμιστική (CV): ΝΕΕΣ τιμές, ΠΑΛΙΑ χρησιμότητα (U\' = U)</div>'+
'<div class="eq">'+P(F('M\'','2P\'<sub>X</sub>'))+' '+P(F('M\'','2P\'<sub>Y</sub>'))+' = '+P(F('M','2P<sub>X</sub>'))+' '+P(F('M','2P<sub>Y</sub>'))+'</div>'+
'<div class="eq">'+F('M\'','2'+R('P\'<sub>X</sub>P\'<sub>Y</sub>'))+' = '+F('M','2'+R('P<sub>X</sub>P<sub>Y</sub>'))+' &nbsp;⇒&nbsp; M\' = M·'+P(F('P\'<sub>X</sub>P\'<sub>Y</sub>','P<sub>X</sub>P<sub>Y</sub>'))+' &nbsp;&nbsp; <span class="box">CV = M\' − M</span></div>'+
'<div class="why">Πόσα λεφτά πρέπει να του <b>δώσουμε</b> με τις νέες τιμές για να είναι τόσο ευχαριστημένος όσο πριν.</div>'+
'<div class="st">Βήμα 4 · Ισοδύναμη (EV): ΠΑΛΙΕΣ τιμές, ΝΕΑ χρησιμότητα</div>'+
'<div class="eq">'+P(F('M\'\'','2P<sub>X</sub>'))+' '+P(F('M\'\'','2P<sub>Y</sub>'))+' = '+P(F('M','2P\'<sub>X</sub>'))+' '+P(F('M','2P\'<sub>Y</sub>'))+'</div>'+
'<div class="eq">M\'\' = M·'+P(F('P<sub>X</sub>P<sub>Y</sub>','P\'<sub>X</sub>P\'<sub>Y</sub>'))+' &nbsp;&nbsp; <span class="box">EV = M − M\'\'</span></div>'+
'<div class="why">Πόσα λεφτά θα έπρεπε να του <b>πάρουμε</b> με τις παλιές τιμές ώστε να χάσει όση χρησιμότητα θα έχανε από την αλλαγή τιμής.</div>'+
'<div class="why">🧠 Μνημονικό: <b>CV</b> = νέες τιμές + παλιά U · <b>EV</b> = παλιές τιμές + νέα U.</div>'},

{id:'t2',t:'Φροντιστήριο · CV & EV με αριθμούς',s:'M = 5.184 €, P<sub>X</sub> = 2, P<sub>Y</sub>: 4,5 → 8',
q:'Έστω η συνάρτηση χρησιμότητας <b>U(X, Y) = X<sup>0,5</sup>Y<sup>0,5</sup></b>. Το αρχικό εισόδημα είναι <b>5.184 €</b> και οι αρχικές τιμές είναι <b>P<sub>X</sub> = 2 €</b> και <b>P<sub>Y</sub> = 4,5 €</b>. Να βρεθεί η αντισταθμιστική και η ισοδύναμη μεταβολή εισοδήματος όταν η τιμή του Y <b>αυξηθεί σε 8 €</b>.',
tip:'Χρησιμοποίησε τη γενική λύση της προηγούμενης άσκησης: X = M/2P<sub>X</sub>, Y = M/2P<sub>Y</sub>.',
sol:'<div class="eq">P\'<sub>X</sub> = P<sub>X</sub> = 2 &nbsp;&nbsp; P\'<sub>Y</sub> = 8</div>'+
'<div class="st">Πριν · X = '+F('5184','2·2')+' = 1296, &nbsp;Y = '+F('5184','2·4,5')+' = 576, &nbsp;U = √(1296·576) = 36·24 = 864</div>'+
'<div class="st">Μετά (χωρίς αποζημίωση) · X = 1296, &nbsp;Y = '+F('5184','2·8')+' = 324, &nbsp;U\' = 36·18 = 648</div>'+
'<div class="st">Αντισταθμιστική (CV): νέες τιμές, παλιά U</div>'+
'<div class="eq">'+P(F('M\'','2·2'))+' '+P(F('M\'','2·8'))+' = '+P(F('5184','2·2'))+' '+P(F('5184','2·4,5'))+'</div>'+
'<div class="eq">'+F(R('M\''),R('4'))+'·'+F(R('M\''),R('16'))+' = '+F(R('5184'),R('4'))+'·'+F(R('5184'),R('9'))+' &nbsp;⇒&nbsp; '+F('M\'','8')+' = '+F('5184','6')+' &nbsp;⇒&nbsp; M\' = 6.912</div>'+
'<div class="eq"><span class="box">CV = 6.912 − 5.184 = 1.728 €</span></div>'+
'<div class="why">Πρέπει να του δώσουμε 1.728 € για να μείνει στο U = 864 με P<sub>Y</sub> = 8.</div>'+
'<div class="st">Ισοδύναμη (EV): παλιές τιμές, νέα U</div>'+
'<div class="eq">'+P(F('M\'\'','2·2'))+' '+P(F('M\'\'','2·4,5'))+' = '+P(F('5184','2·2'))+' '+P(F('5184','2·8'))+'</div>'+
'<div class="eq">'+F('M\'\'','6')+' = '+F('5184','8')+' &nbsp;⇒&nbsp; M\'\' = 3.888 &nbsp;&nbsp; <span class="box">EV = 5.184 − 3.888 = 1.296 €</span></div>'+
'<div class="why">Η αύξηση της τιμής τον πονάει όσο αν του παίρναμε 1.296 € με τις παλιές τιμές. (Σε αύξηση τιμής κανονικού αγαθού: CV &gt; EV, εδώ 1.728 &gt; 1.296.)</div>'+
'<div class="why">✔️ Έλεγχος: M\'/(2√(2·8)) = 6912/8 = 864 = U &nbsp;·&nbsp; M\'\'/(2√(2·4,5)) = 3888/6 = 648 = U\'</div>'},

{id:'t3',t:'Φροντιστήριο · Ελαστικότητα Ed = 0',s:'Τελείως ανελαστική ζήτηση: Q<sub>d</sub> = α (π.χ. Q<sub>d</sub> = 3)',
q:'Πώς είναι η καμπύλη ζήτησης όταν η ελαστικότητα ζήτησης ως προς την τιμή είναι <b>E<sub>d</sub> = 0</b>; Γράψε μια συνάρτηση ζήτησης που την έχει και σχεδίασέ τη. Τι σημαίνει |E<sub>d</sub>| &gt; 1;',
sol:'<div class="st">E<sub>d</sub> = 0 · τελείως ανελαστική ζήτηση</div>'+
'<div class="eq">Q<sub>d</sub> = α (σταθερά), π.χ. <span class="box">Q<sub>d</sub> = 3</span></div>'+
'<div>Όποια τιμή κι αν έχει το αγαθό, αγοράζει πάντα 3 μονάδες. Αφού η Q δεν αλλάζει, ΔQ = 0, άρα E<sub>d</sub> = '+F('ΔQ/Q','ΔP/P')+' = 0. Η ζήτηση είναι <b>κάθετη ευθεία</b> στο Q = 3.</div>'+
'<svg viewBox="0 0 260 200" width="260" style="display:block;margin:10px 0"><line x1="40" y1="180" x2="240" y2="180" stroke="currentColor" stroke-width="2"/><line x1="40" y1="180" x2="40" y2="15" stroke="currentColor" stroke-width="2"/><text x="28" y="22" fill="currentColor" font-size="16">P</text><text x="236" y="198" fill="currentColor" font-size="16">Q</text><line x1="130" y1="30" x2="130" y2="180" stroke="#FF7A1A" stroke-width="3.5"/><text x="125" y="198" fill="currentColor" font-size="15">3</text><text x="138" y="45" fill="#FF7A1A" font-size="16" font-weight="700">D (E<tspan font-size="11" dy="3">d</tspan><tspan dy="-3"> = 0)</tspan></text></svg>'+
'<div class="st">Τι λέει η |E<sub>d</sub>|</div>'+
'<div class="tw"><table><tr><th>|E<sub>d</sub>|</th><th>Ζήτηση</th><th>Σχήμα</th></tr>'+
'<tr><td>0</td><td>τελείως ανελαστική</td><td>κάθετη</td></tr>'+
'<tr><td>&lt; 1</td><td>ανελαστική</td><td>απότομη</td></tr>'+
'<tr><td>= 1</td><td>μοναδιαία</td><td>P·Q = σταθερό (υπερβολή)</td></tr>'+
'<tr><td>&gt; 1</td><td>ελαστική: η Q αλλάζει ποσοστιαία περισσότερο από την P</td><td>επίπεδη</td></tr>'+
'<tr><td>∞</td><td>τελείως ελαστική</td><td>οριζόντια</td></tr></table></div>'}
];
})();
