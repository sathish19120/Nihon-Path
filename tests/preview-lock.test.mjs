import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['scripts/build-vercel.mjs']);
test('every level displays its catalog with only three free N5 cards',()=>{for(const level of ['n5','n4','n3','n2','n1']){const html=readFileSync('vercel-output/'+level+'.html','utf8');assert.equal((html.match(/class="card free"/g)||[]).length,level==='n5'?3:0);assert.ok((html.match(/class="card locked"/g)||[]).length>=20);assert.match(html,/🔒 Premium lesson/)}const n5=readFileSync('vercel-output/n5.html','utf8');assert.match(n5,/Numbers &amp; age/);const n3=readFileSync('vercel-output/n3.html','utf8');assert.match(n3,/Casual conversation forms/);assert.doesNotMatch(n3,/In familiar conversation/)});
test('premium content files and lesson bodies are absent from public preview',()=>{const home=readFileSync('vercel-output/index.html','utf8');assert.ok(!home.includes("{t:'Numbers & age'"));for(const asset of ['deep-data.js','n3-study.js','n4-study.js','practice-data.js','interview-extra.js'])assert.equal(existsSync('vercel-output/'+asset),false);for(const page of ['n5-resources.html','practice.html','deep-dive.html'])assert.match(readFileSync('vercel-output/'+page,'utf8'),/paid plans are not yet available/)});
