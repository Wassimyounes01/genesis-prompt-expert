'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {build, setup} = require('../tools/build.cjs');
const {rules, draft} = require('../src/expert.js');
const read = name => fs.readFileSync(path.resolve(__dirname, '..', name), 'utf8').replace(/\r\n/g, '\n');

test('generated copies are up to date', () => build(true));

test('all versions share the same 14 checks and setup is directly copyable', () => {
  const start = read('START-HERE.md');
  const skill = read('skills/genesis-prompt-expert/SKILL.md');
  assert.equal(start.split('```text\n')[1].split('```')[0], setup);
  assert.match(skill, /^---\nname: genesis-prompt-expert\ndescription: .+\n---\n/);
  for (const rule of rules) {
    for (const text of [setup, skill]) assert.equal(text.split(rule.tip).length, 2);
  }
});

test('the three interactive examples activate their intended guidance', () => {
  const html = read('genesis.html');
  const prompts = [...html.matchAll(/data-example="([^"]+)"/g)].map(m => draft(m[1]).prompt);
  assert.equal(prompts.length, 3);
  assert.match(prompts[0], /strict upper limit/);
  assert.match(prompts[1], /selected range/);
  assert.match(prompts[2], /Reproduce the failure/);
});

test('each README example gets its intended task check', () => {
  const examples = [...read('README.md').matchAll(/^\| “([^”]+)”/gm)].map(m => m[1]);
  assert.equal(examples.length, 4);
  ['meeting','rewrite','prototype','practice'].forEach((id,i) => {
    assert.equal(draft(examples[i]).checks[0].title, rules.find(r => r.id === id).title);
  });
});

test('the offline file blocks connections and treats the prompt as text', () => {
  const html = read('genesis.html');
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /output\.textContent = prompt/);
  assert.doesNotMatch(html, /<script[^>]*\ssrc=|localStorage|sessionStorage|\.innerHTML\b|\bfetch\(/i);
});

test('ranges, budget and presentation requests use stable priority without losing the brief', () => {
  const task = 'Read only pages 5–8 of the PDF. Compare quotes under $950. Make a presentation. JSON only. No citations.';
  const result = draft('Create a Genesis prompt for ' + task);
  assert.deepEqual(result.checks.map(r => r.title), ['Source limits','Cost and fit']);
  assert.ok(result.prompt.includes(task));
  assert.match(result.prompt, /Keep checks internal/);
  assert.doesNotMatch(result.prompt, /numbered outline/);
});
