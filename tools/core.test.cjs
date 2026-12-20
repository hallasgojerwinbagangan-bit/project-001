'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {Assessment,StudyState,Transfer,ContentAdapter,Navigation,CatalogSearch,LessonLoader,eligible} = require('../study-hub/app.js');
const catalog = require('../study-hub/topics.json');
test('identification preserves mathematical operators and SI prefixes', () => {
  const check = (typed, answer, aliases=[]) => Assessment.matchIdentification(typed,{answer,aliases});
  for(const [typed,key] of [['5','5!'],['n','n!'],['x + 4','x - 4'],['4.5','-4.5'],['3 mW','3 MW'],['3','3 N'],['Pa','pA'],['-1','1'],['0','1e-12']])assert.equal(check(typed,key),false,typed);
  for(const [typed,key] of [['5!','5!'],['x−4','x - 4'],['3.00m/s²','3 m/s^2'],['the Mean','mean'],['Net force','net-force'],['4E2 W','400 W']])assert.ok(check(typed,key),typed);
  assert.ok(check('velocity','speed with direction',['Velocity']));
  assert.equal(check('m','m/s'),false);
});
test('original subject contexts and assessment policy',()=>{
  assert.equal(catalog.filter(eligible).length,38);
  assert.ok(catalog.every(e=>e.capabilities.assessments===eligible(e)));
  assert.deepEqual(['senior_high','college_broad','review_college'].map(c=>catalog.slice(0,15).filter(e=>e.contexts.includes(c)).length),[10,15,12]);
  assert.deepEqual(ContentAdapter.validateCatalog(catalog),catalog);
  const bad=structuredClone(catalog);
  bad[0].prerequisites=[bad[1].id];bad[1].prerequisites=[bad[0].id];
  assert.throws(()=>ContentAdapter.validateCatalog(bad),/Cyclic/);
  assert.throws(()=>ContentAdapter.validateCatalog([...catalog,catalog[0]]));
});
test('GitHub Pages subfolder, legacy routes and PDF isolation',()=>{
  const base='https://example.org/project-001/';
  const t={meta:{id:'algebra'}};
  assert.equal(Navigation.pdfUrl(t,base),base+'pdfs/algebra.pdf');
  assert.equal(Navigation.pdfUrl({...t,pdf:'pdfs/b.pdf'},base),base+'pdfs/b.pdf');
  for(const pdf of ['../off.pdf','https://example.net/book.pdf','/wrong.pdf','bad.html'])assert.equal(Navigation.pdfUrl({...t,pdf},base),null);
  assert.equal(Navigation.parseRoute('#topic=phys-energy',id=>catalog.some(e=>e.id===id)).id,'physics-work-energy-power');
  assert.equal(Navigation.parseRoute('#topic=phys-energy',()=>true).id,'phys-energy');
});
test('legacy migration, UTF-8 and malformed progress',()=>{
  const old={lastTopic:'math-functions',bestQuiz:{'math-functions':78}};
  const code=x=>Buffer.from(JSON.stringify(x)).toString('base64');
  const migrated=Transfer.decodeProgress(code(old));
  assert.equal(migrated.schemaVersion,4);
  assert.deepEqual(migrated.bestQuiz,old.bestQuiz);
  const marks={terms:[{topicId:old.lastTopic,term:'Δt × ₱'}]};
  assert.deepEqual(Transfer.decodeProgress(Transfer.encodeProgress(migrated,marks)).bookmarks.terms,marks.terms);
  for(const change of [{bestQuiz:{bad:200}},{schemaVersion:9},{visited:[1]},{bookmarks:{topics:[1]}},{levels:{t:{quiz_easy:null}}},{mastery:{items:{abc:5}}},{rootCauses:{x:[]}}, {missedByTopic:{bad:'x'}}])assert.throws(()=>Transfer.decodeProgress(code({...old,...change})));
  assert.throws(()=>Transfer.decodeProgress('x'.repeat(4000001)));
  assert.equal(StudyState.normalizeProgress({}).schemaVersion,4);
});
test('on quota failure keep prior progress and bookmark mirror',()=>{
  for(const failed of ['p001_preimport','p001_bookmarks','p001_progress']){
    const values=new Map([['p001_progress','first'],['p001_bookmarks','original']]);
    const db={get:k=>values.get(k),remove:k=>values.delete(k),set:(k,v)=>k!==failed&&values.set(k,v)};
    assert.throws(()=>Transfer.storeImport(db,'second',{},'backup',false));
    assert.equal(values.get('p001_progress'),'first');
    assert.equal(values.get('p001_bookmarks'),'original');
  }
});
test('cached search fields and queue with rejected work',async()=>{
  const list=catalog.map(meta=>({meta,searchFields:CatalogSearch.indexed(meta)}));
  assert.equal(CatalogSearch.rankTopics(list,'ppc',['ppc'])[0].topic.meta.id,'production-planning');
  const enqueue=LessonLoader.createQueue(2);
  let count=0,peak=0;
  const out=await Promise.allSettled([0,1,2,3,4].map(n=>new Promise((resolve,reject)=>enqueue({
    resolve,reject,run:async()=>{count++;peak=Math.max(peak,count);await Promise.resolve();count--;if(n===2)throw Error('isolated');return n;}
  }))));
  assert.equal(peak,2);
  assert.deepEqual(out.map(x=>x.value),[0,1,undefined,3,4]);
});

test('Book distinguishes a missing PDF from an inconclusive response',()=>{
  const state=LessonLoader.bookletState;
  for(const s of [404,410])assert.equal(state(s,'text/html'),'missing');
  for(const s of [0,204,403,405,429,500,503])assert.equal(state(s,'application/pdf'),'unconfirmed');
  for(const type of [null,'','text/html','application/pdfx','image/application/pdf'])assert.equal(state(200,type),'unconfirmed');
  assert.equal(state(200,'Application/PDF; version=1.7'),'available');
});

test('classroom terms lead to relevant lessons without exposing the alias list',()=>{
  const list=catalog.map(meta=>({meta,searchFields:CatalogSearch.indexed(meta)}));
  const search=q=>CatalogSearch.rankTopics(list,q,q.split(' '));
  for(const query of ['gastos sa pagprint','printing cost','punsiyon','punsyon']){
    const hit=search(query)[0];
    assert.equal(hit.topic.meta.id,'math-functions');
    assert.ok(!hit.snippet.includes('punsiyon'));
  }
  assert.equal(search('probabilidad')[0].topic.meta.id,'stats-probability-counting');
  assert.deepEqual(search('algebra').map(x=>x.topic.meta.id).sort(),
    ['math-functions','math-quadratics','math-systems-linear']);
  assert.equal(search('matatag').length,0);
});
