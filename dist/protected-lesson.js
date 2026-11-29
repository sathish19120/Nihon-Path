/* Prototype: Supabase RLS decides what content may be returned. */
(async()=>{
 const status=document.getElementById('lesson-status'),article=document.getElementById('lesson-content');
 const params=new URLSearchParams(location.search),level=params.get('level'),number=Number(params.get('lesson'));
 if(!['N5','N4','N3','N2','N1'].includes(level)||!Number.isInteger(number)||number<1||number>1000){status.textContent='Choose a valid lesson.';return}
 if(!window.supabase||!window.NIHONPATH_SUPABASE){status.textContent='The lesson service is unavailable. Please try again.';return}
 const config=window.NIHONPATH_SUPABASE,client=window.supabase.createClient(config.url,config.publishableKey);
 try{
  const {data,error}=await client.from('nihonpath_protected_lessons').select('title,content').eq('level',level).eq('lesson_number',number).maybeSingle();
  if(error)throw error;
  if(!data){status.textContent='This lesson is unavailable or requires an active plan.';return}
  status.textContent='';const add=(tag,value,parent=article)=>{if(typeof value!=='string'||!value)return;const node=document.createElement(tag);node.textContent=value;parent.append(node)};
  add('h1',data.title);const c=data.content||{};add('p',c.explanation);add('p',c.example);add('p',c.translation);
  if(Array.isArray(c.vocab)){add('h2','Vocabulary');const list=document.createElement('ul');for(const item of c.vocab){if(Array.isArray(item))add('li',item.filter(x=>typeof x==='string').join(' · '),list)}article.append(list)}
  if(typeof c.question==='string'&&Array.isArray(c.options)&&Number.isInteger(c.answer)){add('h2','Quick check');add('p',c.question);const feedback=document.createElement('p');feedback.setAttribute('role','status');c.options.forEach((option,i)=>{if(typeof option!=='string')return;const button=document.createElement('button');button.type='button';button.textContent=option;button.addEventListener('click',()=>{feedback.textContent=i===c.answer?'Correct — well done!':'Try again.'});article.append(button)});article.append(feedback)}
  add('p',c.note);
 }catch{status.textContent='The lesson service is unavailable. Please try again.'}
})();
