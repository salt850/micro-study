/* shared helpers */

const R=a=>a[Math.floor(Math.random()*a.length)];
const near=(a,b,t=1e-9)=>Math.abs(a-b)<t;
const nice=(x,s=0.5)=>Math.abs(x/s-Math.round(x/s))<1e-9;
function fmt(x,d=3){if(!isFinite(x))return '—';let r=Math.round(x*Math.pow(10,d))/Math.pow(10,d);if(Object.is(r,-0))r=0;let s=String(r);if(s.indexOf('e')>=0)s=r.toFixed(d);return s.replace('-','−').replace('.',',');}
function sg(c,v){const a=Math.abs(c);return (c<0?' − ':' + ')+(a===1?'':fmt(a)+'·')+v;}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function mc(q,correct,wrong,hints,sol,fixed){const opts=fixed?fixed.slice():shuffle([correct].concat(wrong));return {q,kind:'mc',opts,ans:opts.indexOf(correct),hints:hints||[],sol:sol||('Σωστό: <span class="res">'+correct+'</span>')};}
function num(q,ans,hints,sol,tol){return {q,kind:'num',ans,tol:tol||0.01,hints:hints||[],sol};}
function evalExpr(str){
  let s=String(str).replace(/\s+/g,'').replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/√/g,'sqrt');
  let i=0;
  function peek(){return s[i];}
  function expr(){let v=term();while(peek()==='+'||peek()==='-'){const o=s[i++];const w=term();v=o==='+'?v+w:v-w;}return v;}
  function term(){let v=unary();while(peek()==='*'||peek()==='/'){const o=s[i++];const w=unary();v=o==='*'?v*w:v/w;}return v;}
  function unary(){if(peek()==='-'){i++;return -unary();}if(peek()==='+'){i++;return unary();}return power();}
  function power(){let b=prim();if(peek()==='^'){i++;const e=unary();return Math.pow(b,e);}return b;}
  function prim(){
    if(s.substr(i,4)==='sqrt'){i+=4;if(peek()==='('){i++;const v=expr();if(peek()!==')')throw 0;i++;return Math.sqrt(v);}return Math.sqrt(prim());}
    if(peek()==='('){i++;const v=expr();if(peek()!==')')throw 0;i++;return v;}
    const m=/^\d*\.?\d+(e[+-]?\d+)?/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return parseFloat(m[0]);
  }
  try{if(!s)return NaN;const v=expr();if(i!==s.length)return NaN;return v;}catch(e){return NaN;}
}
function judge(u,a,tol){
  const absT=Math.abs(a)<0.1?0.0006:0.005;const ok=x=>Math.abs(x-a)<=Math.max(tol*Math.abs(a),absT);
  if(ok(u))return {ok:true};
  if(a!==0&&Math.abs(u+a)<=Math.max(tol*Math.abs(a),absT))return {ok:false,mk:'sign',msg:'Σωστός αριθμός, λάθος πρόσημο (+/−)!'};
  for(const f of [10,100,1000]){if(a!==0&&(Math.abs(u-a*f)<=Math.max(tol*Math.abs(a*f),absT)||Math.abs(u-a/f)<=Math.max(tol*Math.abs(a/f),absT/f)))return {ok:false,mk:'decimal',msg:'Τα ψηφία είναι σωστά, αλλά το κόμμα είναι σε λάθος θέση (×'+f+' ή ÷'+f+'). Μέτρα ξανά τα δεκαδικά.'};}
  return {ok:false,mk:'other',msg:'Όχι ακόμα. Ξαναδοκίμασε ή πάρε υπόδειξη.'};
}
const elC=e=>{const a=Math.abs(e);return near(a,1,1e-9)?'Μοναδιαία':a>1?'Ελαστική':'Ανελαστική';};
const L_EL=['Ελαστική','Ανελαστική','Μοναδιαία'];


function quiz(bank){const ix=shuffle(bank.map((_,i)=>i)).slice(0,6);return {st:'6 γρήγορες ερωτήσεις θεωρίας.',steps:ix.map(i=>mc(bank[i][0],bank[i][1],bank[i][2]))};}
const vplain=s=>String(s).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\|/g,'. ').replace(/\s+/g,' ').trim();
const vhash=s=>{let h=5381;for(const ch of s){h=((h<<5)+h+ch.codePointAt(0))>>>0;}return h.toString(36);};
const REELS=[];function REEL(c,i,e,sc,qz,p){REELS.push({c,i,e,sc,qz:qz||[],p});}
const COURSES=[];function addCourse(c){COURSES.push(c);}
