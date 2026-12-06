/* Γλώσσα εφαρμογής ΕΛ/EN: μεταφράζει τα κουμπιά/μενού. Το περιεχόμενο των μαθημάτων μένει στα ελληνικά. */
(function(){
const LK='microApp.lang';let lang='el';try{lang=localStorage.getItem(LK)||'el';}catch(e){}
const bar=document.querySelector('.bar-top');
if(bar){const b=document.createElement('button');b.id='lang';b.className='btn';b.style.cssText='margin-left:auto;padding:6px 10px;font-size:13px';b.textContent=lang==='en'?'🌐 ΕΛ':'🌐 EN';b.setAttribute('aria-label',lang==='en'?'Ελληνικά':'English');
  b.onclick=()=>{try{localStorage.setItem(LK,lang==='en'?'el':'en');}catch(e){}location.reload();};bar.appendChild(b);}
if(lang!=='en')return;
document.documentElement.lang='en';
const X={
'‹ Μαθήματα':'‹ Courses','‹ Θεωρία':'‹ Theory','‹ Ασκήσεις':'‹ Exercises','‹ Παλιά θέματα':'‹ Past exams',
'Θεωρία':'Theory','Ασκήσεις':'Exercises','Θέματα':'Past exams','Τύποι':'Formulas','Πρόοδος':'Progress','Παλιά θέματα':'Past exam questions',
'Οι σπουδές μου':'My studies','Χειμερινό 2026-27':'Winter 2026-27',
'Διάβασε':'Read','✓ Διαβάστηκε':'✓ Read','Λύσε':'Solve','Νέο':'New','Σύντομα':'Soon','✅ Ολοκληρώθηκε':'✅ Completed',
'✓ Σωστά':'✓ Correct','½ Μισό':'½ Half','✗ Ξανά':'✗ Again',
'✓ Το διάβασα':'✓ I read it','✓ Διαβάστηκε (πάτα για αναίρεση)':'✓ Read (tap to undo)','Επόμενο θέμα ›':'Next topic ›',
'Έλεγχος':'Check','💡 Υπόδειξη':'💡 Hint','Λύση βήματος':'Step solution','Παράλειψη':'Skip',
'Νέα άσκηση (ίδιος τύπος)':'New exercise (same type)','Λίστα ασκήσεων':'Exercise list','Ξανά από την αρχή':'Start again','Πίσω στα θέματα':'Back to past exams',
'Δείξε τη λύση':'Show the solution','Δείξε όλη τη λύση':'Show the full solution','ΛΥΣΗ':'SOLUTION','Πώς πήγε;':'How did it go?',
'✓ Το έλυσα σωστά':'✓ I solved it','✗ Δεν το έλυσα':"✗ I couldn't solve it",
'✍️ Λύσε το βήμα-βήμα':'✍️ Solve it step by step','📝 Η απάντησή μου':'📝 My answer',
'Γράφεις την απάντηση σε κάθε ερώτημα και σου λέει αν είναι σωστή. Έχει υπόδειξη, λύση βήματος και παράλειψη.':'You type the answer to each part and it tells you if it is right. Hints, step solutions and skip included.',
'Γράψε εδώ τη λύση σου (ή στο χαρτί). Αποθηκεύεται μόνη της.':'Write your solution here (or on paper). It saves automatically.',
'✓ Σωστό με την πρώτη!':'✓ Correct first try!','✓ Σωστό':'✓ Correct','Είδες τη λύση':'You viewed the solution',
'Όχι αυτό. Ξαναδοκίμασε ή πάρε υπόδειξη.':'Not that one. Try again or take a hint.','Διάλεξε μια απάντηση.':'Pick an answer.',
'Γράψε έναν αριθμό (π.χ. 7,5 ή −0,25 ή 1/3).':'Type a number (e.g. 7.5 or −0.25 or 1/3).',
'Όχι ακόμα. Ξαναδοκίμασε ή πάρε υπόδειξη.':'Not yet. Try again or take a hint.','Σωστός αριθμός, λάθος πρόσημο (+/−)!':'Right number, wrong sign (+/−)!',
'Δείξε':'Show','Επόμενη ›':'Next ›','✓ Το ήξερα':'✓ I knew it','✗ Δεν το ήξερα':"✗ I didn't know it",
'Αναφορά για τον Claude':'Report for Claude','Αντιγραφή':'Copy','✓ Αντιγράφηκε!':'✓ Copied!',
'Αναφορά προόδου':'Progress report','📊 Αναφορά προόδου (όλα τα μαθήματα)':'📊 Progress report (all courses)',
'Κομπιουτεράκι':'Calculator','Κλείσιμο':'Close','Βάλε το αποτέλεσμα στην απάντηση':'Put the result in the answer',
'Τύποι για απομνημόνευση':'Formulas to memorise','🎉 Διάβασες όλη τη θεωρία του μαθήματος!':'🎉 You read all the theory for this course!','Επόμενο: 📝 Θέματα και ✍️ Ασκήσεις.':'Next: 📝 Past exams and ✍️ Exercises.',
'📖 Θεωρία που διάβασες':'📖 Theory read','📝 Παλιά θέματα που έλυσες':'📝 Past exams solved',
'Τα προσθέτω σιγά σιγά από τα αρχεία σου.':"I'm adding these from your files.",
'Διάλεξε μάθημα. Κάθε θέμα που διαβάζεις και κάθε άσκηση που λύνεις μετράει στην πρόοδο.':'Pick a course. Every topic you read and every exercise you solve counts toward your progress.',
'Διάβασε ένα θέμα και πάτα «✓ Το διάβασα» στο τέλος.':'Read a topic and tap “✓ I read it” at the end.',
'Κάθε φορά νέοι αριθμοί. Λύσε στο χαρτί, γράψε την απάντηση εδώ.':'New numbers every time. Solve on paper, type the answer here.',
'Λύσε το θέμα στο χαρτί, μετά δες τη λύση και σημείωσε πώς πήγε.':'Solve it on paper, then check the solution and mark how it went.',
'Πάτα «Αντιγραφή» και κάνε επικόλληση στη συνομιλία.':'Tap “Copy” and paste it into the chat.',
'Το κείμενο επιλέχθηκε: πάτα Αντιγραφή από το μενού.':'Text selected: tap Copy in the menu.'};
const RX=[[/Βήμα (\d+) από (\d+)/,'Step $1 of $2'],[/Ξεκίνα \((\d+) βήματα\)/,'Start ($1 steps)'],[/Τέλος άσκησης/,'Exercise finished'],[/Σωστά με την πρώτη:/,'Correct first try:'],[/Σωστά συνολικά:/,'Correct in total:'],[/Τελευταία φορά:/,'Last time:'],[/Δεν υπάρχουν ακόμα/,'Nothing here yet:'],[/για αυτό το μάθημα\./,'for this course.'],[/Υλικό που έχεις:/,'Your material:'],[/Τα ψηφία είναι σωστά, αλλά το κόμμα είναι σε λάθος θέση/,'The digits are right but the decimal point is in the wrong place'],[/Μέτρα ξανά τα δεκαδικά\./,'Count the decimals again.'],[/Σκέψου την απάντηση, μετά πάτα «Δείξε»\./,'Think of the answer, then tap “Show”.'],[/Κάρτα (\d+)/,'Card $1'],[/Αυτή η κάρτα:/,'This card:'],[/Λύσε το πρώτα στο χαρτί/,'Solve it on paper first'],[/ΕΚΤΙΜΗΣΗ ΒΑΘΜΟΥ \(ΑΣΚΗΣΕΙΣ\)/,'GRADE ESTIMATE (EXERCISES)'],[/Από τις 3 τελευταίες προσπάθειες σε κάθε τύπο, με βάρος όσο συχνά πέφτει\. Τύποι που δεν δοκίμασες μετράνε 0/,'From your last 3 tries per type, weighted by how often it appears. Untried types count as 0'],[/Θέλεις 6\+ για ασφάλεια\./,'Aim for 6+ to be safe.'],[/ προσπάθειες/,' attempts'],[/\(βήματα /,'(steps '],[/^ από $/,' of ']];
Object.assign(X,{'ΤΥΠΟΣ':'FORMULA','ΒΗΜΑ ΒΗΜΑ':'STEP BY STEP','⚠️ ΠΑΓΙΔΑ':'⚠️ TRAP','⭐ ΚΑΝΟΝΑΣ':'⭐ RULE','ΔΙΑΓΡΑΜΜΑ':'GRAPH',
'🔥 Για σένα':'🔥 For you','▦ Όλα τα reels':'▦ All reels','🤔 Να ξαναδώ':'🤔 To review','🆕 Δεν τα είδα':'🆕 Not watched','✅ Τα είδα':'✅ Watched','🔖 Αποθηκευμένα':'🔖 Saved',
'Σου άρεσε;':'Did you like it?','Το θυμάσαι;':'Do you remember it?','🧠 Το θυμάμαι':'🧠 I remember','🤔 Όχι ακόμα':'🤔 Not yet','🤔 Δεν το θυμάμαι':"🤔 I don't remember",
'Διάλεξε απάντηση':'Pick an answer','✓ Έλεγχος':'✓ Check','Επόμενο reel ⬇':'Next reel ⬇','↺ Ξανά':'↺ Again','💬 Γνώμη':'💬 Feedback','Το είδες!':'You watched it!','✓ ΤΟ ΕΙΔΕΣ':'✓ WATCHED',
'🎬 Δες την εξήγηση':'🎬 See the explanation','Συνέχεια ⬇':'Continue ⬇','🤖 Ρώτα τον Claude':'🤖 Ask Claude','🤖 Άνοιγμα στο Claude':'🤖 Open in Claude','🤖 Ρώτα το AI':'🤖 Ask the AI','🤖 Ρώτα':'🤖 Ask','Απαντά εδώ, χωρίς σύνδεση.':'Answers here, no sign-in.','Απαντά εδώ, χωρίς σύνδεση. Γράψε τι δεν κατάλαβες:':'Answers here, no sign-in. Write what you didn\'t get:','Κλείσιμο':'Close','✅ Έλεγχος: σωστό ή λάθος;':'✅ Check: right or wrong?','🔧 Δείξε το λάθος & διόρθωσε':'🔧 Show the mistake & fix it','Χωρίς σύνδεση, χωρίς λογαριασμό.':'No sign-in, no account.','🔧 Δείξε μου το λάθος & διόρθωσε':'🔧 Show me the mistake & fix it','🔧 Η σωστή λύση του βήματος:':'🔧 The correct solution of this step:','Τέλος reel':'End of reel','Τέλος ✓':'Done ✓',
'Αποθήκευση':'Save','Ρυθμίσεις reels':'Reel settings','Ταχύτητα':'Speed','Φωνή':'Voice','Ήρεμη μουσική':'Calm music','🎵 Ναι':'🎵 Yes','Όχι':'No','Τέλος':'Done','Γρήγορα':'Quick tags',
'💬 Η γνώμη σου για αυτό το reel':'💬 Your feedback on this reel','🤖 Δεν κατάλαβες κάτι;':"🤖 Didn't get something?",'Reels θεωρίας':'Theory reels','Όλη η θεωρία σε βίντεο του 1 λεπτού':'All the theory in 1-minute videos','🧠 Κουίζ θεωρίας (10 ερωτήσεις)':'🧠 Theory quiz (10 questions)',
'🎬 Δες το σε reel (1′)':'🎬 Watch it as a reel (1′)','🧠 Κουίζ θέματος':'🧠 Topic quiz','🧠 Κάνε το κουίζ του θέματος':'🧠 Take the topic quiz','❌ Τα λάθη μου':'❌ My mistakes','Ξαναδοκίμασέ τα':'Try them again',
'⬆ Σύρε πάνω για την επόμενη σκηνή':'⬆ Swipe up for the next scene','Νέο κουίζ':'New quiz','Πίσω στη θεωρία':'Back to theory','‹ Πίσω':'‹ Back'});
RX.push([/🔥 (\d+) σήμερα/,'🔥 $1 today'],[/Reels: (\d+)\/(\d+) τα είδες/,'Reels: $1/$2 watched'],[/(\d+) σκηνές \+ (\d+) κουίζ/,'$1 scenes + $2 quizzes'],[/❌ Τα λάθη μου \((\d+)\)/,'❌ My mistakes ($1)']);
Object.assign(X,window.I18N_EXTRA||{});const TRX=window.I18N_TITLE_RX||[];
const PH={'Η απάντησή σου (π.χ. 7,5 ή 1/3)':'Your answer (e.g. 7.5 or 1/3)','Γράψε την απάντησή σου…':'Write your answer…'};
function trNode(n){const raw=n.nodeValue,t=raw.trim();if(!t)return;if(X[t]){n.nodeValue=raw.replace(t,X[t]);return;}let v=raw;for(const [r,s] of RX)v=v.replace(r,s);const pe=n.parentElement;if(pe&&pe.closest('.item .t, h2, #toptitle, .back')&&!pe.closest('.lg'))for(const [r,s] of TRX)v=v.replace(r,s);if(v!==raw)n.nodeValue=v;}
function walk(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while((n=w.nextNode()))trNode(n);
  root.querySelectorAll&&root.querySelectorAll('[placeholder]').forEach(e=>{const p=e.getAttribute('placeholder');if(PH[p])e.setAttribute('placeholder',PH[p]);});}
/* Αυτόματη μετάφραση του περιεχομένου (θεωρία, ερωτήσεις, λύσεις) με αποθήκευση στο κινητό */
const TK='microApp.tr';let TR={};try{TR=JSON.parse(localStorage.getItem(TK))||{};}catch(e){}
const GR=/[Α-Ωα-ωΆ-ώ]{2,}/;let pend=new Map(),timer=null,inflight=0;
function saveTR(){try{localStorage.setItem(TK,JSON.stringify(TR));}catch(e){TR={};try{localStorage.removeItem(TK);}catch(_){}}}
function setNode(n,orig,en){if(n.nodeValue!==orig)return;const lead=orig.match(/^\s*/)[0],trail=orig.match(/\s*$/)[0];n.nodeValue=lead+en+trail;}
function collect(){['app','feed'].forEach(id=>{const el=document.getElementById(id);if(el)collect1(el);});if(pend.size&&!timer)timer=setTimeout(flush,120);}
function collect1(app){const w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;
  while((n=w.nextNode())){const v=n.nodeValue,t=v.trim();if(!t||!GR.test(t))continue;if(TR[t]){setNode(n,v,TR[t]);continue;}if(!pend.has(t))pend.set(t,[]);pend.get(t).push([n,v]);}}
async function flush(){timer=null;if(inflight>2)return void(timer=setTimeout(flush,400));const keys=[...pend.keys()];let batch=[],len=0;
  for(const k of keys){if(batch.length>=40||len+k.length>3500)break;batch.push(k);len+=k.length;}
  const items=batch.map(k=>[k,pend.get(k)]);batch.forEach(k=>pend.delete(k));if(pend.size)timer=setTimeout(flush,50);
  const body=new URLSearchParams();batch.forEach(k=>body.append('q',k));inflight++;
  try{const r=await fetch('https://translate.googleapis.com/translate_a/t?client=gtx&sl=el&tl=en',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});
    if(!r.ok)throw 0;let out=await r.json();if(!Array.isArray(out))out=[out];
    items.forEach(([k,nodes],i)=>{let en=out[i];if(Array.isArray(en))en=en[0];if(typeof en!=='string'||!en)return;TR[k]=en;nodes.forEach(([n,v])=>setNode(n,v,en));});saveTR();}
  catch(e){/* χωρίς ίντερνετ: μένουν ελληνικά */}finally{inflight--;}}
window.trTexts=async arr=>{const need=[...new Set(arr.filter(t=>t&&!TR[t]&&GR.test(t)))];for(let i=0;i<need.length;i+=40){const body=new URLSearchParams();need.slice(i,i+40).forEach(k=>body.append('q',k));const r=await fetch('https://translate.googleapis.com/translate_a/t?client=gtx&sl=el&tl=en',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});let out=await r.json();if(!Array.isArray(out))out=[out];need.slice(i,i+40).forEach((k,j)=>{let en=out[j];if(Array.isArray(en))en=en[0];if(typeof en==='string'&&en)TR[k]=en;});}saveTR();return arr.map(t=>TR[t]||t);};
let busy=false;
/* bundled full translation of all course content (made once, offline) */
(function(){const sc=document.createElement('script');sc.src='c/tr_en.js?v=2';sc.onload=()=>{Object.assign(TR,window.TR_EN||{});busy=false;try{run();}catch(e){}};document.head.appendChild(sc);})();const run=()=>{if(busy)return;busy=true;try{walk(document.body);collect();}finally{busy=false;}};
run();new MutationObserver(run).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
