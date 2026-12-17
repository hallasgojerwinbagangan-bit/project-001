'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const yaml = require('../study-hub/vendor/js-yaml-4.3.3.min.js');
const {ContentAdapter, assessmentBank, levelPlan, measured} = require('../study-hub/app.js');
const catalog = require('../study-hub/topics.json');

// Review the decisions, distractors and key before adding a lesson here.
const keys = new Map([
  ['math-functions','BCADBACDCA'],
  ['general-math','DABCCBADBA'],
  ['production-planning','CBDACBDACB'],
  ['math-systems-linear','BDACABDCBA'],
  ['stats-descriptive','BDACBDACBA']
]);
const stem = q => q.toLowerCase().replace(/\d+(?:\.\d+)?/g,'#').replace(/\s+/g,' ').trim();
const topics = catalog.map(entry=>{
  const raw=readFileSync(resolve(__dirname,'..','study-hub',entry.path),'utf8');
  return {...ContentAdapter.parseTopicFile(raw,entry.path,entry,yaml),ready:true};
});
test('only reviewed lessons use the starter path and every eligible quiz has a full first round',()=>{
  for(const t of topics) {
    const bank=assessmentBank(t), id=t.meta.id;
    if(!measured(t)){assert.deepEqual(bank,[],id);continue;}
    assert.equal(t.meta.quiz.some(q=>q.starter),keys.has(id),id);
    for(const difficulty of ['easy','medium','hard']){
      const plan=levelPlan(t,'quiz',difficulty,1);
      assert.equal(plan.items.length,plan.target,id);
      assert.equal(new Set(plan.items.map(i=>i.id)).size,plan.target,id);
    }
  }
});
for(const [id,key] of keys) test(id+' starter blueprint, key and preserved practice',()=>{
  const topic=topics.find(t=>t.meta.id===id);
  const tagged=topic.meta.quiz.filter(q=>q.starter);
  const {items}=levelPlan(topic,'quiz','easy',1);
  assert.equal(items.length,10);
  assert.deepEqual(items.map(q=>q.id),tagged.map(q=>q.id));
  assert.equal(new Set(tagged.map(q=>q.concept)).size,10);
  const skills=['concept','application','calculation','error'];
  for(const skill of skills)assert.ok(tagged.filter(q=>q.starter===skill).length>=2,skill);
  for(const q of tagged)assert.ok(skills.includes(q.starter) && q.concept.trim() && q.explanation.trim() && !q.variant);
  for(const q of items){
    assert.equal(q.source,'Starter');
    assert.equal(q.difficulty,'easy');
    assert.equal(q.choices.length,4);
    assert.equal(new Set(q.choices).size,4);
    assert.ok(items.filter(i=>stem(i.question)===stem(q.question)).length<=3,q.question);
  }
  assert.equal(items.map(q=>'ABCD'[q.choices.indexOf(q.answer)]).join(''),key);
  const bank=assessmentBank(topic);
  const variants=bank.filter(q=>q.mode==='quiz' && q.difficulty==='easy' && q.source==='Applied review');
  assert.equal(variants.length,10);
  for(const difficulty of ['easy','medium','hard']){
    for(let level=difficulty==='easy'?2:1;level<=10;level++){
      assert.ok(levelPlan(topic,'quiz',difficulty,level).items.every(q=>q.source!=='Starter'));
    }
  }
});

