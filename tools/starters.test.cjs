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
