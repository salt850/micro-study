// Collects every line the reels speak (same text + hash as the app) → tools/voice_jobs.json
const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const files=[...html.matchAll(/src="(c\/[^"?]+)/g)].map(m=>m[1]);
global.window=global;eval(files.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n;\n')+'\n;global.__R=REELS;global.__C=COURSES;global.__vp=vplain;global.__vh=vhash;');
const P=__vp,H=__vh;const jobs=new Map();const add=t=>{t=P(t);if(t&&t.length<4500)jobs.set(H(t),t);};
for(const r of __R){r.sc.forEach(s=>add(s[2]||P(s[1])));r.qz.forEach(q=>{add('Κουίζ. '+P(q[0]));add('Σωστό! '+P(q[3]||''));add('Όχι. Σωστό είναι: '+P(q[1])+'. '+P(q[3]||''));});}
for(const c of global.__C||[]){c.past.forEach(p=>{add(p.q);add(p.sol);});c.cards.forEach(x=>{add(x[0]);add(x[1]);});}
['Τέλεια! Όλα σωστά.','Άψογο! Τα ήξερες όλα.','Καθαρό δεκάρι σε αυτό!','Μπράβο, ένα ακόμα έφυγε!','Ωραία, πάμε στο επόμενο.','Το τελείωσες, συνέχισε έτσι!'].forEach(add);
fs.writeFileSync(path.join(__dirname,'voice_jobs.json'),JSON.stringify([...jobs].map(([h,t])=>({h,t}))));
console.log('lines:',jobs.size);
