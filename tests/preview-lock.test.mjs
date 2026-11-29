import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['scripts/build-vercel.mjs']);
test('preview publishes first three N5 lessons and removes later lesson material',()=>{const home=readFileSync('vercel-output/index.html','utf8'),n5=readFileSync('vercel-output/n5.html','utf8');for(const title of ['Hiragana essentials','Greetings & polite words','Introducing yourself']){assert.ok(home.includes(title));assert.ok(n5.includes(title))}assert.ok(!home.includes("{t:'Numbers & age'"));assert.ok(!n5.includes("['Numbers & age'"));for(const asset of ['deep-data.js','n3-study.js','n4-study.js','practice-data.js','interview-extra.js'])assert.equal(existsSync('vercel-output/'+asset),false)});
test('premium pages show a preview notice rather than lesson content',()=>{for(const page of ['n1.html','n2.html','n3.html','n4.html','n5-resources.html','practice.html','deep-dive.html']){const content=readFileSync('vercel-output/'+page,'utf8');assert.match(content,/paid plans are not yet available/);assert.doesNotMatch(content,/Casual conversation forms|deep-data\.js/)} });
