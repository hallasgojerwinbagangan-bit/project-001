'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {Transfer, Navigation} = require('../study-hub/app.js');
const ids = new Set(require('../study-hub/topics.json').map(t => t.id));
const known = id => ids.has(id);
const code = data => Buffer.from(JSON.stringify(data)).toString('base64');

test('an unsuccessful import leaves all prior records byte-identical', () => {
  for (const key of ['p001_preimport', 'p001_bookmarks', 'p001_progress','p001_checkpoint_v1']) {
    for (const absent of [true, false]) {
      const data = new Map([['p001_progress','current']]);
      if (!absent) {
        data.set('p001_preimport','older');
        data.set('p001_checkpoint_v1','current');
        data.set('p001_bookmarks','old marks');
      }
      const before = new Map(data);
      const db = {get:k=>data.get(k) ?? null, remove:k=>data.delete(k),
        set:(k,v)=>k !== key && data.set(k,v)};
      assert.throws(()=>Transfer.storeImport(db,'new',{topics:[]},'current',false));
      assert.deepEqual(data,before);
    }
  }
});

test('a v3 retired checklist survives import and re-export without reactivating grading', () => {
  const row={done:[0,1],box:1,streak:1,last:1700000001000,due:1700086401000,weak:false,cause:null};
  const old={schemaVersion:3,lastTopic:'math-functions',bestQuiz:{'math-functions':79},playbooks:{'skills-0':row}};
  const first=Transfer.decodeProgress(code(old));
  const second=Transfer.decodeProgress(Transfer.encodeProgress(first,{}));
  assert.deepEqual(second.playbooks,old.playbooks);
  assert.deepEqual(second.bestQuiz,old.bestQuiz);
  assert.throws(()=>Transfer.decodeProgress(code({...old,playbooks:{'skills-0':{done:[-1]}}})));
});

test('every historical link ID resolves in packs, summary, history and bookmarks', () => {
  for(const alias of ['phys-energy','phys-rotation','phys-kinematics','phys-dynamics','phys-momentum',
    'stats-probability','stats-normal','stats-random-variables','stats-sampling-inference']){
    const current=Navigation.parseRoute('#topic='+alias, known).id;
    assert.ok(known(current));
    assert.deepEqual(Navigation.packIds([alias,current],known),[current]);
    const raw=Transfer.decodeProgress(code({lastTopic:alias,bestQuiz:{[alias]:87},visited:[alias],
      missedByTopic:{[alias]:['q']},bookmarks:{topics:[alias],terms:[{topicId:alias,term:'x'}]}}));
    const mapped=Navigation.resolveProgress(raw,known);
    assert.equal(mapped.lastTopic,current);
    assert.deepEqual(mapped.bestQuiz,{[current]:87});
    assert.deepEqual(mapped.missedByTopic[current],['q']);
    assert.deepEqual(mapped.visited,[current]);
    assert.deepEqual(mapped.bookmarks.topics,[current]);
    assert.equal(mapped.bookmarks.terms[0].topicId,current);
    assert.equal(Navigation.resolveProgress(raw,()=>true).lastTopic,alias);
  }
  assert.throws(()=>Navigation.packIds(['phys-energy','missing'],known));
  assert.throws(()=>Navigation.packIds([],known));
  const both={'phys-energy':95,'physics-work-energy-power':65};
  const mapped=Navigation.resolveProgress(Transfer.decodeProgress(code({bestQuiz:both})),known);
  assert.deepEqual(mapped.bestQuiz,both);
});

test('an intervening legacy write is neither replaced nor rolled back', () => {
  const data = new Map([['p001_progress','original'],['p001_preimport','older']]);
  const db = {
    get:k=>data.get(k) ?? null, remove:k=>data.delete(k),
    set(k,v) {
      data.set(k,v);
      if(k==='p001_bookmarks')data.set('p001_progress','other tab');
      return true;
    }
  };
  assert.throws(()=>Transfer.storeImport(db,'replacement',{},'original',false,
    ['original',null,null],'p001_recovery_1_test'));
  assert.deepEqual([...data],[['p001_progress','other tab'],['p001_preimport','older']]);
});

test('a closed tab leaves the former session and earlier undo available during import',()=>{
  const data=new Map([['p001_progress','original'],['p001_preimport','older']]);
  const phases=[], key='p001_recovery_1_test';
  const db={get:k=>data.get(k)??null, remove:k=>data.delete(k),
    set(k,v){data.set(k,v);phases.push(new Map(data));return true;}};
  Transfer.storeImport(db,'replacement',{},'original',false,['original',null,null],key);
  for(const phase of phases){
    if(phase.get('p001_preimport')==='original'){
      assert.equal(phase.get('p001_checkpoint_v1'),'replacement');
      assert.equal(phase.get('p001_progress'),'replacement');
    }else{
      assert.equal(phase.get('p001_preimport'),'older');
      assert.equal(phase.get(key),'original');
    }
  }
  assert.equal(data.has(key),false);
  assert.equal(data.get('p001_preimport'),'original');
});

test('damaged histories cannot disappear silently during normalization',()=>{
  const base={schemaVersion:4,lastTopic:null,bestQuiz:{}};
  for(const extra of [
    {missedByTopic:Object.fromEntries(Array.from({length:1001},(_,i)=>['topic-'+i,['q']]))},
    {mastery:{best:{topic:{quiz_unknown:85}}}},
    {levels:{topic:{quiz_easy:{completed:[1],best:{'11':100}}}}},
    {mastery:{items:{topic:{q:{mode:'quiz',difficulty:'easy',attempts:2,correct:1,streak:2}}}}}
  ])assert.throws(()=>Transfer.decodeProgress(code({...base,...extra})));
});

test('IE shelf preserves scores and bookmarks for retired IDs through an export', () => {
  const old = {lastTopic:'general-math',bestQuiz:{'general-math':80,'production-planning':90},
    bookmarks:{topics:['general-math','production-planning']}};
  const saved = Navigation.resolveProgress(Transfer.decodeProgress(code(old)),known);
  const recovered = Transfer.decodeProgress(Transfer.encodeProgress(saved,saved.bookmarks));
  assert.deepEqual(recovered.bestQuiz, old.bestQuiz);
  assert.deepEqual(recovered.bookmarks.topics, old.bookmarks.topics);
});
