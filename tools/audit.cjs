'use strict';
// Independent arithmetic by lesson ID. Never evaluate a formula from lesson text.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('../study-hub/vendor/js-yaml-4.3.3.min.js');
const {ContentAdapter, Assessment, levelPlan, assessmentBank} = require('../study-hub/app.js');
const catalog = require('../study-hub/topics.json');
const models = new Map();
function model(names, calculate) {
  for(const name of names.split(' ')) models.set(name, calculate);
}
model('math-functions math-systems-linear math-limits-derivatives calculus-1 cat-abstract',(x,y)=>2*x+y);
model('math-quadratics',(x,y)=>x*x+y);
model('math-trigonometry precalculus',(x,y)=>x*x+y*y);
model('stats-descriptive',(x,y)=>(x+y)/2);
model('stats-probability-counting physics-units-vectors-kinematics physics-newtons-laws-fbd physics-work-energy-power physics-momentum-collisions physics-torque-rotation earth-science physical-science physics-2 chemistry-1 empowerment-tech ict programming physics-engineers ergonomics supply-chain facilities arts-design',(x,y)=>x*y);
model('stats-discrete-distributions simulation',(x,y)=>x*y/10);
model('stats-normal-zscores stats-sampling-hypothesis chemistry-2 engineering-management cat-science',(x,y)=>x/y);
model('general-math',(x,y)=>3*x+y);
model('probability quality-control',(x,y)=>x/(x+y));
model('drrr industrial-arts',(x,y)=>10*x*y);
model('basic-calculus',(x,y)=>3*x*x+y);
model('biology-1 break-even',(x,y)=>100*x/y);
model('biology-2',(x,y)=>x/(2*10*y));
model('physics-1',(x,y)=>x*y*y/2);
model('capstone practical-research-2 agri-fishery chemistry-engineers industrial-materials safety-management cat-math gas-data',(x,y)=>100*x/(x+y));
model('home-economics ie-lab',(x,y)=>10*x/y);
model('calculus-2',(x,y)=>x*(x+y));
model('engineering-drawing',(x,y)=>100*x+y);
model('engineering-economy',(x,y)=>x/(1+y/100));
model('or-1',(x,y)=>3*x+2*y);
model('or-2',(x,y)=>1/((2*x+y)-x));
model('production-planning sports',(x,y)=>60*x/y);
model('methods-engineering',(x,y)=>x/(1-y/100));
model('engineering-math',(x,y)=>x*2**y);
model('ie-statistics',(x,y)=>x-y);
model('lab-measurement',(x,y)=>Math.abs(x-y));

