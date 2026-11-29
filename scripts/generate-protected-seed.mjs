// Generate a database-only seed from the existing deep-dive content.
// This does not remove the same content from the public static website.
import {readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('dist/deep-data.js','utf8');const context=vm.createContext({});vm.runInContext(source,context);const lessons=vm.runInContext('deepLessons',context);
const quote=s=>"'"+s.replaceAll("'","''")+"'";
const rows=[];for(const [level,items] of Object.entries(lessons)){if(!['N5','N4','N3','N2','N1'].includes(level)||!Array.isArray(items))throw Error('Invalid lesson data');items.forEach((item,i)=>{if(!item.title||!item.explanation||!item.vocab?.length)throw Error(`Incomplete ${level} ${i+1}`);rows.push(`(${quote(level)},${i+1},${quote(item.title)},${quote(JSON.stringify(item))}::jsonb)`)});}
if(rows.length!==168)throw Error('Unexpected lesson count');
const sql='-- Run entitlements-foundation.sql first, in a TEST project. Content is still public in the static app.\n-- This seed does not activate subscriptions or make paid content secure.\nbegin;\ninsert into public.nihonpath_protected_lessons (level,lesson_number,title,content) values\n'+rows.join(',\n')+'\non conflict (level,lesson_number) do update set title=excluded.title,content=excluded.content;\ncommit;\n';writeFileSync('supabase/seed-protected-lessons.sql',sql);console.log(`Prepared ${rows.length} lesson records for a test project.`);
