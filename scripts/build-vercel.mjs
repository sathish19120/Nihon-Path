import {cpSync,readFileSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
const out='vercel-output';rmSync(out,{recursive:true,force:true});cpSync('dist',out,{recursive:true});
// Fail-closed preview: premium material must not be copied to the public build.
// Paid access is deliberately not enabled by this build.
const lockedPages=['n1.html','n2.html','n3.html','n4.html','n5-resources.html','practice.html','deep-dive.html'];
const lockedAssets=['deep-data.js','deep-dive.js','n3-study.js','n4-study.js','practice-data.js','practice.js','interview-extra.js'];
const lockedPage='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Premium lessons · NihonPath</title><style>body{background:#f9f7f1;color:#13222b;font:17px/1.6 system-ui;margin:0}main{max-width:620px;margin:12vh auto;padding:30px}a{display:inline-block;margin:12px 12px 0 0;padding:12px 20px;border-radius:12px;background:#ff6e5b;color:#13222b;text-decoration:none;font-weight:700}</style></head><body><main><h1>Premium lessons</h1><p>The free preview includes the first three N5 lessons. Premium access is coming soon; paid plans are not yet available.</p><a href="n5.html">Free N5 lessons</a><a href="index.html#pricing">View plans</a></main></body></html>';
for(const name of lockedPages)writeFileSync(`${out}/${name}`,lockedPage);
for(const name of lockedAssets)rmSync(`${out}/${name}`,{force:true});
{
 const path=`${out}/index.html`;let html=readFileSync(path,'utf8');
 const start=html.indexOf("      {t:'Numbers & age'");const end=html.indexOf('    ];',start);
 if(start<0||end<0)throw Error('Cannot safely remove premium N5 lessons from homepage.');
 html=html.slice(0,start)+html.slice(end);
 html=html.replace('0 / 12','0 / 3');
 writeFileSync(path,html);
}
{
 const path=`${out}/n5.html`;let html=readFileSync(path,'utf8');
 const start=html.indexOf(",['Numbers & age'");const end=html.indexOf('];const done=',start);
 if(start<0||end<0)throw Error('Cannot safely remove premium N5 class data.');
 html=html.slice(0,start)+html.slice(end);
 html=html.replace('24 short classes that take you from hiragana to your first real Japanese conversations.','Start with three free classes, from hiragana to your first introduction.') .replace('0 / 24 classes','0 / 3 classes');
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