// These are regression keys for reviewed items, not a proof of semantic accuracy.
const keys = {
  'math-functions':'BABABB','math-quadratics':'AABAAA','math-systems-linear':'ABACBA',
  'math-trigonometry':'AAAAAA','math-limits-derivatives':'AABAAA','stats-descriptive':'BBBBBC',
  'stats-probability-counting':'CBCBBA','stats-discrete-distributions':'BBAABA',
  'stats-normal-zscores':'CCCBBA','stats-sampling-hypothesis':'ABABBA',
  'physics-units-vectors-kinematics':'BBABCB','physics-newtons-laws-fbd':'BBACCC',
  'physics-work-energy-power':'CCBABA','physics-momentum-collisions':'CBBBBB','physics-torque-rotation':'BBBBBC'
};
const challenges = {
  'general-math':16,probability:15,'earth-science':0.6,drrr:250,'physical-science':3,precalculus:5,
  'basic-calculus':54,'biology-1':60,'biology-2':0.5,'physics-1':16,'physics-2':6,'chemistry-1':9,
  'chemistry-2':0.2,capstone:6,'practical-research-2':50,'empowerment-tech':4,ict:180,'home-economics':25,
  'agri-fishery':82.5,'industrial-arts':120,'calculus-1':100,'calculus-2':'4/3','physics-engineers':75,
  'chemistry-engineers':12,'engineering-drawing':0.01,programming:15,'engineering-economy':-9.09,
  'or-1':21,'or-2':9,'industrial-materials':180,'quality-control':0.19,ergonomics:8,'production-planning':20,
  'supply-chain':2,'engineering-management':0.75,'safety-management':75,'methods-engineering':7.5,
  'engineering-math':3,'ie-statistics':2,'lab-measurement':0.2,'ie-lab':3,simulation:1.6,facilities:20,
  'cat-math':0,'cat-science':3.5,'cat-abstract':'East','cat-reading':'No',
  'skills-english-grammar-for-clear-meaning':'is','skills-english-vocabulary-in-context':'postpone',
  'skills-english-reading-and-writing-for-comprehension':'No'
};
function expected(prompt, f) {
  const read = re=>prompt.match(re)?.slice(1).map(Number);
  const simple = read(/Use x = (\d+) and y = (\d+)/);
  if (simple) return f(...simple);
  const corrected = read(/recorded y is (\d+)\. The original x of (\d+) was two units too high/);
  if (corrected) return f(corrected[1]-2,corrected[0]);
  const [a,b,c,d] = read(/A uses \((\d+), (\d+)\) and B uses \((\d+), (\d+)\)/);
  return f(c,d)-f(a,b);
}
function peak(items){
  const hits=new Map();
  for(const {question} of items){
    const key=question.toLowerCase().replace(/\d+(?:\.\d+)?/g,'#').replace(/\s+/g,' ').trim();
    hits.set(key,(hits.get(key)||0)+1);
  }
  return Math.max(0,...hits.values());
}
function audit(entry) {
  const id=entry.id;
  const raw=fs.readFileSync(path.join(__dirname,'..','study-hub',entry.path),'utf8');
  const topic={...ContentAdapter.parseTopicFile(raw,entry.path,entry,yaml),ready:true};
  const {meta}=topic, questions=meta.quiz||[];
  const all=assessmentBank(topic);
  const oldIds=Object.values(meta.legacy_item_ids||{});
  assert.equal(oldIds.length,new Set(oldIds).size,id);
  for(const prior of oldIds) assert.ok(all.some(q=>q.id===prior),id+'/'+prior);
  const bank=all.filter(i=>i.mode==='quiz');
  const saved=new Map(bank.map(i=>[i.id,i]));
  const cases=new Map(questions.filter(q=>q.id.startsWith('case-mc-')).map(q=>[q.id.split('-')[2],q.concept]));
  const f=models.get(id);
  let calculated=0, pairs=0, worked=0;
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length,id);
  for(const q of questions) {
    const label=id+'/'+q.id, item=saved.get(q.id);
    assert.ok(item && q.question.trim() && q.explanation?.trim(),label);
    if(q.choices) {
      const choices=q.choices.map((c,i)=>Assessment.choiceInfo(c,i));
      assert.equal(new Set(choices.map(c=>c.label.toLowerCase())).size,choices.length,label);
      assert.equal(choices.filter(c=>c.letter===q.answer).length,1,label);
      assert.equal(item.answer,choices.find(c=>c.letter===q.answer).label,label);
    } else assert.ok(Assessment.matchIdentification(q.answer,item),label);
    if(q.id.startsWith('model-')){
      const result=expected(q.question,f);
      const near=n=>Number.isFinite(+n)&&Math.abs(result-Number(n))<=0.00050000001;
      assert.ok(near(item.answer),label+' '+item.answer+' vs '+result);
      if(item.choices) assert.equal(item.choices.filter(near).length,1,label);
      const last=q.explanation.match(/(-?\d+(?:\.\d+)?)\.?\s*$/);
      assert.ok(last && near(last[1]),label+' explanation');
      calculated++;
    } else if(q.id.startsWith('case-')||q.id.startsWith('contrast-')){
      const indices=q.id.match(/\d+/g);
      const terms=indices.map(n=>cases.get(n));
      assert.ok(terms.every(Boolean),label);
      assert.equal(item.answer,terms.join(' / '),label);
      if(terms.length===2)pairs++;
    } else if(q.id==='challenge-1')assert.equal(String(q.answer),String(challenges[id]),label);
    else if(/^q[1-6]$/.test(q.id))assert.equal(q.answer,keys[id][Number(q.id[1])-1],label);
    else if(q.transfer && id==='math-functions')require('./functions-rounds.cjs').checkFunctions(q,item);
    else if(q.transfer)assert.equal(id,'general-math',label+' needs an independent application key');
    else assert.ok(q.starter,label+' missing reference');
  }
  for(const w of meta.worked_problems||[]){
    if(!f || !/^case-[12]$/.test(w.id))continue;
    const [,x,y]=w.given.match(/x = (\d+), y = (\d+)/);
    assert.ok(Math.abs(f(+x,+y)-Number(w.answer))<=0.00050000001,id+'/'+w.id);
    worked++;
  }
  const peaks=[];
  if(entry.capabilities.assessments){
    for(const level of ['easy','medium','hard']){
      for(let n=1;n<=10;n++){
        const {items,target}=levelPlan(topic,'quiz',level,n);
        assert.equal(items.length,target,id+'/'+level+'/'+n);
        assert.equal(new Set(items.map(q=>q.id)).size,target,id);
        if(n===1)peaks.push(peak(items));
      }
    }
  }
  return {id,questions:questions.length,calculated,pairs,worked,peaks};
}
module.exports = {audit};
if(require.main===module) process.stdout.write(JSON.stringify(catalog.map(audit)));
