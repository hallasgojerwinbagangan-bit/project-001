'use strict';
const assert = require('node:assert/strict');

// Independent references for the two first rounds. Keep explicit choice text
// as well as position so a shuffled answer or a changed label prompts review.
const choices = [
  'A hole at (4, 8)', '₱57', '(5, 8)', '0.8 × (50 − 5)', '−√y',
  'Open at 5, filled at 9', '−4 L/min', '(1, 5), (1, 6)', 'x ≤ 5',
  'The setup charge is paid once.', '{−1, 3}',
  'The fixed part of the price is ₱3.', '(−2, −5)', '4', 'The first result is outside the input set.',
  'y ≥ −4', 'Subtract 6, then divide by 3.', 'Both charge ₱45 for 12 pages.',
  'h must be nonzero.', 'Allow only 1 to 20 pages.'
];
const span = (a,b) => Array.from({length:b-a+1},(_,i)=>i+a);
const pages = span(1,50);
const bill = n => 3+2*n;
const height = t => 16-(t-4)**2;
const branch = x => x<0 ? x+4 : 3*x;
const solve = f => {
  const roots = span(-100,100).filter(f);
  assert.equal(roots.length,1);
  return roots[0];
};
const numeric = [
  3-5, 39-4*7, 15+3*(11-8), 5+5, span(-20,20).find(x=>2*x>=14),
  pages.filter(n=>Math.min(bill(n),43)===43).length,
  solve(x=>2*x+5===7), span(-50,50).filter(x=>2*x-10<=6).at(-1),
  solve(c=>4*(c-6)===5*36), (height(7)-height(2))/(7-2),
  span(-10,10).filter(x=>(x-3)*(x+8)===0).reduce((a,b)=>a+b),
  pages.filter(n=>n%4===0 && 9+2*n<=55).at(-1),
  new Set(span(0,8).map(x=>(x-4)**2)).size,
  solve(k=>2*3+k===5*3-4), solve(x=>x<=1&&(x-1)**2===36),
  5-2*8, 11+2*(-1-11)/(4+2),
  pages.filter(n=>22<bill(n)&&bill(n)<34).length,
  solve(b=>[0,1].every(x=>2*(3*x-8)+b===3*(2*x+b)-8)),
  pages.find(n=>32+3*Math.max(0,n-10)>50),
  solve(b=>b>3&&(b*b-9)/(b-3)===11),
  span(-4,4).filter(x=>Math.sqrt(9-x*x)>0).length,
  solve(n=>2*(4+3*n)+7===75), solve(x=>x!==1&&(x+3)**2+2===18),
  solve(a=>3+2*a===-5), Math.max(...span(-3,1).map(x=>9-(x-2)**2)),
  pages.filter(n=>bill(n)*0.75<=30).at(-1), -3*140/60,
  solve(n=>n>=1&&Math.min(10+4*n,34)===2*n), solve(x=>4-2*x===-6),
  branch(branch(-2)), span(-20,20).filter(x=>(x-2)**2===9).length,
  43*2+Math.ceil(43/20)*5, solve(v=>4*(100-v)-5*(80-v)===15),
  (2*12+6)/2-6-12
];

function checkFunctions(q, item) {
  const mc = !!q.choices;
  const list = mc ? choices : numeric;
  const index = Number(q.id.split('-').at(-1))-1;
  assert.ok(index>=0 && index<list.length, q.id);
  assert.equal(q.id,'graph-'+(mc?'mc-':'id-')+(index+1));
  assert.equal(q.difficulty,mc||index<5?'medium':'hard',q.id);
  assert.equal(item.answer,String(list[index]),q.id);
}
module.exports={checkFunctions};
