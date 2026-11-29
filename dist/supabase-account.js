/* Supabase account page; the public browser key is protected by RLS, not secrecy. */
(()=>{
 const panel=document.getElementById('accountPanel'),msg=document.getElementById('message'),tabs=document.querySelector('.account-tabs');
 if(!window.supabase||!window.NIHONPATH_SUPABASE){panel.textContent='Account service could not load. Check your connection and refresh.';return}
 const cfg=window.NIHONPATH_SUPABASE,client=window.supabase.createClient(cfg.url,cfg.publishableKey);
 let view=new URLSearchParams(location.search).get('view')==='register'?'register':'signin',user=null,recovery=false;
 const field=(id,label,type,autocomplete)=>`<label for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${autocomplete}" required>`;
 const pass=()=>field('password','Password','password','current-password');
 function show(){
  tabs.hidden=!!user&&!recovery;
  if(recovery){panel.innerHTML='<h2>Choose a new password</h2><form id="new-password">'+field('password','New password','password','new-password')+'<button type="submit">Save password</button></form>';return}
  if(user){panel.innerHTML='<h2>My account</h2><p id="accountEmail"></p><p>Signed in with Supabase. Learning progress is currently stored on this browser and does not sync between devices.</p><div class="actions"><a href="n5.html">Continue learning</a> <button type="button" id="signout">Sign out</button></div>';document.getElementById('accountEmail').textContent=user.email;return}
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(view===b.dataset.view)));
  if(view==='register')panel.innerHTML='<h2>Create your account</h2><form id="register">'+field('email','Email','email','email')+field('password','Password (at least 8 characters)','password','new-password')+'<button type="submit">Create account</button></form><p>We will send a confirmation link when email delivery is configured.</p>';
  else if(view==='reset')panel.innerHTML='<h2>Reset password</h2><form id="reset">'+field('email','Email','email','email')+'<button type="submit">Send reset link</button></form>';
  else panel.innerHTML='<h2>Sign in</h2><form id="signin">'+field('email','Email','email','email')+pass()+'<button type="submit">Sign in</button></form>';
 }
 const notice=t=>{msg.textContent=t};
 tabs.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b){view=b.dataset.view;notice('');show()}});
 panel.addEventListener('click',async e=>{if(e.target.id==='signout'){const {error}=await client.auth.signOut();if(error)notice(error.message);else{user=null;view='signin';show();notice('Signed out.')}}});
 panel.addEventListener('submit',async e=>{e.preventDefault();const form=e.target,button=form.querySelector('button'),email=document.getElementById('email')?.value.trim(),password=document.getElementById('password')?.value;button.disabled=true;notice('Please wait…');try{
 let result;
 if(form.id==='register'){if(password.length<8)throw Error('Use at least 8 characters for your password.');result=await client.auth.signUp({email,password,options:{emailRedirectTo:location.origin+'/login.html'}});if(result.error)throw result.error;notice('If registration is available, check your email for a confirmation link.');if(result.data.session){user=result.data.user;show()}}
 if(form.id==='signin'){result=await client.auth.signInWithPassword({email,password});if(result.error)throw result.error;user=result.data.user;show();notice('Signed in successfully.')}
 if(form.id==='reset'){result=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/login.html'});if(result.error)throw result.error;notice('If the account exists, check your email for a reset link.')}
 if(form.id==='new-password'){if(password.length<8)throw Error('Use at least 8 characters for your password.');result=await client.auth.updateUser({password});if(result.error)throw result.error;recovery=false;user=result.data.user;show();notice('Password updated.')}
 }catch(err){notice(err.message||'Could not complete the request. Please try again.')}finally{button.disabled=false}});
 client.auth.onAuthStateChange((event,session)=>{if(event==='PASSWORD_RECOVERY'){recovery=true;user=session?.user;show();notice('Choose a new password.')}else if(event==='SIGNED_OUT'){user=null;show()}});
 show();client.auth.getSession().then(({data,error})=>{if(error){notice(error.message);return}if(!recovery){user=data.session?.user||null;show()}}).catch(()=>notice('Account service is unavailable. Please try again.'));
})();
