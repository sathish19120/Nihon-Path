import {cpSync,readFileSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const out='vercel-output';rmSync(out,{recursive:true,force:true});cpSync('dist',out,{recursive:true});
// Fail-closed preview: premium material must not be copied to the public build.
// Paid access is deliberately not enabled by this build.
const lockedPages=['n5-resources.html','practice.html','deep-dive.html'];
const lockedAssets=['deep-data.js','deep-dive.js','n3-study.js','n4-study.js','practice-data.js','practice.js','interview-extra.js'];
const lockedPage='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Premium lessons · NihonPath</title><style>body{background:#f9f7f1;color:#13222b;font:17px/1.6 system-ui;margin:0}main{max-width:620px;margin:12vh auto;padding:30px}a{display:inline-block;margin:12px 12px 0 0;padding:12px 20px;border-radius:12px;background:#ff6e5b;color:#13222b;text-decoration:none;font-weight:700}</style></head><body><main><h1>Premium lessons</h1><p>The free preview includes the first three N5 lessons. Premium access is coming soon; paid plans are not yet available.</p><a href="n5.html">Free N5 lessons</a><a href="index.html#pricing">View plans</a></main></body></html>';
function readTitles(file,marker){const source=readFileSync(file,'utf8');const start=source.indexOf(marker);const end=source.indexOf('];',start);if(start<0||end<0)throw Error('Missing lesson catalog: '+file);const rows=runInNewContext(source.slice(start+marker.length,end+1),Object.create(null),{timeout:1000});if(!Array.isArray(rows)||rows.length<20)throw Error('Invalid lesson catalog: '+file);return rows.map(row=>Array.isArray(row)?row[0]:row)}
const catalogs={N5:readTitles('dist/n5.html','const classes='),N4:readTitles('dist/n4.html','const lessons='),N3:readTitles('dist/n3-study.js','const courseRows='),N2:readTitles('dist/n2.html','const t='),N1:readTitles('dist/n1.html','const t=')};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function catalogPage(level,titles){const cards=titles.map((title,i)=>{const free=level==='N5'&&i<3;return `<article class="card ${free?'free':'locked'}"><p class="number">LESSON ${String(i+1).padStart(2,'0')}</p><h2>${esc(title)}</h2><p>${free?'Free lesson':'🔒 Premium lesson'}</p><a href="${free?'index.html#n5-lessons':'index.html#pricing'}">${free?'Study lesson':'View plans'}</a></article>`}).join('');return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${level} lessons · NihonPath</title><style>*{box-sizing:border-box}body{margin:0;background:#f9f7f1;color:#13222b;font:16px/1.5 system-ui}header,main{max-width:1100px;margin:auto;padding:24px}header{display:flex;justify-content:space-between}a{color:inherit}h1{font-size:clamp(36px,6vw,58px);margin:12px 0}.intro{color:#60727a}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}.card{background:#fffefa;border:1px solid #e0ddd5;border-radius:18px;padding:20px;display:flex;flex-direction:column;min-height:190px}.card h2{font-size:19px;margin:8px 0}.card p{margin:4px 0}.number{font-size:12px;letter-spacing:.08em}.locked{background:#eeece6;color:#5d696d;border-color:#d6d3cc}.locked a,.free a{margin-top:auto;align-self:flex-start;border-radius:9px;padding:9px 14px;text-decoration:none;font-weight:700}.locked a{background:#d9d7d0;color:#34444a}.free{border:2px solid #ff6e5b}.free a{background:#ff6e5b;color:#13222b}@media(max-width:750px){.grid{grid-template-columns:1fr}}</style></head><body><header><a href="index.html">nihon<span style="color:#ff6e5b">path</span></a><a href="index.html#levels">All levels</a></header><main><p class="intro">JLPT ${level}</p><h1>${level} lessons</h1><p class="intro">Explore the full lesson list. The first three N5 lessons are free; premium lessons are locked while paid access is being prepared.</p><section class="grid" aria-label="${level} lesson list">${cards}</section></main></body></html>`}
for(const [level,titles] of Object.entries(catalogs))writeFileSync(`${out}/${level.toLowerCase()}.html`,catalogPage(level,titles));
for(const name of lockedPages)writeFileSync(`${out}/${name}`,lockedPage);
for(const name of lockedAssets)rmSync(`${out}/${name}`,{force:true});
{
 const path=`${out}/index.html`;let html=readFileSync(path,'utf8');
 const start=html.indexOf("      {t:'Numbers & age'");const end=html.indexOf('    ];',start);
 if(start<0||end<0)throw Error('Cannot safely remove premium N5 lessons from homepage.');
 html=html.slice(0,start)+html.slice(end);
 html=html.replace('0 / 12','0 / 3');
 html=html.replace('Open any lesson to study vocabulary, grammar and a short check. Your completed lessons are saved in this browser.','Start with three free lessons. The other N5 lessons are shown below and will unlock when premium access is available.');
 const titles=JSON.stringify(catalogs.N5.slice(3)).replace(/</g,'\\u003c');
 const preview=`<style>.lesson.locked-preview{background:#eeece6;border-color:#d6d3cc;color:#5d696d}.locked-preview .lock-label{color:#536369;font-weight:700}.locked-preview .locked-plan{display:inline-block;margin-top:14px;padding:10px 14px;border-radius:9px;background:#d9d7d0;color:#34444a;font-weight:700}</style><script>(()=>{const titles=${titles},grid=document.getElementById('lessonGrid');function addLocked(){if(grid.querySelector('.locked-preview'))return;titles.forEach((title,i)=>{const card=document.createElement('article');card.className='lesson locked-preview';const label=document.createElement('span');label.className='lock-label';label.textContent='🔒 PREMIUM LESSON';const number=document.createElement('div');number.className='num';number.textContent='LESSON '+String(i+4).padStart(2,'0');const heading=document.createElement('h3');heading.textContent=title;const link=document.createElement('a');link.className='locked-plan';link.href='#pricing';link.textContent='View plans';card.append(label,number,heading,link);grid.append(card)})}new MutationObserver(addLocked).observe(grid,{childList:true});addLocked()})();</script>`;
 if(!html.includes('</body>'))throw Error('Homepage body missing.');
 html=html.replace('</body>',preview+'</body>');
 writeFileSync(path,html);
}
for(const name of readdirSync(out).filter(n=>n.endsWith('.html'))){
 const path=`${out}/${name}`;let html=readFileSync(path,'utf8');
 if(name==='index.html'||name==='n5.html') html=html.replace(/<script src="(?:deep-links|practice-links)\.js"><\/script>/g,'');
 if(name!=='login.html'){
  html=html.replace('<script src="account-link.js"></script>', '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script><script src="supabase-config.js"></script><script src="supabase-account-link.js"></script>');
 }
 if(name==='checkout.html'){
  html=html.replace('<script src="checkout.js"></script>', '<script src="checkout.js"></script><script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script><script src="supabase-config.js"></script><script src="supabase-checkout-account.js"></script><script src="https://sdk.cashfree.com/js/v3/cashfree.js"></script><script src="cashfree-test-checkout.js"></script>');
 }
 if(name==='login.html'){
  html=html.replace('<script src="account.js"></script>','<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script><script src="supabase-config.js"></script><script src="supabase-progress.js"></script><script src="supabase-account.js"></script>')
   .replace('<script src="account-dashboard.js"></script>','').replace('<script src="account-photo.js"></script>','')
   .replace(/<details class="demo-note">[\s\S]*?<\/details>/,'')
   .replace('</head>', '<link rel="stylesheet" href="supabase-profile.css"></head>');
 }
 writeFileSync(path,html);
}
cpSync(`${out}/login.html`,`${out}/account.html`);
console.log('Built static Vercel site in '+out);