test('general mathematics uses new decisions in level one, keeping old rotations beyond it',()=>{
  const t=topics.find(t=>t.meta.id==='general-math');
  const prev={...t,meta:{...t.meta,quiz:t.meta.quiz.filter(q=>!q.transfer&&!q.starter)}};
  const mid=levelPlan(t,'quiz','medium',1).items;
  const hard=levelPlan(t,'quiz','hard',1).items;
  const letter=q=>'ABCD'[q.choices.indexOf(q.answer)];
  assert.equal(mid.slice(0,20).map(letter).join(''),'CBADDBACACBDDCABBDAC');
  assert.deepEqual(mid.slice(20).map(q=>Number(q.answer)),[
    (69-24)/3, 76-4*13, (91-55)/(21-9), Math.floor((100-16)/5), 2*15-15
  ]);
  // Derive each result separately from the stored key. Strict vs inclusive
  // bounds, discrete orders and purchase increments change the rounding.
  const first=predicate=>Array.from({length:501},(_,i)=>i).find(predicate);
  const answers=[
    first(n=>42+2*n<18+3*n),first(n=>37+2*n<=12+5*n),
    first(n=>18+3*n-(42+2*n)>=12),Math.floor((155-22)/4),
    first(n=>n>0&&(30+3*n)/n<=4),first(n=>n>0&&(24+2*n)/n<3),
    (88-40)/(26-10), 40-10*(88-40)/(26-10), 40+7*(88-40)/(26-10),
    ((105-15)/3)/5, (3*18+3*42)-(18+3*42),
    2*(12+4*8)-(12+4*17), 18+3*32-(42+2*32),
    75-3*16, first(n=>25+3*n>100),Math.floor((91-10)/3/4)*4,
    Math.ceil(51/2)*3+12, Math.floor((88-13)/5)*2,
    2*(9+3*14)+6, 10+3*(7*4)+2*7,
    (20+2*23)-(5+3*23),first(n=>55+2*n-6<19+4*n),
    (85-25)/20, (129-9)/4-6, first(n=>3*(n+2)+12>=75),
    (35+2*20)-(10+3*20), first(n=>30+2*n<=90 && 30+2*n<6+3*n),
    (76-4*12)/2, Math.floor((146-2*16)/3), first(n=>n>0&&15+2*n<=5*n)
  ];
  assert.deepEqual(hard.map(q=>Number(q.answer)),answers);
  for(const group of [mid,hard]){
    assert.ok(group.every(q=>q.source==='Application'));
    assert.equal(new Set(group.map(q=>q.concept)).size,group.length);
    assert.equal(new Set(group.map(q=>stem(q.question))).size,group.length);
  }
  for(const d of ['easy','medium','hard'])for(let n=2;n<=10;n++){
    const ids=topic=>levelPlan(topic,'quiz',d,n).items.map(q=>q.id);
    assert.deepEqual(ids(t),ids(prev));
  }
});

test('Functions replaces only the two repeated rounds and retains every earlier item',()=>{
  const t=topics.find(t=>t.meta.id==='math-functions');
  const before={...t,meta:{...t.meta,quiz:t.meta.quiz.filter(q=>!q.transfer)}};
  const previous=assessmentBank(before), now=new Map(assessmentBank(t).map(q=>[q.id,q]));
  for(const old of previous)assert.deepEqual(now.get(old.id),old,old.id);
  assert.equal(now.size,previous.length+55);
  for(const d of ['easy','medium','hard'])for(let n=1;n<=10;n++){
    const round=topic=>levelPlan(topic,'quiz',d,n).items;
    if(n>1||d==='easy'){
      assert.deepEqual(round(t),round(before));
      continue;
    }
    const items=round(t);
    assert.equal(items.length,d==='medium'?25:30);
    assert.equal(new Set(items.map(q=>stem(q.question))).size,items.length);
    assert.equal(new Set(items.map(q=>q.concept)).size,items.length);
    assert.ok(items.every(q=>q.source==='Application'));
    const letters=items.filter(q=>q.type==='mc').map(q=>'ABCD'[q.choices.indexOf(q.answer)]).join('');
    assert.equal(letters,d==='medium'?'BDACCADBBADCACBDDBCA':'');
    for(const q of items.filter(q=>q.type==='id')){
      const {Assessment}=require('../study-hub/app.js');
      assert.ok(Assessment.matchIdentification(q.answer.replace('-','−')+'.00',q));
      for(const bad of [String(Number(q.answer)+1),q.answer+' pages',q.answer+'?',q.answer+'e999']){
        assert.ok(!Assessment.matchIdentification(bad,q),bad);
      }
    }
  }
});
