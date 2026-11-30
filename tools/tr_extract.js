// Collects every Greek text segment the app can show (theory, past exams, cards, gens titles, reels, quizzes)
// in the same "trimmed text node" form that i18n.js uses as key → tools/tr_jobs.json
const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const files=[...html.matchAll(/src="(c\/[^"?]+)/g)].map(m=>m[1]).filter(f=>!/voice_files|tr_en/.test(f));
global.window=global;eval(files.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n;\n')+'\n;global.__C=COURSES;global.__R=REELS;');
const GR=/[Α-Ωα-ωΆ-ώ]{2,}/;const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const set=new Set();
const seg=h=>{String(h).replace(/<(script|style)[\s\S]*?<\/\1>/g,'').split(/<[^>]*>/).forEach(t=>{t=ent(t).trim();if(t&&GR.test(t))set.add(t);});};
const segPipe=h=>String(h).split('|').forEach(seg);
for(const c of __C){seg(c.name);seg(c.exam);seg(c.material||'');
  c.theory.forEach(t=>{seg(t.t);seg(t.s);seg(t.h);});
  c.past.forEach(p=>{seg(p.t);seg(p.s||'');seg(p.q);seg(p.sol);(p.steps||[]).forEach(s=>{seg(s.q);seg(s.sol||'');(s.opts||[]).forEach(seg);(s.hints||[]).forEach(seg);});});
  c.cards.forEach(x=>{seg(x[0]);seg(x[1]);});c.gens.forEach(g=>{seg(g.title);seg(g.sub||'');});}
for(const r of __R){r.sc.forEach(s=>{segPipe(s[1]);});r.qz.forEach(q=>{seg(q[0]);seg(q[1]);q[2].forEach(seg);seg(q[3]||'');});}
const voices=[];for(const r of __R)r.sc.forEach(s=>voices.push(String(s[2]||s[1]).replace(/<[^>]+>/g,'').replace(/\|/g,'. ')));
voices.forEach(v=>{const t=v.trim();if(GR.test(t))set.add(t);});
const arr=[...set];fs.writeFileSync(path.join(__dirname,'tr_jobs.json'),JSON.stringify(arr));
console.log('segments',arr.length,'chars',arr.reduce((a,s)=>a+s.length,0));
