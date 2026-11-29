import {cpSync,readFileSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
const out='vercel-output';rmSync(out,{recursive:true,force:true});cpSync('dist',out,{recursive:true});
for(const name of readdirSync(out).filter(n=>n.endsWith('.html'))){
 const path=`${out}/${name}`;let html=readFileSync(path,'utf8');
 if(name!=='login.html'){
  html=html.replace('<script src="account-link.js"></script>', '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script><script src="supabase-config.js"></script><script src="supabase-account-link.js"></script>');
 }
 if(name==='checkout.html'){
  html=html.replace('<script src="checkout.js"></script>', '<script src="checkout.js"></script><script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script><script src="supabase-config.js"></script><script src="supabase-checkout-account.js"></script><script src="https://checkout.razorpay.com/v1/checkout.js"></script><script src="razorpay-test-checkout.js"></script><script src="https://sdk.cashfree.com/js/v3/cashfree.js"></script><script src="cashfree-test-checkout.js"></script>');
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
