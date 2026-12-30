'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {samples,gallery} = require('../tools/examples.cjs');
const {compare} = require('../tools/evaluate.cjs');
const read = s => fs.readFileSync(path.resolve(__dirname,'..',s),'utf8').replace(/\r\n/g,'\n');
const plain = s => s.replaceAll('**','').replace(/\s+/g,' ').trim();

test('the complete README prompt is the real booking output, with only heading styling',()=>{
  const md = read('README.md');
  assert.ok(md.includes('> '+samples[0].input));
  const block = md.split('<!-- EXAMPLE:START -->')[1].split('<!-- EXAMPLE:END -->')[0];
  assert.equal(plain(block),plain(samples[0].prompt));
  assert.ok(md.includes(samples[7].prompt));
});

test('the offline samples and ten full outputs agree with the saved gallery',()=>{
  assert.equal(gallery(),read('docs/examples.md'));
  assert.equal(samples.length,10);
  const hero=[...read('src/page.html').matchAll(/data-brief="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(hero,samples.slice(0,2).map(s=>s.input));
  for (const s of samples) assert.equal(s.status,'ready');
  assert.equal(samples[0].mode,'mega');
  assert.equal(samples[8].mode,'compact');
  assert.ok(samples[8].prompt.length<samples[0].prompt.length);
});
test('15 repeatable content cases and all 12 depth expectations',()=>{
  const {before,after}=compare();
  assert.equal(before.passed,8);
  assert.equal(after.cases,15);
  assert.equal(after.passed,15);
  assert.equal(after.matchedDepth,12);
  assert.equal(after.depthCases,12);
});
test('numbered sources support 20 distinct adaptations across ten everyday categories',()=>{
  const table=read('docs/checks.md').split('## Ten everyday applications')[1].trim();
  const rows=table.split('\n').filter(x=>x.startsWith('| **'));
  assert.equal(rows.length,10);
  const refs=new Set(rows.flatMap(x=>x.split('|').at(-2).match(/\d+/g).map(Number)));
  assert.equal(refs.size,20);
  for(const n of refs) assert.ok(n>=1&&n<=70);
});
