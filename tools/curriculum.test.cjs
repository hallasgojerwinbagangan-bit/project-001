'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit}=require('./audit.cjs');
const catalog=require('../study-hub/topics.json');
test('all quiz keys, scored rounds, numeric variants and example calculations',()=>{
  const results=catalog.map(audit);
  assert.equal(results.filter(row=>row.peaks.length).length,38);
  assert.ok(results.reduce((sum,row)=>sum+row.calculated,0)>=2470);
});

test('reviewed problem statements preserve symbols, equations and assumptions',()=>{
  const fs=require('node:fs'),path=require('node:path');
  const read=id=>fs.readFileSync(path.join(__dirname,'../study-hub',catalog.find(t=>t.id===id).path),'utf8');
  for(const t of catalog){
    assert.doesNotMatch(read(t.id),/[Ff]orce in n =|torque in n m =|Frequency in hz|Current in a =|Size in decimal mb|Total copies of allele a in the sample|= = [0-9]|1 to drawing/,t.id);
  }
  const stats=read('stats-discrete-distributions');
  const none=0.98**10, one=10*0.02*0.98**9;
  for(const value of [none,one,none+one,1-none-one])assert.ok(stats.includes(value.toFixed(4)));
  assert.doesNotMatch(stats,/0\.1667\? No/);
  assert.match(read('stats-sampling-hypothesis'),/finite (?:positive )?variance/);
  const systems=read('math-systems-linear');
  assert.match(systems,/two lines in the plane/);
  assert.match(systems,/4 − 4\/3 = 8\/3/);
  assert.doesNotMatch(systems,/C fails\s+the first equation/);
});
