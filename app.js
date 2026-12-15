/* HAllWENG TOOL — static study space. No server-side services required. */
(() => {
  'use strict';

  const RELEASE = 'hallweng-20261215-flagship-r1';
  if (document.documentElement.dataset.p001AppRelease === RELEASE) return;
  document.documentElement.dataset.p001AppRelease = RELEASE;

  const $ = id => document.getElementById(id);
  const list = value => Array.isArray(value) ? value : [];
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const safeId = id => typeof id === 'string' && id.trim() === id && id.length > 0 && id.length <= 200 && !/[\u0000-\u001f\u007f]/.test(id) && !['__proto__', 'constructor', 'prototype'].includes(id) && !own(Object.prototype,id);
  const text = value => value == null ? '' : value instanceof Date ? value.toISOString().slice(0, 10) : typeof value === 'object' ? (Array.isArray(value) ? value.map(text).join(' · ') : '') : String(value);
  const esc = value => text(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); return true; } catch (_) { return false; } }
  };
  const SUBJECTS = ['Mathematics', 'Statistics and Probability', 'Physics'];
  const mobile = window.matchMedia('(max-width: 820px)');
  let toastTimer;
  let searchHits = [];
  let searchIndex = -1;
  let loading = false;
  let loaded = false;
  let quickReview = false;
  const CONTEXTS = ['Senior High', 'College (Broad)', 'Review for Upcoming College'];
  const storedContext = storage.get('p001_student_context');
  const contextAliases = {senior_high: CONTEXTS[0], college_broad: CONTEXTS[1], review_college: CONTEXTS[2]};
  let context = CONTEXTS.includes(storedContext) ? storedContext : (own(contextAliases, storedContext) ? contextAliases[storedContext] : CONTEXTS[1]);
  const pillars = Object.freeze(['academics', 'skills', 'business']);
  const PILLAR_INFO = Object.freeze({
    academics: { title: 'Academics', focus: 'Students', description: 'Mathematics, Statistics and Probability, and Physics.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5-9 5-9-5zm4 3v6c3 3 7 3 10 0v-6m4-3v8"/></svg>', planned: [] },
    skills: { title: 'Skills', focus: 'Freelancers', description: 'A workspace for building practical, independent professional skills.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v3h4v-3"/></svg>', planned: ['Service & Pricing Foundations', 'Client Communication', 'Portfolio & Proof', 'Getting Paid & Admin', 'Practical Skill Tracks'] },
    business: { title: 'Business', focus: 'Gold Standard — Aspiring Entrepreneurs', description: 'A workspace for building disciplined, evidence-based businesses.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 16v-4h4v4m2 0V8h4v8m2 0V4h4v12"/></svg>', planned: ['Validate the Opportunity', 'Offer, Pricing & Positioning', 'Operations & Systems', 'Finance & Cashflow', 'Growth & Distribution'] }
  });
  const validPillar = value => pillars.includes(value);
  let activePillar = validPillar(storage.get('p001_active_pillar')) ? storage.get('p001_active_pillar') : 'academics';
  // Main view is independent of the last persisted pillar. Review and bookmarks
  // are panel views: preserve the underlying reader/workspace when they open.
  let baseView = 'landing';
  let currentView = 'landing';
  const workspacePillar = () => validPillar(baseView) ? baseView : null;
  const hasAcademicContext = () => baseView === 'academics' || (baseView === 'topic' && activePillar === 'academics');
  function syncView() {
    currentView = panelView === 'review' || panelView === 'bookmarks' ? panelView : baseView;
    const root = document.documentElement;
    root.dataset.currentView = currentView;
    root.dataset.workspaceView = baseView;
    const showStudyLevel = hasAcademicContext() && (currentView==='academics'||currentView==='topic');
    root.dataset.academicContext = String(showStudyLevel);
    root.dataset.activePillar = activePillar;
    document.querySelector('.context-control').classList.toggle('hidden', !showStudyLevel);
    // No workspace badge on the neutral landing. The pillar heading already
    // identifies Skills and Business; do not create an empty mobile header row.
    const indicator = $('pillar-indicator');
    indicator.textContent = '';
    indicator.classList.add('hidden');
  }
  const pillarOf = topic => validPillar(topic?.meta?.pillar) ? topic.meta.pillar : 'academics';
  function activatePillar(id) {
    if (!validPillar(id)) return;
    if (activePillar !== id) { activeBook = null; openBook = null; bookFilter = ''; panelView = 'menu'; }
    activePillar = id;
    storage.set('p001_active_pillar', id);
    document.documentElement.dataset.activePillar = id;
  }
  let panelView = 'menu';
  let activeBook = null;
  let openBook = null;
  let bookFilter = '';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lowPower = (navigator.deviceMemory > 0 && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2);
  let swipe = null;
  let ignoreClickUntil = 0;
  let shelfScrollTimer;


  // Assessment adapter: no network, no generated numerical answer keys. IDs are
  // deterministic across reloads; authored IDs are retained for old bookmarks.
  const ASSESSMENT_LABELS = {quiz:'Quiz',practice:'Practice Problems',spot:'Spot the Mistake'};
  const LEVELS = ['easy','medium','hard'];
  function validMode(mode) { return ['quiz','practice','spot'].includes(mode); }
  function levelOf(value) { return ['easy','medium','hard'].includes(text(value).toLowerCase()) ? text(value).toLowerCase() : 'medium'; }
  function normalizeMastery(value) {
    const result={items:{},best:{}};
    if(!record(value)) return result;
    const count=(x,max=1000000)=>Number.isSafeInteger(x)&&x>=0?Math.min(x,max):0;
    const date=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=8640000000000000?x:0;
    for(const [tid,entries] of Object.entries(record(value.items)?value.items:{}).slice(0,1000)){
      if(!safeId(tid)||!record(entries))continue;
      const clean={};
      for(const [id,r] of Object.entries(entries).slice(0,1000)){
        if(!safeId(id)||!record(r)||!validMode(r.mode)||!['easy','medium','hard'].includes(r.difficulty))continue;
        const attempts=count(r.attempts); if(!attempts)continue;
        const correct=Math.min(attempts,count(r.correct)), streak=Math.min(correct,count(r.streak));
        clean[id]={mode:r.mode,difficulty:r.difficulty,attempts,correct,streak,box:Math.min(3,count(r.box)),last:date(r.last),due:date(r.due),cleared:streak>=2};
      }
      if(Object.keys(clean).length)result.items[tid]=clean;
    }
    for(const [tid,entries] of Object.entries(record(value.best)?value.best:{}).slice(0,1000)){
      if(!safeId(tid)||!record(entries))continue;
      const clean={};
      for(const [key,score] of Object.entries(entries)) if(/^(quiz|spot)_(easy|medium|hard)$/.test(key)&&typeof score==='number'&&Number.isFinite(score)&&score>=0&&score<=100)clean[key]=Math.round(score);
      if(Object.keys(clean).length)result.best[tid]=clean;
    }
    return result;
  }
  function answerKey(raw) {
    // Preserve signs, decimal points, units, mathematical operators, and order.
    // Never turn -4.5 into 4.5 or 1.5 into 15 by stripping punctuation.
    return text(raw).replace(/[²³]/g,c=>c==='²'?'^2':'^3').normalize('NFKC').toLowerCase().trim()
      .replace(/[−–]/g,'-').replace(/[×·⋅]/g,'*').replace(/÷/g,'/')
      .replace(/\bdelta\s*/g,'δ').replace(/δ\s*/g,'δ').replace(/[.!?]+$/g,'')
      .replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1')
      .replace(/\s+/g,' ').replace(/\s*([=+*/^(),;])\s*/g,'$1').trim();
  }
  function matchIdentification(value,item){
    const input=answerKey(value); if(!input)return false;
    const accepted=[item.answer,...list(item.aliases)];
    if(accepted.some(a=>answerKey(a)===input))return true;
    const prose=x=>/^[a-z][a-z ,.'’–-]*$/i.test(text(x).trim());
    const proseKey=x=>answerKey(x).replace(/\b(?:the|a|an)\s+/g,'').replace(/[,'’.!?-]/g,' ').replace(/\s+/g,' ').trim();
    if(prose(value)&&accepted.some(a=>prose(a)&&proseKey(a)===proseKey(value)))return true;
    // Numeric equivalence only for a single scalar with the same units/direction.
    // Bare numbers accepted only where the authored expected answer is unitless.
    const scalar=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(.*)$/;
    const x=input.match(scalar);
    return !!x && [item.answer,...list(item.aliases)].some(a=>{const y=answerKey(a).match(scalar);return y&&x[2]===y[2]&&Number.isFinite(+x[1])&&Number.isFinite(+y[1])&&+x[1]===+y[1];});
  }
  function stableItemId(mode,level,key){
    let hash=2166136261; for(let i=0;i<key.length;i++){hash^=key.charCodeAt(i);hash=Math.imul(hash,16777619);}
    return `derived-${mode}-${level}-${(hash>>>0).toString(36)}`;
  }
  const banks=new WeakMap();
  function assessmentBank(topic){
    if(banks.has(topic))return banks.get(topic);
    try {return deriveAssessmentBank(topic);}
    catch(error){console.warn('HAllWENG TOOL: assessment bank could not be prepared',topic.meta.id,error);banks.set(topic,[]);return [];}
  }
  function deriveAssessmentBank(topic){
    const m=topic.meta,items=[],ids=new Set(),questions=new Set();
    function add(item){
      if(!text(item.question).trim()||!safeId(item.id)||ids.has(item.id))return;
      if(item.type==='mc' && (item.choices.length<2||item.choices.filter(c=>c===item.answer).length!==1))return;
      if(item.type==='id'&&!text(item.answer).trim())return;
      const key=JSON.stringify([item.mode,item.difficulty,answerKey(item.question),item.type]);
      if(questions.has(key))return;questions.add(key);ids.add(item.id);items.push(item);
    }
    const terms=list(m.key_terms).filter(x=>text(x.term).trim()&&text(x.definition).trim());
    const formulas=list(m.formulas).filter(x=>text(x.name).trim()&&text(x.expr).trim());
    const problems=list(m.worked_problems).filter(x=>text(x.problem).trim()&&text(x.answer).trim());
    for(const {question:q,id} of quizEntries(topic)){
      const right=correctChoiceIndex(q),choices=list(q.choices).map((c,i)=>choiceInfo(c,i).label);
      if(right>=0)add({id,mode:'quiz',difficulty:levelOf(q.difficulty),type:'mc',question:text(q.question),choices,answer:choices[right],explanation:text(q.explanation)||`The original answer key identifies ${choices[right]}.`,source:'Authored'});
      else if(['id','identification'].includes(text(q.type).toLowerCase()))add({id,mode:'quiz',difficulty:levelOf(q.difficulty),type:'id',question:text(q.question),answer:text(q.answer),aliases:list(q.aliases||q.accepted_answers).map(text),explanation:text(q.explanation),source:'Authored'});
    }
    function mc(difficulty,question,answer,pool,explanation){
      answer=text(answer).trim();const others=[...new Set(pool.map(x=>text(x).trim()))].filter(x=>x&&answerKey(x)!==answerKey(answer));
      if(!answer||!others.length)return;
      const id=stableItemId('quiz',difficulty,question+'|'+answer);
      const choices=others.slice(0,3);choices.splice(parseInt(id.split('-').pop(),36)%(choices.length+1),0,answer);
      add({id,mode:'quiz',difficulty,type:'mc',question,choices,answer,explanation,source:'Derived from lesson'});
    }
    function ident(difficulty,question,answer,explanation,aliases=[]){
      add({id:stableItemId('quiz',difficulty,question+'|'+answer),mode:'quiz',difficulty,type:'id',question,answer:text(answer),aliases,explanation,source:'Derived from lesson'});
    }
    // Future authored practice/diagnostic schemas. Prefer valid authored items.
    for(const [index,p] of list(m.practice_problems).entries()){
      if(!text(p.problem||p.question)||!text(p.answer))continue;
      const difficulty=levelOf(p.difficulty);
      add({id:safeId(p.id)&&p.id.length<185?'practice-'+p.id:stableItemId('practice',difficulty,text(p.problem||p.question)),mode:'practice',difficulty,type:'practice',question:text(p.problem||p.question),answer:text(p.answer),given:text(p.given),required:text(p.required),steps:list(p.steps).map(text),note:text(p.common_mistakes),task:'Work through the problem before checking the solution.',source:'Authored'});
    }
    for(const p of list(m.spot_the_mistake)){
      const lines=list(p.steps||p.lines).map(text),flaw=p.flaw_index;
      if(!lines.length||!Number.isInteger(flaw)||flaw<0||flaw>=lines.length||!text(p.reason)||!text(p.correction))continue;
      const difficulty=levelOf(p.difficulty);
      add({id:safeId(p.id)&&p.id.length<190?'spot-'+p.id:stableItemId('spot',difficulty,text(p.question||p.problem)),mode:'spot',difficulty,type:'spot',question:text(p.question||p.problem),lines,flaw,reason:text(p.reason),correction:text(p.correction),explanation:text(p.explanation),source:'Authored'});
    }
    const names=terms.map(k=>k.term),defs=terms.map(k=>k.definition),fn=formulas.map(f=>f.name),fx=formulas.map(f=>f.expr);
    for(const k of terms){
      mc('easy',`Which key term matches this definition? ${text(k.definition)}`,k.term,names,text(k.definition));
      mc('medium',`Which definition is recorded for “${text(k.term)}”?`,k.definition,defs,`${text(k.term)}: ${text(k.definition)}`);
      ident('medium',`Name the key term described here: ${text(k.definition)}`,k.term,text(k.definition),list(k.aliases).map(text));
    }
    for(const f of formulas){
      mc('easy',`Which expression is listed for ${text(f.name)}?`,f.expr,fx,text(f.when));
      mc('medium',`Which named formula corresponds to ${text(f.expr)}?`,f.name,fn,text(f.when));
      if(text(f.when).trim()){
        mc('medium',`Which formula is recommended in this situation? ${text(f.when)}`,f.name,fn,`${text(f.name)}: ${text(f.expr)}`);
        ident('hard',`Write the formula expression for this application: ${text(f.when)}. Use the lesson's notation.`,f.expr,`${text(f.name)}: ${text(f.expr)}`,list(f.aliases).map(text));
      }
      ident('medium',`Name the formula represented by ${text(f.expr)}.`,f.name,text(f.when));
      ident('hard',`Write the complete expression for ${text(f.name)} using the lesson's symbols.`,f.expr,text(f.when),list(f.aliases).map(text));
    }
    // Authored hard MC can become identification without inventing an answer key.
    // Exact-answer phrasing is intentional; equivalent algebra is not symbolically solved.
    for(const q of items.slice().filter(q=>q.mode==='quiz'&&q.type==='mc'&&q.source==='Authored')){
      if(q.difficulty==='hard'&&!/^(?:which (?:of|statement|option|choice)|select|choose)/i.test(q.question))ident('hard',`${q.question} Give the answer using the lesson's notation.`,q.answer,q.explanation);
      if(q.difficulty==='medium'&&!/^(?:which (?:of|statement|option|choice)|select|choose)/i.test(q.question))ident('medium',`${q.question} Give the answer using the lesson's notation.`,q.answer,q.explanation);
    }
    for(const [index,p] of problems.entries()){
      const steps=list(p.steps).map(text).filter(Boolean),problem=text(p.problem),answer=text(p.answer),given=text(p.given),required=text(p.required),note=text(p.common_mistakes);
      const otherAnswers=problems.filter(x=>x!==p).map(x=>x.answer);
      mc('medium',`For this worked problem, which final result matches the solution? ${problem}`,answer,otherAnswers,steps.join('\n')||answer);
      if(steps.length>=3)mc('medium',`For this worked problem: ${problem}\nThe solution starts with: ${steps[0]} Which step follows next in the worked method?`,steps[1],steps.slice(2),steps.slice(0,2).join('\n'));
      // Only derive quantitative intermediate checks from explicitly labeled, single-scalar final results.
      for(const step of steps){
        const eq=step.lastIndexOf('=');const label=step.split(':')[0].trim();
        if(eq<0||!step.includes(':')||! /^(?:compute|find|solve|calculate|determine)/i.test(label))continue;
        const result=step.slice(eq+1).trim().replace(/\.$/,'');
        if(!/^[+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:\s+[a-zA-Z][^=]*)?$/.test(result))continue;
        if(/\b(?:and|or|instead|because)\b/i.test(result))continue;
        const aliases=[];const short=result.match(/^(.+?)\s+\([^()]+\)$/);if(short)aliases.push(short[1]);
        ident('hard',`${problem}\nIntermediate calculation: ${label}. Give the result with its sign and units as applicable.`,result,step,aliases);
      }
      ident('hard',`Solve: ${problem}\nRequired: ${required||'Final result'}. Give the complete final answer, including signs and units where applicable.`,answer,steps.join('\n')||answer,list(p.aliases).map(text));
      // Each difficulty uses the original problem with a different learning scaffold;
      // no unsupported parameter substitutions or fake calculated results.
      for(const difficulty of ['easy','medium','hard']){
        const task=difficulty==='easy'?'Identify the known values and required result, then follow the method.':difficulty==='medium'?'Solve independently before revealing the steps.':'Solve independently, then explain the method and check the common mistake or assumptions.';
        add({id:stableItemId('practice',difficulty,problem),mode:'practice',difficulty,type:'practice',question:problem,answer,given,required,steps,note,task,source:'Original worked problem · scaffold'});
      }
      // Diagnostic claims: deliberately false statements clearly marked as such.
      // Every correction is grounded in the authored solution, not a guessed answer.
      if(steps.length){
        const first=steps[0],last=steps[steps.length-1];
        // Find an actual numeric arithmetic result that can be altered safely.
        const arithmetic=steps.map((s,i)=>({s,i,m:s.match(/=\s*([+-]?\d+(?:\.\d+)?)(?=\s+(?:[a-zA-Z]|\()|\s*$)/)})).find(x=>x.m&&Number.isFinite(Number(x.m[1])));
        if(arithmetic){
          const {s,i,m:match}=arithmetic;const wrong=Number(match[1])===0?'1':String(-Number(match[1]));
          const start=match.index+match[0].lastIndexOf(match[1]);const flawed=s.slice(0,start)+wrong+s.slice(start+match[1].length);
          const lines=steps.map((step,j)=>j===i?flawed:step);
          add({id:stableItemId('spot','easy',problem+'sign'),mode:'spot',difficulty:'easy',type:'spot',question:problem,lines,flaw:i,reason:'The calculated sign or numerical result was changed.',correction:s,explanation:`Compare with the original worked step: ${s}`,source:'Derived diagnostic'});
        }else add({id:stableItemId('spot','easy',problem+'result'),mode:'spot',difficulty:'easy',type:'spot',question:problem,lines:[`Given: ${given||problem}`,`Claim: the required final answer does not need to be calculated or stated.`],flaw:1,reason:'The required result has not been supplied.',correction:answer,explanation:`The original worked answer is ${answer}.`,source:'Derived diagnostic'});
        add({id:stableItemId('spot','medium',problem+'rule'),mode:'spot',difficulty:'medium',type:'spot',question:problem,lines:[first,'Claim: the given quantities and required result may be ignored; the same procedure works regardless of the problem.',last],flaw:1,reason:'The method depends on the given quantities and what must be found.',correction:`Given: ${given||'Use the original problem statement.'}; Required: ${required||'Final result'}.`,explanation:note||steps.join('\n'),source:'Derived diagnostic'});
        if(steps.length>1||note)add({id:stableItemId('spot','hard',problem+'assumption'),mode:'spot',difficulty:'hard',type:'spot',question:problem,lines:[...steps.slice(0,-1),'Claim: the final reasoning step may be omitted because intermediate work always proves the required result.',`Proposed final answer: ${answer}`],flaw:Math.max(0,steps.length-1),reason:'The conclusion must follow from the complete reasoning; intermediate work alone does not establish it.',correction:last,explanation:note||`The final step in the original solution is: ${last}`,source:'Derived diagnostic'});
      }else{
        for(const difficulty of ['easy','medium','hard'])add({id:stableItemId('spot',difficulty,problem+'missing-answer'),mode:'spot',difficulty,type:'spot',question:problem,lines:[`Given: ${given||problem}`,`Claim: the required result can be omitted.`],flaw:1,reason:'The solution does not answer the stated requirement.',correction:answer,explanation:note||`The recorded final answer is ${answer}.`,source:'Original answer · diagnostic'});
      }
    }
    // When no worked examples exist, use the available authored quiz scenarios
    // rather than inventing parameter values or pretending a lesson has content.
    if(!problems.length){
      for(const q of items.slice().filter(x=>x.mode==='quiz'&&x.type==='mc'&&x.source==='Authored')){
        const wrong=q.choices.find(x=>x!==q.answer);
        for(const difficulty of ['easy','medium','hard']){
          const task=difficulty==='easy'?'Identify the question and attempt it before reading the explanation.':difficulty==='medium'?'Solve or explain independently using the lesson material.':'Justify your answer and explain why an alternative would fail.';
          add({id:stableItemId('practice',difficulty,q.id),mode:'practice',difficulty,type:'practice',question:q.question,answer:q.answer,given:'See original question.',required:'Give and justify the correct response.',steps:q.explanation?[q.explanation]:[],note:'',task,source:'Authored quiz scenario · scaffold'});
          if(wrong)add({id:stableItemId('spot',difficulty,q.id),mode:'spot',difficulty,type:'spot',question:q.question,lines:['Read the original problem and identify its required result.',`Proposed claim: ${wrong}`],flaw:1,reason:'The proposed claim conflicts with the authored answer key.',correction:q.answer,explanation:q.explanation,source:'Authored distractor · diagnostic'});
        }
      }
    }
    items.sort((a,b)=>(a.source==='Authored'?0:1)-(b.source==='Authored'?0:1));banks.set(topic,items);return items;
  }
  function assessmentItems(topic,mode,difficulty){
    const pool=assessmentBank(topic).filter(i=>i.mode===mode&&i.difficulty===difficulty);
    if(mode!=='quiz')return pool;
    if(difficulty==='easy')return pool.filter(i=>i.type==='mc').slice(0,10);
    if(difficulty==='medium')return [...pool.filter(i=>i.type==='mc').slice(0,20),...pool.filter(i=>i.type==='id').slice(0,5)];
    return pool.filter(i=>i.type==='id').slice(0,30);
  }
  function recordAssessment(topic,item,correct){
    const tid=topic.meta.id,mastery=state.progress.mastery;
    const rows=mastery.items[tid]||(mastery.items[tid]={});
    const prev=rows[item.id]||{attempts:0,correct:0,streak:0,box:0};
    const box=correct?Math.min(3,prev.box+1):0,streak=correct?prev.streak+1:0,now=Date.now();
    rows[item.id]={mode:item.mode,difficulty:item.difficulty,attempts:prev.attempts+1,correct:prev.correct+(correct?1:0),streak,box,last:now,due:now+[0,1,3,7][box]*86400000,cleared:streak>=2};
    if(item.mode==='quiz'){
      const pending=new Set(list(state.progress.missedByTopic[tid]));
      if(correct)pending.delete(item.id);else pending.add(item.id);
      if(pending.size)state.progress.missedByTopic[tid]=[...pending];else delete state.progress.missedByTopic[tid];
    }
    if(!state.progress.visited.includes(tid))state.progress.visited.push(tid);
    saveProgress();
  }
  function reviewItems(){
    const endOfDay=new Date();endOfDay.setHours(23,59,59,999);
    const result=[],now=endOfDay.getTime(),mastery=state.progress.mastery;
    for(const topic of state.topics){
      const tid=topic.meta.id,rows=mastery.items[tid]||{},legacy=new Set(list(state.progress.missedByTopic[tid]));
      if(!Object.keys(rows).length&&!legacy.size)continue;
      for(const item of assessmentBank(topic)){
        const r=rows[item.id]; if(!r&&!legacy.has(item.id))continue;
        const accuracy=r?r.correct/r.attempts:0;
        result.push({topic,item,r,accuracy,due:!r||r.due<=now,weak:legacy.has(item.id)||!!r&&(!r.cleared||accuracy<.8)});
      }
    }
    return result.sort((a,b)=>a.accuracy-b.accuracy||(a.r?.due||0)-(b.r?.due||0));
  }
  function masteryPanel(){
    const items=reviewItems(),due=items.filter(r=>r.due),weak=items.filter(r=>r.weak),best=state.progress.mastery.best;
    const row=r=>`<button class="queue-topic" type="button" data-review-topic="${esc(r.topic.meta.id)}" data-review-item="${esc(r.item.id)}"><span><strong>${esc(r.topic.meta.title)}</strong><small>${esc(ASSESSMENT_LABELS[r.item.mode])} · ${esc(r.item.difficulty)} · ${r.r?Math.round(r.accuracy*100)+'% accuracy':'Previous mistake'}</small><small>${esc(r.item.question.slice(0,85))}</small></span><span aria-hidden="true">→</span></button>`;
    const summary=Object.entries(best).filter(([id])=>topicById(id)).map(([id,scores])=>`<p class="when"><strong>${esc(topicById(id).meta.title)}</strong><br>${Object.entries(scores).map(([k,v])=>`${esc(k.replace('_',' '))}: ${v}%`).join(' · ')}</p>`).join('');
    const breakdown=['quiz','practice','spot'].map(mode=>{
      const modes=items.filter(r=>r.item.mode===mode&&r.r);
      if(!modes.length)return '';
      return `<p class="when"><strong>${esc(ASSESSMENT_LABELS[mode])}</strong><br>${['easy','medium','hard'].map(level=>{const group=modes.filter(r=>r.item.difficulty===level);return group.length?`${level}: ${group.filter(r=>r.r.cleared).length}/${group.length} cleared`:'';}).filter(Boolean).join(' · ')}</p>`;
    }).join('');
    const masteredTopics=state.topics.filter(t=>{const records=Object.values(state.progress.mastery.items[t.meta.id]||{});return records.length>0&&records.every(r=>r.cleared);}).length;
    return `<section class="queue-section"><h3>Assessment mastery</h3><p>${new Set(items.map(x=>x.topic.meta.id)).size} topics assessed · ${items.filter(x=>x.r?.cleared).length}/${items.length} reviewed items cleared · ${masteredTopics} topics with all attempted items cleared</p><p class="queue-note">Correct responses advance boxes 0–3; review intervals are now, 1, 3 and 7 days. Two consecutive correct responses clear an item. Topic counts describe attempted items, not full syllabus mastery.</p>${breakdown}${summary}</section><section class="queue-section"><h3>Due today (${due.length})</h3>${due.length?due.map(row).join(''):'<p class="queue-note">No scheduled reviews due. Use Quiz, Practice or Spot the Mistake to start a review plan.</p>'}</section><section class="queue-section"><h3>Weak spots (${weak.length})</h3>${weak.length?weak.map(row).join(''):'<p class="queue-note">No recorded weak spots yet.</p>'}</section><section class="queue-section"><h3>Recommended next</h3>${(due[0]||weak[0])?row(due[0]||weak[0]):'<p class="queue-note">Choose a topic and try an assessment.</p>'}</section>`;
  }
  let assessmentSession=null;
  function openAssessment(topic,mode,subset=null){
    if(!topic||!validMode(mode))return;
    const trigger=$('assessment-modal').open?assessmentSession?.trigger:document.activeElement;
    assessmentSession={topic,mode,difficulty:subset?.[0]?.difficulty||'easy',subset,trigger};
    $('assessment-topic').textContent=topic.meta.title;
    $('assessment-title').textContent=ASSESSMENT_LABELS[mode];
    renderAssessment();showDialog($('assessment-modal'));$('assessment-modal').scrollTop=0;$('assessment-close').focus({preventScroll:true});
  }
  function closeAssessment(){
    const trigger=assessmentSession?.trigger;closeDialog($('assessment-modal'));assessmentSession=null;$('assessment-content').replaceChildren();renderSidebar();renderResume();
    if(trigger?.isConnected&&!trigger.closest('[inert]'))trigger.focus({preventScroll:true});else $('jump-quiz')?.focus({preventScroll:true});
  }
  function renderAssessment(){
    const session=assessmentSession;if(!session)return;
    const {topic,mode,difficulty,subset}=session;
    const items=subset||assessmentItems(topic,mode,difficulty),target=mode==='quiz'?{easy:10,medium:25,hard:30}[difficulty]:null;
    const box=$('assessment-content');
    const count=mode==='quiz'&&!subset?`Available: ${items.length} of ${target} target · ${items.filter(q=>q.type==='mc').length} multiple choice · ${items.filter(q=>q.type==='id').length} identification`: `${items.length} ${items.length===1?'item':'items'} available`;
    box.innerHTML=`<p class="muted">${subset?'Targeted review. Best full-quiz scores will not change.':mode==='practice'?'Learner-paced problem solving. No grade or timer.':'Answer each item, then check the explanation. No timer.'}</p>${subset?'':`<div class="assessment-levels" role="group" aria-label="Difficulty">${['easy','medium','hard'].map(l=>`<button type="button" data-level="${l}" aria-pressed="${l===difficulty}">${l[0].toUpperCase()+l.slice(1)}</button>`).join('')}</div>`}<p class="assessment-count" role="status">${esc(count)}</p>${!subset&&target&&items.length<target?'<p class="when">The lesson does not supply enough distinct, suitable questions for the full target. Available questions are shown without padding.</p>':''}<div id="assessment-items"></div><div id="assessment-status" aria-live="polite" role="status">${items.length?`0 of ${items.length} ${mode==='practice'?'completed':'answered'}`:'No suitable items are available at this level. Try a different difficulty or return to the reader.'}</div><button type="button" class="assessment-exit">← Back to reader</button>`;
    box.querySelector('.assessment-exit').onclick=closeAssessment;
    for(const b of box.querySelectorAll('[data-level]'))b.onclick=()=>{session.difficulty=b.dataset.level;renderAssessment();box.querySelector(`[data-level="${session.difficulty}"]`)?.focus();};
    const missed=[];let answered=0,correct=0;
    function finish(card,item,ok){
      if(card.dataset.done)return;card.dataset.done='1';answered++;if(ok)correct++;else missed.push(item);
      recordAssessment(topic,item,ok); const status=$('assessment-status');
      status.textContent=`${answered} of ${items.length} ${mode==='practice'?'completed':'answered'}`;
      if(answered===items.length){
        const pct=Math.round(correct/items.length*100),tid=topic.meta.id;
        if(!subset&&mode!=='practice'){
          const scores=state.progress.mastery.best[tid]||(state.progress.mastery.best[tid]={});const key=`${mode}_${difficulty}`;scores[key]=Math.max(scores[key]??-1,pct);
          if(mode==='quiz')state.progress.bestQuiz[tid]=Math.max(state.progress.bestQuiz[tid]??-1,pct);
          saveProgress();
        }
        status.textContent=mode==='practice'?`Completed ${answered}/${items.length}. ${correct} self-reported independent solutions; no grade recorded.`:`Score: ${correct}/${items.length} (${pct}%)`;
        if(missed.length){const b=document.createElement('button');b.type='button';b.className='primary-btn';b.textContent=`Review Missed ${mode==='quiz'?'Questions':'Items'} (${missed.length})`;b.onclick=()=>{openAssessment(topic,mode,missed.slice());$('assessment-modal').scrollTop=0;};status.append(document.createElement('br'),b);}
      }
    }
    items.forEach((item,i)=>{
      const card=document.createElement('section');card.className='quiz-card assessment-card';
      card.innerHTML=`<div class="card-kicker"><span>${i+1} / ${items.length} · ${esc(item.difficulty)}</span><span>${esc(item.source)}</span></div><div class="bookmark-card-heading"><h3>${esc(item.question)}</h3>${item.mode==='quiz'?bookmarkButton('questions',{topicId:topic.meta.id,questionId:item.id,question:item.question}):''}</div><div class="assessment-inputs"></div><div class="explanation hidden" aria-live="polite"></div>`;
      const inputs=card.querySelector('.assessment-inputs'),feedback=card.querySelector('.explanation');
      function showFeedback(ok,explanation){
        feedback.classList.remove('hidden');feedback.innerHTML=`<strong class="${ok?'assessment-correct':'assessment-wrong'}">${ok?'✔ Correct':'✘ Wrong'}</strong><p><strong>Why:</strong> ${esc(explanation)}</p>`;
        const copy=document.createElement('button');copy.type='button';copy.textContent='Copy explanation';copy.onclick=()=>copyText(`${topic.meta.title}\n${item.question}\n${explanation}`,'Explanation copied.');feedback.append(copy);
      }
      if(item.type==='mc'){
        inputs.classList.add('choices');const buttons=item.choices.map((choice,j)=>{const b=document.createElement('button');b.type='button';b.className='quiz-choice';b.innerHTML=`<span class="choice-letter">${String.fromCharCode(65+j)}</span><span class="choice-text">${esc(choice)}</span><span class="choice-feedback"></span>`;b.onclick=()=>{if(card.dataset.done)return;const ok=choice===item.answer;buttons.forEach((x,k)=>{x.disabled=true;if(item.choices[k]===item.answer||k===j){x.classList.add(item.choices[k]===item.answer?'correct':'wrong');x.querySelector('.choice-feedback').textContent=item.choices[k]===item.answer?'✔ Correct':'✘ Wrong';}});showFeedback(ok,`Answer: ${item.answer}. ${item.explanation||''}`);finish(card,item,ok);};inputs.append(b);return b;});
      }else if(item.type==='id'){
        inputs.innerHTML='<form class="identification-form"><label>Type your answer<input type="text" required autocomplete="off" spellcheck="false" placeholder="Answer in the lesson’s notation"></label><button type="submit" class="primary-btn">Check Answer</button></form><p class="when">Use the lesson’s symbols and units. Equivalent formatting is accepted; symbolic algebra is not evaluated.</p>';
        const form=inputs.querySelector('form'),input=form.querySelector('input');form.onsubmit=e=>{e.preventDefault();if(card.dataset.done||!input.value.trim())return;const ok=matchIdentification(input.value,item);form.querySelectorAll('input,button').forEach(b=>b.disabled=true);showFeedback(ok,`Accepted answer: ${item.answer}. ${item.explanation||''}`);finish(card,item,ok);};
      }else if(item.type==='practice'){
        inputs.innerHTML=`<p class="when">${esc(item.task)}</p><dl class="problem-data"><dt>Given</dt><dd>${esc(item.given||'See problem statement')}</dd><dt>Required</dt><dd>${esc(item.required||'Final answer')}</dd></dl><div class="practice-steps">${item.steps.map((step,j)=>`<div class="step-item"><strong>Step ${j+1}</strong>${esc(step)}</div>`).join('')}</div><button type="button" class="primary-btn practice-reveal">${item.steps.length?'Reveal Next Step':'Reveal Answer'}</button><div class="practice-answer hidden"><p><strong>Final answer:</strong> ${esc(item.answer)}</p>${item.note?`<p><strong>Common mistakes:</strong> ${esc(item.note)}</p>`:''}<p>How did you do?</p><div class="self-check"><button type="button" data-self="yes">Solved independently</button><button type="button" data-self="no">Need more practice</button></div></div>`;
        const reveal=inputs.querySelector('.practice-reveal');reveal.onclick=()=>{const next=inputs.querySelector('.step-item:not(.show)');next?.classList.add('show');if(!inputs.querySelector('.step-item:not(.show)')){inputs.querySelector('.practice-answer').classList.remove('hidden');reveal.disabled=true;reveal.textContent='Solution shown';}};
        for(const b of inputs.querySelectorAll('[data-self]'))b.onclick=()=>{if(card.dataset.done)return;inputs.querySelectorAll('[data-self]').forEach(x=>x.disabled=true);feedback.classList.remove('hidden');feedback.textContent=b.dataset.self==='yes'?'Independent solution recorded.':'Added to your weak spots.';finish(card,item,b.dataset.self==='yes');};
      }else if(item.type==='spot'){
        const whyDistractors=['The problem has no required result.','Every listed claim must be correct because it appears in a worked solution.'].filter(x=>x!==item.reason);
        const correctionDistractors=['Keep the flawed claim unchanged.','Skip the reasoning and copy an unrelated result.'].filter(x=>x!==item.correction);
        const options=(right,wrong)=>{const result=[...wrong];result.splice(i%(result.length+1),0,right);return result.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');};
        inputs.innerHTML=`<p class="when">This solution deliberately contains one flawed claim or step. Identify it, explain why, and select a correction.</p><ol class="diagnostic-lines">${item.lines.map(line=>`<li>${esc(line)}</li>`).join('')}</ol><form class="spot-form"><label>1. Which step is flawed?<select required name="flaw"><option value="">Select a step</option>${item.lines.map((_,j)=>`<option value="${j}">Step ${j+1}</option>`).join('')}</select></label><label>2. Why is it wrong?<select required name="reason"><option value="">Choose a reason</option>${options(item.reason,whyDistractors)}</select></label><label>3. What is the correction?<select required name="correction"><option value="">Choose a correction</option>${options(item.correction,correctionDistractors)}</select></label><button type="submit" class="primary-btn">Check reasoning</button></form>`;
        const form=inputs.querySelector('form');form.onsubmit=e=>{e.preventDefault();if(card.dataset.done)return;const fd=new FormData(form);const ok=Number(fd.get('flaw'))===item.flaw&&fd.get('reason')===item.reason&&fd.get('correction')===item.correction;form.querySelectorAll('select,button').forEach(x=>x.disabled=true);showFeedback(ok,`Step ${item.flaw+1}: ${item.reason} Correction: ${item.correction}. ${item.explanation||''}`);finish(card,item,ok);};
      }
      $('assessment-items').append(card);
    });
  }

  function normalizeProgress(value) {
    if (!record(value)) value = {};
    const bestQuiz = {};
    if (record(value.bestQuiz)) {
      for (const [id, score] of Object.entries(value.bestQuiz)) {
        if (safeId(id) && typeof score === 'number' && Number.isFinite(score) && score >= 0 && score <= 100) {
          bestQuiz[id] = Math.round(score);
        }
      }
    }
    const lastTopic = safeId(value.lastTopic) ? value.lastTopic : null;
    const visited = [...new Set([...list(value.visited).filter(safeId), ...Object.keys(bestQuiz), ...(lastTopic ? [lastTopic] : [])])];
    const missedByTopic = {};
    if (record(value.missedByTopic)) {
      for (const [id, ids] of Object.entries(value.missedByTopic)) {
        if (!safeId(id) || !Array.isArray(ids)) continue;
        const clean = [...new Set(ids.filter(safeId))];
        if (clean.length) missedByTopic[id] = clean;
      }
    }
    return { lastTopic, bestQuiz, visited: [...new Set([...visited, ...Object.keys(missedByTopic)])], missedByTopic, schemaVersion: 2, mastery: normalizeMastery(value.mastery), ...(record(value.bookmarks) ? {bookmarks: value.bookmarks} : {}) };
  }

  function readProgress() {
    try { return normalizeProgress(JSON.parse(storage.get('p001_progress') || '{}')); }
    catch (_) { return normalizeProgress(null); }
  }

  const state = { topics: [], currentId: null, progress: readProgress() };

  // Bookmarks are independent of progress imports and quiz scores.
  const BOOKMARK_KEY = 'p001_bookmarks';
  const BOOKMARK_TYPES = ['topics', 'formulas', 'terms', 'questions'];
  const bookmarkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>';
  const cleanBookmarkText = value => typeof value === 'string' ? value.trim().slice(0, 12000) : '';

  function cleanBookmark(kind, item) {
    if (kind === 'topics') return safeId(item) ? item : null;
    if (!record(item) || !safeId(item.topicId)) return null;
    const topicId = item.topicId;
    if (kind === 'formulas') {
      const name = cleanBookmarkText(item.name), expr = cleanBookmarkText(item.expr);
      return name || expr ? { topicId, name, expr } : null;
    }
    if (kind === 'terms') {
      const term = cleanBookmarkText(item.term);
      return term ? { topicId, term } : null;
    }
    if (kind === 'questions' && safeId(item.questionId)) {
      return { topicId, questionId: item.questionId, question: cleanBookmarkText(item.question) };
    }
    return null;
  }

  function bookmarkIdentity(kind, item) {
    if (kind === 'topics') return item;
    if (kind === 'formulas') return JSON.stringify([item.topicId, item.name, item.expr]);
    if (kind === 'terms') return JSON.stringify([item.topicId, item.term]);
    return JSON.stringify([item.topicId, item.questionId]);
  }

  function normalizeBookmarks(value) {
    const result = { topics: [], formulas: [], questions: [], terms: [] };
    if (!record(value)) return result;
    for (const kind of BOOKMARK_TYPES) {
      const seen = new Set();
      for (const raw of list(value[kind])) {
        const item = cleanBookmark(kind, raw);
        if (item === null) continue;
        const key = bookmarkIdentity(kind, item);
        if (!seen.has(key)) { seen.add(key); result[kind].push(item); }
      }
    }
    return result;
  }

  function readBookmarks() {
    try { const saved = storage.get(BOOKMARK_KEY); return normalizeBookmarks(saved === null ? state.progress.bookmarks : JSON.parse(saved)); }
    catch (_) { return normalizeBookmarks(null); }
  }
  let bookmarks = readBookmarks();
  if (own(state.progress, 'bookmarks')) state.progress.bookmarks = normalizeBookmarks(state.progress.bookmarks);
  if (storage.get(BOOKMARK_KEY) === null && record(state.progress.bookmarks)) storage.set(BOOKMARK_KEY, JSON.stringify(bookmarks));
  const bookmarkCount = () => BOOKMARK_TYPES.reduce((sum, kind) => sum + bookmarks[kind].length, 0);
  const bookmarkIndex = (kind, item) => bookmarks[kind].findIndex(saved => bookmarkIdentity(kind, saved) === bookmarkIdentity(kind, item));
  const bookmarkLabel = kind => ({ topics: 'topic', formulas: 'formula', terms: 'key term', questions: 'question' })[kind];

  function bookmarkButton(kind, raw) {
    const item = cleanBookmark(kind, raw);
    if (item === null) return '';
    const saved = bookmarkIndex(kind, item) >= 0;
    const label = `${saved ? 'Remove' : 'Save'} ${bookmarkLabel(kind)} bookmark`;
    return `<button type="button" class="bookmark-toggle" data-bookmark-kind="${kind}" data-bookmark-item="${esc(JSON.stringify(item))}" aria-pressed="${saved}" aria-label="${label}" title="${label}">${bookmarkIcon}</button>`;
  }

  function readBookmarkButton(button) {
    const kind = button.dataset.bookmarkKind;
    if (!BOOKMARK_TYPES.includes(kind)) return null;
    try {
      const item = cleanBookmark(kind, JSON.parse(button.dataset.bookmarkItem));
      return item === null ? null : { kind, item };
    } catch (_) { return null; }
  }

  function syncBookmarkButtons() {
    for (const button of document.querySelectorAll('.bookmark-toggle')) {
      const value = readBookmarkButton(button);
      if (!value) continue;
      const saved = bookmarkIndex(value.kind, value.item) >= 0;
      const label = `${saved ? 'Remove' : 'Save'} ${bookmarkLabel(value.kind)} bookmark`;
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', label); button.title = label;
    }
    const badge = $('bookmark-count');
    if (badge) { badge.textContent = bookmarkCount(); badge.classList.toggle('hidden', !bookmarkCount()); }
  }

  function changeBookmark(kind, item, removeOnly = false) {
    const index = bookmarkIndex(kind, item);
    if (index >= 0) bookmarks[kind].splice(index, 1);
    else if (!removeOnly) bookmarks[kind].push(item);
    else return;
    const saved = storage.set(BOOKMARK_KEY, JSON.stringify(bookmarks));
    if (own(state.progress, 'bookmarks')) saveProgress();
    syncBookmarkButtons();
    if (panelView === 'bookmarks') {
      const scroll = $('sidebar').scrollTop;
      renderSidebar(); $('sidebar').scrollTop = scroll;
      if (removeOnly) ($('topic-nav').querySelector('[data-bookmark-remove]') || $('back-menu'))?.focus({preventScroll:true});
    }
    notify(saved ? (index >= 0 ? 'Bookmark removed.' : 'Bookmark saved on this browser.') : 'Bookmark changed for this session only. Local storage is unavailable.');
  }

  function renderBookmarks(nav) {
    const groups = [
      ['Saved Topics', ['topics']],
      ['Saved Formulas / Key Terms', ['formulas', 'terms']],
      ['Saved Quiz Questions', ['questions']]
    ];
    const row = (kind, item, index) => {
      const topicId = kind === 'topics' ? item : item.topicId;
      const topic = topicById(topicId);
      const title = topic?.meta.title || topicId;
      const detail = kind === 'formulas' ? `<strong>${esc(item.name)}</strong><code>${esc(item.expr)}</code>` : kind === 'terms' ? `<strong>${esc(item.term)}</strong>` : kind === 'questions' ? `<p>${esc(item.question || 'Saved question')}</p>` : '';
      const action = kind === 'topics' ? 'Open' : kind === 'questions' ? 'Go to quiz' : 'Open topic';
      return `<article class="bookmark-row"><h4>${esc(title)}</h4><small>${esc(topic?.meta.subject || 'Topic currently unavailable')}${topic && !topicRelevant(topic) ? ' · Outside study level' : ''}</small>${detail}<div class="bookmark-row-actions"><button type="button" data-bookmark-open="${kind}:${index}" ${topic ? '' : 'disabled'}>${action}</button><button type="button" data-bookmark-remove="${kind}:${index}" aria-label="Remove ${esc(bookmarkLabel(kind))} bookmark from ${esc(title)}">Remove</button></div></article>`;
    };
    nav.innerHTML = `<button type="button" id="back-menu" class="back-shelf">← Back to Menu</button><p class="menu-intro">Saved on this browser. Bookmarks stay available across study levels.</p>${bookmarkCount() ? groups.map(([title,kinds]) => `<section class="bookmark-section"><h3>${title}</h3>${kinds.map(kind => bookmarks[kind].map((item,i) => row(kind,item,i)).join('')).join('') || '<p class="when">Nothing saved in this section yet.</p>'}</section>`).join('') : `<div class="bookmark-empty">${bookmarkIcon}<p>No bookmarks yet — tap the bookmark icon on any topic, formula, or quiz question to save it here for quick review.</p><button type="button" id="bookmark-library">Browse Library</button></div>`}`;
  }

  function bookmarkAction(value, remove) {
    const [kind, indexText] = value.split(':');
    if (!BOOKMARK_TYPES.includes(kind) || !/^\d+$/.test(indexText)) return;
    const item = bookmarks[kind][Number(indexText)];
    if (item === undefined) return;
    if (remove) { changeBookmark(kind, item, true); return; }
    const id = kind === 'topics' ? item : item.topicId;
    const topic = topicById(id);
    if (!topic || !openTopic(id)) return;
    if (kind === 'topics') { resetScroll(); return; }
    if(kind==='questions'){const q=assessmentBank(topic).find(q=>q.id===item.questionId); if(q){openAssessment(topic,q.mode,[q]);}else notify('This saved question is no longer available.');return;}
    const find = () => [...$('reader').querySelectorAll('.bookmark-toggle')].find(button => {
      const entry = readBookmarkButton(button);
      return entry && entry.kind === kind && bookmarkIdentity(kind, entry.item) === bookmarkIdentity(kind,item);
    });
    let button = find();
    if (button) {
      const target = button.closest('.formula-card,.term-list li,.quiz-card') || button;
      target.scrollIntoView({block:'start'}); button.focus({preventScroll:true});
      target.classList.add('bookmark-highlight');
      setTimeout(() => target.classList.remove('bookmark-highlight'), 2400);
    } else {
      const section = $(kind === 'terms' ? 'terms-section' : 'formulas-section');
      section?.scrollIntoView({block:'start'});
      notify('This saved item may have changed. Showing the topic instead.');
    }
  }

  function notify(message) {
    clearTimeout(toastTimer);
    const box = $('toast');
    box.textContent = message;
    box.classList.remove('hidden');
    toastTimer = setTimeout(() => box.classList.add('hidden'), 4000);
  }

  function saveProgress() {
    if (own(state.progress, 'bookmarks')) state.progress.bookmarks = normalizeBookmarks(bookmarks);
    const saved = storage.set('p001_progress', JSON.stringify(state.progress));
    if (!saved) notify('Progress is available for this session only. Export a copy before leaving.');
    return saved;
  }

  function subjectName(value) {
    const s = text(value).trim();
    if (/^(math|mathematics)$/i.test(s)) return SUBJECTS[0];
    if (/^(stats|statistics|statistics\s*(?:&|and)\s*probability|probability and statistics)$/i.test(s)) return SUBJECTS[1];
    if (/^physics$/i.test(s)) return SUBJECTS[2];
    return s || 'Other';
  }

  function choiceInfo(choice, index) {
    const raw = text(choice).trim();
    // Accept A. / A) / A followed by whitespace, including lowercase labels.
    const match = raw.match(/^([a-z])(?:[.)]\s*|\s+)([\s\S]*)$/i);
    return match ? { letter: match[1].toUpperCase(), label: match[2].trim(), raw } :
      { letter: String.fromCharCode(65 + index), label: raw, raw };
  }

  function correctChoiceIndex(question) {
    const choices = list(question.choices).map(choiceInfo);
    const answer = text(question.answer).trim();
    const letter = answer.match(/^([a-z])(?:[.)]\s*.*|\s+.*)?$/i);
    if (letter) {
      const i = choices.findIndex(c => c.letter === letter[1].toUpperCase());
      if (i !== -1) return i;
    }
    const normalized = answer.toLowerCase();
    return choices.findIndex(c => c.raw.toLowerCase() === normalized || c.label.toLowerCase() === normalized);
  }

  function parseTopicFile(raw, path) {
    const clean = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const match = clean.match(/^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)([\s\S]*)/m);
    if (!match || match.index !== 0) throw new Error('Missing YAML front matter');
    // JSON_SCHEMA preserves ISO dates as strings and handles quoted/folded YAML scalars.
    // Invalid unquoted colon-space values are not silently rewritten; the loader isolates that file.
    const meta = window.jsyaml.load(match[1], { schema: window.jsyaml.JSON_SCHEMA });
    if (!record(meta) || !safeId(meta.id) || typeof meta.title !== 'string' || !meta.title.trim()) {
      throw new Error('Topic requires a valid id and title');
    }
    for (const field of ['key_terms', 'formulas', 'worked_problems', 'quiz', 'practice_problems', 'spot_the_mistake']) {
      if (meta[field] != null && (!Array.isArray(meta[field]) || meta[field].some(item => !record(item)))) {
        throw new Error(`Invalid ${field} list`);
      }
    }
    // A malformed quiz should not strand learners in an unfinishable session.
    for (const q of list(meta.quiz)) {
      if (['identification','id'].includes(text(q.type).toLowerCase()) && text(q.question).trim() && text(q.answer).trim()) continue;
      if (!text(q.question).trim() || list(q.choices).length < 2 || list(q.choices).length > 26 || q.choices.some(c => !text(c).trim()) || correctChoiceIndex(q) < 0) {
        throw new Error('Quiz has an invalid question, choices or answer');
      }
    }
    for (const p of list(meta.worked_problems)) {
      if (p.steps != null && !Array.isArray(p.steps)) throw new Error('Invalid worked problem steps');
    }
    meta.subject = subjectName(meta.subject);
    return { path, meta, body: match[2], searchFields: makeSearchFields(meta, match[2]) };
  }

  function makeSearchFields(m, body) {
    const field = (value, weight) => ({ value: text(value), weight });
    return [field(m.title, 8), field(m.summary, 5), field(m.subject, 3),
      ...list(m.key_terms).map(k => field(`${text(k.term)} ${text(k.definition)}`, 4)),
      ...list(m.formulas).map(f => field(`${text(f.name)} ${text(f.expr)} ${text(f.when)}`, 4)),
      ...list(m.quiz).map(q => field(q.question, 3)),
      field(body, 1)];
  }

  async function fetchChecked(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response;
  }

  function showWarning(message, failed = [], retry = false) {
    const box = $('load-warning');
    box.replaceChildren();
    box.classList.toggle('hidden', !message);
    if (!message) return;
    const p = document.createElement('div');
    p.textContent = message;
    box.append(p);
    if (failed.length) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Files that could not be loaded';
      details.append(summary);
      const ul = document.createElement('ul');
      for (const entry of failed) {
        const li = document.createElement('li');
        li.textContent = `${entry.path}: ${entry.reason}`;
        ul.append(li);
      }
      details.append(ul);
      box.append(details);
    }
    if (retry) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = 'Retry loading';
      b.addEventListener('click', loadAllTopics);
      box.append(b);
    }
  }

  async function loadAllTopics() {
    if (loading) return;
    loading = true;
    $('reader').setAttribute('aria-busy', 'true');
    showWarning('');
    try {
      if (!window.jsyaml?.load || !window.marked?.parse) throw new Error('A required YAML or Markdown library did not load. Check your connection and reload the page.');
      const paths = await (await fetchChecked('topics.json')).json();
      if (!Array.isArray(paths)) throw new Error('topics.json must contain an array of topic paths.');
      const results = await Promise.allSettled(paths.map(async entry => {
        const path = typeof entry === 'string' ? entry : entry?.path;
        if (typeof path !== 'string' || !path.trim()) throw new Error('Invalid topic path');
        // Relative URLs are resolved against the project directory, including GitHub Pages subpaths.
        const root = new URL('./', location.href);
        const url = new URL(path, root);
        if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) || !/^https?:$/.test(url.protocol)) throw new Error('Topic path must stay within this site');
        const topic = parseTopicFile(await (await fetchChecked(path)).text(), path);
        // Legacy entries default to Academics. Future entries may declare a pillar.
        topic.meta.pillar = validPillar(entry?.pillar) ? entry.pillar : pillarOf(topic);
        return topic;
      }));
      const seen = new Set();
      const failed = [];
      const previous = new Map(state.topics.map(t => [t.path, t]));
      state.topics = [];
      results.forEach((result, index) => {
        const path = typeof paths[index] === 'string' ? paths[index] : paths[index]?.path || `Entry ${index + 1}`;
        if (result.status === 'rejected') {
          const reason = result.reason?.message || 'Unknown loading error';
          failed.push({ path, reason: reason.split('\n')[0] });
          console.warn('HAllWENG TOOL: topic could not be refreshed', path, result.reason);
          const cached = previous.get(path);
          if (cached && !seen.has(cached.meta.id)) {
            state.topics.push(cached); seen.add(cached.meta.id);
          }
        } else if (seen.has(result.value.meta.id)) {
          failed.push({ path, reason: 'Duplicate topic id' });
        } else {
          seen.add(result.value.meta.id);
          state.topics.push(result.value);
        }
      });
      loaded = true;
      if (failed.length) showWarning(`${state.topics.length} of ${paths.length} topics loaded. ${failed.length} could not be refreshed; any previously loaded copies are retained.`, failed, true);
      else if (!state.topics.length) showWarning('No topics are listed in topics.json.', [], true);
      routeFromHash(true);
      updateNetwork();
    } catch (error) {
      console.error('HAllWENG TOOL: library loading failed', error);
      loaded = true;
      showWarning(`Unable to load the topic library. ${error.message || 'Please try again.'}`, [], true);
      if (!state.currentId) routeFromHash(true);
      renderSidebar();
      renderResume();
    } finally {
      loading = false;
      updateNetwork();
      $('reader').setAttribute('aria-busy', 'false');
      if ($('search-modal').open) renderSearch($('search-input').value);
      updateProgress();
    }
  }

  // Exact live-repository IDs; no changes to topics.json or Markdown files.
  // Future IDs are included only in College (Broad) until explicitly mapped.
  const SENIOR_HIGH_IDS = new Set([
    'math-functions', 'math-quadratics', 'math-systems-linear', 'math-trigonometry',
    'stats-descriptive', 'stats-probability-counting', 'stats-normal-zscores',
    'physics-units-vectors-kinematics', 'physics-newtons-laws-fbd', 'physics-work-energy-power'
  ]);
  const COLLEGE_REVIEW_IDS = new Set([
    ...SENIOR_HIGH_IDS, 'math-limits-derivatives', 'physics-momentum-collisions'
  ]);
  function topicRelevant(topic) {
    if (pillarOf(topic) !== 'academics' || context === 'College (Broad)') return true;
    return (context === 'Senior High' ? SENIOR_HIGH_IDS : COLLEGE_REVIEW_IDS).has(topic.meta.id);
  }

  function groupedTopics() {
    const groups = new Map();
    for (const t of state.topics.filter(t => pillarOf(t) === activePillar && topicRelevant(t))) {
      if (!groups.has(t.meta.subject)) groups.set(t.meta.subject, []);
      groups.get(t.meta.subject).push(t);
    }
    return [...groups.entries()].sort((a,b) => a[0].localeCompare(b[0], 'en'));
  }

  function setContext(value) {
    if (!CONTEXTS.includes(value) || !hasAcademicContext()) return;
    context = value;
    $('student-context').value = context;
    if (!storage.set('p001_student_context', Object.keys(contextAliases).find(k=>contextAliases[k]===context))) notify('Study level changed for this session only.');
    bookFilter = '';
    if (!state.currentId) renderLanding(false);
    else { renderSidebar(); refreshBooklet(); }
  }

  function topicById(id) { return state.topics.find(t => t.meta.id === id); }

  function quizEntries(topic) {
    const items = list(topic.meta.quiz);
    const used = new Set();
    const reserved = new Set(items.map(q => q.id).filter(safeId));
    return items.map((question, index) => {
      let id = question.id;
      if (!safeId(id) || used.has(id)) {
        id = `p001-question-${index + 1}`;
        while (reserved.has(id) || used.has(id)) id += '-';
      }
      used.add(id);
      return { question, id };
    });
  }

  function savedMissed(topic) {
    const ids = new Set(list(state.progress.missedByTopic[topic.meta.id]));
    if(!ids.size)return [];
    return assessmentBank(topic).filter(item=>item.mode==='quiz' && ids.has(item.id));
  }

  function updateNetwork() {
    const offline = navigator.onLine === false;
    $('connection-line').dataset.offline = String(offline);
    const pill = $('network-status');
    pill.textContent = offline ? 'Offline' : 'Online';
    pill.classList.toggle('offline', offline);
    $('network-detail').textContent = offline ? (state.topics.length ? 'Loaded topics still work. Keep this page open.' : 'No topics loaded yet. Reconnect to load the library.') : 'Study at your own pace.';
  }

  function displaySubject(subject) {
    return subject === SUBJECTS[1] ? 'Statistics & Probability' : subject;
  }

  function coverStyle(subject) {
    if (subject === SUBJECTS[0]) return 'math';
    if (subject === SUBJECTS[1]) return 'stats';
    if (subject === SUBJECTS[2]) return 'physics';
    return 'other';
  }

  function flatShelf() { return reducedMotion.matches || lowPower || !window.CSS?.supports('transform-style', 'preserve-3d'); }
  // Desktop keeps three covers even in low-power mode. Native scroll-snap is mobile only.
  function nativeShelf() { return mobile.matches && flatShelf(); }

  // Queue spans all loaded topics, even when the Library is filtered.
  function queueStats() {
    const rows = state.topics.map(topic => {
      const id = topic.meta.id;
      return { topic, missed: savedMissed(topic).length, score: state.progress.bestQuiz[id],
        visited: state.progress.visited.includes(id) };
    });
    const scores = rows.filter(r => typeof r.score === 'number');
    return { rows, visited: rows.filter(r => r.visited).length,
      avg: scores.length ? Math.round(scores.reduce((sum, r) => sum + r.score, 0) / scores.length) : null,
      mastered: rows.filter(r => r.score === 100 && !r.missed).length,
      pending: rows.reduce((sum, r) => sum + r.missed, 0) };
  }

  function weakRows(rows) {
    return rows.filter(r => r.missed || !r.visited || typeof r.score !== 'number' || r.score < 80)
      .sort((a, b) => (a.score ?? -1) - (b.score ?? -1) || b.missed - a.missed || a.topic.meta.title.localeCompare(b.topic.meta.title));
  }

  function switchPanel(view, focus = true) {
    panelView = view;
    openBook = null; bookFilter = '';
    if (view === 'menu' || view === 'library') {
      const subject = topicById(state.currentId)?.meta.subject;
      if (groupedTopics().some(([name]) => name === subject)) activeBook = subject;
    }
    renderSidebar();
    $('sidebar').scrollTop = 0;
    if (focus) (view === 'menu' || view === 'library' ? $('shelf-stage') || $('menu-review') : $('back-menu'))?.focus({preventScroll:true});
  }

  function renderMenu(nav) {
    const pending = reviewItems().filter(r=>r.due || r.weak).length;
    nav.insertAdjacentHTML('beforeend', `<div class="menu-features"><p class="eyebrow menu-section-label">STUDY TOOLS</p>
      <button type="button" class="feature-row" id="menu-review"><span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 3 6m-3-6V6m0 6h6m2-4v5l3 2"/></svg></span><span class="feature-copy"><strong>Review Plan</strong><small>Due today · Weak spots · Mastery progress</small></span>${pending ? `<span class="queue-badge" aria-label="${pending} pending missed questions">${pending}</span>` : ''}<span class="feature-chevron" aria-hidden="true">›</span></button>
      <button type="button" class="feature-row" id="menu-bookmarks"><span class="feature-icon" aria-hidden="true">${bookmarkIcon}</span><span class="feature-copy"><strong>Bookmarks</strong><small>Saved topics, questions &amp; formulas</small></span><span id="bookmark-count" class="queue-badge${bookmarkCount() ? '' : ' hidden'}">${bookmarkCount()}</span><span class="feature-chevron" aria-hidden="true">›</span></button>
      </div>`);
  }

  function renderQueue(nav) {
    const stats = queueStats();
    const missed = stats.rows.filter(r => r.missed).sort((a,b) => b.missed-a.missed || (a.score??-1)-(b.score??-1));
    const weak = weakRows(stats.rows);
    const row = (r, isMissed) => `<button type="button" class="queue-topic" ${isMissed ? 'data-queue-practice' : 'data-topic'}="${esc(r.topic.meta.id)}"><span><strong>${esc(r.topic.meta.title)}</strong><small>${isMissed ? `${r.missed} missed · Retake` : !r.visited ? 'Not visited · Open topic' : r.missed ? `${r.missed} missed · Open topic` : typeof r.score !== 'number' ? 'No quiz score · Open topic' : 'Open topic'}</small></span>${typeof r.score === 'number' ? `<span class="nav-score">${r.score}%</span>` : ''}</button>`;
    nav.innerHTML = `<button type="button" id="back-menu" class="back-shelf">← Back to Menu</button><p class="menu-intro">Saved on this browser. Includes all loaded topics, regardless of study level.</p>
      ${topicById(state.progress.lastTopic) ? `<section class="queue-section"><h3>Continue reading</h3><button type="button" class="queue-topic" data-topic="${esc(state.progress.lastTopic)}"><span>${esc(topicById(state.progress.lastTopic).meta.title)}</span><span aria-hidden="true">→</span></button></section>` : ''}<section class="queue-section"><h3>Local study stats</h3><div class="queue-stats"><div><strong>${stats.visited}/${stats.rows.length}</strong><small>Visited</small></div><div><strong>${stats.avg === null ? '—' : stats.avg+'%'}</strong><small>Best avg.</small></div><div><strong>${stats.mastered}</strong><small>Mastered</small></div></div><p class="queue-note">Mastered = 100% legacy best quiz and no saved quiz mistakes; see assessment mastery below.</p></section>
      <section class="queue-section cram-launch"><p class="eyebrow">SHORT ON TIME?</p><h3>5-Minute Cram</h3><p>Up to 5 questions from weak topics, with formulas and common mistakes. No timer or score penalty.</p><button type="button" class="primary-btn" id="start-cram" ${stats.rows.some(r=>assessmentBank(r.topic).some(i=>i.mode==='quiz'&&i.type==='mc')) ? '' : 'disabled'}>Start rapid drill →</button></section>
      ${masteryPanel()}<section class="queue-section"><h3>Missed questions <span class="queue-badge">${stats.pending}</span></h3>${missed.length ? missed.map(r=>row(r,true)).join('') : '<p class="queue-note">No saved mistakes yet. Try a topic quiz to build your review queue.</p><button type="button" class="queue-library" id="queue-library">Browse Library →</button>'}</section>
      <section class="queue-section"><h3>Weak topics</h3><p class="queue-note">Unvisited or unscored first, then lowest best scores. Includes unscored topics, scores below 80% or saved mistakes.</p>${weak.length ? weak.map(r=>row(r,false)).join('') : '<p class="queue-note">No weak topics identified yet.</p>'}</section>`;
  }

  function cramItems() {
    const { rows } = queueStats();
    const weak = weakRows(rows);
    // Prioritize recorded misses, then round-robin weak topics, then fill from other topics.
    const ordered = [...weak, ...rows.filter(r=>!weak.includes(r))];
    const pools = ordered.map(r=>({topic:r.topic, entries:assessmentBank(r.topic).filter(i=>i.mode==='quiz'&&i.type==='mc').map(i=>({id:i.id,question:{question:i.question,choices:i.choices.map((c,j)=>`${String.fromCharCode(65+j)}. ${c}`),answer:String.fromCharCode(65+i.choices.indexOf(i.answer)),difficulty:i.difficulty,explanation:i.explanation}}))}));
    const selected = [], seen = new Set();
    function add(topic, entry) {
      const key = JSON.stringify([topic.meta.id, entry.id]);
      if (selected.length < 5 && !seen.has(key)) { seen.add(key); selected.push({topic, ...entry}); }
    }
    function roundRobin(buckets) {
      for (let i=0; selected.length<5 && buckets.some(b=>b.entries.length>i);i++) {
        for (const b of buckets) if (b.entries[i]) add(b.topic,b.entries[i]);
      }
    }
    roundRobin(pools.map(b=>({...b,entries:b.entries.filter(e=>list(state.progress.missedByTopic[b.topic.meta.id]).includes(e.id))})));
    roundRobin(pools.filter(b=>weak.some(r=>r.topic===b.topic)));
    roundRobin(pools);
    return selected;
  }

  function startCram() {
    const items = cramItems();
    if (!items.length) { notify('No quiz questions are available yet.'); return; }
    const topics = [...new Set(items.map(e=>e.topic))];
    const notes = topics.map(t=>{
      const formulas = list(t.meta.formulas).slice(0,2);
      const mistakes = list(t.meta.worked_problems).map(p=>text(p.common_mistakes)).filter(Boolean).slice(0,1);
      return `<div class="cram-reference"><strong>${esc(t.meta.title)}</strong>${formulas.map(f=>`<div class="cram-formula"><span>${esc(f.name)}</span><code>${esc(f.expr)}</code></div>`).join('')}${mistakes.map(m=>`<p><strong>Watch out:</strong> ${esc(m)}</p>`).join('')}${!formulas.length && !mistakes.length ? '<p class="when">No formula or mistake note listed.</p>' : ''}</div>`;
    }).join('');
    const box = $('cram-content');
    box.innerHTML = `<p class="muted">${items.length} questions · about 5 minutes. Your best full-quiz scores will not change. Each answer updates your saved mistakes.</p><details class="cram-notes" open><summary>Formula strip &amp; common mistakes</summary>${notes}</details><div id="cram-questions"></div><div id="cram-status" role="status" aria-live="polite">0 of ${items.length} answered</div><button type="button" id="cram-return" class="cram-return">← Return to Review Plan</button>`;
    $('cram-return').addEventListener('click',endCram);
    let answered=0, correct=0;
    items.forEach(({topic,question,id}, index)=>{
      const card=document.createElement('section'); card.className='quiz-card cram-card';
      card.innerHTML=`<div class="card-kicker"><span>${index+1} / ${items.length}</span><span>${esc(question.difficulty || 'normal')}</span></div><p class="when">${esc(topic.meta.title)}</p><div class="bookmark-card-heading"><h3 id="cram-question-${index}">${esc(question.question)}</h3>${bookmarkButton('questions', {topicId:topic.meta.id, questionId:id, question:text(question.question)})}</div><div class="choices" role="group" aria-labelledby="cram-question-${index}"></div><div class="explanation hidden" aria-live="polite"><strong>Why:</strong> ${esc(question.explanation || 'No explanation supplied.')}</div>`;
      const right=correctChoiceIndex(question);
      const buttons=list(question.choices).map((choice,i)=>{
        const c=choiceInfo(choice,i), b=document.createElement('button'); b.type='button';b.className='quiz-choice';
        b.innerHTML=`<span class="choice-letter">${esc(c.letter)}</span><span class="choice-text">${esc(c.label)}</span><span class="choice-feedback"></span>`;
        b.addEventListener('click',()=>{
          if(card.dataset.done)return;card.dataset.done='1';answered++;
          const ok=i===right; if(ok)correct++;
          buttons.forEach((button,j)=>{button.disabled=true;if(j===right || j===i){button.classList.add(j===right?'correct':'wrong');button.querySelector('.choice-feedback').textContent=j===right?'✔ Correct':'✘ Wrong';}});
          card.querySelector('.explanation').classList.remove('hidden');
          const item=assessmentBank(topic).find(item=>item.id===id && item.mode==='quiz');
          if(item) recordAssessment(topic,item,ok);
          saveProgress();
          const status=$('cram-status');
          status.textContent=answered===items.length?`Score: ${correct}/${items.length} (${Math.round(correct/items.length*100)}%). Saved mistakes updated.`:`${answered} of ${items.length} answered`;
        });
        card.querySelector('.choices').append(b);return b;
      });
      $('cram-questions').append(card);
    });
    showDialog($('cram-modal'));
    $('cram-modal').scrollTop=0; $('cram-close').focus();
  }

  function endCram() {
    if (!$('cram-modal').open) return;
    closeDialog($('cram-modal'));
    if (!state.currentId && loaded)renderLanding();
    openDrawer(); switchPanel('review');
  }

  function renderSidebar() {
    clearTimeout(shelfScrollTimer);
    const nav = $('topic-nav');
    syncView();
    $('sidebar').dataset.view = panelView;
    const academic = hasAcademicContext();
    const neutral = baseView === 'landing';
    const panelTitle = panelView === 'review' ? 'Review Plan' : panelView === 'bookmarks' ? 'Bookmarks' : neutral ? 'Study space' : PILLAR_INFO[activePillar].title;
    $('panel-title').textContent = panelTitle;
    $('panel-eyebrow').textContent = panelView === 'review' ? 'LOCAL PRACTICE' : panelView === 'bookmarks' ? 'SAVED FOR LATER' : academic ? 'YOUR LIBRARY' : neutral ? 'HAllWENG TOOL' : 'YOUR WORKSPACE';
    const count = $('library-count');
    count.classList.toggle('hidden', !academic || !['menu','library'].includes(panelView));
    if (!academic) count.textContent = '';
    if (panelView === 'review') { renderQueue(nav); return; }
    if (panelView === 'bookmarks') { renderBookmarks(nav); return; }
    if (neutral) {
      nav.innerHTML = '<p class="workspace-hint">Choose a pillar to open its workspace.</p>';
      renderMenu(nav); return;
    }
    if (!academic) {
      const info = PILLAR_INFO[activePillar];
      const published = state.topics.filter(t => pillarOf(t) === activePillar);
      nav.innerHTML = `<button type="button" class="back-shelf" data-home>← Back to Hello there :)</button><p class="workspace-hint">${esc(info.focus)}</p><section class="workspace-sidebar-plan" aria-label="Module roadmap"><p class="eyebrow">MODULE ROADMAP</p>${info.planned.map(name=>`<div class="workspace-plan-row"><span>${esc(name)}</span><small>Planned</small></div>`).join('')}</section>${published.length ? `<section class="workspace-sidebar-plan"><p class="eyebrow">PUBLISHED LESSONS</p>${published.map(t=>`<button type="button" class="queue-topic" data-topic="${esc(t.meta.id)}"><span>${esc(t.meta.title)}</span></button>`).join('')}</section>` : '<p class="when">Lessons will appear here when published.</p>'}`;
      renderMenu(nav); return;
    }
    const groups = groupedTopics();
    const back = ''; // The shelf is the default menu; only topic lists need Back to shelf.
    const total = groups.reduce((sum, [,topics]) => sum + topics.length, 0);
    const pillarTotal = state.topics.filter(t => pillarOf(t) === activePillar).length;
    $('library-count').textContent = loaded ? (activePillar === 'academics' ? `${total} of ${pillarTotal} topics · ${context}` : `${pillarTotal} published ${pillarTotal === 1 ? 'topic' : 'topics'} · ${PILLAR_INFO[activePillar].focus}`) : 'Loading your library…';
    if (!groups.some(([subject]) => subject === activeBook)) activeBook = groups[Math.min(1, groups.length-1)]?.[0] || null;
    if (!groups.some(([subject]) => subject === openBook)) { openBook = null; bookFilter = ''; }
    if (!groups.length) { nav.innerHTML = `${back}<div class="pillar-sidebar-empty">${PILLAR_INFO[activePillar].icon}<p>${loaded ? (activePillar === 'academics' ? 'No topics available at this study level.' : 'New modules will appear here when published.') : 'Loading topics…'}</p><button type="button" data-pillar="academics" ${activePillar === 'academics' ? 'class="hidden"' : ''}>Explore Academics →</button></div>`; renderMenu(nav); return; }
    if (openBook) {
      const topics = groups.find(([subject]) => subject === openBook)[1];
      nav.innerHTML = `${back}<button type="button" id="back-shelf" class="back-shelf">← Back to shelf</button><h3 class="book-list-title">${esc(displaySubject(openBook))}</h3><label class="sr-only" for="book-filter">Filter topics</label><input id="book-filter" type="search" placeholder="Filter topics…" value="${esc(bookFilter)}" autocomplete="off"><div id="book-topic-list"></div>`;
      renderBookRows(topics);
      renderMenu(nav);
      return;
    }
    const index = groups.findIndex(([subject]) => subject === activeBook);
    const flat = nativeShelf();
    const flatDesktop = !mobile.matches && flatShelf();
    nav.innerHTML = `${back}<div class="shelf-stage${flat ? ' flat-shelf' : flatDesktop ? ' flat-desktop' : ''}" id="shelf-stage" aria-label="Book carousel" tabindex="0">${groups.map(([subject, topics], i) => {
      const visited = topics.filter(t => state.progress.visited.includes(t.meta.id)).length;
      const selected = i === index;
      let pos = 'offstage';
      if (selected) pos = 'front';
      else if (groups.length > 2 && i === (index - 1 + groups.length) % groups.length) pos = 'left';
      else if (i === (index + 1) % groups.length) pos = 'right';
      return `<button type="button" class="book-cover cover-${coverStyle(subject)} ${pos}" data-book-index="${i}" aria-label="${esc(displaySubject(subject))}, ${topics.length} topics, ${visited} visited. Open topics" ${selected ? 'aria-current="true"' : ''} ${!flat && (pos === 'offstage' || (mobile.matches && !selected)) ? 'tabindex="-1" aria-hidden="true"' : ''}><span class="cover-series">HAllWENG TOOL / STUDY LIBRARY</span><span class="cover-rule"></span><span class="cover-title">${esc(displaySubject(subject))}</span><span class="cover-count">${topics.length} ${topics.length === 1 ? 'topic' : 'topics'}</span><span class="cover-progress"><span class="cover-track"><span style="width:${visited/topics.length*100}%"></span></span><span>${visited}/${topics.length} visited</span></span></button>`;
    }).join('')}</div><div class="shelf-controls"><button type="button" id="book-prev" aria-label="Previous book" ${groups.length<2?'disabled':''}>←</button><span id="shelf-position" class="sr-only" aria-live="polite">${index+1} / ${groups.length}</span><div class="shelf-dots" aria-label="Choose a book">${groups.map(([subject],i)=>`<button type="button" data-book-dot="${i}" aria-label="Select ${esc(displaySubject(subject))}" aria-pressed="${i===index}"><span></span></button>`).join('')}</div><button type="button" id="book-next" aria-label="Next book" ${groups.length<2?'disabled':''}>→</button></div><button type="button" id="open-book" class="primary-btn">Open ${esc(displaySubject(activeBook))}</button><p class="shelf-hint">Swipe or use the arrows to browse.</p>`;
    renderMenu(nav);
    if (flat) {
      const stage = $('shelf-stage');
      const cover = stage.children[index];
      // Defer until the panel has a layout; no recurring animation loop.
      requestAnimationFrame(() => { if (stage.isConnected && cover) stage.scrollLeft += cover.getBoundingClientRect().left + cover.offsetWidth/2 - stage.getBoundingClientRect().left - stage.clientWidth/2; });
    }
  }

  function renderBookRows(topics = groupedTopics().find(([subject])=>subject===openBook)?.[1] || []) {
    const query = bookFilter.trim().toLowerCase();
    $('book-topic-list').innerHTML = topics.map((t,i) => ({t,i})).filter(({t}) => `${t.meta.title} ${t.meta.id}`.toLowerCase().includes(query)).map(({t,i}) => {
      const id = t.meta.id, active = state.currentId === id;
      const score = own(state.progress.bestQuiz,id) ? `<span class="nav-score" aria-label="Best quiz score ${state.progress.bestQuiz[id]} percent">${state.progress.bestQuiz[id]}%</span>` : '';
      return `<button type="button" class="nav-item${active?' active':''}" data-topic="${esc(id)}" title="${esc(t.meta.title)}"${active?' aria-current="page"':''}><span class="nav-index">${String(i+1).padStart(2,'0')}</span><span class="nav-title">${esc(t.meta.title)}</span>${score}</button>`;
    }).join('') || '<p class="muted">No matching topics.</p>';
  }

  function selectBook(index, focus = false) {
    const groups = groupedTopics();
    if (!groups.length) return;
    index = (index % groups.length + groups.length) % groups.length;
    activeBook = groups[index][0];
    const stage = $('shelf-stage');
    if (!stage || stage.children.length !== groups.length || openBook) {
      renderSidebar();
    } else {
      const flat = stage.classList.contains('flat-shelf');
      [...stage.children].forEach((cover, i) => {
        const [subject, topics] = groups[i];
        const visited = topics.filter(t => state.progress.visited.includes(t.meta.id)).length;
        const selected = i === index;
        const position = selected ? 'front' : groups.length > 2 && i === (index - 1 + groups.length) % groups.length ? 'left' : i === (index + 1) % groups.length ? 'right' : 'offstage';
        cover.classList.remove('front', 'left', 'right', 'offstage');
        cover.classList.add(position);
        const hidden = !flat && (position === 'offstage' || (mobile.matches && !selected));
        cover.tabIndex = hidden ? -1 : 0;
        if (hidden) cover.setAttribute('aria-hidden', 'true'); else cover.removeAttribute('aria-hidden');
        if (selected) cover.setAttribute('aria-current', 'true'); else cover.removeAttribute('aria-current');
        cover.setAttribute('aria-label', `${displaySubject(subject)}, ${topics.length} topics, ${visited} visited. Open topics`);
      });
      $('shelf-position').textContent = `${index+1} / ${groups.length}`;
      $('open-book').textContent = `Open ${displaySubject(activeBook)}`;
      $('topic-nav').querySelectorAll('[data-book-dot]').forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));
      if (flat) {
        const cover = stage.children[index];
        stage.scrollLeft += cover.getBoundingClientRect().left + cover.offsetWidth/2 - stage.getBoundingClientRect().left - stage.clientWidth/2;
      }
    }
    if (focus) $('shelf-stage')?.focus({preventScroll:true});
  }

  function moveBook(delta, focus = false) {
    selectBook(groupedTopics().findIndex(([subject])=>subject===activeBook)+delta, focus);
  }

  function drillBook(subject = activeBook) {
    if (!groupedTopics().some(([name])=>name===subject)) return;
    panelView = 'library'; openBook = activeBook = subject; bookFilter = ''; renderSidebar();
    $('sidebar').scrollTop = 0;
    $('back-shelf')?.focus({preventScroll:true});
  }

  function renderResume() {
    const topic = topicById(state.progress.lastTopic);
    for (const id of ['resume-banner', 'mobile-resume']) {
      const box = $(id);
      if (!hasAcademicContext() || !topic || topic.meta.id === state.currentId || (id === 'mobile-resume' && !state.currentId)) {
        box.classList.add('hidden'); box.replaceChildren(); continue;
      }
      box.classList.remove('hidden');
      box.innerHTML = `<p class="eyebrow">CONTINUE READING</p><strong>${esc(topic.meta.title)}</strong><button type="button" class="primary-btn"${id === 'resume-banner' ? ' id="resume-btn"' : ''} data-topic="${esc(topic.meta.id)}">Continue where you left off <span aria-hidden="true">→</span></button>`;
    }
  }

  function setHash(id) {
    const url = new URL(location.href);
    url.hash = id === null ? '' : `topic=${encodeURIComponent(id)}`;
    if (url.href !== location.href) history.pushState(null, '', url);
  }

  function resetScroll() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    updateProgress();
  }

  function restoreConnectionLine() {
    const line = $('connection-line');
    $('main-content').insertBefore(line, $('release-warning'));
  }

  const actionIcons = {
    quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="m8 12 2 2 5-5m-7 8h7"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7zM16 11h1"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></svg>',
    shelf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v16H4zm10 0h6v16h-6M4 8h6m4 0h6"/></svg>',
    review: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 1 3 6m-3-6V6m0 6h6m2-4v5l3 2"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>',
    cram: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };

  function showHomePanel(view = 'menu') {
    if (!$('sidebar').classList.contains('is-open')) openDrawer(false);
    switchPanel(view);
    if (view === 'menu') ($('shelf-stage') || $('drawer-close')).focus({preventScroll:true});
  }

  function pillarButtons() {
    const previews = {academics:['Students · Courses · Entrance prep','15 topics · Bookshelf · Quizzes'],skills:['Freelancers · Practical capability','Freelancing foundations · Client workflow'],business:['Aspiring Entrepreneurs · Gold Standard','Validation · Pricing · Operations']};
    return `<nav class="pillar-access" aria-label="Learning pillars">${pillars.map(id => {
      const info = PILLAR_INFO[id]; const [audience,preview] = previews[id];
      return `<div class="pillar-choice"><button type="button" class="pillar-button" data-pillar="${id}" aria-label="${esc(info.title+' — '+audience)}"${!workspacePillar() && id==='academics'?' id="start-first"':''}${workspacePillar()===id?' aria-current="page"':''}>${info.icon}<strong>${esc(info.title)}</strong><span class="pillar-arrow" aria-hidden="true">→</span></button><span class="pillar-preview">${esc(preview)}</span></div>`;
    }).join('')}</nav>`;
  }

  function renderLanding(scroll = true) {
    restoreConnectionLine();
    ++bookletRequest; bookletAbort?.abort();
    state.currentId = null;
    $('reader').classList.remove('quick-review');
    const info = workspacePillar() ? PILLAR_INFO[workspacePillar()] : null;
    $('study-layout').dataset.page = info ? 'pillar' : 'home';
    document.title = info ? `${info.title} — HAllWENG TOOL` : 'HAllWENG TOOL — Academics · Skills · Business';
    if (!info) {
      // The base route deliberately contains only the greeting and pillar controls.
      // Keep the live landing DOM when asynchronous topic loading completes.
      // This preserves keyboard focus and avoids replaying the entrance animation.
      if (!$('reader').querySelector('.minimal-landing .pillar-button:not(:disabled)')) {
        $('reader').innerHTML = `<div class="empty-state welcome-hub pillar-hub minimal-landing"><h1>Hello there :)</h1><p class="pillar-prompt">What are we building today?</p>${pillarButtons(true)}</div>`;
      }
    } else {
      const academicCount = state.topics.filter(t => pillarOf(t)==='academics' && topicRelevant(t)).length;
      const academicTotal = state.topics.filter(t => pillarOf(t)==='academics').length;
      const published = state.topics.filter(t => pillarOf(t)===workspacePillar()).length;
      const workspace = workspacePillar() === 'academics'
        ? `<section class="pillar-workspace academic-workspace"><p class="eyebrow">YOUR STUDY LEVEL</p><label class="sr-only" for="home-context">Choose study level</label><select id="home-context">${CONTEXTS.map(c=>`<option${c===context?' selected':''}>${esc(c)}</option>`).join('')}</select><p class="when">${academicCount} of ${academicTotal} loaded academic topics available at this level.</p><button type="button" id="home-shelf" class="primary-btn">Open Bookshelf →</button></section>`
        : `<section class="pillar-workspace"><p class="eyebrow">MODULE ROADMAP</p><p class="muted">Planned modules are not published lessons. New content will appear in this workspace when available.</p>${info.planned.map(name=>`<article class="pillar-module"><h3>${esc(name)}</h3><span>Planned</span></article>`).join('')}<p class="when">${published} published ${published===1?'topic':'topics'}.${published?' Browse published lessons in the workspace sidebar.':''}</p>${published?'<button type="button" class="primary-btn" data-open-workspace>Browse published lessons →</button>':''}</section>`;
      $('reader').innerHTML = `<div class="empty-state welcome-hub pillar-hub pillar-workspace-page"><button type="button" class="pillar-back" data-home>← Back to Hello there :)</button><p class="eyebrow">HAllWENG TOOL / ${esc(info.title.toUpperCase())}</p><h1>${esc(info.title)}</h1><p class="pillar-prompt">${esc(info.focus)}</p>${pillarButtons()}<p class="intro">${esc(info.description)}</p>${workspace}</div>`;
    }
    storage.set('p001_visited', 'true');
    renderSidebar(); renderResume(); if(scroll) resetScroll();
  }

  function renderHome(scroll = true) {
    baseView = 'landing';
    panelView = 'menu'; openBook = null; activeBook = null; bookFilter = '';
    renderLanding(scroll);
  }

  function openPillar(id, {updateHash=true, focus=true} = {}) {
    if (!validPillar(id)) return false;
    if($('assessment-modal').open)closeAssessment();
    if (mobile.matches && $('sidebar').classList.contains('is-open')) closeDrawer(false);
    activatePillar(id); baseView = id;
    if (updateHash) {const url=new URL(location.href); url.hash=`pillar=${encodeURIComponent(id)}`; if(url.href!==location.href) history.pushState(null,'',url);}
    resetMenu(); renderLanding();
    if (focus && id === 'academics') showHomePanel();
    else if (focus) $('reader').focus({preventScroll:true});
    return true;
  }

  function exploreAcademics() {
    if (activePillar !== 'academics' || workspacePillar() !== 'academics') openPillar('academics', {focus:false});
    showHomePanel();
  }

  function goHome() {
    if($('assessment-modal').open)closeAssessment();
    setHash(null);
    baseView = 'landing';
    if (mobile.matches) closeDrawer(false);
    else resetMenu();
    renderHome();
    $('reader').focus({ preventScroll: true });
  }

  function openTopic(id, { updateHash = true, focus = true, force = false } = {}) {
    if($('assessment-modal').open && state.currentId!==id)closeAssessment();
    const topic = topicById(id);
    if (!topic) return false;
    activatePillar(pillarOf(topic)); baseView = 'topic';
    if (panelView === 'review' || panelView === 'bookmarks') {
      panelView = 'menu'; openBook = null; bookFilter = '';
    }
    if (updateHash) setHash(id);
    if (mobile.matches) closeDrawer(false);
    if (state.currentId === id && !force) {
      renderSidebar(); renderResume();
      if (focus) $('reader').focus({ preventScroll: true });
      return true;
    }
    state.currentId = id;
    if (!openBook && groupedTopics().some(([subject]) => subject === topic.meta.subject)) activeBook = topic.meta.subject;
    try {
      renderTopic(topic);
    } catch (error) {
      console.warn('HAllWENG TOOL: unable to render topic', id, error);
      // A damaged lesson must not prevent access to the rest of the library.
      state.currentId = null;
      if (updateHash) history.replaceState(history.state, '', location.pathname + location.search);
      renderHome();
      notify('This topic could not be displayed. Other loaded topics remain available.');
      return false;
    }
    $('study-layout').dataset.page = 'topic';
    state.progress.lastTopic = id;
    if (!state.progress.visited.includes(id)) state.progress.visited.push(id);
    saveProgress();
    document.title = `${topic.meta.title} — HAllWENG TOOL`;
    storage.set('p001_visited','true');
    renderSidebar(); renderResume(); resetScroll();
    if (focus) $('reader').focus({ preventScroll: true });
    return true;
  }

  function routeFromHash(force = false) {
    const params = new URLSearchParams(location.hash.slice(1));
    const id = params.get('topic');
    if (id && openTopic(id, { updateHash: false, focus: false, force })) return;
    const pillar = params.get('pillar');
    if (!id && validPillar(pillar)) { openPillar(pillar, {updateHash:false,focus:false}); return; }
    if (baseView !== 'landing' || state.currentId !== null) renderHome();
    else if (force) renderLanding(false);
    if (id && loaded) {
      history.replaceState(history.state, '', location.pathname + location.search);
      notify('That topic is not available in the loaded library.');
    }
  }

  // A Marked inline extension avoids corrupting code fences or interpreting recall definitions as Markdown.
  let recallTokens = [];
  let recallExtensionReady = false;
  function setupRecallExtension() {
    if (recallExtensionReady) return;
    window.marked.use({ extensions: [{
      name: 'p001Recall', level: 'inline',
      start(src) { const at = src.indexOf('{{'); return at < 0 ? undefined : at; },
      tokenizer(src) {
        const m = /^\{\{([^|{}\n]+)\|([^{}\n]+)\}\}/.exec(src);
        if (m) return { type: 'p001Recall', raw: m[0], term: m[1].trim(), definition: m[2].trim() };
      },
      renderer(token) {
        const index = recallTokens.push({ term: token.term, definition: token.definition }) - 1;
        return `<span data-p001-recall="${index}"></span>`;
      }
    }] });
    recallExtensionReady = true;
  }

  // The only permitted HTML is ordinary study content. Rebuild generated recall pills as DOM elements.
  // No inline handlers, arbitrary styles, scripts, embedded frames or javascript: links survive.
  function renderMarkdown(body) {
    setupRecallExtension();
    recallTokens = [];
    const template = document.createElement('template');
    template.innerHTML = window.marked.parse(body || '', { gfm: true, async: false });
    const allowed = new Set('A P H1 H2 H3 H4 H5 H6 UL OL LI STRONG EM B I DEL S BLOCKQUOTE PRE CODE HR BR TABLE THEAD TBODY TFOOT TR TH TD IMG SPAN DIV SUP SUB KBD MARK DL DT DD INPUT'.split(' '));
    const drop = new Set('SCRIPT STYLE IFRAME OBJECT EMBED SVG MATH LINK META BASE FORM TEXTAREA SELECT BUTTON TEMPLATE NOSCRIPT'.split(' '));
    const safeUrl = (value, image = false) => {
      try {
        const u = new URL(value, location.href);
        return ['http:', 'https:'].includes(u.protocol) || (!image && u.protocol === 'mailto:');
      } catch (_) { return false; }
    };
    for (const el of [...template.content.querySelectorAll('*')]) {
      if (!template.content.contains(el)) continue;
      const tag = el.tagName;
      if (drop.has(tag)) { el.remove(); continue; }
      if (!allowed.has(tag)) { el.replaceWith(...el.childNodes); continue; }
      if (tag === 'SPAN' && el.hasAttribute('data-p001-recall')) {
        const token = recallTokens[Number(el.getAttribute('data-p001-recall'))];
        if (token) {
          const pill = document.createElement('button');
          pill.type = 'button'; pill.className = 'recall-pill'; pill.setAttribute('aria-expanded', 'false');
          const term = document.createElement('span'); term.className = 'pill-term'; term.textContent = token.term;
          const def = document.createElement('span'); def.className = 'pill-def'; def.textContent = token.definition;
          pill.append(term, def); el.replaceWith(pill); continue;
        }
      }
      for (const attr of [...el.attributes]) {
        const name = attr.name.toLowerCase();
        const allowedAttr = (tag === 'A' && ['href', 'title'].includes(name)) ||
          (tag === 'IMG' && ['src', 'alt', 'title'].includes(name)) ||
          (tag === 'OL' && name === 'start') ||
          (['TH', 'TD'].includes(tag) && ['colspan', 'rowspan'].includes(name)) ||
          (tag === 'INPUT' && ['type', 'checked', 'disabled'].includes(name));
        if (!allowedAttr || (name === 'href' && !safeUrl(attr.value)) || (name === 'src' && !safeUrl(attr.value, true))) el.removeAttribute(attr.name);
      }
      if (tag === 'A' && el.hasAttribute('href')) {
        const href = el.getAttribute('href');
        if (href.startsWith('#') && !href.startsWith('#topic=')) {
          // Heading-anchor hashes must not replace the SPA topic route.
          el.removeAttribute('href');
        } else if (new URL(href, location.href).origin !== location.origin) {
          el.target = '_blank'; el.rel = 'noopener noreferrer';
        }
      }
      if (tag === 'IMG') { el.loading = 'lazy'; el.decoding = 'async'; }
      if (tag === 'INPUT') {
        if (el.type !== 'checkbox') el.remove();
        else { el.disabled = true; el.tabIndex = -1; }
      }
    }
    for (const table of template.content.querySelectorAll('table')) {
      const wrap = document.createElement('div'); wrap.className = 'table-scroll'; wrap.tabIndex = 0;
      wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', 'Scrollable table');
      table.before(wrap); wrap.append(table);
    }
    return template.content;
  }

  function section(title, content, extra = '') {
    return content ? `<section class="reader-section" ${extra}><h2>${esc(title)}</h2>${content}</section>` : '';
  }

  const bookletSubjects = {'Mathematics':'math', 'Statistics and Probability':'stats', 'Physics':'physics'};
  const bookletLevels = {'Senior High':'senior-high', 'College (Broad)':'college-broad', 'Review for Upcoming College':'upcoming-college'};
  const bookletCache = new Map();
  let bookletRequest = 0, bookletAbort;

  function bookletCandidates(topic) {
    const root = new URL('./', location.href);
    const raw = topic.meta.booklet_pdf;
    const explicit = typeof raw === 'string' ? raw : record(raw) ? raw[context] || raw[bookletLevels[context]] : null;
    const subject = bookletSubjects[topic.meta.subject];
    return [...new Set([explicit, subject ? `content/booklets/${subject}/${bookletLevels[context]}.pdf` : null].flatMap(path => {
      if(typeof path !== 'string' || !path.trim()) return [];
      try {
        const url = new URL(path, root);
        return url.origin === root.origin && url.pathname.startsWith(root.pathname) && /\.pdf$/i.test(url.pathname) && /^https?:$/.test(url.protocol) ? [url.href] : [];
      } catch (_) { return []; }
    }))];
  }

  async function refreshBooklet() {
    const request = ++bookletRequest;
    bookletAbort?.abort();
    const link = $('booklet-link'), topic = topicById(state.currentId);
    if (!link || !topic) return;
    link.classList.add('hidden'); link.removeAttribute('href');
    const controller = new AbortController(); bookletAbort = controller;
    try {
      for (const url of bookletCandidates(topic)) {
        let exists = bookletCache.get(url);
        if (exists === undefined) {
          const timeout = setTimeout(()=>controller.abort(), 4000);
          try {
            const response = await fetch(url, {method:'HEAD', signal:controller.signal, redirect:'error'});
            const mime = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
            exists = response.ok && mime === 'application/pdf';
            if (exists || response.status === 404 || response.status === 410) bookletCache.set(url, exists);
          } catch (_) { exists = false; }
          finally { clearTimeout(timeout); }
        }
        if (request !== bookletRequest || controller.signal.aborted || !link.isConnected) return;
        if (exists) { link.href = url; link.classList.remove('hidden'); return; }
      }
    } catch (_) { /* Optional companion; no reader failure if unavailable. */ }
  }

  function jumpSection(id) {
    const target = $(id);
    if (!target || !$('reader').contains(target)) return;
    target.scrollIntoView({block:'start', behavior:reducedMotion.matches?'instant':'smooth'});
    target.setAttribute('tabindex','-1'); target.focus({preventScroll:true});
    updateProgress();
  }

  function renderTopic(topic) {
    restoreConnectionLine();
    const m = topic.meta;
    const objectives = list(m.objectives).map(o => `<li>${esc(o)}</li>`).join('');
    const terms = list(m.key_terms).map(k => `<li><div class="bookmark-card-heading"><div><strong>${esc(k.term)}</strong> — ${esc(k.definition)}</div>${bookmarkButton('terms', {topicId:m.id, term:text(k.term)})}</div></li>`).join('');
    const formulas = list(m.formulas).map(f => `<div class="formula-card"><div class="bookmark-card-heading"><h3>${esc(f.name)}</h3>${bookmarkButton('formulas', {topicId:m.id, name:text(f.name), expr:text(f.expr)})}</div><div class="formula-expr" tabindex="0" role="region" aria-label="${esc(f.name)} formula">${esc(f.expr)}</div><div class="when"><strong>When to use:</strong> ${esc(f.when)}</div></div>`).join('');
    const problems = list(m.worked_problems).map((p, index) => {
      const steps = list(p.steps);
      return `<div class="problem-card" data-problem="${esc(p.id || index + 1)}" data-problem-index="${index}"><div class="card-kicker"><span>Worked problem ${String(index + 1).padStart(2, '0')}</span><span>${steps.length} ${steps.length === 1 ? 'step' : 'steps'}</span></div><h3>${esc(p.problem)}</h3><dl class="problem-data"><dt>Given</dt><dd>${esc(p.given) || '—'}</dd><dt>Required</dt><dd>${esc(p.required) || '—'}</dd></dl><div class="steps-wrap" id="steps-${index}">${steps.map((s, i) => `<div class="step-item" data-step="${i}"><strong>Step ${i + 1}</strong>${esc(s)}</div>`).join('')}</div><div class="step-actions"><button type="button" class="reveal-next" aria-controls="steps-${index} answer-${index}">${steps.length ? 'Reveal Next Step' : 'Reveal Answer'} <span aria-hidden="true">→</span></button><button type="button" class="expand-steps" aria-controls="steps-${index} answer-${index}">Expand All Steps</button><button type="button" class="copy-solution">Copy solution</button><span class="when step-count" aria-live="polite">${steps.length ? `0 of ${steps.length} steps` : 'Solution available'}</span></div><div id="answer-${index}" class="problem-answer hidden" aria-live="polite"><p><strong>Final answer</strong><br>${esc(p.answer)}</p>${text(p.common_mistakes) ? `<p class="mistake-note"><strong>Common mistakes:</strong> ${esc(p.common_mistakes)}</p>` : ''}</div></div>`;
    }).join('');
    const meta = [m.last_verified ? `Last verified: ${text(m.last_verified)}` : 'Last verified: Not specified', m.verified_by ? `Verified by: ${text(m.verified_by)}` : 'Verified by: Not specified', `License: ${text(m.license) || 'Not specified'}`];
    const prereqs = list(m.prerequisites).map(id => topicById(id)).filter(Boolean);
    $('reader').classList.toggle('quick-review', quickReview);
    const sections = [['overview-section','Overview'], ...(terms?[['terms-section','Key Terms']]:[]), ...(formulas?[['formulas-section','Formulas']]:[]), ...(problems?[['worked-section','Worked Problems']]:[])];
    $('reader').innerHTML = `<header class="topic-heading"><div class="meta topic-meta-strip"><span id="topic-network-slot"></span><span class="subject-crumb">${esc(m.subject)} / Study notes</span><span class="verification-meta">${meta.map(esc).join(' · ')}</span></div><div class="bookmark-card-heading topic-title-row"><h1>${esc(m.title)}</h1><div class="title-bookmark">${bookmarkButton('topics', m.id)}</div></div></header>
      <div class="reader-actions study-toolbar"><div class="reader-modes" role="group" aria-label="Study mode"><button type="button" data-mode="full" aria-pressed="${!quickReview}">Full Reader</button><button type="button" data-mode="quick" aria-pressed="${quickReview}">Quick Review</button></div><div class="reader-utilities"><button type="button" id="jump-quiz" title="Go to Quiz">${actionIcons.quiz}<span class="action-long">Go to Quiz</span><span class="action-short">Quiz</span></button><button type="button" data-assessment="practice" title="Practice Problems">${actionIcons.shelf}<span class="action-long">Practice Problems</span><span class="action-short">Practice</span></button><button type="button" data-assessment="spot" title="Spot the Mistake">${actionIcons.review}<span class="action-long">Spot the Mistake</span><span class="action-short">Mistake</span></button><button type="button" id="print-trigger" aria-haspopup="dialog" title="Print / Save PDF">${actionIcons.print}<span class="action-long">Print / Save PDF</span><span class="action-short">Print</span></button><a id="booklet-link" class="hidden" target="_blank" rel="noopener noreferrer" title="Open / Download Booklet (PDF)" aria-label="Open booklet PDF in a new tab">${actionIcons.pdf}<span class="action-long">Booklet (PDF)</span><span class="action-short">PDF</span></a><div class="mobile-topic-bookmark">${bookmarkButton('topics', m.id)}</div></div></div>
      <nav class="topic-anchors" aria-label="In this topic">${sections.map(([id,label])=>`<button type="button" data-section="${id}">${label}</button>`).join('')}</nav>
      <div id="overview-section" class="summary"><span class="eyebrow">THE BIG IDEA</span><p>${text(m.summary) ? esc(m.summary) : 'Read the topic notes and practice the available questions.'}</p></div>
      ${section('Learning objectives', objectives ? `<ul>${objectives}</ul>` : '', 'data-full-only')}
      ${prereqs.length ? `<p class="when" data-full-only>Related foundations: ${prereqs.map(t => `<a href="#topic=${encodeURIComponent(t.meta.id)}">${esc(t.meta.title)}</a>`).join(' · ')}</p>` : ''}
      ${section('Key terms', terms ? `<ul class="term-list">${terms}</ul>` : '', 'id="terms-section"')}
      ${section('Formula reference', formulas, 'id="formulas-section"')}
      ${!terms && !formulas ? '<p class="sheet-empty">No formulas or key terms are listed for this topic.</p>' : ''}
      <div class="body-content" data-full-only></div>
      ${section('Step-by-step worked problems', problems ? `<button type="button" id="expand-all-problems">Expand All Steps in All Problems</button>${problems}` : '', 'id="worked-section"')}
      <section class="print-only" id="print-full-quiz">${printAuthoredQuiz(topic)}</section>`;
    $('topic-network-slot').replaceWith($('connection-line'));
    updateNetwork();
    refreshBooklet();
    try { $('reader').querySelector('.body-content').append(renderMarkdown(topic.body)); }
    catch (error) {
      console.error('HAllWENG TOOL: Markdown rendering failed', error);
      const p = document.createElement('p'); p.textContent = topic.body; p.style.whiteSpace = 'pre-wrap';
      $('reader').querySelector('.body-content').append(p);
      notify('Markdown formatting was unavailable. Plain text is shown instead.');
    }
  }

  function toggleRecall(pill) {
    const revealed = pill.classList.toggle('revealed');
    pill.setAttribute('aria-expanded', String(revealed));
    updateProgress();
  }

  function revealStep(button, all = false) {
    const card = button.closest('.problem-card');
    const steps = [...card.querySelectorAll('.step-item')];
    const next = steps.find(s => !s.classList.contains('show'));
    if (all) steps.forEach(step => step.classList.add('show'));
    else if (next) next.classList.add('show');
    const shown = steps.filter(s => s.classList.contains('show')).length;
    const done = shown === steps.length;
    card.querySelector('.step-count').textContent = steps.length ? `${shown} of ${steps.length} steps` : 'Solution shown';
    if (done) {
      card.querySelector('.problem-answer').classList.remove('hidden');
      const nextButton = card.querySelector('.reveal-next');
      nextButton.textContent = steps.length ? 'All steps shown' : 'Answer shown';
      nextButton.disabled = true;
      card.querySelector('.expand-steps').disabled = true;
    }
    updateProgress();
  }

  function setReaderMode(mode) {
    quickReview = mode === 'quick';
    $('reader').classList.toggle('quick-review', quickReview);
    for (const button of $('reader').querySelectorAll('[data-mode]')) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    updateProgress();
  }

  function openPractice(id) {
    const topic = topicById(id);
    if (!topic || !openTopic(id)) return;
    const items = savedMissed(topic);
    openAssessment(topic, 'quiz', items.length ? items : null);
  }

  function copySolution(card) {
    const topic = topicById(state.currentId);
    const problem = list(topic?.meta.worked_problems)[Number(card.dataset.problemIndex)];
    if (!problem) return;
    const message = [`HAllWENG TOOL — ${topic.meta.title}`, `Problem: ${text(problem.problem)}`, `Given: ${text(problem.given)}`, `Required: ${text(problem.required)}`, ...list(problem.steps).map((step,i) => `Step ${i+1}: ${text(step)}`), `Answer: ${text(problem.answer)}`, ...(text(problem.common_mistakes) ? [`Common mistakes: ${text(problem.common_mistakes)}`] : []), location.href].join('\n');
    copyText(message, 'Worked solution copied.');
  }

  function printAuthoredQuiz(topic) {
    const items = list(topic.meta.quiz);
    return items.length ? `<h2>Original review questions</h2>${items.map((q,i)=>`<div class="quiz-card"><strong>${i+1}. ${esc(q.question)}</strong>${list(q.choices).length?`<ol>${list(q.choices).map(c=>`<li>${esc(c)}</li>`).join('')}</ol>`:''}</div>`).join('')}` : '';
  }
  function focusQuiz() { const topic=topicById(state.currentId); if(topic) openAssessment(topic,'quiz'); }

  function snippet(value, query) {
    const clean = text(value).replace(/\s+/g, ' ').trim();
    if (clean.length <= 160) return clean;
    const match = query ? clean.toLowerCase().indexOf(query.toLowerCase()) : -1;
    const start = match > 55 ? match - 45 : 0;
    return `${start ? '…' : ''}${clean.slice(start, start + 160)}${start + 160 < clean.length ? '…' : ''}`;
  }

  function renderSearch(query) {
    const normalized = query.trim().toLowerCase();
    const tokens = normalized.split(/\s+/).filter(Boolean);
    searchHits = state.topics.flatMap(topic => {
      if (!tokens.length) return [{ topic, score: 0, snippet: snippet(topic.meta.summary, '') }];
      const matches = topic.searchFields.map(f => ({ ...f, lower: f.value.toLowerCase() }));
      if (!tokens.every(token => matches.some(f => f.lower.includes(token)))) return [];
      const score = matches.reduce((sum, f) => sum + (f.lower.includes(normalized) ? f.weight * 2 : tokens.some(token => f.lower.includes(token)) ? f.weight : 0), 0);
      const preview = matches.filter(f => f.lower.includes(normalized)).sort((a, b) => b.weight - a.weight).find(f => f.value !== topic.meta.title && f.value !== topic.meta.subject);
      return [{ topic, score, snippet: snippet(preview?.value || topic.meta.summary || topic.body, normalized) }];
    }).sort((a, b) => b.score - a.score);
    const pillarHits = pillars.filter(id => !tokens.length || tokens.every(t=>`${PILLAR_INFO[id].title} ${PILLAR_INFO[id].focus} ${PILLAR_INFO[id].description} ${PILLAR_INFO[id].planned.join(' ')}`.toLowerCase().includes(t))).map(id=>({pillar:id,topic:{meta:{title:PILLAR_INFO[id].title,subject:'Workspace'}},snippet:PILLAR_INFO[id].description}));
    searchHits = [...pillarHits,...searchHits];
    const res = $('search-results');
    $('search-count').textContent = searchHits.length ? `${normalized ? 'Matches' : 'All topics'} · ${searchHits.length}` : loaded ? 'No matching topics' : 'Loading topics…';
    res.innerHTML = searchHits.map((hit, i) => `<div id="search-option-${i}" class="search-item" role="option" aria-selected="false" data-search-index="${i}"><strong>${esc(hit.topic.meta.title)}</strong><span class="search-subject">${esc(hit.topic.meta.subject)}</span><div class="search-snippet">${esc(hit.snippet)}</div></div>`).join('');
    searchIndex = -1;
    if (searchHits.length) selectSearch(0, false);
    else $('search-input').removeAttribute('aria-activedescendant');
    res.scrollTop = 0;
  }

  function selectSearch(index, scroll = true) {
    if (!searchHits.length) return;
    searchIndex = (index + searchHits.length) % searchHits.length;
    for (const item of $('search-results').querySelectorAll('.search-item')) {
      const selected = Number(item.dataset.searchIndex) === searchIndex;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    }
    const selected = $(`search-option-${searchIndex}`);
    $('search-input').setAttribute('aria-activedescendant', selected.id);
    if (scroll) selected.scrollIntoView({ block: 'nearest' });
  }

  function openSearchHit(index) {
    const hit = searchHits[index];
    if (!hit) return;
    closeDialog($('search-modal'));
    if(hit.pillar) openPillar(hit.pillar); else openTopic(hit.topic.meta.id);
  }

  function showDialog(dialog) {
    if (dialog.open) return;
    if (mobile.matches) closeDrawer(false);
    dialog.classList.remove('hidden');
    dialog.showModal();
  }

  function closeDialog(dialog) {
    if (dialog.open) dialog.close();
    dialog.classList.add('hidden');
  }

  function openSearch() {
    if ($('import-modal').open || $('copy-modal').open || $('print-modal').open || $('cram-modal').open || $('assessment-modal').open) return;
    if (!$('search-modal').open) {
      $('search-input').value = '';
      renderSearch('');
      showDialog($('search-modal'));
    }
    $('search-input').focus();
  }

  function resetMenu() {
    panelView = 'menu'; openBook = null; bookFilter = ''; swipe = null; ignoreClickUntil = 0;
    renderSidebar();
  }

  function openDrawer(focus = true) {
    const subject = topicById(state.currentId)?.meta.subject;
    if (groupedTopics().some(([name]) => name === subject)) activeBook = subject;
    resetMenu();
    $('sidebar').classList.add('is-open');
    $('study-layout').classList.add('library-open');
    $('sidebar').inert = false;
    for (const id of ['menu-toggle','rail-toggle']) $(id).setAttribute('aria-expanded','true');
    $('menu-toggle').setAttribute('aria-label','Close menu');
    if (mobile.matches) {
      $('drawer-backdrop').classList.remove('hidden'); document.body.classList.add('drawer-open');
      $('sidebar').setAttribute('role','dialog'); $('sidebar').setAttribute('aria-modal','true');
      $('topbar').inert = true; $('main-content').inert = true;
    }
    renderResume(); $('sidebar').scrollTop=0; if (focus) $('drawer-close').focus({preventScroll:true});
  }

  function closeDrawer(restoreFocus = true) {
    const wasOpen = $('sidebar').classList.contains('is-open');
    $('sidebar').classList.remove('is-open'); $('study-layout').classList.remove('library-open');
    $('drawer-backdrop').classList.add('hidden'); document.body.classList.remove('drawer-open');
    for (const id of ['menu-toggle','rail-toggle']) $(id).setAttribute('aria-expanded','false');
    $('menu-toggle').setAttribute('aria-label','Open menu');
    $('sidebar').removeAttribute('role'); $('sidebar').removeAttribute('aria-modal');
    $('topbar').inert = false; $('main-content').inert = false;
    if (wasOpen && restoreFocus) $(mobile.matches?'menu-toggle':'rail-toggle').focus({preventScroll:true});
    $('sidebar').inert = true;
    resetMenu();
  }

  function setTheme(theme, persist = true) {
    const next = theme === 'warm' ? 'warm' : 'white';
    document.documentElement.dataset.theme = next;
    $('theme-label').textContent = next === 'warm' ? 'Warm Paper' : 'White';
    $('theme-toggle').setAttribute('aria-label', `Current theme: ${next === 'warm' ? 'Warm Paper' : 'Pure Studio White'}. Switch theme`);
    $('theme-toggle').title = next === 'warm' ? 'Switch to Pure Studio White' : 'Switch to Warm Paper';
    if (persist && !storage.set('p001_theme', next)) notify('Theme changed for this session only.');
  }

  function encodeProgress(progress) {
    const bytes = new TextEncoder().encode(JSON.stringify(progress));
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }

  function decodeProgress(code) {
    const compact = code.replace(/\s/g, '');
    if (!compact || compact.length > 1000000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(compact)) throw new Error('Invalid Base64 code');
    const binary = atob(compact);
    let raw;
    try { raw = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, c => c.charCodeAt(0))); }
    catch (_) { raw = binary; } // Compatibility with earlier btoa(JSON.stringify(...)) exports.
    const value = JSON.parse(raw);
    if (!record(value) || (!own(value, 'lastTopic') && !own(value, 'bestQuiz'))) throw new Error('Invalid progress object');
    if (own(value, 'bestQuiz') && !record(value.bestQuiz)) throw new Error('bestQuiz must be an object');
    if (own(value, 'lastTopic') && value.lastTopic !== null && typeof value.lastTopic !== 'string') throw new Error('lastTopic must be a string or null');
    if (own(value, 'visited') && !Array.isArray(value.visited)) throw new Error('visited must be an array');
    if (own(value, 'mastery') && !record(value.mastery)) throw new Error('mastery must be an object');
    if (own(value, 'missedByTopic') && !record(value.missedByTopic)) throw new Error('missedByTopic must be an object');
    const normalized = normalizeProgress(value);
    if (own(normalized, 'bookmarks')) normalized.bookmarks = normalizeBookmarks(normalized.bookmarks);
    return normalized;
  }

  async function copyText(value, message) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      notify(message);
    } catch (_) {
      $('copy-text').value = value;
      showDialog($('copy-modal'));
      $('copy-text').focus(); $('copy-text').select();
    }
  }

  async function shareTopic() {
    const topic = topicById(state.currentId);
    const message = topic ? `HAllWENG TOOL — Free reviewer: ${topic.meta.title} (${topic.meta.subject}) with step-by-step solutions & quiz. No login needed: ${location.href}` : `HAllWENG TOOL — ${workspacePillar() ? PILLAR_INFO[workspacePillar()].title : 'Academics, Skills and Business'}. No login needed: ${location.href}`;
    if (typeof navigator.share === 'function') {
      try { await navigator.share({ text: message }); return; }
      catch (error) { if (error?.name === 'AbortError') return; }
    }
    await copyText(message, 'Share message copied. Paste it into your group chat.');
  }

  function printTopic(sheet) {
    closeDialog($('print-modal'));
    document.body.classList.toggle('print-sheet', sheet);
    document.body.classList.toggle('print-full', !sheet);
    try { window.print(); }
    catch (_) { clearPrintMode(); notify('Printing is unavailable in this browser.'); }
  }

  function clearPrintMode() { document.body.classList.remove('print-sheet', 'print-full'); }

  function updateProgress() {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, root.scrollTop / max * 100)) : 0;
    $('progress-bar').style.width = `${pct}%`;
    $('progress-bar').setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function bindEvents() {
    document.addEventListener('click', e => {
      const button = e.target.closest('.bookmark-toggle');
      if (!button) return;
      const entry = readBookmarkButton(button);
      if (entry) changeBookmark(entry.kind, entry.item);
    });
    window.addEventListener('storage', e => {
      if (e.key !== BOOKMARK_KEY && e.key !== null) return;
      bookmarks = readBookmarks(); syncBookmarkButtons();
      if (panelView === 'bookmarks') renderSidebar();
    });
    $('home-btn').addEventListener('click', goHome);
    $('search-trigger').addEventListener('click', openSearch);
    $('search-close').addEventListener('click', () => closeDialog($('search-modal')));
    $('search-input').addEventListener('input', e => renderSearch(e.target.value));
    $('search-input').addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); selectSearch(searchIndex + (e.key === 'ArrowDown' ? 1 : -1));
      } else if (e.key === 'Enter') { e.preventDefault(); openSearchHit(searchIndex); }
    });
    $('search-results').addEventListener('click', e => {
      const item = e.target.closest('.search-item');
      if (item) openSearchHit(Number(item.dataset.searchIndex));
    });
    $('search-results').addEventListener('pointerover', e => {
      const item = e.target.closest('.search-item');
      if (item && e.pointerType === 'mouse') selectSearch(Number(item.dataset.searchIndex), false);
    });
    // Delegation survives home/reader re-rendering and restores the start CTA every time.
    $('reader').addEventListener('change', e => {
      if (e.target.id === 'home-context') { setContext(e.target.value); $('home-context')?.focus({preventScroll:true}); }
    });
    // Use native button keyboard activation; never synthesize a second click.
    $('reader').addEventListener('keydown', e => {
      const button = e.target.closest('.pillar-button');
      if (button && !button.disabled && (e.key === 'Enter' || e.key === ' ')) {
        button.classList.add('pillar-key-pressed');
      }
    });
    $('reader').addEventListener('keyup', e => {
      if (e.key === 'Enter' || e.key === ' ') e.target.closest('.pillar-button')?.classList.remove('pillar-key-pressed');
    });
    $('reader').addEventListener('focusout', e => {
      e.target.closest('.pillar-button')?.classList.remove('pillar-key-pressed');
    });
    $('reader').addEventListener('click', e => {
      const pillar = e.target.closest('.pillar-button[data-pillar]');
      const pill = e.target.closest('.recall-pill');
      const step = e.target.closest('.reveal-next');
      const topic = e.target.closest('[data-topic]');
      const mode = e.target.closest('[data-mode]');
      const practice = e.target.closest('[data-practice]');
      const homeBook = e.target.closest('[data-home-book]');
      const expand = e.target.closest('.expand-steps');
      const copy = e.target.closest('.copy-solution');
      if (e.target.closest('[data-assessment]')) {const topic=topicById(state.currentId); if(topic)openAssessment(topic,e.target.closest('[data-assessment]').dataset.assessment);}
      else if (mode) setReaderMode(mode.dataset.mode);
      else if (practice) openPractice(practice.dataset.practice);
      else if (e.target.closest('[data-section]')) jumpSection(e.target.closest('[data-section]').dataset.section);
      else if (pillar && !pillar.disabled) { openPillar(pillar.dataset.pillar); }
      else if (e.target.closest('button[data-pillar]')) openPillar(e.target.closest('button[data-pillar]').dataset.pillar);
      else if (e.target.closest('[data-home]')) goHome();
      else if (e.target.closest('#home-shelf')) exploreAcademics();
      else if (e.target.closest('[data-open-workspace]')) showHomePanel();
      else if (homeBook) { openDrawer(); drillBook(homeBook.dataset.homeBook); }
      else if (expand) revealStep(expand, true);
      else if (e.target.closest('#expand-all-problems')) {
        for (const button of $('reader').querySelectorAll('.reveal-next:not(:disabled)')) revealStep(button, true);
      }
      else if (copy) copySolution(copy.closest('.problem-card'));
      else if (e.target.closest('#print-trigger')) showDialog($('print-modal'));
      else if (e.target.closest('#jump-quiz')) focusQuiz();
      else if (e.target.closest('#saved-retake')) {
        const current = topicById(state.currentId);
        if (current) openPractice(current.meta.id);
      }
      else if (pill) toggleRecall(pill);
      else if (step) revealStep(step);
      else if (topic) openTopic(topic.dataset.topic);
    });
    $('mobile-resume').addEventListener('click', e => {
      const topic = e.target.closest('[data-topic]');
      if (topic) openTopic(topic.dataset.topic);
    });
    $('sidebar').addEventListener('click', e => {
      const topic = e.target.closest('[data-topic]');
      const cover = e.target.closest('[data-book-index]');
      const dot = e.target.closest('[data-book-dot]');
      if (cover && performance.now() < ignoreClickUntil) return;
      const practice = e.target.closest('[data-queue-practice]');
      const savedOpen = e.target.closest('[data-bookmark-open]');
      const savedRemove = e.target.closest('[data-bookmark-remove]');
      if (e.target.closest('button[data-pillar]')) openPillar(e.target.closest('button[data-pillar]').dataset.pillar);
      else if (e.target.closest('[data-home]')) goHome();
      else if (savedOpen) bookmarkAction(savedOpen.dataset.bookmarkOpen, false);
      else if (savedRemove) bookmarkAction(savedRemove.dataset.bookmarkRemove, true);
      else if (e.target.closest('#menu-bookmarks')) switchPanel('bookmarks');
      else if (e.target.closest('[data-review-item]')) {const b=e.target.closest('[data-review-item]');const t=topicById(b.dataset.reviewTopic);const item=t && assessmentBank(t).find(x=>x.id===b.dataset.reviewItem);if(item && openTopic(t.meta.id))openAssessment(t,item.mode,[item]);}
      else if (practice) openPractice(practice.dataset.queuePractice);
      else if (topic) openTopic(topic.dataset.topic);
      else if (e.target.closest('#queue-library,#bookmark-library')) { exploreAcademics(); }
      else if (e.target.closest('#menu-review')) switchPanel('review');
      else if (e.target.closest('#back-menu')) switchPanel('menu');
      else if (e.target.closest('#start-cram')) startCram();
      else if (cover) drillBook(groupedTopics()[Number(cover.dataset.bookIndex)]?.[0]); else if (dot) selectBook(Number(dot.dataset.bookDot), true);
      else if (e.target.closest('#book-prev')) moveBook(-1, true);
      else if (e.target.closest('#book-next')) moveBook(1, true);
      else if (e.target.closest('#open-book')) drillBook();
      else if (e.target.closest('#back-shelf')) { switchPanel('menu'); }
    });
    $('topic-nav').addEventListener('input', e => { if(e.target.id==='book-filter'){bookFilter=e.target.value;renderBookRows();} });
    $('topic-nav').addEventListener('keydown',e=>{
      if(!e.target.closest('#shelf-stage') || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();moveBook(e.key==='ArrowLeft'?-1:1,true);
    });
    $('topic-nav').addEventListener('pointerdown', e => {
      const stage=e.target.closest('#shelf-stage');
      if(!stage || nativeShelf() || !e.isPrimary || e.button!==0) return;
      swipe={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    // Listen at window level so mouse drags ending outside the shelf still snap.
    window.addEventListener('pointerup', e => {
      if(!swipe || swipe.id!==e.pointerId) return;
      const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y; swipe=null;
      if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)*1.3){ignoreClickUntil=performance.now()+350;moveBook(dx<0?1:-1);}
    });
    window.addEventListener('pointercancel',()=>{swipe=null;});
    // Native scrolling in reduced-motion/weak-device mode; update without rebuilding the scroller.
    $('topic-nav').addEventListener('scroll',e=>{
      const stage=e.target;
      if(stage.id!=='shelf-stage' || !stage.classList.contains('flat-shelf'))return;
      clearTimeout(shelfScrollTimer);
      shelfScrollTimer=setTimeout(()=>{
        if(!stage.isConnected || !stage.clientWidth)return;
        const center=stage.getBoundingClientRect().left+stage.clientWidth/2;
        const covers=[...stage.querySelectorAll('.book-cover')];
        if (!covers.length || !$('shelf-position') || !$('open-book')) return;
        const nearest=covers.reduce((best,c)=>Math.abs(c.getBoundingClientRect().left+c.offsetWidth/2-center)<Math.abs(best.getBoundingClientRect().left+best.offsetWidth/2-center)?c:best,covers[0]);
        const i=Number(nearest.dataset.bookIndex),groups=groupedTopics();
        if(!groups[i])return;
        activeBook=groups[i][0];
        covers.forEach((c,j)=>{c.classList.toggle('front',j===i);c.removeAttribute('aria-current');c.setAttribute('aria-label',`${displaySubject(groups[j][0])}, ${groups[j][1].length} topics. Open topics`);});nearest.setAttribute('aria-current','true');
        $('shelf-position').textContent=`${i+1} / ${groups.length}`;
        $('open-book').textContent=`Open ${displaySubject(activeBook)}`;
        $('topic-nav').querySelectorAll('[data-book-dot]').forEach((d,j)=>d.setAttribute('aria-pressed',String(i===j)));
      },100);
    },true);
    $('student-context').addEventListener('change',e=>setContext(e.target.value));
    for(const id of ['menu-toggle','rail-toggle']) $(id).addEventListener('click',()=> $('sidebar').classList.contains('is-open')?closeDrawer():openDrawer());
    $('drawer-close').addEventListener('click',()=>closeDrawer());
    $('drawer-backdrop').addEventListener('click',()=>closeDrawer());
    mobile.addEventListener('change',syncViewport);
    reducedMotion.addEventListener('change',renderSidebar);
    $('theme-toggle').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'warm' ? 'white' : 'warm'));
    $('export-btn').addEventListener('click', () => { if (mobile.matches) closeDrawer(false); copyText(encodeProgress(state.progress), 'Progress code copied.'); });
    $('share-btn').addEventListener('click', shareTopic);
    $('print-close').addEventListener('click', () => closeDialog($('print-modal')));
    $('print-full').addEventListener('click', () => printTopic(false));
    $('print-sheet').addEventListener('click', () => printTopic(true));
    window.addEventListener('afterprint', clearPrintMode);
    window.addEventListener('online', () => { updateNetwork(); if(state.currentId) refreshBooklet(); });
    window.addEventListener('offline', updateNetwork);
    $('import-btn').addEventListener('click', () => {
      $('import-text').value = ''; $('import-error').classList.add('hidden');
      showDialog($('import-modal')); $('import-text').focus();
    });
    for (const id of ['import-cancel', 'import-close']) $(id).addEventListener('click', () => closeDialog($('import-modal')));
    $('cram-close').addEventListener('click', endCram);
    $('assessment-close').addEventListener('click', closeAssessment);
    $('copy-close').addEventListener('click', () => closeDialog($('copy-modal')));
    $('import-form').addEventListener('submit', e => {
      e.preventDefault();
      try {
        const imported = decodeProgress($('import-text').value);
        state.progress = imported;
        const saved = saveProgress();
        if (state.currentId) {
          renderSidebar(); renderResume();
        } else {renderSidebar();renderResume();}
        closeDialog($('import-modal'));
        if (saved) notify('Progress imported.');
      } catch (_) {
        $('import-error').textContent = 'Invalid progress code. Paste a valid HAllWENG TOOL export; your existing progress has not changed.';
        $('import-error').classList.remove('hidden');
        $('import-text').focus();
      }
    });
    for (const dialog of document.querySelectorAll('dialog.modal')) {
      dialog.addEventListener('cancel', e => { e.preventDefault(); if(dialog.id==='cram-modal')endCram();else if(dialog.id==='assessment-modal')closeAssessment();else closeDialog(dialog); });
      dialog.addEventListener('click', e => { if (e.target === dialog) {if(dialog.id==='cram-modal')endCram();else if(dialog.id==='assessment-modal')closeAssessment();else closeDialog(dialog);} });
    }
    document.querySelector('.skip-link').addEventListener('click', e => {
      e.preventDefault(); $('reader').focus(); $('reader').scrollIntoView({ block: 'start' });
    });
    document.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        const dialog = document.querySelector('dialog[open]');
        if (dialog) { e.preventDefault(); if(dialog.id==='cram-modal')endCram();else if(dialog.id==='assessment-modal')closeAssessment();else closeDialog(dialog); return; }
      }
      if ($('sidebar').classList.contains('is-open')) {
        if (e.key === 'Escape' && mobile.matches) { e.preventDefault(); closeDrawer(); return; }
        if (mobile.matches && e.key === 'Tab') {
          const items = [...$('sidebar').querySelectorAll('button:not(:disabled),a[href],input,[tabindex="0"]')].filter(el => el.tabIndex >= 0 && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
          const first = items[0], last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
          return;
        }
      }
      const target = e.target;
      const typing = target instanceof HTMLElement && (target.matches('input,textarea,select') || target.isContentEditable);
      if(e.key==='Escape' && !typing && baseView!=='landing'){e.preventDefault();goHome();return;}
      const shortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
      if (shortcut || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        if ($('import-modal').open || $('copy-modal').open || $('print-modal').open || $('cram-modal').open || $('assessment-modal').open) return;
        e.preventDefault(); openSearch();
      }
    });
    window.addEventListener('hashchange', () => { if (loaded) routeFromHash(); });
    window.addEventListener('popstate', () => { if (loaded) routeFromHash(); });
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        document.documentElement.style.setProperty('--header-height', `${$('topbar').offsetHeight}px`);
        updateProgress();
      }).observe($('topbar'));
      new ResizeObserver(updateProgress).observe($('reader'));
    }
  }

  function syncViewport() {
    closeDrawer(false);
    if (!mobile.matches) openDrawer(false);
  }

  function wasReloaded() {
    try {
      const navigation = performance.getEntriesByType?.('navigation')?.[0];
      if (navigation?.type) return navigation.type === 'reload';
      return performance.navigation?.type === 1;
    } catch (_) { return false; }
  }

  function resetRouteOnReload() {
    if (!location.hash) return;
    const freshTopic = new URLSearchParams(location.hash.slice(1)).get('topic');
    if (!wasReloaded() && freshTopic) return;
    // Replace rather than push so a reload does not add a misleading history entry.
    const url = new URL(location.href);
    url.hash = '';
    history.replaceState(history.state, '', url);
  }

  function init() {
    resetRouteOnReload();
    bindEvents();
    baseView = 'landing';
    syncView();
    syncViewport();
    window.addEventListener('pageshow', e => { if (e.persisted) syncViewport(); });
    $('student-context').value = context;
    setTheme(storage.get('p001_theme'), false);
    updateNetwork();
    renderHome(false);
    if (/Mac|iPhone|iPad/i.test(navigator.platform || '')) $('shortcut-label').textContent = '⌘ K';
    loadAllTopics();
  }

  // The scripts are deferred, but this also works if app.js is loaded at the end of body.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
