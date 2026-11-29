/* Vercel navigation: reflect the same Supabase session used by the account page. */
(()=>{
 const header=document.querySelector('nav.nav,header,body>nav');
 if(!header)return;
 let link=header.querySelector('.nav-btn');
 if(link){link.onclick=()=>{location.href='account.html'}}
 else{link=document.createElement('a');link.href='account.html';link.style.cssText='font:600 16px system-ui;padding:10px 14px;border:1px solid #cbd2d7;border-radius:999px;text-decoration:none;color:#13222b;white-space:nowrap';header.style.gap='12px';header.append(link)}
 const update=session=>{link.textContent=session?.user?'My account':'Sign in'};
 update(null);
 if(!window.supabase||!window.NIHONPATH_SUPABASE)return;
 const config=window.NIHONPATH_SUPABASE;
 const client=window.supabase.createClient(config.url,config.publishableKey);
 client.auth.onAuthStateChange((_event,session)=>update(session));
 client.auth.getSession().then(({data,error})=>{if(!error)update(data.session)}).catch(()=>{});
})();
