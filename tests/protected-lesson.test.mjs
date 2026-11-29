import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile(new URL('../dist/protected-lesson.js',import.meta.url),'utf8');
async function run({result,query='?level=N5&lesson=4'}){
 const nodes={};function node(){return {children:[],textContent:'',append(n){this.children.push(n)},setAttribute(){},addEventListener(){}}}nodes['lesson-status']=node();nodes['lesson-content']=node();const filters=[];
 const builder={select(){return this},eq(k,v){filters.push([k,v]);return this},async maybeSingle(){return result}};
 const client={from(table){assert.equal(table,'nihonpath_protected_lessons');return builder}};
 const context={URLSearchParams,location:{search:query},document:{getElementById:id=>nodes[id],createElement:node},window:{supabase:{createClient:()=>client},NIHONPATH_SUPABASE:{url:'x',publishableKey:'y'}}};
 await vm.runInNewContext(source,context);return {nodes,filters};
}
test('denied or missing lesson shows no content',async()=>{const {nodes,filters}=await run({result:{data:null,error:null}});assert.match(nodes['lesson-status'].textContent,/requires an active plan/);assert.equal(nodes['lesson-content'].children.length,0);assert.deepEqual(filters,[['level','N5'],['lesson_number',4]])});
test('allowed lesson renders content as text',async()=>{const {nodes}=await run({result:{data:{title:'<img onerror=bad>',content:{explanation:'Hello',vocab:[]}},error:null}});assert.equal(nodes['lesson-content'].children[0].textContent,'<img onerror=bad>')});
test('service errors do not reveal internal details',async()=>{const {nodes}=await run({result:{data:null,error:{message:'secret'}}});assert.match(nodes['lesson-status'].textContent,/unavailable/);assert.doesNotMatch(nodes['lesson-status'].textContent,/secret/)});
