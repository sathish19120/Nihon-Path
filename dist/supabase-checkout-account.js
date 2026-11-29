/* Keep the plan preview in sync with the Supabase account session. */
(()=>{
 const status=document.getElementById('accountState'),link=document.getElementById('checkoutAccount');
 if(!status||!link)return;
 const apply=user=>{if(user){status.textContent='You are signed in. Your selected plan has not been purchased or activated.';link.textContent='My account';link.href='account.html'}else{status.textContent='Sign in or create an account to continue your learning.';link.textContent='Sign in or create account';link.href='login.html'}};
 if(!window.supabase||!window.NIHONPATH_SUPABASE){status.textContent='Account status is unavailable. Open your account to check your sign-in.';link.textContent='Open account';link.href='account.html';return}
 status.textContent='Checking your account…';link.textContent='Open account';link.href='account.html';
 const config=window.NIHONPATH_SUPABASE,client=window.supabase.createClient(config.url,config.publishableKey);
 client.auth.onAuthStateChange((_event,session)=>apply(session?.user||null));
 client.auth.getSession().then(({data,error})=>{if(error)throw error;apply(data.session?.user||null)}).catch(()=>{status.textContent='Account status is unavailable. Open your account to check your sign-in.';link.textContent='Open account';link.href='account.html'});
})();
