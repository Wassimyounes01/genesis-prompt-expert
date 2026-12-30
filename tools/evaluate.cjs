'use strict';
// A fixed, offline set of 15 requests. The same checks apply to the archived
// v1 outputs and the current builder. These are text checks, not model grades.
const { draft } = require('../src/expert.js');
const v1 = require('../tests/fixtures/v1-offline.json');
const trigger='Create a Genesis prompt for ';
const mega='Create a Genesis mega prompt for ';
const concise=/keep (?:the )?(?:checks|verification|validation) (?:internal|private)|no (?:extra )?commentary|omit extra commentary|only (?:the )?(?:requested |specified )?(?:format|answer|output|result)|exact (?:shape|format)|requested format exactly/i;
const funding=/(?:fees|over-budget|unconfirmed costs|delivery charges|shipping costs|strict upper limit|per option)/i;
const cases=[
 {name:'thank-you',task:'Rewrite my supplied note as one 18-word thank-you message. Return only that message.',depth:'compact',tests:{shape:concise,source:/source|evidence|supplied|material|original/i}},
 {name:'short-titles',task:'Give me three title ideas for a herb garden guide.',depth:'compact',tests:{}},
 {name:'tutor',task:'Quiz me on Spanish directions. Wait for my reply before giving the answer.',depth:'compact',tests:{pause:/wait|one question|attempt|respond before/i}},
 {name:'record',task:'Read my meeting notes and return JSON only with the owner and approved delivery date. Use null if either is absent.',depth:'compact',tests:{shape:concise,gaps:/gaps|unknown|missing|only recorded|unstated|unconfirmed|null|absent/i}},
 {name:'quote',task:'Compare quotes for 40 flyers under $240 including shipping. Do not buy anything.',tests:{boundary:/strict upper limit|equal.{0,20}(?:exclu|reject)|(?:exclu|reject).{0,40}equal|strictly less/i,fees:/fees|shipping|charges/i}},
 {name:'scheduling',task:'Build and test a volunteer shift scheduling app. Let staff assign and release shifts, prevent overlapping assignments and give me a working prototype.',depth:'mega',tests:{negative:/fail|empty|conflict|overlap|duplicate|simultaneous|invalid|twice/i,positive:/happy path|main (?:path|interaction|flow)|normal|success|valid (?:input|case)|working (?:flow|interaction)|typical|expected path/i}},
 {name:'launch',task:'Plan a six-week product launch for a reusable lunchbox. Compare two channels, set a weekly success measure and define when to shift effort.',depth:'mega',tests:{strategy:/audience|customer|channel|week|milestone|timeline|owner|phase|distribution/i,decision:/metric|measure|target|threshold|criteria|trade.off|indicator|success|baseline|performance/i}},
 {name:'film',task:'Plan a 12-second stop-motion video of a pear ripening overnight. Include a shot list with framing, lighting and exact timings. No narration.',depth:'mega',tests:{visual:/camera|lens|frame|shot|lighting|composition/i,timing:/duration|timing|timecode|runtime|seconds|animation clock|time budget/i}},
 {name:'repair',task:'Diagnose and fix an import bug that silently skips the last row. Reproduce it, add a regression test and verify older CSV files still load.',depth:'mega',tests:{reproduce:/reproduc|failing test|failing case|demonstrate the failure/i,regression:/regression|nearby|existing|earlier|still pass|unchanged|unaffected|compatib/i}},
 {name:'efficiency',task:'Design a benchmark to reduce AI token usage without losing answer quality. Compare the old prompt with a rewrite on the same 20 requests. Report speed and correctness.',depth:'mega',tests:{paired:/baseline|before and after|same (?:tasks|cases|inputs|criteria|conditions|test)|fixed|paired|constant/i,quality:/quality|grade|pass|regress|correct|acceptance|accuracy|score/i}},
 {name:'mega-trigger',prefix:mega,task:'Draft one paragraph inviting readers to a bookstore event using attached notes. Output one paragraph only.',depth:'mega',tests:{shape:concise,source:/evidence|source|material|supplied|notes|provided/i}},
 {name:'compact-control',task:'Build and test a volunteer shift scheduling app. Let staff assign and release shifts, prevent overlapping assignments and give me a working prototype.',depth:'compact',options:{mode:'compact'},tests:{test:/empty|failure|case|test|flow/i}},
 {name:'mega-control',task:'Give me three title ideas for a herb garden guide.',depth:'mega',options:{mode:'mega'},tests:{}},
 {name:'question',prefix:'',task:'What does “Create a Genesis prompt for…” mean?',status:'ignored',tests:{}},
 {name:'empty',prefix:'',task:'Create a Genesis prompt for',status:'empty',tests:{}}
];

function assess(run) {
  const findings=[];
  for(const c of cases){
   const inp=(c.prefix??trigger)+c.task;
   const a=run(c,inp); const result=a.prompt||'';
   const tail=result.replace(c.task,'').replace(/^Task\s*/,'').trim(); const words=tail.split(/\s+/).filter(Boolean).length;
   const tests={status:a.status===(c.status||'ready')};
   if(c.status)tests.no_prompt=result==='';
   else{
     tests.verbatim=result.includes(c.task);tests.context=c.name==='quote'||!funding.test(tail);
     tests.check_and_repair=/(?:check|test|verify|compare|confirm|validate|inspect|review|count)/i.test(tail)&&/(?:fix|repair|correct|revise|recheck|retry|rerun|repeat|retest)/i.test(tail);
     for(const [key,rx] of Object.entries(c.tests)) tests[key]=rx.test(tail);
     if(c.depth==='compact')tests.concise=words<=100;
     if(c.depth==='mega')tests.structured=tail.split(/\n/).filter(l=>/^[A-Z][A-Za-z0-9 /&-]{1,23}$/.test(l)).length>=2;
   }
   findings.push({name:c.name,task:c.task,originalInput:inp,opts:c.options||null,expectedDepth:c.depth||null,actualDepth:a.mode||null,wordsAdded:words,checks:tests,contentPassed:Object.values(tests).every(Boolean),prompt:result});
  }
  const active=findings.filter(c=>c.expectedDepth);
  return {cases:findings.length, passed:findings.filter(c=>c.contentPassed).length,
    matchedDepth:active.some(c=>c.actualDepth)?active.filter(c=>c.actualDepth===c.expectedDepth).length:null,
    depthCases:active.length,findings};
}
function compare() {
  const before=assess(c=>v1[c.name]);
  const after=assess((c,input)=>draft(input,c.options));
  return {before,after};
}
if(require.main===module){
  const {before,after}=compare();
  console.table(after.findings.map((item,i)=>({
    case:item.name,original:before.findings[i].contentPassed,current:item.contentPassed,
    mode:item.actualDepth,addedWords:item.wordsAdded,
    missing:Object.keys(item.checks).filter(k=>!item.checks[k]).join(', ')
  })));
  console.log('Prompt content checks',before.passed+'/'+before.cases,'->',after.passed+'/'+after.cases);
  console.log('Depth choices',after.matchedDepth+'/'+after.depthCases);
  if(after.passed!==after.cases || after.matchedDepth!==after.depthCases) process.exitCode=1;
}
module.exports={compare};
