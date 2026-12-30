'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {rules} = require('../src/expert.js');
const {gallery} = require('./examples.cjs');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8').replace(/\r\n/g, '\n');
const checks = rules.map(r => '- ' + r.title + '. ' + r.tip).join('\n');
const instructions = read('src/instructions.txt').trim().replace('@@CHECKS@@', () => checks);
const setup = instructions + '\n\nIf this setup arrives by itself, reply only with "Genesis is ready. What task should the prompt cover?" Accept the next task directly or wait for the trigger phrase.\n';
const skill = [
  '---',
  'name: genesis-prompt-expert',
  'description: Draft and revise a ready-to-copy prompt when the user asks to create a Genesis prompt for a task, requests a Genesis mega prompt, or supplies a task after an incomplete Genesis request. Use only for prompt authoring. Exclude quoted phrases, negations and questions about how the phrase works.',
  '---', '', '# Genesis Prompt Expert', '', instructions, ''
].join('\n');
const start = [
  '# Set up Genesis in a chat', '',
  'Copy the block below into a new chat once. Then type **“Create a Genesis prompt for…”** and your goal. If your assistant supports saved instructions, you can save the setup for future chats. Check who can see saved instructions in shared projects.', '',
  '**Auto** chooses the depth. Ask for **“a Genesis mega prompt”** to get a structured brief or **“a compact Genesis prompt”** for the shortest useful version. The receiving assistant still follows your requested answer length.', '',
  '```text', setup.trim(), '```', '',
  '## Try it', '',
  '> Create a Genesis prompt for a salon booking app. Let clients book and cancel appointments. Prevent double bookings. Give me a working prototype and test it.', '',
  'Look for a test in which two clients try to reserve the same time. Only one should succeed. Try the same request with **Compact** to shorten the handoff.', '',
  '> Create a Genesis prompt for summarizing decisions and next steps from meeting notes in three bullets. No invented deadlines. Do not send anything.', '',
  'Revise it in the same chat with **“Make it two bullets instead. Keep the other limits.”** Then copy the prompt into the chat where you want the work done and provide your notes there.', '',
  'If the setup was pasted into a single chat, repeat it in a fresh chat. For more options, see the [quick start](README.md).', ''
].join('\n');
const page = read('src/page.html')
  .replace('@@EXPERT@@', () => read('src/expert.js').trim())
  .replace('@@SETUP@@', () => JSON.stringify(setup.trim()).replaceAll('<', '\\u003c'));

function build(check = false) {
  for (const [name, value] of Object.entries({
    'START-HERE.md': start, 'skills/genesis-prompt-expert/SKILL.md': skill, 'genesis.html': page,
    'docs/examples.md': gallery()
  })) {
    if (/@@[A-Z]+@@/.test(value)) throw Error('Unresolved build token in ' + name);
    const dest = path.join(root, name);
    if (check) {
      if (!fs.existsSync(dest) || read(name) !== value) throw Error('Rebuild ' + name + ' with node tools/build.cjs');
    } else {
      fs.mkdirSync(path.dirname(dest), {recursive:true});
      fs.writeFileSync(dest, value);
    }
  }
}
if (require.main === module) build(process.argv.includes('--check'));
module.exports = {build, setup};
