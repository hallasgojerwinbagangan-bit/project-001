/* KitePorch — static study space. No server-side services required. */
(() => {
  'use strict';
  const list = value => Array.isArray(value) ? value : [];
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const safeId = id => typeof id === 'string' && id.trim() === id && id.length > 0 && id.length <= 200 && !/[\u0000-\u001f\u007f]/.test(id) && !['__proto__', 'constructor', 'prototype'].includes(id) && !own(Object.prototype,id);
  const text = value => value == null ? '' : value instanceof Date ? value.toISOString().slice(0, 10) : typeof value === 'object' ? (Array.isArray(value) ? value.map(text).join(' · ') : '') : String(value);
  const esc = value => text(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SUBJECTS = ['Mathematics', 'Statistics and Probability', 'Physics'];
  const pillars = Object.freeze(['academics', 'skills', 'business']);
  const validPillar = value => pillars.includes(value);
  const pillarOf = topic => validPillar(topic?.meta?.pillar) ? topic.meta.pillar : 'academics';
  const eligible=m=>m.pillar==='academics'||(m.pillar==='skills'&&m.subject==='English'&&m.id.startsWith('skills-english-'));
  const measured=t=>!!t&&eligible(t.meta)&&t.meta.capabilities?.assessments===true;
  const CAUSES = ['Method','Data/Measurement','Concept/Material','Execution/Machine','Assumption/Man','Context/Environment'];
  const LEVELS = ['easy','medium','hard'];
  function validMode(mode) { return ['quiz','practice','spot','flip','cram'].includes(mode); }
  function levelOf(value) { return ['easy','medium','hard'].includes(text(value).toLowerCase()) ? text(value).toLowerCase() : 'medium'; }

  const Assessment = (() => {
    function answerKey(raw, grading = false) {
      // Preserve signs, decimal points, units, mathematical operators, and order.
      // Never turn -4.5 into 4.5 or 1.5 into 15 by stripping punctuation.
      const original=text(raw);
      return (grading?original:original.toLowerCase()).replace(/[²³]/g,c=>c==='²'?'^2':'^3').normalize('NFKC').trim()
        .replace(/[−–]/g,'-').replace(/[×·⋅]/g,'*').replace(/÷/g,'/')
        .replace(/\bdelta\s*/g,'δ').replace(/δ\s*/g,'δ').replace(grading ? /[.?]+$/g : /[.!?]+$/g,'')
        .replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1')
        .replace(/\s+/g,' ').replace(/\s*([=+*/^(),;])\s*/g,'$1').trim();
    }
    // Validate a complete number before grading. Do not strip punctuation
    // from a typed calculation as we do for an ordinary written answer.
    function parseCalculation(raw){
      const value=String(raw).normalize('NFKC').trim().replace(/[−–]/g,'-');
      if(value.length>120 || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(value))return null;
      return Number.isFinite(Number(value)) ? Number(value) : null;
    }
    function isCalculation(item){
      return item.type==='id' && item.source==='Application' &&
        /\bnumber only\b/i.test(item.question) && parseCalculation(item.answer)!==null;
    }
    function matchIdentification(value,item){
      if(isCalculation(item))return parseCalculation(value)===parseCalculation(item.answer);
      // Keep bank deduplication and existing item IDs independent of grading.
      const gradingKey = raw => answerKey(raw, true).replace(/\b[Dd]elta\s*|Δ\s*/g,'δ').replace(/\s*-\s*/g,'-');
      const input=gradingKey(value); if(!input || input.length>12000)return false;
      if(item.id?.startsWith('contrast-'))return input.toLowerCase()===gradingKey(item.answer).toLowerCase();
      if(item.id?.startsWith('model-')){
        const number=String(value).trim().replace(/−/g,'-');
        return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(number)&&Number.isFinite(+number) && +number===Number(item.answer);
      }
      const accepted=[item.answer,...list(item.aliases)].flat().flatMap(a=>typeof a==='string'&&/^[a-z][a-z -]+(?: \/ [a-z][a-z -]+)+$/i.test(a)?[a,...a.split(/ \/ /)]:[a]);
      if(accepted.some(a=>gradingKey(a)===input))return true;
      // Keep SI symbols, algebraic names and expressions case-sensitive.
      // Natural-language answers tolerate articles, hyphenation and letter case.
      const prose=x=>!item.caseSensitive && !/^(?:[a-zA-Z]|[fpnuμmkMGT]?(?:Hz|Pa|W|V|J|N|A|C|K|F|T|S|H|B|g|s|m|L|mol|cd|rad)|kWh|Wh|dB)[.]?$/.test(text(x).trim()) && !/(?:^|\s)[a-z]\s*[-–]\s*[a-z](?:\s|$)/i.test(text(x))&&/^[a-z][a-z ,.'’–-]*$/i.test(text(x).trim());
      const proseKey=x=>answerKey(x).replace(/\b(?:the|a|an)\s+/g,'').replace(/[,'’.!?-]/g,' ').replace(/\s+/g,' ').trim();
      if(prose(value)&&accepted.some(a=>prose(a)&&proseKey(a)===proseKey(value)))return true;
      // Numeric equivalence only for a single scalar with the same units/direction.
      // Bare numbers accepted only where the authored expected answer is unitless.
      const scalar=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(.*)$/;
      const x=input.match(scalar);
      return !!x && accepted.some(a=>{const y=gradingKey(a).match(scalar);return y&&x[2]===y[2]&&Number.isFinite(+x[1])&&Number.isFinite(+y[1])&&Number(x[1])===Number(y[1]);});
    }
    function stableItemId(mode,level,key){
      let hash=2166136261; for(let i=0;i<key.length;i++){hash^=key.charCodeAt(i);hash=Math.imul(hash,16777619);}
      return `derived-${mode}-${level}-${(hash>>>0).toString(36)}`;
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

    return Object.freeze({parseCalculation,isCalculation,answerKey,matchIdentification,stableItemId,choiceInfo,correctChoiceIndex});
  })();
  const {answerKey,matchIdentification,stableItemId,choiceInfo,correctChoiceIndex} = Assessment;

  const StudyState = (() => {
    function cleanCount(value,max=1000000){return Number.isSafeInteger(value)&&value>=0?Math.min(max,value):0;}
    function cleanDate(value){return typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<=8640000000000000?value:0;}
    function normalizeExtensions(v){
      const levels={},causes={},playbooks={},activity={};
      for(const [tid,rows] of Object.entries(record(v.levels)?v.levels:{}).slice(0,1000)){
        if(!safeId(tid)||!record(rows))continue;
        const clean={};
        for(const [key,row] of Object.entries(rows)){
          if(!/^(quiz|practice|spot)_(easy|medium|hard)$/.test(key)||!record(row))continue;
          const completed=[];
          // Only contiguous valid perfect completions count. Imported progress is local, not a credential.
          for(let n=1;n<=10;n++){if(!list(row.completed).includes(n)||row.best?.[n]!==100)break;completed.push(n);}
          const best={};for(const [n,pct] of Object.entries(record(row.best)?row.best:{}))if(/^(?:[1-9]|10)$/.test(n)&&typeof pct==='number'&&Number.isFinite(pct)&&pct>=0&&pct<=100)best[n]=Math.round(pct);
          clean[key]={completed,unlocked:Math.min(10,completed.length+1),best};
        }
        if(Object.keys(clean).length)levels[tid]=clean;
      }
      for(const [tid,rows] of Object.entries(record(v.rootCauses)?v.rootCauses:{}).slice(0,1000)){
        if(!safeId(tid)||!record(rows))continue;
        const clean={}; for(const [mode,counts] of Object.entries(rows)){if(!['quiz','practice','spot','flip','cram','playbook'].includes(mode)||!record(counts))continue;clean[mode]={};for(const c of CAUSES)if(cleanCount(counts[c]))clean[mode][c]=cleanCount(counts[c]);}
        if(Object.keys(clean).length)causes[tid]=clean;
      }
      // Historical v3 checklists are portable data only. They never affect grades.
      for (const [key,row] of Object.entries(record(v.playbooks) ? v.playbooks : {})) {
        if (!/^(skills|business)-[0-4]$/.test(key) || !record(row)) continue;
        playbooks[key] = {
          done:[...new Set(list(row.done).filter(n=>Number.isInteger(n) && n>=0 && n<4))],
          box:cleanCount(row.box,3), streak:cleanCount(row.streak),
          last:cleanDate(row.last), due:cleanDate(row.due), weak:row.weak===true,
          cause:CAUSES.includes(row.cause) ? row.cause : null
        };
      }
      const raw=record(v.activity)?v.activity:{};
      for(const k of ['flipReveals','flipChecks','cramSessions'])activity[k]=cleanCount(raw[k]);
      return {levels,rootCauses:causes,playbooks,activity};
    }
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
          clean[id]={concept:typeof r.concept==='string'?r.concept.slice(0,120):'',mode:r.mode,difficulty:r.difficulty,attempts,correct,streak,box:Math.min(3,count(r.box)),last:date(r.last),due:date(r.due),needsDiagnosis:r.needsDiagnosis===true,cleared:streak>=2&&r.needsDiagnosis!==true};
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
    function normalizeProgress(value) {
      if (!record(value)) value = {};
      const bestQuiz = {};
      if (record(value.bestQuiz)) {
        for (const [id, score] of Object.entries(value.bestQuiz).slice(0,1000)) {
          if (safeId(id) && typeof score === 'number' && Number.isFinite(score) && score >= 0 && score <= 100) {
            bestQuiz[id] = Math.round(score);
          }
        }
      }
      const lastTopic = safeId(value.lastTopic) ? value.lastTopic : null;
      const visited = [...new Set([...list(value.visited).slice(0,1000).filter(safeId), ...Object.keys(bestQuiz), ...(lastTopic ? [lastTopic] : [])])];
      const missedByTopic = {};
      if (record(value.missedByTopic)) {
        for (const [id, ids] of Object.entries(value.missedByTopic).slice(0,1000)) {
          if (!safeId(id) || !Array.isArray(ids)) continue;
          const clean = [...new Set(ids.slice(0,20000).filter(safeId))];
          if (clean.length) missedByTopic[id] = clean;
        }
      }
      return { lastTopic, bestQuiz, visited: [...new Set([...visited, ...Object.keys(missedByTopic)])], missedByTopic, schemaVersion: 4, ...normalizeExtensions(value), mastery: normalizeMastery(value.mastery), ...(record(value.bookmarks) ? {bookmarks: value.bookmarks} : {}) };
    }

    const BOOKMARK_TYPES = ['topics', 'formulas', 'terms', 'questions'];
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
        for (const raw of list(value[kind]).slice(0,2000)) {
          const item = cleanBookmark(kind, raw);
          if (item === null) continue;
          const key = bookmarkIdentity(kind, item);
          if (!seen.has(key)) { seen.add(key); result[kind].push(item); }
        }
      }
      return result;
    }

    return Object.freeze({cleanCount,cleanDate,normalizeProgress,BOOKMARK_TYPES,cleanBookmark,bookmarkIdentity,normalizeBookmarks,cleanBookmarkText});
  })();
  const {cleanCount,cleanDate,normalizeProgress,BOOKMARK_TYPES,cleanBookmark,bookmarkIdentity,normalizeBookmarks,cleanBookmarkText} = StudyState;

  const Transfer = (() => {
    function encodeProgress(progress,bookmarks) {
      const bytes = new TextEncoder().encode(JSON.stringify({...normalizeProgress(progress),bookmarks:normalizeBookmarks(bookmarks)}));
      let binary = '';
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    }

    function decodeProgress(code) {
      if(typeof code!=='string' || code.length>4200000)throw Error('Oversize import');
      const compact = code.replace(/\s/g, '');
      if (!compact || compact.length > 4000000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(compact)) throw new Error('Invalid Base64 code');
      const binary = atob(compact);
      let raw;
      try { raw = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, c => c.charCodeAt(0))); }
      catch (_) { raw = binary; } // Compatibility with earlier btoa(JSON.stringify(...)) exports.
      return validateProgress(JSON.parse(raw));
    }

    function validateProgress(value) {
      if(!record(value))throw Error('Invalid progress object');
      if(own(value,'schemaVersion') && value.schemaVersion===4 && (!own(value,'bestQuiz')||!own(value,'lastTopic')))throw Error('Incomplete snapshot');
      if(own(value,'schemaVersion')&&(!Number.isInteger(value.schemaVersion)||value.schemaVersion>4||value.schemaVersion<1))throw Error('Unsupported schema');
      if(value.lastTopic!=null&&!safeId(value.lastTopic))throw Error('Invalid topic');
      if(record(value.bestQuiz)&&Object.entries(value.bestQuiz).some(([k,v])=>!safeId(k)||!Number.isFinite(v)||v<0||v>100))throw Error('Invalid score');
      if(Array.isArray(value.visited)&&!value.visited.every(safeId))throw Error('Invalid visit');
      if(record(value.bookmarks)&&BOOKMARK_TYPES.some(k=>own(value.bookmarks,k)&&!Array.isArray(value.bookmarks[k])))throw Error('Invalid bookmarks');
      if (!record(value) || (!own(value, 'lastTopic') && !own(value, 'bestQuiz'))) throw new Error('Invalid progress object');
      if (own(value, 'bestQuiz') && !record(value.bestQuiz)) throw new Error('bestQuiz must be an object');
      if (own(value, 'lastTopic') && value.lastTopic !== null && typeof value.lastTopic !== 'string') throw new Error('lastTopic must be a string or null');
      if (own(value, 'visited') && !Array.isArray(value.visited)) throw new Error('visited must be an array');
      if (own(value, 'mastery') && !record(value.mastery)) throw new Error('mastery must be an object');
      if (own(value, 'missedByTopic') && !record(value.missedByTopic)) throw new Error('missedByTopic must be an object');
      for(const field of ['levels','rootCauses','playbooks','activity','bookmarks'])if(own(value,field)&&!record(value[field]))throw new Error('Invalid '+field);
      if(Object.keys(value.missedByTopic||{}).length>1000)throw Error('Too many missed topics');
      for(const [id, missed] of Object.entries(value.missedByTopic||{})){
        if(!safeId(id)||!Array.isArray(missed)||missed.length>20000||!missed.every(safeId))throw Error('Invalid missed items');
      }
      for(const k of BOOKMARK_TYPES){
        const items=value.bookmarks?.[k]||[];
        if(items.length>2000 || items.some(v=>!cleanBookmark(k,v)))throw Error('Invalid bookmark');
      }
      const score=n=>Number.isFinite(n)&&n>=0&&n<=100;
      const mapping=(rows,test)=>{
        if(rows===undefined)return;
        if(!record(rows)||Object.keys(rows).length>1000||Object.entries(rows).some(([k,v])=>!safeId(k)||!test(v,k)))throw Error('Invalid study record');
      };
      mapping(value.bestQuiz,score);
      mapping(value.mastery?.items,group=>{
        if(!record(group))return false;
        mapping(group,r=>record(r)&&validMode(r.mode)&&LEVELS.includes(r.difficulty)&&
          Number.isSafeInteger(r.attempts)&&r.attempts>0&&Number.isSafeInteger(r.correct)&&
          r.correct>=0&&r.correct<=r.attempts&&(r.streak==null||r.streak<=r.correct)&&
          (r.box==null||r.box<=3)&&[r.streak,r.box,r.last,r.due].every(x=>x==null||Number.isSafeInteger(x)&&x>=0));
        return true;
      });
      mapping(value.mastery?.best,group=>{if(!record(group))return false;mapping(group,(n,k)=>/^(quiz|spot)_(easy|medium|hard)$/.test(k)&&score(n));return true;});
      mapping(value.levels,group=>{
        if(!record(group))return false;
        mapping(group,(row,k)=>record(row)&&/^(quiz|practice|spot)_(easy|medium|hard)$/.test(k)&&
          Array.isArray(row.completed)&&row.completed.every(n=>Number.isInteger(n)&&n>=1&&n<=10)&&
          record(row.best)&&Object.entries(row.best).every(([n,pct])=>/^(?:[1-9]|10)$/.test(n)&&score(pct)));
        return true;
      });
      mapping(value.rootCauses, group=>{
        if(!record(group))return false;
        mapping(group,counts=>{
          if(!record(counts))return false;
          mapping(counts,n=>Number.isSafeInteger(n)&&n>=0);
          return true;
        });
        return true;
      });
      mapping(value.activity,n=>Number.isSafeInteger(n)&&n>=0);
      mapping(value.playbooks,(r,k)=>/^(skills|business)-[0-4]$/.test(k) && record(r) &&
        Array.isArray(r.done) && r.done.every(n=>Number.isInteger(n) && n>=0 && n<4) &&
        [r.box,r.streak,r.last,r.due].every(n=>n==null || Number.isSafeInteger(n) && n>=0));
      if(value.visited?.length>1000)throw Error('Too many visits');
      const normalized = normalizeProgress(value);
      if (own(normalized, 'bookmarks')) normalized.bookmarks = normalizeBookmarks(normalized.bookmarks);
      return normalized;
    }


    // Stage the outgoing session under a normal recovery key. If the tab
    // closes mid-import, the older undo and this separate copy remain readable.
    // Publish the new undo only after all three current records are confirmed.
    function storeImport(db,raw,next,previous,saveOnly,expected,stageKey) {
      const changes = [
        ['p001_bookmarks',JSON.stringify(next),expected?.[1]],
        ['p001_progress',raw,expected?.[0]],
        ['p001_checkpoint_v1',raw,expected?.[2]]
      ];
      if (!saveOnly) {
        if (stageKey) changes.unshift([stageKey,previous,null]);
        changes.push(['p001_preimport',previous,db.get('p001_preimport')]);
      }
      if (changes.some(([,value])=>new TextEncoder().encode(value).length>3000000))
        throw Error('Oversize progress');
      const undo = [];
      try {
        for (const [key,value,expectedValue] of changes) {
          const prior = db.get(key);
          // Legacy tabs do not participate in our Web Lock.
          if (expectedValue!==undefined && prior!==expectedValue) throw Error('Progress changed');
          if (prior === value) continue;
          if (!db.set(key,value)) throw Error('Insufficient storage');
          undo.push([key,prior,value]);
          if (db.get(key)!==value) throw Error('Write not confirmed');
        }
      } catch (error) {
        let restored=true;
        for (const [key,prior,written] of undo.reverse()) {
          try {
            if (key===stageKey && !restored) continue;
            // A later edit belongs to the other tab, even during rollback.
            if (db.get(key)!==written) { restored=false; continue; }
            if (prior == null) db.remove(key);
            else db.set(key,prior);
            if (db.get(key)!==prior) restored=false;
          } catch { restored=false; }
        }
        throw error;
      }
      if (!saveOnly && stageKey) db.remove(stageKey);
    }
    function shareMessage(topic,readerMode,link,packTitle){
      const modes={full:'Full Reader',quick:'Quick Review',flip:'Flip Cards',cram:'Cram Mode',book:'Book'};

      return topic?`KitePorch — ${topic.meta.title} (${topic.meta.subject})\n${measured(topic)?'Study notes, worked solutions and practice.':'Reading notes and practical frameworks.'} Try ${modes[readerMode]||'Full Reader'}.\nFree · No login · No ads\n${link}`:`KitePorch — ${packTitle||'Academics, Skills and Business'}\nFree learning and practical frameworks. No login · No ads\n${link}`;
    }
    return Object.freeze({encodeProgress,decodeProgress,validateProgress,storeImport,shareMessage});
  })();
  const {encodeProgress,decodeProgress,storeImport,shareMessage} = Transfer;

  const CatalogSearch = (() => {
    function makeSearchFields(m, body) {
      const field = (value, weight) => ({ value: text(value), weight });
      return [field(m.title, 8), field(m.summary, 5), field(m.subject, 3),
        ...list(m.key_terms).map(k => field(`${text(k.term)} ${text(k.definition)}`, 4)),
        ...list(m.formulas).map(f => field(`${text(f.name)} ${text(f.expr)} ${text(f.when)}`, 4)),
        ...list(m.quiz).map(q => field(q.question, 3)),
        field(body, 1)];
    }

    function normalize(value) {
      return text(value).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    }

    function indexed(entry) {
      const f=makeSearchFields(entry,'');
      f.push({value:text(entry.keywords),weight:4},{value:list(entry.aliases).join(' '),weight:7,alias:true},{value:text(entry.track),weight:3},{value:text(entry.id),weight:6});
      for(const field of f){
        field.lower=normalize(field.value);
        field.words=field.lower.split(' ');
      }
      return f;
    }
    function editDistanceOne(a,b){
      if(a.length<4||Math.abs(a.length-b.length)>1)return false;
      if(a.length>b.length)return editDistanceOne(b,a);
      let i=0,j=0,d=0;
      while(i<a.length&&j<b.length){
        if(a[i]===b[j]){i++;j++;continue;}
        if(++d>1)return false;
        if(a.length===b.length)i++;
        j++;
      }
      return d+b.length-j<=1;
    }
    function snippet(value, query) {
      const clean = text(value).replace(/\s+/g, ' ').trim();
      if (clean.length <= 160) return clean;
      const match = query ? clean.toLowerCase().indexOf(query.toLowerCase()) : -1;
      const start = match > 55 ? match - 45 : 0;
      return `${start ? '…' : ''}${clean.slice(start, start + 160)}${start + 160 < clean.length ? '…' : ''}`;
    }

    function rankTopics(topics,normalized,tokens){
      return topics.flatMap(topic => {
        if (!tokens.length) return [{ topic, score: 0, snippet: snippet(topic.meta.summary, '') }];
        // Search only indexes verified catalog metadata. Never index lesson
        // bodies or quiz answers just because the student opened a lesson.
        const matches = topic.searchFields || (topic.searchFields=indexed(topic.entry || topic.meta));

        if (!tokens.every(token => matches.some(f => f.lower.includes(token)))) {
          if(!tokens.every(token=>matches.some(f=>f.lower.includes(token)||f.words.some(word=>editDistanceOne(token,word)))))return [];
          return [{topic,score:tokens.some(token=>matches[0].words.some(word=>editDistanceOne(token,word)))?0.9:0.5,snippet:snippet(topic.meta.summary,'')}];
        }
        const score = matches.reduce((sum, f) => sum + (f.lower.includes(normalized) ? f.weight * 2 : tokens.some(token => f.lower.includes(token)) ? f.weight : 0), 0);
        const preview = matches.filter(f => !f.alias && f.lower.includes(normalized)).sort((a, b) => b.weight - a.weight).find(f => f.value !== topic.meta.title && f.value !== topic.meta.subject);
        return [{ topic, score, snippet: snippet(preview?.value || topic.meta.summary || topic.body, normalized) }];
      }).sort((a, b) => b.score - a.score);
    }
    return Object.freeze({indexed,rankTopics,editDistanceOne,snippet,normalize});
  })();
  const {indexed,rankTopics,editDistanceOne,snippet} = CatalogSearch;

  const ContentAdapter = (() => {
    function subjectName(value) {
      const s = text(value).trim();
      if (/^(math|mathematics)$/i.test(s)) return SUBJECTS[0];
      if (/^(stats|statistics|statistics\s*(?:&|and)\s*probability|probability and statistics)$/i.test(s)) return SUBJECTS[1];
      if (/^physics$/i.test(s)) return SUBJECTS[2];
      return s || 'Other';
    }

    function parseTopicFile(raw, path, entry={}, yaml=globalThis.jsyaml) {
      const clean = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
      const match = clean.match(/^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)([\s\S]*)/m);
      if (!match || match.index !== 0) throw new Error('Missing YAML front matter');
      // JSON_SCHEMA preserves ISO dates as strings and handles quoted/folded YAML scalars.
      // Invalid unquoted colon-space values are not silently rewritten; the loader isolates that file.
      if (match[1].length > 256000) throw Error('Topic metadata exceeds the size limit');
      const meta = yaml.load(match[1], { schema: yaml.JSON_SCHEMA });
      // Reject shared or cyclic YAML structures before any recursive formatting.
      const visited = new WeakSet();
      function checkTree(value, depth) {
        if (!value || typeof value !== 'object') return;
        if (depth > 25 || visited.has(value)) throw Error('Use plain nested topic metadata without shared aliases');
        visited.add(value);
        for (const child of Object.values(value)) checkTree(child, depth + 1);
      }
      checkTree(meta, 0);
      if (!record(meta) || !safeId(meta.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.id) || typeof meta.title !== 'string' || !meta.title.trim()) {
        throw new Error('Topic requires a valid id and title');
      }
      if(entry.id!=null && entry.id!==meta.id)throw Error('Manifest/topic ID mismatch');
      if(entry.pillar!=null&&!validPillar(entry.pillar))throw Error('Invalid manifest pillar');
      if(entry.pillar!=null&&meta.pillar!=null&&entry.pillar!==meta.pillar)throw Error('Manifest/topic pillar mismatch');
      if(meta.pillar!=null&&!validPillar(meta.pillar))throw Error('Invalid topic pillar');
      meta.pillar=entry.pillar||pillarOf({meta});
      if(entry.id && (meta.capabilities?.assessments!==entry.capabilities?.assessments||
         entry.track!==meta.track || entry.order!==meta.order))throw Error('Inconsistent topic policy or order');
      meta.capabilities={assessments:eligible(meta)&&entry.capabilities?.assessments!==false&&meta.capabilities?.assessments!==false};
      if(!meta.capabilities.assessments){meta.quiz=[];meta.practice_problems=[];meta.spot_the_mistake=[];}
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
        if(typeof p.problem!=='string'||!p.problem.trim()||!text(p.answer).trim())throw new Error('Worked problem requires a problem and answer');
      }
      meta.subject = subjectName(meta.subject);
      return { path, pdf:typeof entry.pdf==='string'?entry.pdf:null, order:Number.isInteger(entry.order)?entry.order:0, meta, body:match[2] };
    }

    function validateCatalog(data) {
      if(!Array.isArray(data)||!data.length)throw Error('Invalid catalog');
      const paths=new Set(),pdfs=new Set(),seen=new Set(),slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
      for(const e of data){
        if(!record(e)||!safeId(e.id)||!slug.test(e.id)||seen.has(e.id)||!validPillar(e.pillar)||
          !/^content\/[a-z0-9/-]+\.md$/.test(e.path)||(e.pdf!=null&&!/^pdfs\/[a-z0-9/-]+\.pdf$/.test(e.pdf))||
          ![e.title,e.subject,e.track,e.summary,e.keywords,e.last_verified,e.license].every(v=>typeof v==='string'&&v.trim())||
          !Number.isInteger(e.order)||!Number.isInteger(e.minutes)||!['2026.12.16-r3','2026.12.16-r4','2026.12.16-r4b','2026.12.17-r5','2026.12.17-r6'].includes(e.version)||e.minutes<=0||
          ![e.contexts,e.aliases,e.prerequisites,e.sources].every(a=>Array.isArray(a)&&a.every(x=>typeof x==='string'))||
          !/^[a-f0-9]{64}$/.test(e.sha256)||typeof e.capabilities?.assessments!=='boolean'||
          e.capabilities.assessments!==eligible(e)) throw Error('Invalid or duplicate catalog entry');
        const pdf=e.pdf||'pdfs/'+e.id+'.pdf';
        if(paths.has(e.path)||pdfs.has(pdf)||!/^[a-f0-9]{64}$/.test(e.pdf_sha256)||
          e.verified_by!=='KitePorch'||e.contexts.some(c=>!['senior_high','college_broad','review_college'].includes(c)))throw Error('Invalid catalog metadata');
        paths.add(e.path);pdfs.add(pdf);seen.add(e.id);
      }
      if(data.some(e=>e.prerequisites.some(id=>!seen.has(id)||id===e.id)))throw Error('Invalid prerequisite');
      const pending=new Map(data.map(e=>[e.id,e.prerequisites]));
      const visiting=new Set();
      function visit(id){
        if(visiting.has(id))throw Error('Cyclic prerequisite');
        if(!pending.has(id))return;
        visiting.add(id);
        pending.get(id).forEach(visit);
        visiting.delete(id);pending.delete(id);
      }
      data.forEach(e=>visit(e.id));
      return data.filter(e=>e.status==='published');
    }
    return Object.freeze({subjectName,parseTopicFile,validateCatalog});
  })();
  const {subjectName,parseTopicFile,validateCatalog} = ContentAdapter;

  const LessonLoader = (() => {
    async function digest(raw) {
      if(!globalThis.crypto?.subtle) throw Error('Use HTTPS or localhost to verify content');
      const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
      return [...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,'0')).join('');
    }
    async function fetchChecked(path, cache = 'no-cache') {
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
      try{const response=await fetch(path,{signal:controller.signal,redirect:'error',cache});if(!response.ok)throw new Error(`HTTP ${response.status}`);const body=await response.text();return {text:async()=>body,json:async()=>JSON.parse(body)};}finally{clearTimeout(timer);}
    }

    function createQueue(limit){
    const tasks=[];
    let running=0;
    function drain(){
      while(running<limit && tasks.length){
        running++;
        const {run,resolve,reject}=tasks.shift();
        Promise.resolve().then(run).then(resolve,reject).finally(()=>{running--;drain();});
      }
    }
      return job=>{tasks.push(job);drain();};
    }
    function bookletState(status, type) {
      if (status === 404 || status === 410) return 'missing';
      if (status !== 200) return 'unconfirmed';
      const mediaType = String(type || '').split(';',1)[0].trim().toLowerCase();
      return mediaType === 'application/pdf' ? 'available' : 'unconfirmed';
    }
    return Object.freeze({digest,fetchChecked,createQueue,bookletState});
  })();
  const {digest,fetchChecked,createQueue} = LessonLoader;

  const Navigation = (() => {
    // Historic links only. A real manifest ID always takes priority.
    const legacyTopics = new Map([
      ['stats-probability','stats-probability-counting'],
      ['stats-random-variables','stats-discrete-distributions'],
      ['stats-normal','stats-normal-zscores'],
      ['stats-sampling-inference','stats-sampling-hypothesis'],
      ['phys-kinematics','physics-units-vectors-kinematics'],
      ['phys-dynamics','physics-newtons-laws-fbd'],
      ['phys-energy','physics-work-energy-power'],
      ['phys-momentum','physics-momentum-collisions'],
      ['phys-rotation','physics-torque-rotation']
    ]);
    function pdfUrl(topic,base){try{const root=new URL('./',base);const url=new URL(topic.pdf||`pdfs/${encodeURIComponent(topic.meta.id)}.pdf`,root);return url.origin===root.origin&&url.pathname.startsWith(root.pathname)&&/\.pdf$/i.test(url.pathname)&&!url.username&&!url.password?url.href:null;}catch(_){return null;}}

    function resolveId(id,hasTopic) {
      const alias = legacyTopics.get(id);
      return alias && !hasTopic(id) && hasTopic(alias) ? alias : id;
    }
    function packIds(ids,hasTopic) {
      if (!Array.isArray(ids) || !ids.length || ids.length>1000) throw Error('Invalid pack');
      const resolved = ids.map(id=>resolveId(id,hasTopic));
      if (!resolved.every(id=>safeId(id) && hasTopic(id))) throw Error('Unknown topic');
      return [...new Set(resolved)];
    }
    function resolveProgress(progress,hasTopic) {
      const resolve = id=>resolveId(id,hasTopic);
      const migrate = table=>{
        const next = {...table};
        for (const old of legacyTopics.keys()) {
          const current = resolve(old);
          // Keep conflicting entries for export. The actual current ID wins in the UI.
          if (own(next,old) && !own(next,current)) {
            next[current] = next[old];
            delete next[old];
          }
        }
        return next;
      };
      const p = {...progress, lastTopic:resolve(progress.lastTopic),
        visited:[...new Set(progress.visited.map(resolve))]};
      for (const key of ['bestQuiz','missedByTopic','levels','rootCauses']) p[key]=migrate(progress[key]);
      p.mastery = {items:migrate(progress.mastery.items),best:migrate(progress.mastery.best)};
      if (progress.bookmarks) {
        const marks = normalizeBookmarks(progress.bookmarks);
        marks.topics = marks.topics.map(resolve);
        for (const kind of ['questions','terms','formulas'])
          for (const item of marks[kind]) item.topicId = resolve(item.topicId);
        p.bookmarks = normalizeBookmarks(marks);
      }
      return p;
    }
    function parseRoute(hash,hasTopic){
      const params=new URLSearchParams(hash.replace(/^#/,''));
      const requested=params.get('topic'), id=resolveId(requested,hasTopic);
      if (id!==requested) params.set('topic',id);
      return {params,id,canonicalized:requested!==id};
    }
    return Object.freeze({pdfUrl,parseRoute,packIds,resolveProgress});
  })();
  const {pdfUrl,parseRoute} = Navigation;

  const banks=new WeakMap();
  // Node uses precisely the same rules as the browser, without starting a UI.
  if (typeof document==='undefined') {
    if (typeof module==='object') module.exports={Assessment,StudyState,Transfer,CatalogSearch,ContentAdapter,LessonLoader,Navigation,eligible,measured,assessmentBank,levelPlan};
    return;
  }

  const RELEASE = 'kiteporch-20261218-review14';
  const GUIDED_CASE_PILOT = false;
  const HOME_STARTER_ENABLED = false; // Independent opt-in, never enabled by a query parameter.
  if (document.documentElement.dataset.p001AppRelease === RELEASE) return;
  document.documentElement.dataset.p001AppRelease = RELEASE;

  const $ = id => document.getElementById(id);
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); return true; } catch (_) { return false; } },
    remove(key) { try { localStorage.removeItem(key); return true; } catch { return false; } }
  };
  const mobile = window.matchMedia('(max-width: 820px)');
  let toastTimer;
  let searchHits = [];
  let searchIndex = -1;
  let loading = false;
  let loaded = false;
  let incompleteLibrary = true;
  let quickReview = false;
  const studyLevels = {
    senior_high: 'Senior High',
    college_broad: 'College (Broad)',
    review_college: 'College entrance review'
  };
  // Older browsers may have a display label instead of a catalog key.
  const storedContext = storage.get('p001_student_context');
  let context = own(studyLevels, storedContext) ? storedContext
    : storedContext === 'Review for Upcoming College' ? 'review_college'
    : Object.keys(studyLevels).find(key => studyLevels[key] === storedContext) || 'college_broad';
  const PILLAR_INFO = Object.freeze({
    academics: { title: 'Academics', focus: 'All students & self-learners', description: 'Focused review in school subjects, engineering foundations and entrance preparation. Browse by study level or search all topics.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5-9 5-9-5zm4 3v6c3 3 7 3 10 0v-6m4-3v8"/></svg>', planned: [] },
    skills: { title: 'Skills', focus: 'Freelancers', description: 'A workspace for building practical, independent professional skills.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v3h4v-3"/></svg>', planned: ['Service & Pricing Foundations', 'Client Communication', 'Portfolio & Proof', 'Getting Paid & Admin', 'Practical Skill Tracks'] },
    business: { title: 'Business', focus: 'Business learners and aspiring entrepreneurs', description: 'A workspace for building disciplined, evidence-based businesses.', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 16v-4h4v4m2 0V8h4v8m2 0V4h4v12"/></svg>', planned: ['Validate the Opportunity', 'Offer, Pricing & Positioning', 'Operations & Systems', 'Finance & Cashflow', 'Growth & Distribution'] }
  });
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
    // The Academics page owns its picker. Only lessons need a header trigger.
    const showStudyLevel = currentView === 'topic' && activePillar === 'academics';
    root.dataset.academicContext = String(showStudyLevel);
    root.dataset.activePillar = activePillar;
    document.querySelector('.context-control').classList.toggle('hidden', !showStudyLevel);
    // No workspace badge on the neutral landing. The pillar heading already
    // identifies Skills and Business; do not create an empty mobile header row.
    const indicator = $('pillar-indicator');
    indicator.textContent = '';
    indicator.classList.add('hidden');
  }
  const declaredReadingOnly = new Set();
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


  // KitePorch extension: local-only, bounded, independently validated state.
  const CHECKPOINTS = ['Select the method and required result','Check given data, signs and units','Recall the concept or formula','Check arithmetic and execution','Check assumptions and domain','Check context and plausibility'];
  const readerModes = ['full','quick','flip','cram','book'];
  let readerMode = 'full', flipIndex = 0, flipRevealed = false, activePack = null;
  const reviewPage={due:0,pending:0};
  function reviewPageHTML(items,key,row){const n=Math.max(1,Math.ceil(items.length/20));reviewPage[key]=Math.max(0,Math.min(n-1,reviewPage[key]));const i=reviewPage[key];return items.slice(i*20,i*20+20).map(row).join('')+(n>1?`<div class="review-pagination"><button type="button" data-review-page="${key}" data-review-delta="-1" ${i===0?'disabled':''}>←</button><span>Page ${i+1} / ${n}</span><button type="button" data-review-page="${key}" data-review-delta="1" ${i===n-1?'disabled':''}>→</button></div>`:'');}

  let lowData = storage.get('p001_low_data') === 'true';
  const PACKS = {
    'bsie-foundations':{title:'BSIE foundation study group',ids:['calculus-1','physics-engineers','chemistry-engineers','programming','engineering-drawing']},
    'exam-prep':{title:'Entrance test mixed review',ids:['cat-math','cat-science','cat-reading','cat-abstract']},
    'english-practice':{title:'English practice group',ids:["skills-english-grammar-for-clear-meaning", "skills-english-vocabulary-in-context", "skills-english-reading-and-writing-for-comprehension"]}, 
    'senior-high-math': {title:'Senior High Math Pack',ids:['math-functions','math-quadratics','math-systems-linear','math-trigonometry']},
    'entrance-core': {title:'Entrance Review Core 12',ids:['math-functions','math-quadratics','math-systems-linear','math-trigonometry','math-limits-derivatives','stats-descriptive','stats-probability-counting','stats-normal-zscores','physics-units-vectors-kinematics','physics-newtons-laws-fbd','physics-work-energy-power','physics-momentum-collisions']}
  };
  // No telemetry, cookies or external script by default. Optional integration is intentionally inactive.
  const analyticsConfig = Object.freeze({enabled:false, send:null});
  function emitAggregate(event) { if(analyticsConfig.enabled && typeof analyticsConfig.send==='function' && ['view','assessment_complete'].includes(event)) {try{analyticsConfig.send({event});}catch(_){}} }
  function finishLoader() {
    const root=document.documentElement;
    if (!root.hasAttribute('data-starting')) return;
    root.style.setProperty('--header-height', $('topbar').offsetHeight+'px');
    delete root.dataset.starting;
    const loader=$('loading-hw');
    if (reducedMotion.matches || lowData) loader.classList.add('hidden');
    else {
      loader.classList.add('hw-ready');
      setTimeout(()=>loader.classList.add('hidden'),180);
    }
  }
  function levelRecord(tid,mode,difficulty,create=false){
    const key=`${mode}_${difficulty}`,rows=state.progress.levels;
    if(create){const group=rows[tid]||(rows[tid]={});return group[key]||(group[key]={completed:[],unlocked:1,best:{}});}
    return rows[tid]?.[key]||{completed:[],unlocked:1,best:{}};
  }
  function levelPlan(topic,mode,difficulty,level){
    // Ten retrieval rounds. Rotate the verified pool without duplicate items in a round.
    const multiplier=1;
    // Reviewed first rounds leave the existing pools and later rotations intact.
    if(mode==='quiz' && difficulty==='easy' && level===1) {
      const starter=assessmentBank(topic).filter(i=>i.source==='Starter');
      if(starter.length) return {target:10, items:starter};
    }
    if(mode==='quiz' && difficulty!=='easy' && level===1){
      const applications=assessmentBank(topic).filter(i=>i.source==='Application' && i.difficulty===difficulty);
      if(applications.length)return {target:difficulty==='medium'?25:30,items:applications};
    }
    const pool=assessmentBank(topic).filter(i=>i.mode===mode&&i.difficulty===difficulty&&
      (mode!=='quiz'||['Authored','Applied review','Calculated variant'].includes(i.source)));
    const take=(items,base)=>{
      if(!items.length||!base)return [];
      const offset=((level-1)*7)%items.length;
      const rotated = items.slice(offset).concat(items.slice(0,offset));
      if (mode !== 'quiz' || topic.meta.pillar !== 'skills') return rotated.slice(0,base);
      const groups = new Map();
      for (const item of rotated) {
        const key = item.concept || item.id;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
      }
      const selected = [];
      for (let round = 0; selected.length < Math.min(base,rotated.length); round++) {
        for (const group of groups.values()) {
          if (group[round]) selected.push(group[round]);
          if (selected.length === base) break;
        }
      }
      return selected;
    };
    if(mode==='quiz'){
      const mc=difficulty==='easy'?10:difficulty==='medium'?20:0, id=difficulty==='medium'?5:difficulty==='hard'?30:0;
      return {target:(mc+id)*multiplier,items:[...take(pool.filter(i=>i.type==='mc'),mc),...take(pool.filter(i=>i.type==='id'),id)]};
    }
    const base=Math.max(1,Math.min(5,pool.filter(i=>i.source!=='Calculated variant').length));
    return {target:base*multiplier,items:take(pool,base)};
  }
  function causeCounts(tid=null){
    const total=Object.fromEntries(CAUSES.map(c=>[c,0]));
    for(const [id,rows] of Object.entries(state.progress.rootCauses)){if((tid&&tid!==id)||!measured(topicById(id)))continue;for(const counts of Object.values(rows))for(const c of CAUSES)total[c]+=counts[c]||0;}
    return Object.entries(total).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  }
  function addCause(tid,mode,cause){
    if(!safeId(tid)||!CAUSES.includes(cause))return;
    const rows=state.progress.rootCauses[tid]||(state.progress.rootCauses[tid]={}), counts=rows[mode]||(rows[mode]={});
    counts[cause]=Math.min(1000000,(counts[cause]||0)+1);saveProgress();
  }
  function paretoHtml(tid=null){
    const counts=causeCounts(tid),total=counts.reduce((s,[,n])=>s+n,0);let cumulative=0;
    return `<section class="queue-section pareto"><h3>Top failure modes</h3><p class="when">Self-reported Ishikawa 6M causes, not automatically inferred diagnoses.</p>${counts.length?counts.map(([cause,n])=>{cumulative+=n;return `<div class="pareto-row"><span>${esc(cause)} · ${n}</span><small>${Math.round(cumulative/total*100)}% cumulative</small><progress max="${total}" value="${n}" aria-label="${esc(cause)} count"></progress></div>`;}).join(''):'<p class="when">No root causes recorded yet. Diagnose a mistake to build your profile.</p>'}<h4>Critical checkpoint checklist</h4><ul>${(counts.length?counts.slice(0,3).map(([c])=>CHECKPOINTS[CAUSES.indexOf(c)]):CHECKPOINTS.slice(0,3)).map(c=>`<li>${esc(c)}</li>`).join('')}</ul></section>`;
  }
  function diagnosisUI(feedback,topic,item,wasWrong,onSaved){
    const row=state.progress.mastery.items[topic.meta.id]?.[item.id];
    if(!wasWrong&&!row?.needsDiagnosis)return;
    const form=document.createElement('form');form.className='diagnosis-form';
    form.innerHTML=`<h4>Check &amp; Act — diagnose the cause</h4><p class="when">Identify the step or claim that led to your response. Use the explanation above to correct it. Your explanation stays in this form and is not saved.</p><label>Root cause (6M)<select name="cause" required><option value="">Choose a cause</option>${CAUSES.map((c,i)=>`<option value="${esc(c)}">${esc(c)} — ${esc(CHECKPOINTS[i])}</option>`).join('')}</select></label><label>What went wrong, and how will you correct it?<textarea required maxlength="500" rows="2" placeholder="Explain the violated rule and correction. Do not include personal information."></textarea></label><label class="check-label"><input type="checkbox" required> I have checked the corrected answer and will retry independently.</label><button type="submit">Save diagnosis</button><p role="status" class="when"></p>`;
    form.onsubmit=e=>{e.preventDefault();const cause=form.elements.cause.value;if(!CAUSES.includes(cause))return;const r=state.progress.mastery.items[topic.meta.id]?.[item.id];if(!r)return;if(wasWrong)addCause(topic.meta.id,item.mode,cause);r.needsDiagnosis=false;r.cleared=r.streak>=2;saveProgress();onSaved?.();form.querySelectorAll('select,textarea,input,button').forEach(x=>x.disabled=true);form.querySelector('[role=status]').textContent='Diagnosis recorded. Independent correct responses are still required for retention.';};feedback.append(form);
  }
  // Finite, checked procedural family. Only enabled when the source actually contains the recognized momentum expression.
  // Integer inputs and rational times keep answer keys exact; no arbitrary parsing/eval of formulas.
  function addCalculatedVariants(topic,add){
    const expressions=list(topic.meta.formulas).map(f=>answerKey(f.expr).replace(/\s/g,''));
    const momentum=expressions.includes('p=m*v');
    const impulse=expressions.some(x=>x.includes('δp=m*v_f-m*v_i'));
    if(!momentum||!impulse)return;
    for(let n=0;n<64;n++){
      const m=1+n%8,vi=3+Math.floor(n/8),vf=-(1+(n*3)%5),dt=.2;
      const pi=m*vi,pf=m*vf,dp=pf-pi,force=dp*5;
      const scenario=`A ${m} kg cart moves east at ${vi} m/s, then rebounds west at ${-vf} m/s in 0.2 s. Take east as positive.`;
      const why=`Initial momentum = ${pi} kg*m/s; final momentum = ${pf} kg*m/s. Change = ${dp} kg*m/s. Average force = ${dp}/0.2 = ${force} N.`;
      const make=(mode,difficulty,suffix,fields)=>add({id:stableItemId(mode,difficulty,`impulse-v1-${n}-${suffix}`),mode,difficulty,source:'Calculated variant',...fields});
      const choices=(correct,others)=>{const a=[...new Set(others.filter(x=>x!==correct))].slice(0,3);a.splice(n%(a.length+1),0,correct);return a.map(String);};
      make('quiz','easy','p',{type:'mc',question:`A ${m} kg cart travels east at ${vi} m/s. What is its signed momentum in kg*m/s, east positive?`,answer:String(pi),choices:choices(pi,[-pi,m+vi,pi+vi,pi+m]),explanation:`p = m*v = ${m}*${vi} = ${pi} kg*m/s.`});
      make('quiz','medium','dp',{type:'mc',question:scenario+' What is its signed change in momentum in kg*m/s?',answer:String(dp),choices:choices(dp,[-dp,pi+pf,pf,pi]),explanation:why});
      make('quiz','medium','pf',{type:'id',question:scenario+' State the signed final momentum in kg*m/s (number only).',answer:String(pf),aliases:[`${pf} kg*m/s`],explanation:why});
      make('quiz','hard','force',{type:'id',question:scenario+' Compute the signed average force in newtons (number only).',answer:String(force),aliases:[`${force} N`],explanation:why});
      for(const difficulty of LEVELS){
        make('practice',difficulty,'force',{type:'practice',question:scenario,given:`m=${m} kg; v_i=+${vi} m/s; v_f=${vf} m/s; Δt=0.2 s`,required:'Signed average force (N)',answer:`${force} N`,aliases:[String(force)],steps:[`Initial momentum = ${pi} kg*m/s.`,`Final momentum = ${pf} kg*m/s.`,`Δp = ${pf} - ${pi} = ${dp} kg*m/s.`,`F_avg = ${dp}/0.2 = ${force} N.`],note:'Assign opposite signs to the initial and rebound velocities.',task:'Solve independently before checking the worked method.'});
        const lines=difficulty==='easy'?[`p_i = ${pi} kg*m/s`,`p_f = ${-pf} kg*m/s`,`Use Δp = p_f - p_i.`]:difficulty==='medium'?[`p_i = ${pi} kg*m/s; p_f = ${pf} kg*m/s`,`Δp = p_i - p_f = ${-dp} kg*m/s`,`F_avg = Δp/Δt.`]:[`Δp = ${dp} kg*m/s`,`F_avg = Δp*Δt = ${dp*.2} N`,`A negative force points west.`];
        const reason=difficulty==='easy'?'Rebound velocity is west, so its momentum must be negative.':difficulty==='medium'?'Change in momentum is final minus initial, not initial minus final.':'Impulse equals average force multiplied by time; solve by dividing by time.';
        const correction=difficulty==='easy'?`p_f = ${pf} kg*m/s`:difficulty==='medium'?`Δp = p_f - p_i = ${dp} kg*m/s`:`F_avg = Δp/Δt = ${force} N`;
        const reasonDistractors=difficulty==='easy'?['The mass changes sign when the cart rebounds.','The contact time determines the sign of momentum.']:difficulty==='medium'?['Change in momentum is the sum of initial and final momentum.','Only the magnitude of the final momentum is required.']:['Average force equals change in velocity divided by mass.','The sign of the change in momentum should always be positive.'];
        const correctionDistractors=difficulty==='easy'?[`p_f = ${pi} kg*m/s`,`p_f = ${vf} kg*m/s`]:difficulty==='medium'?[`Δp = p_f + p_i = ${pf+pi} kg*m/s`,`Δp = ${pf} kg*m/s`]:[`F_avg = ${-force} N`,`F_avg = ${dp} N`];
        make('spot',difficulty,'force',{type:'spot',question:scenario,lines,flaw:1,reason,correction,reasonDistractors,correctionDistractors,explanation:why});
      }
    }
  }
  function bookModePanel(topic){
    const panel=$('alternate-reader');if(!panel)return;
    let url;
    try{const path=pdfUrl(topic,document.baseURI);if(!path)throw Error('Invalid PDF');url=new URL(path);}catch(_){panel.innerHTML='<h2>Booklet not uploaded yet</h2>';return;}
    panel.innerHTML='<section class="book-surface"><p class="eyebrow">BOOK / BLACK INK</p><h2>Companion PDF</h2><p id="book-status" role="status">Checking for the topic’s PDF…</p><a id="booklet-link" class="primary-btn hidden" download>Download PDF</a><p class="when">If the file opens in a viewer, save a copy to read offline.</p></section>';
    refreshBooklet(url.href);
  }
  function flashItems(topic){if(measured(topic))return assessmentBank(topic).filter(i=>i.mode==='flip');return list(topic.meta.key_terms).map((k,i)=>({id:`reading-term-${i}`,term:text(k.term),answer:text(k.definition)})).filter(k=>k.term&&k.answer);}
  // A comparison is private practice. No quiz attempt, rating or progress
  // event is created, even when the original card belongs to a due review.
  function addComparison(panel, items, current){
    const others=items.filter(i=>i.term.trim().toLowerCase()!==current.term.trim().toLowerCase());
    if(!others.length)return;
    const original=panel.querySelector('.flip-workspace');
    const compare=document.createElement('button');
    compare.type='button';
    compare.className='compare-terms';
    compare.textContent='Compare two terms';
    original.append(compare);
    compare.onclick=()=>{
      const practice=document.createElement('section');
      practice.className='flip-workspace compare-workspace';
      practice.innerHTML=`<button type="button" class="pillar-back">← Back to card</button>
        <h2>${esc(current.term)}</h2>
        <label>Compare with<select></select></label>
        <p>Explain each term from memory. What example would help a classmate tell them apart?</p>
        <details><summary>Check both definitions</summary>
          <dl><dt>${esc(current.term)}</dt><dd>${esc(current.answer)}</dd>
          <dt></dt><dd></dd></dl>
        </details><p class="when">Practice only. No score is recorded.</p>`;
      const select=practice.querySelector('select');
      select.setAttribute('aria-label','Compare with another term for '+current.term);
      others.forEach((item,n)=>select.add(new Option(item.term,String(n))));
      const update=()=>{
        const other=others[select.selectedIndex];
        practice.querySelector('details').open=false;
        practice.querySelector('dt:last-of-type').textContent=other.term;
        practice.querySelector('dd:last-of-type').textContent=other.answer;
      };
      select.onchange=update;
      update();
      practice.querySelector('button').onclick=()=>{
        practice.replaceWith(original);
        compare.focus();
      };
      original.replaceWith(practice);
      select.focus();
    };
  }

  function renderFlip(topic){
    const panel=$('alternate-reader'),items=flashItems(topic);if(!panel)return;
    if(!items.length){panel.innerHTML='<h2>Flip Cards</h2><p>No key terms are listed in this lesson yet.</p>';return;}
    flipIndex=(flipIndex+items.length)%items.length;const item=items[flipIndex];flipRevealed=false;
    panel.innerHTML=`<section class="flip-workspace"><p class="eyebrow">TERM RECALL · ${flipIndex+1} / ${items.length}</p><button type="button" id="flip-card" class="flip-card" aria-pressed="false"><span class="flip-front"><strong>${esc(item.term)}</strong><small>Tap or press Space to reveal</small></span><span class="flip-back" hidden>${esc(item.answer)}</span></button><div class="flip-controls"><button type="button" id="flip-prev">← Previous</button><span>${flipIndex+1} / ${items.length}</span><button type="button" id="flip-next">Next →</button></div>${measured(topic)?'<div id="flip-check" class="self-check hidden"><button type="button" data-flip-check="yes">Remembered</button><button type="button" data-flip-check="no">Need review</button></div><p class="when" id="flip-result" aria-live="polite">Self-checks are not graded quiz scores.</p>':'<p class="when">Recall at your own pace. No results are recorded.</p>'}</section>`;
    addComparison(panel,items,item);
    const card=$('flip-card');card.onclick=()=>{const show=card.getAttribute('aria-pressed')!=='true';card.setAttribute('aria-pressed',String(show));card.querySelector('.flip-front').hidden=show;card.querySelector('.flip-back').hidden=!show;if(show&&!flipRevealed&&measured(topic)){flipRevealed=true;state.progress.activity.flipReveals++;saveProgress();$('flip-check').classList.remove('hidden');}};
    const move=delta=>{flipIndex+=delta;renderFlip(topic);$('flip-card')?.focus();};$('flip-prev').onclick=()=>move(-1);$('flip-next').onclick=()=>move(1);
    card.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}};
    for(const b of panel.querySelectorAll('[data-flip-check]'))b.onclick=()=>{const ok=b.dataset.flipCheck==='yes';recordAssessment(topic,item,ok);state.progress.activity.flipChecks++;saveProgress();panel.querySelectorAll('[data-flip-check]').forEach(x=>x.disabled=true);$('flip-result').textContent=ok?'Recall recorded.':'Added to your Review Plan.';diagnosisUI($('flip-result').parentElement,topic,item,!ok);};
  }
  function renderCramReader(topic){
    const panel=$('alternate-reader'),m=topic.meta;
    if(!measured(topic)){panel.innerHTML=`<section class="cram-reader"><p class="eyebrow">QUICK REFERENCE · NOT GRADED</p><h2>Cram Mode</h2><p>${esc(m.summary)}</p><h3>Core frameworks</h3>${list(m.formulas).map(f=>`<div class="formula-card"><strong>${esc(f.name)}</strong><div class="formula-expr">${esc(f.expr)}</div><p>${esc(f.when)}</p></div>`).join('')}<h3>Key ideas</h3><ul>${list(m.key_terms).map(t=>`<li><strong>${esc(t.term)}</strong> — ${esc(t.definition)}</li>`).join('')}</ul><h3>Before applying</h3><ul>${list(m.objectives).map(o=>`<li>${esc(o)}</li>`).join('')}</ul><p class="when">Use as a reference. No results or mastery scores are recorded.</p></section>`;return;}
    const items=assessmentBank(topic).filter(i=>i.mode==='cram').slice(0,5);
    panel.innerHTML=`<section class="cram-reader"><p class="eyebrow">HIGH-YIELD SURVIVAL SHEET</p><h2>Cram Mode</h2><p>${esc(m.summary)}</p><h3>Formula strip</h3>${list(m.formulas).length?list(m.formulas).map(f=>`<div class="formula-card"><strong>${esc(f.name)}</strong><div class="formula-expr">${esc(f.expr)}</div></div>`).join(''):'<p class="when">No formulas listed.</p>'}<h3>Top terms</h3><ul>${list(m.key_terms).slice(0,6).map(t=>`<li><strong>${esc(t.term)}</strong> — ${esc(t.definition)}</li>`).join('')}</ul><h3>Critical traps</h3>${list(m.worked_problems).filter(p=>text(p.common_mistakes)).map(p=>`<p class="mistake-note">${esc(p.common_mistakes)}</p>`).join('')||'<p class="when">No authored mistake notes.</p>'}${paretoHtml(m.id)}<h3>Rapid self-check</h3><p class="when">${items.length} available prompts. No time pressure.</p>${items.map((item,i)=>`<details class="cram-prompt"><summary>${i+1}. ${esc(item.question)}</summary><p>${esc(item.answer)} — ${esc(item.explanation)}</p></details>`).join('')}<button class="primary-btn" type="button" id="cram-reader-start" ${items.length?'':'disabled'}>Start ${items.length} self-check questions</button></section>`;
    $('cram-reader-start').onclick=()=>{state.progress.activity.cramSessions++;saveProgress();openAssessment(topic,'cram',items);};
  }
  function readingLibrary(pillar,sidebar=false){
    const groups=new Map();for(const topic of state.topics.filter(t=>pillarOf(t)===pillar)){const name=topic.meta.subject;if(!groups.has(name))groups.set(name,[]);groups.get(name).push(topic);}
    if(!groups.size)return '<p class="when">No published lessons loaded yet. Try reloading the library.</p>';
    return [...groups.entries()].sort(([a],[b])=>a.localeCompare(b,'en')).map(([subject,topics])=>[subject,topics.slice().sort((a,b)=>(a.order||0)-(b.order||0)||a.meta.title.localeCompare(b.meta.title))]).map(([subject,topics])=>`<details class="reading-group" ${sidebar&&topics.some(t=>t.meta.id===state.currentId)?'open':''}><summary>${esc(subject)} <span>${topics.length} lessons</span></summary><div>${topics.map(t=>`<button type="button" class="queue-topic${t.meta.id===state.currentId?' active':''}" data-topic="${esc(t.meta.id)}"><span>${esc(t.meta.title)}</span>→</button>`).join('')}</div></details>`).join('');
  }

  function canonicalUrl(){const url=new URL('./',location.href);url.search='';url.hash='';return url.href;}
  function topicUrl(id){return `${canonicalUrl()}#topic=${encodeURIComponent(id)}`;}
  function openPack(id,{updateHash=true}={}){if(!own(PACKS,id))return false;openPillar('academics',{updateHash:false,focus:false});activePack=id;const pack=PACKS[id];if(updateHash){const u=new URL(location.href);u.hash=`pack=${id}`;history.pushState(null,'',u);}const available=pack.ids.map(topicById).filter(Boolean);$('reader').innerHTML=`<div class="welcome-hub"><button type="button" data-home class="pillar-back">← Back to home</button><p class="eyebrow">CLASSROOM STUDY PACK</p><h1>${esc(pack.title)}</h1><p>${available.length} of ${pack.ids.length} curated topics loaded. This pack is a selection of foundation lessons, not an official syllabus endorsement.</p>${available.map(t=>`<button type="button" class="queue-topic" data-topic="${esc(t.meta.id)}"><span>${esc(t.meta.title)}</span>→</button>`).join('')}<button type="button" data-copy-pack="${id}">Copy pack link</button></div>`;document.title=`${pack.title} — KitePorch`;return true;}
  function impactData(){const records=state.progress;const academicOnly=obj=>Object.fromEntries(Object.entries(obj).filter(([id])=>measured(topicById(id))));return {schemaVersion:4,concepts:concepts(),topicsVisited:records.visited.filter(id=>measured(topicById(id))).length,bestQuiz:academicOnly(records.bestQuiz),levels:academicOnly(records.levels),mastery:{best:academicOnly(records.mastery.best),cleared:Object.fromEntries(Object.entries(academicOnly(records.mastery.items)).map(([id,items])=>[id,{attempted:Object.keys(items).length,cleared:Object.values(items).filter(r=>r.cleared).length}]))},rootCauses:academicOnly(records.rootCauses),activity:records.activity,bookmarkCounts:Object.fromEntries(BOOKMARK_TYPES.map(k=>[k,bookmarks[k].length]))};}
  function renderTrust(){
    restoreConnectionLine();state.currentId=null;activePack=null;readerMode='full';$('reader').classList.remove('quick-review');$('reader').dataset.readerMode='full';++bookletRequest;bookletAbort?.abort();$('study-layout').dataset.page='home';document.title='Trust & adoption — KitePorch';
    $('reader').innerHTML=`<div class="trust-page"><div class="charter-nav"><button type="button" data-home class="pillar-back">← Back to home</button><button type="button" class="trust-link" aria-haspopup="dialog" aria-controls="about-modal" data-about>About us</button></div><p class="eyebrow">KitePorch / TRUST & GOVERNANCE</p><h1>Trust Charter</h1><div class="summary"><strong>Free forever · No login · No ads · No personal data collection by the app · Openly licensed educational content where indicated.</strong><p>Progress stays in this browser unless you export or share it. GitHub Pages serves the site and both JavaScript libraries. It may process ordinary network requests. No analytics integration is enabled. UI branding does not change original authorship or license obligations.</p></div><h2>Accessibility & control</h2><label class="check-label"><input type="checkbox" id="low-data" ${lowData?'checked':''}> Low-data / reduced visual effects mode</label><p class="when">The Hub can save opened lessons for offline reading in supported browsers. Copies may expire. Download PDFs from Print or Book while connected. Clearing progress leaves offline lessons, downloads and browser history in place.</p><button type="button" data-clear-local>Clear my KitePorch data</button><h2>Local impact & portfolio</h2><p>Export Academic and English mastery, root-cause counts and activity without account data. English includes practice. Other Skills and Business lessons are reading-only.</p><button type="button" data-info="portfolio">Open Impact Ledger →</button><h2>School adoption & study packs</h2><p>Use curated topic links, printable reviewers and available companion PDFs. Confirm alignment with your own syllabus. Content retains the license declared in each topic; preserve attribution when redistributing. Report corrections with topic ID and section. Review changes through GitHub pull requests, update verification metadata, and validate schema and answer keys before publishing.</p>${Object.entries(PACKS).map(([id,p])=>`<button class="queue-topic" type="button" data-pack="${id}"><span>${esc(p.title)}</span>→</button>`).join('')}<h2>V2 gate</h2><p>A native app, community contributions and expanded tracks are deferred. Evaluate actual learning outcomes, content accuracy and device performance before expanding.</p><p class="when">Public Markdown and repository URLs can identify their author. Shared links contain this site’s public address. Earlier revisions remain in Git history.</p></div>`;
  }
  function renderPortfolio(){
    restoreConnectionLine();state.currentId=null;activePack=null;readerMode='full';$('reader').classList.remove('quick-review');$('reader').dataset.readerMode='full';++bookletRequest;bookletAbort?.abort();$('study-layout').dataset.page='home';document.title='Impact Ledger — KitePorch';const d=impactData();
    const reached=Object.entries(d.levels).flatMap(([tid,rows])=>Object.entries(rows).map(([key,r])=>({tid,key,level:r.unlocked,done:r.completed.length})));const selected=new Set([...state.progress.visited,...bookmarks.topics]);
    $('reader').innerHTML=`<div class="trust-page"><button type="button" data-info="trust" class="pillar-back">← Back to Trust Charter</button><p class="eyebrow">LOCAL / IDENTITY-FREE</p><h1>Impact Ledger</h1><p class="when">Self-reported activity is not a credential or a measurement of institutional impact.</p><div class="queue-stats"><div><strong>${d.topicsVisited}</strong><small>Visited</small></div><div><strong>${d.activity.cramSessions}</strong><small>Cram sessions</small></div><div><strong>${bookmarkCount()}</strong><small>Bookmarks</small></div></div><h2>Levels reached</h2>${reached.length?reached.map(r=>`<p>${esc(topicById(r.tid)?.meta.title||r.tid)} · ${esc(r.key)} · Level ${r.level} (${r.done} complete)</p>`).join(''):'<p class="when">No completed levels yet.</p>'}${paretoHtml()}<button type="button" data-impact-copy>Copy Impact Ledger JSON</button><button type="button" data-impact-download>Download JSON</button><h2>Study Pack Code</h2><p class="when">Select topics to share. The pack includes topic links, saved-item references and optional local progress counts; no personal fields or free-text notes.</p><div class="pack-choices">${state.topics.map(t=>`<label class="check-label"><input type="checkbox" data-pack-topic="${esc(t.meta.id)}" ${selected.has(t.meta.id)?'checked':''}> ${esc(t.meta.title)}</label>`).join('')||'<p>No loaded topics.</p>'}</div><label class="check-label"><input id="pack-progress" type="checkbox"> Include selected topics’ best quiz scores</label><button type="button" data-study-pack-copy>Copy Study Pack Code</button></div>`;
  }
  function openInfo(view,{updateHash=true}={}){
    cancelNavigation();if(!['trust','portfolio'].includes(view))return;restoreConnectionLine();if(mobile.matches)closeDrawer(false);baseView=view;panelView='menu';openBook=null;bookFilter='';if(updateHash){const u=new URL(location.href);u.hash=`view=${view}`;history.pushState(null,'',u);}if(view==='trust')renderTrust();else renderPortfolio();renderSidebar();renderResume();resetScroll();$('reader').focus({preventScroll:true});}
  async function clearLocal() {
    if (!confirm('Clear all KitePorch progress, bookmarks, separate sessions and preferences in this browser, including other people’s? Export first. This cannot be undone. Offline lessons, downloads and history remain.')) return;
    try {
      await exclusive(()=>{
        if (pendingWrite || dirty || !samePair(storedPair(),baseline)) throw Error('Changed');
        for (const key of [...recoveries(),backupKey,PROGRESS_KEY,BOOKMARK_KEY,checkpointKey,'p001_theme',
          'p001_student_context','p001_active_pillar','p001_visited','p001_low_data']) {
          if (!storage.remove(key)) throw Error('Unavailable');
        }
        blocked='';
        adopt(normalizeProgress({}),storedPair());
      });
      showSaveWarning();
      context='college_broad';
      activePillar='academics';
      lowData=false;
      document.documentElement.dataset.lowData='false';
      $('reader-level-name').textContent = studyLevels[context];
      setTheme('white',false);
      goHome();
      notify('Local KitePorch data cleared.');
    } catch {
      notify('Could not reset safely. Check other tabs and storage access.');
    }
  }
  function copyStudyPack(){const ids=[...$('reader').querySelectorAll('[data-pack-topic]:checked')].map(x=>x.dataset.packTopic).filter(id=>topicById(id));if(!ids.length){notify('Select at least one topic.');return;}const include=$('pack-progress')?.checked;const p={version:1,brand:'KitePorch',site:canonicalUrl(),topics:ids.map(id=>({id,url:topicUrl(id)})),bookmarks:{topics:bookmarks.topics.filter(id=>ids.includes(id)),formulas:bookmarks.formulas.filter(x=>ids.includes(x.topicId)&&list(topicById(x.topicId)?.meta.formulas).some(f=>text(f.name)===x.name&&text(f.expr)===x.expr)).map(x=>({topicId:x.topicId,name:x.name})),terms:bookmarks.terms.filter(x=>ids.includes(x.topicId)&&list(topicById(x.topicId)?.meta.key_terms).some(k=>text(k.term)===x.term)),questions:bookmarks.questions.filter(x=>ids.includes(x.topicId)&&assessmentBank(topicById(x.topicId)).some(q=>q.id===x.questionId)).map(x=>({topicId:x.topicId,questionId:x.questionId}))},...(include?{bestQuiz:Object.fromEntries(ids.filter(id=>measured(topicById(id))&&own(state.progress.bestQuiz,id)).map(id=>[id,state.progress.bestQuiz[id]]))}:{})};copyText(JSON.stringify(p),'Study Pack Code copied.');}

  // Assessment adapter: no network, no generated numerical answer keys. IDs are
  // deterministic across reloads; authored IDs are retained for old bookmarks.
  const ASSESSMENT_LABELS = {quiz:'Quiz',practice:'Practice Problems',spot:'Spot the Mistake',flip:'Flip Cards',cram:'Cram Mode'};
  function assessmentBank(topic){
    if(!measured(topic)||!topic.ready)return [];
    if(banks.has(topic))return banks.get(topic);
    try {return deriveAssessmentBank(topic);}
    catch(error){console.warn('KitePorch: assessment bank could not be prepared',topic.meta.id,error);banks.set(topic,[]);return [];}
  }
  function deriveAssessmentBank(topic){
    const m=topic.meta,items=[],ids=new Set(),questions=new Set();
    function add(item){
      // Earlier versions hashed worked-example text. Preserve those exact
      // progress keys across reviewed corrections without showing stale copy.
      if (item.id.startsWith('derived-') && record(m.legacy_item_ids) && own(m.legacy_item_ids,item.id)) {
        const prior=m.legacy_item_ids[item.id];
        if (safeId(prior) && prior.startsWith('derived-'+item.mode+'-'+item.difficulty+'-')) item.id=prior;
      }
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
      if(right>=0)add({id,concept:q.concept,mode:'quiz',difficulty:levelOf(q.difficulty),type:'mc',question:text(q.question),choices,answer:choices[right],explanation:text(q.explanation)||`The original answer key identifies ${choices[right]}.`,source:q.starter?'Starter':q.transfer?'Application':q.variant?'Applied review':'Authored'});
      else if(['id','identification'].includes(text(q.type).toLowerCase()))add({id,concept:q.concept,mode:'quiz',difficulty:levelOf(q.difficulty),type:'id',question:text(q.question),answer:text(Array.isArray(q.answer)?q.answer[0]:q.answer),aliases:[...list(q.answer).slice(1),...list(q.aliases||q.accepted_answers)].map(text),explanation:text(q.explanation),source:q.transfer?'Application':q.variant?'Applied review':'Authored'});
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
    for(const k of terms)add({id:stableItemId('flip','easy',text(k.term)+'|'+text(k.definition)),mode:'flip',difficulty:'easy',type:'id',term:text(k.term),question:`Recall the definition of ${text(k.term)}`,answer:text(k.definition),explanation:text(k.definition),source:'Original key term'});
    const rapid=items.filter(i=>i.mode==='quiz'&&i.type==='mc'&&i.source!=='Starter').sort((a,b)=>(a.source==='Authored'?0:1)-(b.source==='Authored'?0:1)).slice(0,5);
    for(const q of rapid)add({...q,id:stableItemId('cram','easy',q.id),mode:'cram',difficulty:'easy',source:'Lesson self-check'});
    addCalculatedVariants(topic,add);
    items.sort((a,b)=>(a.source==='Authored'?0:1)-(b.source==='Authored'?0:1));banks.set(topic,items);return items;
  }
  function recordAssessment(topic,item,correct){
    if(!measured(topic))return;
    const tid=topic.meta.id,mastery=state.progress.mastery;
    const rows=mastery.items[tid]||(mastery.items[tid]={});
    const prev=rows[item.id]||{attempts:0,correct:0,streak:0,box:0};
    const box=correct?Math.min(3,prev.box+1):0,streak=correct?prev.streak+1:0,now=Date.now();
    rows[item.id]={concept:item.concept||item.term||topic.meta.title,mode:item.mode,difficulty:item.difficulty,attempts:prev.attempts+1,correct:prev.correct+(correct?1:0),streak,box,last:now,due:now+[0,1,3,7][box]*86400000,needsDiagnosis:!correct||prev.needsDiagnosis===true,cleared:streak>=2&&prev.needsDiagnosis!==true};
    if(item.mode==='quiz'){
      const pending=new Set(list(state.progress.missedByTopic[tid]));
      if(correct)pending.delete(item.id);else pending.add(item.id);
      if(pending.size)state.progress.missedByTopic[tid]=[...pending];else delete state.progress.missedByTopic[tid];
    }
    if(!state.progress.visited.includes(tid))state.progress.visited.push(tid);
    saveProgress();
  }
  function reviewItems(includeUnloaded=false){
    const end=new Date();
    end.setHours(23,59,59,999);
    const result=[];
    for(const topic of state.topics){
      if(!measured(topic) || (!includeUnloaded && !topic.ready))continue;
      const tid=topic.meta.id;
      const records=state.progress.mastery.items[tid] || {};
      const misses=new Set(list(state.progress.missedByTopic[tid]));
      const ids=new Set([...Object.keys(records),...misses]);
      if(!ids.size)continue;
      const bank=topic.ready ? new Map(assessmentBank(topic).map(item=>[item.id,item])) : null;
      for(const id of ids){
        const item=bank?.get(id);
        if(bank && !item)continue;
        const r=records[id];
        const missed=misses.has(id);
        result.push({topic,id,item,r,missed,accuracy:r?r.correct/r.attempts:0,
          pending:!missed && !!r && !r.cleared,
          due:!r || r.due<=end.getTime()});
      }
    }
    return result.sort((a,b)=>Number(b.missed)-Number(a.missed) ||
      (a.r?.due||0)-(b.r?.due||0) || a.accuracy-b.accuracy);
  }

  function openReviewItem(topic,id){
    if(!measured(topic))return;
    if(!topic.ready)return requestLesson(topic,()=>openReviewItem(topic,id));
    const item=assessmentBank(topic).find(x=>x.id===id);
    if(!item){renderHomeActions();notify('That item is no longer available. Open Review Plan for current items.');return;}
    if(!openTopic(topic.meta.id))return;
    if(item.mode==='flip'){
      setReaderMode('flip');
      flipIndex=flashItems(topic).findIndex(x=>x.id===id);
      renderFlip(topic);
    }else openAssessment(topic,item.mode,[item]);
  }

  function renderHomeActions(){
    const host=$('home-actions');
    if(!host || !loaded || baseView!=='landing')return;
    const focus=host.contains(document.activeElement) ? document.activeElement : null;
    const due=reviewItems(true).filter(row=>row.due);
    const next=due[0];
    const starter=HOME_STARTER_ENABLED && measured(topicById('math-functions'));
    const last=topicById(state.progress.lastTopic);
    host.hidden=!next && !starter && !last;
    if(next){
      host.innerHTML=`<button type="button" class="primary-btn" data-due>Review now · ${due.length} due today</button><p>${esc(next.topic.meta.title)}</p>`;
      host.querySelector('button').onclick=()=>openReviewItem(next.topic,next.id);
    }else if(starter){
      host.innerHTML='<button type="button" class="primary-btn">Try one question · Functions</button>';
      host.querySelector('button').onclick=()=>{
        const t=topicById('math-functions');
        requestLesson(t,()=>{
          const first=levelPlan(t,'quiz','easy',1).items[0];
          if(first && openTopic(t.meta.id))openAssessment(t,'quiz',[first],true);
        });
      };
    }else host.replaceChildren();
    if(last){
      host.insertAdjacentHTML('beforeend',`<button type="button" data-resume data-topic="${esc(last.meta.id)}"><strong>Continue reading</strong> ${esc(last.meta.title)}</button>`);
    }
    if(focus){
      const restored=host.querySelector(focus.hasAttribute('data-resume')?'[data-resume]':'[data-due]');
      (restored || host.querySelector('button') || $('reader')).focus({preventScroll:true});
    }
  }

  function masteryPanel(){
    const items=reviewItems(),due=items.filter(r=>r.due),pending=items.filter(r=>r.pending),best=state.progress.mastery.best;
    const row=r=>`<button class="queue-topic" type="button" data-review-topic="${esc(r.topic.meta.id)}" data-review-item="${esc(r.item.id)}"><span><strong>${esc(r.topic.meta.title)}</strong><small>${esc(ASSESSMENT_LABELS[r.item.mode])} · ${esc(r.item.difficulty)} · ${r.r?Math.round(r.accuracy*100)+'% accuracy':'Previous mistake'}</small><small>${esc(r.item.question.slice(0,85))}</small></span><span aria-hidden="true">→</span></button>`;
    const summary=Object.entries(best).filter(([id])=>measured(topicById(id))).map(([id,scores])=>`<p class="when"><strong>${esc(topicById(id).meta.title)}</strong><br>${Object.entries(scores).map(([k,v])=>`${esc(k.replace('_',' '))}: ${v}%`).join(' · ')}</p>`).join('');
    const breakdown=['quiz','practice','spot','flip','cram'].map(mode=>{
      const modes=items.filter(r=>r.item.mode===mode&&r.r);
      if(!modes.length)return '';
      return `<p class="when"><strong>${esc(ASSESSMENT_LABELS[mode])}</strong><br>${['easy','medium','hard'].map(level=>{const group=modes.filter(r=>r.item.difficulty===level);return group.length?`${level}: ${group.filter(r=>r.r.cleared).length}/${group.length} cleared`:'';}).filter(Boolean).join(' · ')}</p>`;
    }).join('');
    const masteredTopics=state.topics.filter(measured).filter(t=>{const records=Object.values(state.progress.mastery.items[t.meta.id]||{});return records.length>0&&records.every(r=>r.cleared);}).length;
    return `<section class="queue-section"><h3>Assessment mastery</h3><p>${new Set(items.map(x=>x.topic.meta.id)).size} topics assessed · ${items.filter(x=>x.r?.cleared).length}/${items.length} reviewed items cleared · ${masteredTopics} topics with all attempted items cleared</p><p class="queue-note">Correct responses advance boxes 0–3; review intervals are now, 1, 3 and 7 days. Two consecutive correct responses and a recorded diagnosis after an error clear an item. Topic counts describe attempted items, not full syllabus mastery.</p>${breakdown}${summary}</section><section class="queue-section"><h3>Due today (${due.length})</h3>${due.length?reviewPageHTML(due,'due',row):'<p class="queue-note">No scheduled reviews due. Use Quiz, Practice or Spot the Mistake to start a review plan.</p>'}</section><section class="queue-section"><h3>Pending mastery (${pending.length})</h3><p class="queue-note">Attempted items still being learned, excluding missed quiz questions. Due dates can overlap either group.</p>${pending.length?reviewPageHTML(pending,'pending',row):''}</section>`;
  }
  let assessmentSession=null;
  function openAssessment(topic,mode,subset=null,starter=false){
    if(!measured(topic)||!validMode(mode))return;
    const trigger=$('assessment-modal').open?assessmentSession?.trigger:document.activeElement;
    assessmentSession={topic,mode,starter,difficulty:subset?.[0]?.difficulty||'easy',subset,trigger,level:1,offset:0,answered:0,correct:0,verified:0,missed:[],items:null};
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
    const {topic,mode,difficulty,subset,level}=session;
    const plan=subset?{items:subset,target:subset.length}:levelPlan(topic,mode,difficulty,level);
    if(!session.items){session.items=plan.items;session.target=plan.target;}
    const items=session.items,target=session.target,rec=levelRecord(topic.meta.id,mode,difficulty),batchSize=5,batch=items.slice(session.offset,session.offset+batchSize);
    const box=$('assessment-content'),count=`Available: ${items.length} of ${target} target${mode==='quiz'?` · ${items.filter(q=>q.type==='mc').length} multiple choice · ${items.filter(q=>q.type==='id').length} identification`:''}`;
    box.innerHTML=`<p class="muted">${subset?'Targeted review. Best full-quiz scores and level unlocks do not change.':mode==='practice'?'Learner-paced problem solving. To unlock a level, verify each final answer before revealing steps.':'Plan: check the given data, method, units and assumptions before answering. No timer.'}</p>${subset?'':`<div class="assessment-levels" role="group" aria-label="Difficulty">${LEVELS.map(l=>`<button type="button" data-level="${l}" aria-pressed="${l===difficulty}">${l[0].toUpperCase()+l.slice(1)}</button>`).join('')}</div><label class="level-select">Retrieval round · later levels revisit material<select id="progression-level">${Array.from({length:10},(_,n)=>n+1).map(n=>`<option value="${n}" ${n===level?'selected':''} ${n>rec.unlocked?'disabled':''}>Level ${n}${rec.completed.includes(n)?' · Complete':n>rec.unlocked?' · Locked':''}</option>`).join('')}</select></label>${rec.completed.includes(10)?'<p class="mastery-badge">Level 10 · Maximum local mastery</p>':''}`}<p class="assessment-count" role="status">${esc(count)}</p>${!subset&&items.length<target?'<p class="when">This level has fewer verified distinct items than the target. You may study them; the next level remains locked until a complete target can be passed. No repeated filler is added.</p>':''}${batch.length?`<p class="when">Batch ${Math.floor(session.offset/batchSize)+1} of ${Math.ceil(items.length/batchSize)} · Questions ${session.offset+1}–${session.offset+batch.length}</p>`:''}<div id="assessment-items"></div><div id="assessment-status" aria-live="polite" role="status">${items.length?`${session.answered} of ${items.length} ${mode==='practice'?'completed':'answered'}`:'No suitable items are available at this level. Try another difficulty or return to the reader.'}</div><button type="button" class="assessment-exit">← Back to reader</button>`;
    const exit=box.querySelector('.assessment-exit');
    exit.onclick=closeAssessment;
    if(session.starter){
      exit.textContent='Continue to Functions and Their Graphs';
      box.firstElementChild.textContent='Try one question. Your answer schedules a local review without changing your quiz grade.';
    }
    if (mode === 'quiz' && !subset && !session.offset) {
      const originals = assessmentBank(topic).filter(q=>q.mode==='quiz' && q.source==='Authored');
      if (originals.length) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Practice original questions (' + originals.length + ')';
        button.onclick = () => openAssessment(topic, 'quiz', originals);
        box.querySelector('.assessment-count').after(button);
      }
    }
    if(mode==='quiz' && !subset){
      const countLine=box.querySelector('.assessment-count');
      if(!session.offset && assessmentBank(topic).some(q=>q.source==='Starter')){
        const variants=assessmentBank(topic).filter(q=>q.mode==='quiz' && q.difficulty==='easy' && q.source==='Applied review');
        const button=document.createElement('button');
        button.type='button';
        button.textContent=`Numerical practice (${variants.length})`;
        button.onclick=()=>openAssessment(topic,'quiz',variants);
        countLine.after(button);
      }
      // Same controls and handlers on both layouts. Keep the first prompt close to the top.
      const settings=document.createElement('details');
      settings.className='quiz-settings';
      settings.open=!mobile.matches;
      const summary=document.createElement('summary');
      summary.textContent=`${difficulty[0].toUpperCase()+difficulty.slice(1)} · Level ${level} · Quiz settings`;
      settings.append(summary);
      const list=$('assessment-items');
      while(box.firstElementChild!==list)settings.append(box.firstElementChild);
      box.prepend(settings);
    }
    function restart(d,l){Object.assign(session,{difficulty:d,level:l,offset:0,answered:0,correct:0,verified:0,missed:[],items:null});renderAssessment();}
    for(const b of box.querySelectorAll('[data-level]'))b.onclick=()=>{if(b.dataset.level===difficulty)return;restart(b.dataset.level,1);const settings=box.querySelector('.quiz-settings');if(settings)settings.open=true;box.querySelector(`[data-level="${session.difficulty}"]`)?.focus();};
    if($('progression-level'))$('progression-level').onchange=e=>{const l=Number(e.target.value);if(l>=1&&l<=rec.unlocked)restart(difficulty,l);};
    function finishScored(card,item,ok,verified=true){
      if(card.dataset.done)return;card.dataset.done='1';session.answered++;if(ok)session.correct++;else session.missed.push(item);if(ok&&verified)session.verified++;
      recordAssessment(topic,item,ok);diagnosisUI(card.querySelector('.explanation'),topic,item,!ok,()=>{
        if (assessmentSession===session && session.answered===items.length && !subset &&
            session.verified===target && items.length===target && !rec.completed.includes(level) &&
            items.every(x=>!state.progress.mastery.items[topic.meta.id]?.[x.id]?.needsDiagnosis)) {
          completeSession($('assessment-status'), true);
        }
      });
      const status=$('assessment-status');status.textContent=`${session.answered} of ${items.length} ${mode==='practice'?'completed':'answered'}`;
      if(session.answered===items.length){
        completeSession(status);
      }else if(session.answered===session.offset+batch.length){
        if (!subset && items.length===target && session.verified===session.answered &&
            batch.some(x=>state.progress.mastery.items[topic.meta.id]?.[x.id]?.needsDiagnosis)) {
          status.append(' Save any pending diagnoses before continuing to qualify for a level unlock.');
        }
        const b=document.createElement('button');b.type='button';b.className='primary-btn';b.id='next-assessment-batch';b.textContent='Next batch →';b.onclick=()=>{session.offset+=batchSize;renderAssessment();$('assessment-modal').scrollTop=0;$('assessment-items').setAttribute('tabindex','-1');$('assessment-items').focus({preventScroll:true});};status.append(document.createElement('br'),b);}
    }
    function completeSession(status, recheck = false){
        const pct=session.correct===items.length?100:Math.min(99,Math.round(session.correct/items.length*100)),tid=topic.meta.id;let unlocked=false;
        if(!subset&&['quiz','practice','spot'].includes(mode)){
          const r=levelRecord(tid,mode,difficulty,true),verifiedPct=session.verified===items.length?100:Math.min(99,Math.round(session.verified/items.length*100));r.best[level]=Math.max(r.best[level]??-1,verifiedPct);
          if(mode!=='practice'){const scores=state.progress.mastery.best[tid]||(state.progress.mastery.best[tid]={});const key=`${mode}_${difficulty}`;scores[key]=Math.max(scores[key]??-1,pct);if(mode==='quiz')state.progress.bestQuiz[tid]=Math.max(state.progress.bestQuiz[tid]??-1,pct);}
          // Never promote on a rounded 100%, a partial bank, a self-report, or a targeted retake.
          if(items.length===target&&session.verified===target&&items.every(x=>!state.progress.mastery.items[tid]?.[x.id]?.needsDiagnosis)&&!r.completed.includes(level)&&level<=r.unlocked){r.completed.push(level);r.completed.sort((a,b)=>a-b);r.unlocked=Math.min(10,level+1);unlocked=true;}saveProgress();if (!recheck) emitAggregate('assessment_complete');
        }
        status.textContent=mode==='practice'?`Completed ${session.answered}/${items.length}. ${session.verified} answers verified before reveal; ${session.correct-session.verified} independent solutions self-reported.`:`Score: ${session.correct}/${items.length} (${pct}%)`;
        if(unlocked){const note=document.createElement('p');note.textContent=level===10?'Level 10 complete — maximum local mastery.':`Level ${level+1} unlocked.`;status.append(note);if(level<10){const next=document.createElement('button');next.type='button';next.textContent=`Start Level ${level+1}`;next.onclick=()=>restart(difficulty,level+1);status.append(next);}}
        else if(!subset&&session.correct===items.length){const note=document.createElement('p');note.className='when';note.textContent=rec.completed.includes(level)?'Level already complete.':items.length===target&&session.verified===target?'Complete the outstanding diagnoses to unlock the next level.':'Perfect on available items. Progression requires the full verified target and independently checked answers.';status.append(note);}
        if(session.missed.length){const b=document.createElement('button');b.type='button';b.className='primary-btn';b.textContent=`Review Missed ${mode==='quiz'?'Questions':'Items'} (${session.missed.length})`;b.onclick=()=>{openAssessment(topic,mode,session.missed.slice());$('assessment-modal').scrollTop=0;};status.append(document.createElement('br'),b);}
    }
    // Reuse the rendering and answer checks. A retry never touches the scored session or mastery.
    function buildCard(item,i,original=null){
      const card=document.createElement('section');card.className='quiz-card assessment-card';
      card.innerHTML=`<div class="card-kicker"><span>${i+1} / ${items.length} · ${esc(item.difficulty)}</span><span>${esc(item.source)}</span></div><div class="bookmark-card-heading"><h3>${esc(item.question)}</h3>${item.mode==='quiz'?bookmarkButton('questions',{topicId:topic.meta.id,questionId:item.id,question:item.question}):''}</div><div class="assessment-inputs"></div><div class="explanation hidden" aria-live="polite"></div>`;
      const inputs=card.querySelector('.assessment-inputs'),feedback=card.querySelector('.explanation');
      if(original){
        card.querySelector('.card-kicker').textContent='Practice retry · first answer stays recorded';
        card.querySelector('.bookmark-toggle')?.remove();
        const cancel=document.createElement('button');
        cancel.type='button';cancel.textContent='Back to first answer';
        cancel.onclick=()=>restoreOriginal('Retry cancelled.');
        card.append(cancel);
      }
      function restoreOriginal(message){
        card.replaceWith(original);
        const note=original.querySelector('.retry-note');
        note.textContent=message;
        note.focus();
      }
      function finish(current,question,ok,verified=true){
        if(original){
          restoreOriginal((ok?'Correct on retry. ':'Still incorrect. ')+'Your first answer and score are unchanged.');
          return;
        }
        finishScored(current,question,ok,verified);
        if(ok)return;
        const button=document.createElement('button');
        button.type='button';button.className='primary-btn retry-now';button.textContent='Try again';
        const note=document.createElement('p');
        note.className='retry-note';note.tabIndex=-1;note.setAttribute('role','status');
        note.textContent='Practice only. Your first answer stays recorded.';
        button.onclick=()=>{
          const retry=buildCard(item,i,card);
          card.replaceWith(retry);
          const heading=retry.querySelector('h3');
          heading.tabIndex=-1;heading.focus();
        };
        feedback.prepend(button,note);
      }
      function showFeedback(ok,explanation){
        feedback.classList.remove('hidden');feedback.innerHTML=`<strong class="${ok?'assessment-correct':'assessment-wrong'}">${ok?'✔ Correct':'✘ Wrong'}</strong><p><strong>Why:</strong> ${esc(explanation)}</p>`;
        const copy=document.createElement('button');copy.type='button';copy.textContent='Copy explanation';copy.onclick=()=>copyText(`${topic.meta.title}\n${item.question}\n${explanation}`,'Explanation copied.');feedback.append(copy);
      }
      if(item.type==='mc'){
        inputs.classList.add('choices');const buttons=item.choices.map((choice,j)=>{const b=document.createElement('button');b.type='button';b.className='quiz-choice';b.innerHTML=`<span class="choice-letter">${String.fromCharCode(65+j)}</span><span class="choice-text">${esc(choice)}</span><span class="choice-feedback"></span>`;b.onclick=()=>{if(card.dataset.done)return;const ok=choice===item.answer;buttons.forEach((x,k)=>{x.disabled=true;if(item.choices[k]===item.answer||k===j){x.classList.add(item.choices[k]===item.answer?'correct':'wrong');x.querySelector('.choice-feedback').textContent=item.choices[k]===item.answer?'✔ Correct':'✘ Wrong';}});showFeedback(ok,`Answer: ${item.answer}. ${item.explanation||''}`);finish(card,item,ok);};inputs.append(b);return b;});
      }else if(item.type==='id'){
        inputs.innerHTML='<form class="identification-form"><label>Type your answer<input type="text" required autocomplete="off" spellcheck="false" placeholder="Answer in the lesson’s notation"></label><button type="submit" class="primary-btn">Check Answer</button></form><p class="when">Use the lesson’s symbols and units. Equivalent formatting is accepted; symbolic algebra is not evaluated.</p>';
        if(/\b(?:number|digits|numeric answer) only\b/i.test(item.question)){
          inputs.querySelector('input').placeholder='Number only';
          inputs.querySelector('.when').textContent='Enter just the value. Include a minus sign for a negative result.';
        }
        const form=inputs.querySelector('form'),input=form.querySelector('input');
        input.oninput=()=>input.setCustomValidity('');
        form.onsubmit=e=>{
          e.preventDefault();
          if(card.dataset.done)return;
          if(Assessment.isCalculation(item) && Assessment.parseCalculation(input.value)===null){
            input.setCustomValidity('Enter a number without units, such as 12 or −3.5. This attempt has not been scored.');
            input.reportValidity();
            return;
          }
          if(!input.value.trim())return;
          const ok=matchIdentification(input.value,item);
          form.querySelectorAll('input,button').forEach(b=>b.disabled=true);
          showFeedback(ok,`Accepted answer: ${item.answer}. ${item.explanation||''}`);
          finish(card,item,ok);
        };
      }else if(item.type==='practice'){
        inputs.innerHTML=`<p class="when">${esc(item.task)}</p><dl class="problem-data"><dt>Given</dt><dd>${esc(item.given||'See problem statement')}</dd><dt>Required</dt><dd>${esc(item.required||'Final answer')}</dd></dl><form class="practice-verify identification-form"><label>Optional: enter final answer before revealing steps<input required autocomplete="off" spellcheck="false"></label><button type="submit">Check independent answer</button></form><div class="practice-steps">${item.steps.map((step,j)=>`<div class="step-item"><strong>Step ${j+1}</strong>${esc(step)}</div>`).join('')}</div><button type="button" class="primary-btn practice-reveal">${item.steps.length?'Reveal Next Step':'Reveal Answer'}</button><div class="practice-answer hidden"><p><strong>Final answer:</strong> ${esc(item.answer)}</p>${item.note?`<p><strong>Common mistakes:</strong> ${esc(item.note)}</p>`:''}<p>How did you do?</p><div class="self-check"><button type="button" data-self="yes">Solved independently</button><button type="button" data-self="no">Need more practice</button></div></div>`;
        const verify=inputs.querySelector('.practice-verify'),reveal=inputs.querySelector('.practice-reveal');
        verify.onsubmit=e=>{e.preventDefault();if(card.dataset.done)return;const ok=matchIdentification(verify.querySelector('input').value,item);verify.querySelectorAll('input,button').forEach(x=>x.disabled=true);inputs.querySelectorAll('[data-self]').forEach(x=>x.disabled=true);showFeedback(ok,`Recorded solution: ${item.answer}. ${item.note||''}`);finish(card,item,ok,true);};
        reveal.onclick=()=>{verify.querySelectorAll('input,button').forEach(x=>x.disabled=true);const next=inputs.querySelector('.step-item:not(.show)');next?.classList.add('show');if(!inputs.querySelector('.step-item:not(.show)')){inputs.querySelector('.practice-answer').classList.remove('hidden');reveal.disabled=true;reveal.textContent='Solution shown';}};
        for(const b of inputs.querySelectorAll('[data-self]'))b.onclick=()=>{if(card.dataset.done)return;inputs.querySelectorAll('[data-self]').forEach(x=>x.disabled=true);feedback.classList.remove('hidden');feedback.textContent=b.dataset.self==='yes'?'Independent solution recorded.':'Added to your weak spots.';finish(card,item,b.dataset.self==='yes',false);};
      }else if(item.type==='spot'){
        const whyDistractors=(item.reasonDistractors|| (item.source==='Calculated variant'?['Mass should be subtracted from the velocity before calculating momentum.','Momentum is a scalar, so direction never affects the calculation.','The contact time changes the mass of the object.']:['The result can be obtained without checking the stated quantities.','The conclusion follows from the first step alone.'])).filter(x=>x!==item.reason).slice(0,2);
        const correctionDistractors=(item.correctionDistractors||[item.lines[item.flaw],...(item.lines.filter((_,j)=>j!==item.flaw))]).filter(x=>x!==item.correction).slice(0,2);
        const options=(right,wrong)=>{const result=[...new Set(wrong)].filter(x=>x!==right);result.splice(i%(result.length+1),0,right);return result.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');};
        inputs.innerHTML=`<p class="when">This solution deliberately contains one flawed claim or step. Identify it, explain why, and select a correction.</p><ol class="diagnostic-lines">${item.lines.map(line=>`<li>${esc(line)}</li>`).join('')}</ol><form class="spot-form"><label>1. Which step is flawed?<select required name="flaw"><option value="">Select a step</option>${item.lines.map((_,j)=>`<option value="${j}">Step ${j+1}</option>`).join('')}</select></label><label>2. Why is it wrong?<select required name="reason"><option value="">Choose a reason</option>${options(item.reason,whyDistractors)}</select></label><label>3. What is the correction?<select required name="correction"><option value="">Choose a correction</option>${options(item.correction,correctionDistractors)}</select></label><label>4. Root-cause branch (self-classification)<select name="cause" required><option value="">Choose a branch</option>${CAUSES.map(c=>`<option>${esc(c)}</option>`).join('')}</select></label><button type="submit" class="primary-btn">Check reasoning</button></form>`;
        const form=inputs.querySelector('form');form.onsubmit=e=>{e.preventDefault();if(card.dataset.done)return;const fd=new FormData(form);const ok=Number(fd.get('flaw'))===item.flaw&&fd.get('reason')===item.reason&&fd.get('correction')===item.correction;form.querySelectorAll('select,button').forEach(x=>x.disabled=true);showFeedback(ok,`Step ${item.flaw+1}: ${item.reason} Correction: ${item.correction}. ${item.explanation||''}`);finish(card,item,ok);const cause=feedback.querySelector('.diagnosis-form select');if(cause&&CAUSES.includes(fd.get('cause')))cause.value=fd.get('cause');};
      }
      return card;
    }
    batch.forEach((item,index)=>$('assessment-items').append(buildCard(item,session.offset+index)));
  }

  const PROGRESS_KEY='p001_progress', BOOKMARK_KEY='p001_bookmarks', backupKey='p001_preimport';
  const checkpointKey='p001_checkpoint_v1';
  let divergence=null;
  const recoveryPrefix='p001_recovery_';
  const recoveryKey=recoveryPrefix+Date.now()+'_'+Math.random().toString(36).slice(2);
  const state = { topics: [], currentId: null, progress: normalizeProgress({}) };
  let bookmarks=normalizeBookmarks(null);
  let baseline, pendingWrite=null, dirty=false, blocked='', revision=0;

  // A denied read must never look like a new profile during a write.
  const records={...storage, get:key=>localStorage.getItem(key)};
  const storedPair=()=>[records.get(PROGRESS_KEY),records.get(BOOKMARK_KEY),records.get(checkpointKey)];
  const samePair=(a,b)=>a && b && a[0]===b[0] && a[1]===b[1] && a[2]===b[2];
  const snapshot=()=>JSON.stringify({...state.progress,bookmarks});
  function readSnapshot(raw,mirror=null) {
    if (raw?.length>3000000 || mirror?.length>3000000) throw Error('Large record');
    const value=raw===null ? {lastTopic:null,bestQuiz:{}} : JSON.parse(raw);
    if (!record(value)) throw Error('Unreadable progress');
    if (mirror!==null) value.bookmarks=JSON.parse(mirror);
    const checked=Transfer.validateProgress(value);
    return Navigation.resolveProgress(checked,topicById);
  }
  function adopt(progress,pair) {
    state.progress=progress;
    bookmarks=normalizeBookmarks(progress.bookmarks);
    baseline=pair;
    revision++;
  }
  function readStored() {
    try {
      const pair=storedPair();
      if (samePair(baseline,pair)) return;
      const [raw,mirror,checkpoint]=pair;
      const current=readSnapshot(raw,mirror);
      // Older builds synchronize bookmark changes but may replace a whole
      // score table from memory. Never pick a winner based on the last write.
      if (checkpoint!==null && (raw!==checkpoint ||
          JSON.stringify(JSON.parse(checkpoint).bookmarks)!==mirror)) {
        divergence={pair,current,protected:readSnapshot(checkpoint)};
        blocked='Two saved versions differ. Close older Study Hub tabs and compare the versions below. Saving is paused until you choose. The other version will stay as a separate copy.';
        return;
      }
      adopt(current,pair);
    } catch {
      blocked='This browser’s saved data could not be read safely. It has been left untouched. Download a recovery copy before making any changes.';
    }
  }
  const bookmarkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>';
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
    const saved = saveProgress();
    syncBookmarkButtons();
    if (panelView === 'bookmarks') {
      const scroll = $('sidebar').scrollTop;
      renderSidebar(); $('sidebar').scrollTop = scroll;
      if (removeOnly) ($('topic-nav').querySelector('[data-bookmark-remove]') || $('back-menu'))?.focus({preventScroll:true});
    }
    saved.then(ok=>notify(ok ? (index >= 0 ? 'Bookmark removed.' : 'Bookmark saved on this browser.') : 'Bookmark changed in this tab only. See the save warning.'));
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
      const action = kind === 'topics' ? 'Open' : kind === 'questions' && measured(topic) ? 'Go to quiz' : 'Open topic';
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
    if(topic&&!topic.ready)return requestLesson(topic,()=>bookmarkAction(value,remove));
    if (!topic || !openTopic(id)) return;
    if (kind==='questions' && !measured(topic)) return;
    if (kind === 'topics') { resetScroll(); return; }
    if(kind==='questions'){const q=assessmentBank(topic).find(q=>q.id===item.questionId); if(q){openAssessment(topic,q.mode,[q]);}else notify('This saved question is no longer available.');return;}
    if(!['full','quick'].includes(readerMode))setReaderMode('full');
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

  // A clean tab follows the other writer. Never silently rebase an active
  // quiz or an unsaved change onto an import or restore from elsewhere.
  function followOtherTab() {
    if (dirty || blocked || !loaded || assessmentSession || $('cram-modal').open || $('exam-modal').open) return;
    const before=revision;
    readStored();
    if (revision!==before) refreshProgress();
    if (blocked) showSaveWarning();
  }
  function refreshProgress() {
    syncBookmarkButtons();
    renderSidebar();
    renderResume();
    renderHomeActions();
    if (Bookshelf.isOpen()) Bookshelf.update(Bookshelf.selected(),false);
    if (baseView==='portfolio') renderPortfolio();
  }
  function recoveries() {
    try {return Object.keys(localStorage).filter(k=>/^p001_recovery_[0-9]+_[a-z0-9]+$/.test(k));}
    catch {return [];}
  }
  function saveSeparateCopy() {
    if (!dirty) return;
    try {storage.set(recoveryKey,snapshot());} catch {}
  }
  function downloadCopy(data,name) {
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));
    link.download=name;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  }
  function compareSessions(box,button) {
    const versions=divergence;
    for (const key of ['protected','current']) {
      const version=versions[key];
      const label=key==='protected' ? 'Protected copy' : 'Other browser copy';
      const scores=Object.entries(version.bestQuiz);
      const marks=normalizeBookmarks(version.bookmarks);
      const count=BOOKMARK_TYPES.reduce((n,k)=>n+marks[k].length,0);
      const details=document.createElement('details');
      const summary=document.createElement('summary');
      summary.textContent=label+' · '+scores.length+(scores.length===1?' score':' scores')+' · '+count+(count===1?' bookmark':' bookmarks');
      const info=document.createElement('p');
      info.textContent='Last topic — '+(version.lastTopic || 'None')+'. '+
        scores.map(([id,score])=>id+' '+score+'%').join(', ');
      details.append(summary,info);
      box.append(details);
      button('Copy code · '+label,()=>copyText(encodeProgress(version,marks),'Copied. Keep this code private.'));
      const keep=button('Use '+label.toLowerCase(),()=>chooseSession(versions,key));
      keep.dataset.keep=key;
    }
  }
  async function chooseSession(versions,key) {
    if (!confirm('Use this version and keep the other as a separate copy? The page will reload.')) return;
    try {
      await exclusive(()=>{
        if (versions!==divergence || !samePair(storedPair(),versions.pair))
          throw Error('A tab changed the saved versions. Reload and compare again.');
        if (dirty && !storage.set(recoveryKey,snapshot())) throw Error(unavailable);
        const other=key==='protected' ? versions.current : versions.protected;
        const rawOther=JSON.stringify(other);
        const copy=recoveryPrefix+Date.now()+'_'+crypto.getRandomValues(new Uint32Array(3)).join('');
        if (records.get(copy)!==null || !storage.set(copy,rawOther) || records.get(copy)!==rawOther)
          throw Error(unavailable);
        const chosen=versions[key];
        const next=normalizeBookmarks(chosen.bookmarks);
        const raw=JSON.stringify({...chosen,bookmarks:next});
        storeImport(records,raw,next,null,true,versions.pair);
        dirty=false;
      });
      location.reload();
    } catch {
      notify('Could not switch safely. Copy both codes and check storage or other tabs before retrying.');
    }
  }
  function showSaveWarning() {
    const box=$('save-warning'), copies=recoveries();
    box.replaceChildren();
    box.classList.toggle('hidden',!blocked && !copies.length);
    if (!blocked && !copies.length) return;
    const text=document.createElement('p');
    text.textContent=blocked || 'A separate study session is available. Copy its progress code before choosing which session to keep.';
    box.append(text);
    const button=(label,action)=>{
      const b=document.createElement('button');
      b.type='button'; b.textContent=label; b.onclick=action; box.append(b); return b;
    };
    if (divergence) compareSessions(box,button);
    if (blocked) {
      if (dirty || !divergence) button('Export this tab',exportProgress);
      button('Download stored data',()=>{
        try {
          const [progress,marks]=storedPair();
          downloadCopy(JSON.stringify({progress,bookmarks:marks,previous:records.get(backupKey),protected:records.get(checkpointKey)}),'kiteporch-recovery.json');
        } catch {notify('This browser is blocking access to stored data.');}
      });
    }
    for (const key of copies) {
      const date=new Date(Number(key.split('_')[2])).toLocaleString();
      const raw=storage.get(key);
      button('Copy session from '+date,()=>{
        try {
          const p=readSnapshot(raw);
          copyText(encodeProgress(p,p.bookmarks),'Recovery code copied. Keep it private.');
        } catch {downloadCopy(raw,'kiteporch-session.txt');}
      });
      if (key!==recoveryKey) button('Remove copy from '+date,()=>{
        if (!confirm('Remove only this separate session? Keep an export first.')) return;
        if (storage.get(key)===raw) storage.remove(key);
        showSaveWarning();
      });
    }
  }
  function pauseSaving(reason) {
    blocked=reason;
    saveSeparateCopy();
    showSaveWarning();
    return false;
  }
  const conflict='Progress changed in another tab. This tab has paused saving. Export this tab before reloading to see the other changes.';
  const unavailable='Unable to save changes to this browser. Export this tab before leaving.';
  // The lock only surrounds synchronous read/compare/write operations. There
  // is no user prompt or network work inside it.
  function exclusive(action) {
    if (navigator.locks?.request) return navigator.locks.request('hallweng-progress',action);
    // Older browsers serialize via an overlapping read/write transaction.
    // No progress data is stored in this lock database.
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open('hallweng-write-lock',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('lock');
      request.onerror=()=>reject(Error('Storage lock unavailable'));
      request.onblocked=()=>{
        request.onsuccess=()=>request.result.close();
        reject(Error('Storage lock busy'));
      };
      request.onsuccess=()=>{
        const db=request.result;
        const tx=db.transaction('lock','readwrite');
        db.close();
        tx.onabort=()=>reject(Error('Storage lock interrupted'));
        tx.objectStore('lock').get(0).onsuccess=()=>{
          try {resolve(action());} catch (err) {reject(err);}
        };
      };
    });
  }
  function saveProgress() {
    dirty=true;
    // A new edit can arrive between the previous commit and lock release.
    if (pendingWrite) return pendingWrite.then(ok=>ok && dirty ? saveProgress() : ok);
    if (blocked) {
      if (baseline) return Promise.resolve(pauseSaving(blocked));
      // Unreadable data must stay byte-for-byte intact. Keep new work available separately.
      showSaveWarning();
      return Promise.resolve(false);
    }
    // Reserve the save before queuing for the shared progress lock. A second
    // tab can still see stale localStorage when that lock changes hands.
    // If saves overlap, keep the other tab separate regardless of its reads.
    const commit=reserved=>exclusive(()=>{
      if (!reserved || !samePair(storedPair(),baseline)) return pauseSaving(conflict);
      const raw=snapshot();
      storeImport(records,raw,bookmarks,null,true,baseline);
      baseline=[raw,JSON.stringify(bookmarks),raw];
      dirty=false;
      revision++;
      storage.remove(recoveryKey);
      return true;
    });
    const write=navigator.locks?.request
      ? navigator.locks.request('hallweng-save-intent',{ifAvailable:true},commit)
      : commit(true);
    pendingWrite=write.catch(()=>pauseSaving(unavailable)).finally(()=>{pendingWrite=null;});
    return pendingWrite;
  }
  function exportProgress() {
    if (mobile.matches) closeDrawer(false);
    const code=encodeProgress(state.progress,bookmarks);
    if (code.length>4000000) {
      downloadCopy(snapshot(),'kiteporch-large-session.json');
      notify('This session exceeds the code limit. Keep the downloaded file for recovery.');
      return;
    }
    copyText(code,'Progress code copied.');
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
      if (!window.kiteporchReader) {
        b.textContent = 'Reload page';
        b.addEventListener('click', () => location.reload());
      } else if (typeof retry === 'function') {
        b.textContent = 'Reload complete release';
        b.addEventListener('click', retry);
      } else b.addEventListener('click', loadAllTopics);
      box.append(b);
    }
  }

  const manifestHash='3bc0fc32cd674641e6c4679792c0de6141bbbe833f15344c9b0e253ec121455b';
  const catalog=new Map(), transfers=new Map();
  let worker, serial=0, navigation=0, faults=0;
  function sendJob(entry,pdf=false) {
    if(!worker) {
      worker=new Worker('./catalog-worker.js?v='+RELEASE);
      worker.onmessage=({data})=>{
        const job=transfers.get(data.key);
        if(!job)return;
        transfers.delete(data.key);
        if(data.error)job.reject(Error(data.error)); else job.resolve(data.body);
      };
      worker.onerror=e=>{
        e.preventDefault();worker.terminate();worker=null;
        for(const t of transfers.values())t.reject(Error('Worker unavailable'));
        transfers.clear();
      };
    }
    return new Promise((resolve,reject)=>{
      const key=++serial;
      const timer=setTimeout(()=>{transfers.delete(key);reject(Error('Worker timeout'));},13000);
      transfers.set(key,{resolve:x=>{clearTimeout(timer);resolve(x);},reject:e=>{clearTimeout(timer);reject(e);}});
      if(pdf)worker.postMessage({key,url:entry.pdf,head:true});
      else worker.postMessage({key,url:new URL(entry.path+'?v='+entry.sha256.slice(0,12),document.baseURI).href,sha:entry.sha256});
    });
  }
  async function fetchLesson(e) {
    try{return await sendJob(e);}
    catch {
      await new Promise(r=>setTimeout(r,320));
      const raw=await (await fetchChecked(e.path+'?retry='+Date.now())).text();
      if(await digest(raw)!==e.sha256)throw Error('Checksum mismatch. Refresh the complete release.');
      return raw;
    }
  }
  // Give input and painting a turn between validation, indexing and rendering.
  // Never defer a student save or hold the storage lock across a yield.
  const yieldUI=()=>window.scheduler?.yield ? window.scheduler.yield() :
    new Promise(resolve=>setTimeout(resolve,0));
  const enqueue=createQueue(4);
  const storedLessons=new Set();
  let offlineReady;
  function enableOffline() {
    if (!('serviceWorker' in navigator) || offlineReady) return;
    navigator.serviceWorker.addEventListener('message',event=>{
      if(event.source!==navigator.serviceWorker.controller || event.data?.type!=='lesson-stored')return;
      const t=state.topics.find(t=>t.entry.path===event.data.path && t.entry.sha256===event.data.digest);
      if(!t)return;
      storedLessons.add(t.meta.id);
      if(t.meta.id===state.currentId && navigator.onLine!==false)updateConnectionPill(false);
    });
    offlineReady = navigator.serviceWorker.register('./sw.js', {scope:'./',updateViaCache:'none'})
      .then(() => navigator.serviceWorker.ready)
      .catch(() => null);
  }

  function hydrate(t) {
    if(!t)return Promise.reject(Error('Unknown lesson'));
    if(t.ready)return Promise.resolve(t);
    if(!t.pending)t.pending=new Promise((resolve,reject)=>{
      const run=async()=>{
        const e=t.entry;
        const [raw] = await Promise.all([fetchLesson(e), window.kiteporchReader()]);
        const parsed=parseTopicFile(raw,e.path,e);
        if(parsed.meta.title!==e.title||parsed.meta.subject!==e.subject||parsed.meta.version!==e.version||
           measured(parsed)!==measured(t))throw Error('Lesson metadata differs from catalog');
        Object.assign(t,parsed,{ready:true,searchFields:t.searchFields});
        offlineReady?.then(reg => reg?.active?.postMessage({path:e.path,raw})).catch(()=>{});
        return t;
      };
      enqueue({run,resolve,reject});
    }).finally(()=>{t.pending=null;});
    return t.pending;
  }
  // Astra’s reviewed guided-case models, view and release-bound data.
  const GuidedCases = (() => {
    const bindings = new Map([
      ["math-functions", {subject: "Mathematics", model: "printCost", revision: 1,
        lessonSha256: "2ca3cf6b06e9211e9e27737e4d49d180abcf4a6076372874f6022008b47fad41",
        path: "guided-cases/math-functions.json",
        sha256: "262cd40c942bc6a1b132bfc474cad28f6d040885c5fdba9b82161b10a9500ef8"}],
      ["production-planning", {subject: "Industrial Engineering", model: "linePace", revision: 1,
        lessonSha256: "971f90611d8e704b71675d652513d31f2c7b920a5e1fd70fefe9235ad714280c",
        path: "guided-cases/production-planning.json",
        sha256: "e9abd9a41afe6fd8b4aee502005ab2db4d2e4e4531e1bd95be3101d85f37aacc"}],
      ["business-turn-ideas-alive-unit-economics-and-pilot-launch", {subject: "Business", model: "lunchMargin", revision: 1,
        lessonSha256: "9f5a8b9066f409e23dd7b9b6da8942705bfae5e959f48a05b716196bed08ad22",
        path: "guided-cases/business-turn-ideas-alive-unit-economics-and-pilot-launch.json",
        sha256: "60e436c606867d5ca365cf0f16dfc02a55dd8375eda23bbc3ba8a2d924c4e32a"}]
    ]);

    // Pure, closed registry. All parameters refer to reviewed cases, never source expressions.
    const models = Object.freeze({
     printCost:{label:'Pages',unit:'pages',lo:0,hi:20,start:8,values:[0,8,16,20],cols:['Pages','Printing','Total'],caption:'Whole pages and total cost',calc(n){
        const total=12+2*n;
        return {value:'₱'+total,name:'Order total',line:'₱12 setup + ₱'+(2*n)+' printing. Each extra page adds ₱2.',row:[n,'₱'+2*n,'₱'+total],total};
     }},
     linePace:{label:'Packing time',unit:'min/kit',lo:3,hi:9,start:7,values:[7,6,5,4],cols:['Pack min','Limit','Kits'],caption:'Cut (4 min) → Pack → Seal (5 min)',calc(n){
        const slow=Math.max(4,n,5),count=Math.floor(420/slow),limit=n>5?'Pack':n===5?'Pack + seal':'Seal';
        return {value:count+' kits',name:'Ideal capacity',line:limit+' at '+slow+' min/kit. '+(count===70?'Exactly meets demand.':count<70?(70-count)+' kits short of demand.':(count-70)+' kits above demand.'),row:[n,limit,count],count,slow};
     }},
     lunchMargin:{label:'Orders sold',unit:'boxes',lo:0,hi:20,start:12,values:[0,9,10,12],cols:['Sold','Contribution','Balance'],caption:'Covering the daily stall fee',calc(n){
        const balance=18*n-180, value=(balance<0?'−':'')+'₱'+Math.abs(balance);
        return {value,name:balance>0?'Surplus':balance<0?'Loss':'Break-even',line:'₱'+(50*n)+' sales − ₱'+(32*n)+' variable costs − ₱180 rent.',row:[n,'₱'+(18*n),value],balance};
     }}
    });
    function solve(model,n){
      if(!Object.prototype.hasOwnProperty.call(models,model)) throw new RangeError('Unknown model');
      const m=models[model];
      if(!Number.isInteger(n)||n<m.lo||n>m.hi) throw new RangeError('Value outside model');
      return m.calc(n);
    }

    function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
    function btn(text,fn){let b=el('button',text);b.type='button';b.addEventListener('click',fn);return b}
    function reveal(label,body){let d=el('details');d.append(el('summary',label),typeof body==='string'?el('p',body):body);return d}
    function table(c){
     const m=models[c.model],t=el('table'),head=t.createTHead().insertRow(),body=t.createTBody();
     t.setAttribute('aria-label',m.caption+' examples');
     for(let h of m.cols){const th=el('th',h);th.scope='col';head.append(th)}
     for(let i of m.values){let row=body.insertRow();for(let cell of solve(c.model,i).row)row.append(el('td',cell))}
     return t
    }
    function plot(c,n,r){
     const svg=(tag,attrs,txt)=>{let e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;return e};
     let g=svg('svg',{viewBox:'0 0 400 220',role:'img','aria-label':models[c.model].caption+'. '+n+' '+models[c.model].unit+'. '+r.name+' '+r.value+'. '+r.line});
     const bright='#d7f69a',white='#f4fffe',pale='#bed8d4',grid='#426365',peach='#ffca99';
     const line=(x,y,X,Y,color=grid,w=1,d='')=>g.append(svg('line',{x1:x,y1:y,x2:X,y2:Y,stroke:color,'stroke-width':w,'stroke-dasharray':d}));
     const word=(x,y,t,color=pale,anchor='middle',sz=15)=>g.append(svg('text',{x,y,fill:color,'font-size':sz,'text-anchor':anchor},t));
     const box=(x,y,w,h,color,rx=4)=>g.append(svg('rect',{x,y,width:w,height:h,fill:color,rx}));
     if(c.model==='printCost'){
       let X=i=>45+16.7*i,Y=v=>165-v*2.55;
       for(const v of [0,12,24,36,48]){line(45,Y(v),379,Y(v));word(34,Y(v)+5,v,pale,'end')}
       for(const i of [0,5,10,15,20]){line(X(i),26,X(i),165);word(X(i),185,i)}
       word(12,20,'₱',white,'start');word(210,211,'pages',white);
       line(X(n),Y(r.total),X(n),165,peach,2,'4 4');
       for(let i=0;i<=20;i++)g.append(svg('circle',{cx:X(i),cy:Y(12+2*i),r:i===n?7:3.6,fill:i===n?peach:bright,stroke:'#103639','stroke-width':1.2}));
       let tx=X(n)+(n>=5?-10:11);word(tx,Y(r.total)+(n>=5?-14:24),'('+n+', '+r.total+')',peach,n>=5?'end':'start',17)
     }else if(c.model==='linePace'){
       const times=[4,n,5],labels=['Cut','Pack','Seal'];line(8,89,390,89,peach,1.5,'5 5');
       for(let i=0;i<3;i++){
         let x=72+128*i,y=161-times[i]*12;
         box(x-26,y,52,161-y,times[i]===r.slow?bright:'#84c4c3');word(x,y+23,times[i],'#103639','middle',19);
         word(x,185,labels[i],white);if(times[i]===r.slow)word(x,y-(times[i]===5?21:10),'Limit',bright);
         if(i!==2)word(x+64,183,'→',pale,'middle',20)
       }
       word(7,20,'Minutes per kit',white,'start');word(392,20,'Dashed line = takt (6)',peach,'end');line(7,161,393,161,pale)
     }else{
       const X=v=>18+v;word(18,30,'Contribution',white,'start',17);word(378,30,'₱'+n*18,bright,'end',18);
       box(18,46,360,32,grid);box(18,46,18*n,32,bright);
       line(X(180),39,X(180),137,peach,2,'5 4');word(198,157,'₱180 stall fee',peach);
       word(18,101,'₱0',pale,'start');word(378,101,'₱360',pale,'end');
       word(198,189,n<10?(10-n)+' more to break even':n>10?(n-10)+' above break-even volume':'Rent is covered exactly',white,'middle',17)
     }
     return g
    }
    function explorer(c){
     const m=models[c.model];let f=el('figure'),dark=el('div',undefined,'dark'),chart=el('div',undefined,'plot'),out=el('div',undefined,'result'),name=el('span'),value=el('b'),controls=el('div',undefined,'controls'),setting=el('div',undefined,'setting'),lab=el('label',m.label),val=el('span'),range=el('div',undefined,'range'),input=el('input'),limits=el('div',undefined,'limits'),line=el('p',undefined,'output');
     lab.htmlFor='guided-case-param';input.id='guided-case-param';input.type='range';input.min=m.lo;input.max=m.hi;input.step=1;input.value=m.start;
     function update(){let n=Number(input.value),r=solve(c.model,n);val.textContent=n+' '+m.unit;input.setAttribute('aria-valuetext',val.textContent);name.textContent=r.name;value.textContent=r.value;line.textContent=r.name+' '+r.value+'. '+r.line;chart.replaceChildren(plot(c,n,r))}
     let minus=btn('−',()=>{input.stepDown();update()}),plus=btn('+',()=>{input.stepUp();update()});
     minus.setAttribute('aria-label','− Decrease '+m.label);plus.setAttribute('aria-label','+ Increase '+m.label);
     input.addEventListener('input',update);line.setAttribute('role','status');line.setAttribute('aria-atomic','true');
     setting.append(lab,val);range.append(minus,input,plus);limits.append(el('span',m.lo),el('span',m.hi));out.append(name,value);controls.append(setting,range,limits,line,reveal('Compare four examples',table(c)));dark.append(el('figcaption',m.caption),chart,out);f.append(dark,controls);update();return f
    }
    function rule(c){let d=el('div',undefined,'rule');d.append(el('strong',c.rule),el('span',c.units,'fine'));return d}
    function steps(c){let d=el('section');d.append(el('h3','Follow the example'));c.steps.forEach(([title,text],i)=>d.append(reveal((i+1)+'. '+title,text)));return d}
    function transfer(c){
     let d=el('section',undefined,'panel');d.append(el('h3',c.model==='lunchMargin'?'Discuss the trade-off':'Try a different case'),el('p',c.prompt),reveal('Get a hint',c.hint),reveal(c.model==='lunchMargin'?'Consider one approach':'Compare your reasoning',c.explanation),el('h3','Return to this later'),el('p',c.later),reveal('Review the idea',c.laterNote));return d
    }
    function full(c){
     let top=el('div',undefined,'grid'),left=el('section',undefined,'left'),ask=el('div',undefined,'hint');
     ask.append(el('b','Predict before you change it'),el('span',c.prediction));left.append(el('p',c.intro,'intro'),el('p',c.concept),rule(c),ask);
     const recall=el('section');recall.append(el('h3','Recall the key terms'));c.cards.forEach(([term,meaning])=>recall.append(reveal(term,meaning)));top.append(left,explorer(c));let bottom=el('div',undefined,'grid lower');bottom.append(steps(c),transfer(c));return [top,bottom,recall]
    }
    function paper(c){
     let d=el('div',undefined,'worksheet');
     d.append(el('div','KP   /   KitePorch     ·     '+c.subject+'     /     '+(c.model==='lunchMargin'?'Ungraded guide':'Practice sheet'),'tag'),el('h2',c.title),el('p',c.intro),el('p',c.concept),el('h3',c.rule),el('p',c.units),el('h3','Predict and compare'),el('p',c.prediction),table(c));
     if(c.model==='linePace')d.append(el('p','Flow in minutes per kit — Cut 4 → Pack as shown → Seal 5.'));
     d.append(el('h3','Worked example'));
     c.steps.forEach(([title,txt],i)=>d.append(el('p',(i+1)+'. '+title+' — '+txt)));d.append(el('h3',c.model==='lunchMargin'?'Discuss a change':'Try it on paper'),el('p',c.prompt),el('div',undefined,'write'),el('div',undefined,'write'),el('p',c.later),el('div',undefined,'write'));
     let key=el('div',undefined,'key');key.append(el('b','Fold here before you start  /  Compare reasoning'),el('p',c.hint),el('p',c.explanation),el('p',c.laterNote));const terms=el('dl');c.cards.forEach(([term,meaning])=>terms.append(el('dt',term),el('dd',meaning)));key.append(terms);d.append(key);return d
    }

    const stringKeys = [
      'lessonSha256', 'id', 'subject', 'title', 'model', 'intro', 'concept', 'prediction',
      'rule', 'units', 'prompt', 'hint', 'explanation', 'later', 'laterNote'
    ];
    const allKeys = new Set([...stringKeys, 'schemaVersion', 'revision', 'steps', 'cards']);
    const maxBytes = 16 * 1024;
    let pending;

    function textValue(value) {
      if (typeof value !== 'string' || /[<>\x00-\x1f]/.test(value)) return false;
      const length = [...value].length;
      return length >= 1 && length <= 480;
    }

    function parseCase(raw, id, binding) {
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Invalid case object');
      // Read complete JSON string tokens so escaped spellings of a key compare equally.
      const keys = new Set();
      for (const token of raw.matchAll(/("(?:[^"\\]|\\[\s\S])*")\s*(:)?/g)) {
        if (!token[2]) continue;
        const key = JSON.parse(token[1]);
        if (keys.has(key) || !allKeys.has(key)) throw Error('Invalid case key');
        keys.add(key);
      }
      if (keys.size !== allKeys.size || data.schemaVersion !== 1 ||
          !Number.isInteger(data.revision) || data.revision < 1 || data.revision > 999999 ||
          data.revision !== binding.revision || data.id !== id || data.subject !== binding.subject ||
          data.model !== binding.model || data.lessonSha256 !== binding.lessonSha256 ||
          !stringKeys.every(key => textValue(data[key]))) throw Error('Invalid case binding or value');
      for (const pairs of [data.steps, data.cards]) {
        if (!Array.isArray(pairs) || pairs.length !== 3 || !pairs.every(pair =>
          Array.isArray(pair) && pair.length === 2 && pair.every(textValue))) throw Error('Invalid case pairs');
      }
      return data;
    }

    async function readCase(id, binding, controller) {
      const root = new URL('./', document.baseURI);
      const url = new URL(binding.path, root);
      if (root.origin !== location.origin || url.href !== root.href + binding.path) throw Error('Invalid case URL');
      url.searchParams.set('v', binding.sha256);
      const response = await fetch(url, {signal:controller.signal, redirect:'error', cache:'no-cache'});
      if (!response.ok || response.url !== url.href || !response.body ||
          Number(response.headers.get('content-length')) > maxBytes) throw Error('Case unavailable');
      const reader = response.body.getReader();
      const bytes = new Uint8Array(maxBytes);
      let length = 0;
      try {
        while (true) {
          const {done, value} = await reader.read();
          if (done) break;
          if (length + value.length > maxBytes) {
            controller.abort();
            throw Error('Case too large');
          }
          bytes.set(value, length);
          length += value.length;
        }
      } finally {
        reader.releaseLock();
      }
      const content = bytes.subarray(0, length);
      const hash = await crypto.subtle.digest('SHA-256', content);
      const hex = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2,'0')).join('');
      if (hex !== binding.sha256) throw Error('Case checksum mismatch');
      return parseCase(new TextDecoder('utf-8', {fatal:true}).decode(content), id, binding);
    }

    function cancel() {
      if (!pending) return;
      pending.abort();
      pending = null;
      // A same-topic navigation may leave the existing reader in place.
      const slot = document.querySelector('#guided-case[data-loading="true"]');
      if (slot?.querySelector('button')) {
        slot.querySelector('button').removeAttribute('aria-disabled');
        slot.querySelector('[role="status"]').textContent = '';
        delete slot.dataset.loading;
      } else {
        slot?.remove();
      }
    }

    function clear() {
      cancel();
      $('guided-case')?.remove();
      $('guided-case-paper')?.remove();
    }

    function mount(topic) {
      const id = topic.meta.id;
      const binding = bindings.get(id);
      const article = $('reader').querySelector('.body-content');
      if (!binding || !topic.ready || topic.entry.sha256 !== binding.lessonSha256 ||
          state.currentId !== id || readerMode !== 'full' || !article || $('guided-case')) return;

      const slot = el('section', undefined, 'guided-case');
      slot.id = 'guided-case';
      slot.setAttribute('data-full-only','');
      const heading = el('h2','Guided case');
      heading.tabIndex = -1;
      slot.setAttribute('aria-labelledby','guided-case-heading');
      heading.id = 'guided-case-heading';
      const status = el('p');
      status.setAttribute('role','status');
      const load = btn('Load guided case', () => start(true));

      async function start(explicit) {
        if (slot.dataset.loading || !slot.isConnected || state.currentId !== id || readerMode !== 'full') return;
        const controller = new AbortController();
        pending = controller;
        slot.dataset.loading = 'true';
        if (explicit) {
          load.setAttribute('aria-disabled','true');
          status.textContent = 'Loading guided case…';
        }
        const timer = setTimeout(() => controller.abort(), 8000);
        const active = () => pending === controller && slot.isConnected &&
          state.currentId === id && readerMode === 'full';
        try {
          const data = await readCase(id, binding, controller);
          if (!active()) return;
          if (controller.signal.aborted) throw Error('Case request timed out');
          const fragment = document.createDocumentFragment();
          const worksheet = paper(data);
          worksheet.id = 'guided-case-paper';
          worksheet.classList.add('guided-case','print-only');
          heading.textContent = data.title;
          fragment.append(heading, ...full(data));
          slot.hidden = false;
          const restoreFocus = explicit && document.activeElement === load;
          slot.replaceChildren(fragment);
          slot.after(worksheet);
          if (restoreFocus) heading.focus({preventScroll:true});
        } catch (_) {
          if (!active()) return;
          if (explicit) {
            load.removeAttribute('aria-disabled');
            status.textContent = 'Guided case unavailable. You can retry or continue with the lesson.';
          } else {
            slot.remove();
          }
        } finally {
          clearTimeout(timer);
          if (pending === controller) {
            pending = null;
            delete slot.dataset.loading;
          }
        }
      }

      article.after(slot);
      if (lowData) {
        slot.append(heading, load, status);
      } else {
        slot.hidden = true;
        start(false);
      }
    }

    return Object.freeze({mount, cancel, clear});
  })();

  function cancelNavigation(){
    navigation++;
    if (GUIDED_CASE_PILOT) GuidedCases.cancel();
    if(!loading)$('reader').setAttribute('aria-busy','false');
    if($('load-warning').dataset.lesson){
      showWarning('');
      delete $('load-warning').dataset.lesson;
      listOfflineLessons(navigator.onLine===false);
    }
  }
  async function requestLesson(t,action) {
    cancelNavigation();
    const ticket=navigation;
    $('reader').setAttribute('aria-busy','true');
    if(mobile.matches)closeDrawer(false);
    try{await hydrate(t); await yieldUI();}
    catch(error){
      if(ticket===navigation){
        const target=new URLSearchParams(location.hash.slice(1)).get('topic');
        if (target===t.meta.id && state.currentId && state.currentId!==target) {
          history.replaceState(history.state,'','#topic='+encodeURIComponent(state.currentId));
        }
        const previous=topicById(state.currentId);
        const detail=previous && previous!==t ? ' Still showing '+previous.meta.title+'.' : '';
        showWarning('Could not open '+t.meta.title+'.'+detail+' '+error.message);
        // Being connected to a network does not imply this site is reachable.
        listOfflineLessons(true);
        const b=document.createElement('button');b.type='button';b.textContent='Retry lesson';
        b.onclick=()=>requestLesson(t,action);$('load-warning').append(b);$('load-warning').dataset.lesson='true';
      }
      return;
    } finally {
      if (ticket===navigation) {
        $('reader').setAttribute('aria-busy','false');
        // The synchronous action below runs before the next paint.
        queueMicrotask(finishLoader);
      }
    }
    if (ticket===navigation) action();
  }
  async function loadAllTopics() {
    if(loading)return;
    loading=true;
    $('reader').setAttribute('aria-busy','true');
    showWarning('');
    try {
      let raw;
      for(let attempt=0;attempt<2;attempt++){
        try{
          const url = 'topics.json?v='+RELEASE+(attempt?'&reload='+Date.now():'');
          if (!attempt && window.kiteporchCatalog) {
            const pending = window.kiteporchCatalog;
            delete window.kiteporchCatalog;
            raw = await pending;
            if (raw === null) throw Error('Catalog download failed');
          } else {
            raw=await (await fetchChecked(url, attempt ? 'no-store' : 'no-cache')).text();
          }
          if(await digest(raw)!==manifestHash){
            const error = Error('Manifest mismatch. Refresh after the full release is deployed.');
            error.name = 'ManifestMismatch';
            throw error;
          }
          break;
        }catch(err){if(attempt)throw err;await new Promise(r=>setTimeout(r,350));}
      }
      const entries=validateCatalog(JSON.parse(raw));
      await yieldUI();
      catalog.clear();declaredReadingOnly.clear();
      for(const e of entries){
        if(!e.capabilities.assessments)declaredReadingOnly.add(e.id);
        catalog.set(e.id,{entry:e,meta:e,body:'',path:e.path,pdf:e.pdf,order:e.order,ready:false,searchFields:null});
      }
      await yieldUI();
      state.topics=[...catalog.values()];
      loaded=true;incompleteLibrary=false;
      enableOffline();
      // Aliases become unambiguous only after verifying the actual catalog.
      adopt(Navigation.resolveProgress({...state.progress,bookmarks},topicById),baseline);
      followOtherTab();
      showSaveWarning();
      loading=false;
      routeFromHash(true);
      if(new URLSearchParams(location.search).has('qa'))installQA();
    } catch(err){
      incompleteLibrary=true;
      showWarning('Catalog unavailable. '+err.message, [], err.name === 'ManifestMismatch' ? () => {
        const url = new URL(location.href);
        url.searchParams.set('release-retry', Date.now());
        location.replace(url.href);
      } : true);
    } finally{
      loading=false;
      updateNetwork();
      if (![...catalog.values()].some(t=>t.pending)) {
        $('reader').setAttribute('aria-busy','false');
        finishLoader();
      }
      if($('search-modal').open)renderSearch($('search-input').value);
      updateProgress();
    }
  }
  function topicRelevant(t){
    return pillarOf(t)!=='academics'||t.entry.contexts.includes(context);
  }

  // Preview a decoded record. Any edit or concurrent save invalidates consent.
  let preview=null;
  function resetPreview() {
    preview=null;
    $('import-preview').classList.add('hidden');
    $('import-error').classList.add('hidden');
    $('import-confirm').textContent='Review import';
  }
  function reviewImport(raw) {
    const imported=Navigation.resolveProgress(decodeProgress(raw),topicById);
    const scores=Object.keys(imported.bestQuiz).length;
    const seen=imported.visited.length;
    const marks=imported.bookmarks ? BOOKMARK_TYPES.reduce((n,k)=>n+imported.bookmarks[k].length,0) : null;
    const unknown=new Set([...imported.visited,...Object.keys(imported.levels),...Object.keys(imported.mastery.items)]
      .filter(id=>!topicById(id)));
    const summary=[
      seen+' visited topics and '+scores+' best scores in this code.',
      marks===null ? 'Your bookmarks will stay.' : marks+' bookmarks will replace your current bookmarks.',
      'This replaces the '+Object.keys(state.progress.bestQuiz).length+' best scores in this browser. You can undo the latest import.'
    ];
    if (!seen && !scores) summary.unshift('Warning — this code has no visits or quiz scores.');
    if (unknown.size) summary.push('Some IDs are unavailable. Their records will stay in your export.');
    preview={raw,imported,revision};
    const box=$('import-preview');
    box.textContent=summary.join(' ');
    box.classList.remove('hidden');
    $('import-confirm').textContent='Replace my progress';
    box.focus();
  }
  async function applyImport(imported,expectedRevision,restoreRaw=null) {
    if (pendingWrite) await pendingWrite;
    if (!loaded || dirty || blocked) throw Error('Saving unavailable');
    const old=snapshot();
    const next=imported.bookmarks ?? bookmarks;
    const clean={...imported,bookmarks:next};
    const raw=JSON.stringify(clean);
    await exclusive(()=>{
      if (dirty || blocked || revision!==expectedRevision || !samePair(storedPair(),baseline) ||
          (restoreRaw===null && (!$('import-modal').open || preview?.imported!==imported)) ||
          (restoreRaw!==null && records.get(backupKey)!==restoreRaw)) throw Error('Progress changed');
      // A restore also saves the outgoing session so an accidental restore can be undone.
      const stageKey=recoveryPrefix+Date.now()+'_'+crypto.getRandomValues(new Uint32Array(3)).join('');
      storeImport(records,raw,next,old,false,baseline,stageKey);
      adopt(clean,[raw,JSON.stringify(next),raw]);
    });
    refreshProgress();
  }
  async function rollbackImport() {
    try {
      if (pendingWrite) await pendingWrite;
      const raw=records.get(backupKey);
      if (raw===null) return notify('No pre-import snapshot on this device.');
      const prior=readSnapshot(raw);
      if (!confirm('Restore the previous progress and bookmarks? Your current session will become the recovery copy.')) return;
      await applyImport(prior,revision,raw);
      notify('Progress restored.');
    } catch {notify('Restore stopped. Check storage and other tabs before trying again.');}
  }
  function concepts(){
    const rows=[];
    for(const [id,items] of Object.entries(state.progress.mastery.items)){
      const t=topicById(id);if(!measured(t))continue;
      const groups=new Map();
      for(const r of Object.values(items)){
        const name=r.concept||ASSESSMENT_LABELS[r.mode]||'Review';
        const row=groups.get(name)||{id,name,attempts:0,correct:0,cleared:0,items:0};
        row.items++;row.attempts+=r.attempts;row.correct+=r.correct;if(r.cleared)row.cleared++;
        groups.set(name,row);
      }
      rows.push(...groups.values());
    }
    return rows.sort((a,b)=>a.correct/a.attempts-b.correct/b.attempts);
  }
  function recommend(){
    const ordered=reviewItems();
    const priority=ordered.find(x=>x.due)||ordered.find(x=>x.pending);
    const t=priority?.topic||state.topics.find(t=>measured(t)&&topicRelevant(t)&&!state.progress.visited.includes(t.meta.id))||topicById(state.progress.lastTopic);
    const rows=concepts().slice(0,5);
    return '<section class="queue-section"><h3>Recommended next</h3>'+
      (measured(t)?'<button type="button" class="queue-topic" data-topic="'+esc(t.meta.id)+'">'+esc(t.meta.title)+'</button>':'')+
      (rows.length?'<h3>Concept progress</h3>'+rows.map(r=>'<p class="when">'+esc(topicById(r.id)?.meta.title)+' · '+esc(r.name)+' · '+r.correct+'/'+r.attempts+' correct · '+r.cleared+'/'+r.items+' cleared</p>').join(''):'')+
      '<button type="button" class="primary-btn" data-exam>Timed mixed drill</button></section>';
  }
  function reviewAllowed(){return !['skills','business'].includes(baseView)&&(baseView!=='topic'||measured(topicById(state.currentId)));}
  async function prepareReview(){
    if(!reviewAllowed())openPillar('academics',{focus:false});
    openDrawer(false);switchPanel('review');
    const rows=state.topics.filter(t=>measured(t)&&!t.ready&&(state.progress.mastery.items[t.meta.id]||state.progress.missedByTopic[t.meta.id]));
    const res=await Promise.allSettled(rows.map(hydrate));
    if(panelView==='review'&&rows.length)renderSidebar();
    if(res.some(r=>r.status==='rejected'))notify('Some review items could not load. Reopen Review Plan to retry.');
  }
  async function sampleTopics(limit){
    const pool=state.topics.filter(t=>measured(t)&&(topicRelevant(t)||t.meta.id===state.currentId));
    // Include a second language lesson during an English drill, without scoring other Skills.
    if(topicById(state.currentId)?.entry.track==='English')pool.sort((a,b)=>Number(b.entry.track==='English')-Number(a.entry.track==='English'));
    const chosen=[],current=topicById(state.currentId);
    if(measured(current))chosen.push(current);
    if(current?.entry.track==='English')chosen.push(...pool.filter(t=>t!==current&&t.entry.track==='English').slice(0,limit-1));
    for(const t of pool.filter(t=>t.ready&&!chosen.includes(t)))if(chosen.length<limit)chosen.push(t);
    const remaining=pool.filter(t=>!chosen.includes(t));
    while(chosen.length<limit&&remaining.length)chosen.push(remaining.splice(Math.floor(Math.random()*remaining.length),1)[0]);
    const results=await Promise.allSettled(chosen.map(hydrate));
    return results.filter(r=>r.status==='fulfilled').map(r=>r.value);
  }
  let examTimer=0,examRun=0;
  function exitExam(){
    examRun++;clearInterval(examTimer);closeDialog($('exam-modal'));$('exam-body').replaceChildren();
  }
  function offerExam(){
    const panel=$('exam-body');
    panel.innerHTML='<p>Six multiple-choice questions across three lessons. You have five minutes from the first question. Results stay in this dialog and never change your progress.</p><button class="primary-btn" id="exam-start">Begin five-minute drill</button>';
    showDialog($('exam-modal'));
    $('exam-start').onclick=async()=>{
      const current=++examRun;panel.textContent='Preparing questions…';
      const topics=await sampleTopics(3);
      if(current!==examRun)return;
      const qs=topics.flatMap(t=>['easy','medium'].map(d=>{
        const pool=assessmentBank(t).filter(i=>i.mode==='quiz'&&i.type==='mc'&&i.difficulty===d);
        return pool[Math.floor(Math.random()*pool.length)];
      })).filter(Boolean);
      if(qs.length!==6){panel.textContent='Three full lessons are required. Reconnect and try again.';return;}
      const deadline=Date.now()+300000,answers=[];
      function finish(){
        clearInterval(examTimer);
        panel.innerHTML='<h3>'+qs.filter((q,i)=>q.answer===answers[i]).length+' of 6 correct</h3>'+qs.map((q,i)=>'<p><b>'+esc(q.question)+'</b><br>Your answer · '+esc(answers[i]??'Skipped')+'<br>Key · '+esc(q.answer)+'<br>'+esc(q.explanation)+'</p>').join('');
      }
      function tick(){
        const seconds=Math.ceil((deadline-Date.now())/1000);
        if(seconds<=0){finish();return false;}
        $('exam-time').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
        return true;
      }
      function show(){
        const q=qs[answers.length];
        if(!q){finish();return;}
        panel.innerHTML='<p><span id="exam-time" role="timer"></span> remaining · '+(answers.length+1)+' of 6</p><h3 tabindex="-1">'+esc(q.question)+'</h3>'+q.choices.map((v,i)=>'<button type="button" class="queue-topic" data-pick="'+i+'">'+esc(v)+'</button>').join('')+'<button id="exam-done">Finish early</button>';
        tick();panel.querySelector('h3')?.focus();
        for(const b of panel.querySelectorAll('[data-pick]'))b.onclick=()=>{if(tick()){answers.push(q.choices[b.dataset.pick]);show();}};
        $('exam-done').onclick=finish;
      }
      examTimer=setInterval(tick,500);show();
    };
  }
  function commands(query){
    const jobs=[
      ['Open Review Plan',prepareReview],['Toggle theme',()=>$('theme-toggle').click()],
      ['Export progress',()=>$('export-btn').click()],['Import progress',()=>$('import-btn').click()],
      ['Restore pre-import snapshot',rollbackImport],['Clear local data',clearLocal],
      ['Start timed exam simulation',offerExam],['Trust Charter',()=>openInfo('trust')],['Local Impact Ledger',()=>openInfo('portfolio')],
      ['Open study pack code',()=>showDialog($('pack-modal'))],
      ...Object.entries(PACKS).map(([id,p])=>[p.title,()=>openPack(id)])
    ];
    if(state.currentId){
      jobs.push(['Print or save PDF',()=>$('print-trigger').click()]);
      ['Full Reader','Quick Review','Flip Cards','Cram Mode','Book'].forEach((name,i)=>jobs.push(['Switch to '+name,()=>setReaderMode(readerModes[i])]));
    }
    return jobs.filter(([title])=>query.split(/\s+/).every(s=>title.toLowerCase().includes(s))).map(([title,action])=>({action,topic:{meta:{title,subject:'Command'}},snippet:'Run on this device'}));
  }
  function openPackCode(){
    try{
      const raw=$('pack-code').value.trim();
      if(raw.length>200000)throw Error();
      const input=JSON.parse(raw);
      if(!['KitePorch','HALLWENG'].includes(input.brand)||input.version!==1||!Array.isArray(input.topics))throw Error();
      const ids=Navigation.packIds(input.topics.map(t=>t.id),topicById);
      closeDialog($('pack-modal'));$('pack-code').value='';
      const code='group-'+ids.join('.');
      PACKS[code]={title:'Classroom review',ids};openPack(code);
    }catch{$('pack-error').textContent='Paste a valid KitePorch classroom code containing available study topics.';}
  }
  function installQA(){
    if($('pilot'))return;
    const box=document.createElement('details');box.id='pilot';
    box.innerHTML='<summary>Pilot QA · local checks</summary><p>Checks all lessons and PDF headers. This uses additional data.</p><button id="audit-run">Check library</button><button disabled id="audit-save">Export report</button><pre role="status" id="audit-result"></pre>';
    $('main-content').prepend(box);
    $('audit-run').onclick=async()=>{
      const run=$('audit-run'),result=$('audit-result');run.disabled=true;
      const report={release:RELEASE,manifest:'verified',topics:catalog.size,missingPDF:[],unconfirmedPDF:[],failed:[],gaps:[],runtimeErrors:faults};
      let n=0;
      async function check(){
        while(n<state.topics.length){
          const t=state.topics[n++];result.textContent='Checking '+n+' / '+catalog.size;
          try{await hydrate(t);if(measured(t))for(const d of LEVELS){
            const p=levelPlan(t,'quiz',d,1);
            if(p.items.length<p.target)report.gaps.push([t.meta.id,d,p.items.length,p.target]);
          }}catch{report.failed.push(t.meta.id);}
          const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),7000);
          try{const res=await fetch(pdfUrl(t,document.baseURI),{method:'HEAD',redirect:'error',signal:ctrl.signal});
            await res.arrayBuffer();
            const outcome=LessonLoader.bookletState(res.status,res.headers.get('content-type'));
            if(outcome==='missing')report.missingPDF.push(t.meta.id);
            if(outcome==='unconfirmed')report.unconfirmedPDF.push(t.meta.id);
          }catch{report.unconfirmedPDF.push(t.meta.id);}finally{clearTimeout(timer);}
        }
      }
      await Promise.all(Array.from({length:4},check));
      try{const s=await navigator.storage.estimate();report.originQuota=s.quota;report.originUsage=s.usage;}catch{}
      report.progressBytes=new Blob([storage.get('p001_progress')||'']).size;report.runtimeErrors=faults;
      result.textContent=JSON.stringify(report,null,2);run.disabled=false;
      const save=$('audit-save');save.disabled=false;
      save.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([result.textContent],{type:'application/json'}));a.download='kiteporch-qa.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
    };
  }
  function groupedTopics() {
    const groups = new Map();
    for (const t of state.topics.filter(t => pillarOf(t) === activePillar && topicRelevant(t))) {
      if (!groups.has(t.meta.subject)) groups.set(t.meta.subject, []);
      groups.get(t.meta.subject).push(t);
    }
    return [...groups.entries()].map(([name,items])=>[name,items.sort((a,b)=>a.order-b.order)]).sort((a,b) => a[0].localeCompare(b[0], 'en'));
  }

  function levelSummary() {
    const all = state.topics.filter(t => pillarOf(t) === 'academics');
    return loaded ? `${all.filter(topicRelevant).length} of ${all.length} topics` : 'Loading topics…';
  }

  function openStudyLevels(trigger) {
    const icons = {
      senior_high: 'M2 8l10-5 10 5-10 5L2 8zm4 2v6q6 5 12 0v-6m4-2v8',
      college_broad: 'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1V5zm9 1v14',
      review_college: 'M5 4h9m-9 5h6m-6 5h3m-3 6h14M11 16l1-4 7-7 3 3-7 7zM17 7l3 3'
    };
    const academic = state.topics.filter(t => pillarOf(t) === 'academics');
    $('level-choices').innerHTML = Object.entries(studyLevels).map(([key, label]) => {
      const count = academic.filter(t => t.entry.contexts.includes(key)).length;
      return `<button type="button" class="level-choice" data-study-level="${key}" aria-current="${key === context}">
        <span class="level-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg></span>
        <span>${esc(label)}<small>${loaded ? count + (count === 1 ? ' topic' : ' topics') : 'Loading topics…'}</small></span>
        <svg class="level-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L19 7"/></svg>
      </button>`;
    }).join('');
    trigger.focus({preventScroll:true});
    const dialog = $('study-level-modal');
    showDialog(dialog, true);
    dialog.scrollTop = 0;
    dialog.querySelector('[aria-current="true"]').focus();
  }

  function setContext(value) {
    if (!own(studyLevels, value) || !hasAcademicContext()) return;
    context = value;
    $('reader-level-name').textContent = studyLevels[context];
    if ($('home-level-name')) {
      $('home-level-name').textContent = studyLevels[context];
      $('level-summary').textContent = levelSummary();
    }
    if (!storage.set('p001_student_context', context)) notify('Study level changed for this session only.');
    bookFilter = '';
    renderSidebar();
    if (state.currentId) refreshBooklet();
  }

  function topicById(id) { return catalog.get(id); }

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

  let offlineScan=0;
  async function listOfflineLessons(offline) {
    const box=$('offline-lessons'), scan=++offlineScan;
    box.hidden=!offline || !loaded;
    if(box.hidden){
      box.open=false;
      box.querySelector('div').replaceChildren();
      return;
    }
    const base=canonicalUrl(), name='hallweng:'+base+':lessons';
    const keys=new Set();
    try {
      // List only keys for this Hub. The worker verifies the bytes on open.
      if(navigator.serviceWorker?.controller && await caches.has(name)){
        for(const request of await (await caches.open(name)).keys())keys.add(request.url);
      }
    }catch{ /* A restricted browser can still use lessons held by this tab. */ }
    if(scan!==offlineScan)return;
    const choices=state.topics.filter(t=>t.ready ||
      keys.has(new URL(t.entry.path,base).href+'?sha256='+t.entry.sha256));
    box.querySelector('summary').textContent=`Offline lessons to try (${choices.length})`;
    const list=box.querySelector('div');
    list.textContent=choices.length ? 'Keep this tab open. Some lessons may only be available in this tab.' :
      'No copies found here. Reconnect and open a lesson to read it later.';
    for(const t of choices){
      const button=document.createElement('button');
      button.type='button';
      button.dataset.topic=t.meta.id;
      button.textContent=t.meta.title;
      button.onclick=()=>{box.open=false;openTopic(t.meta.id);};
      list.appendChild(button);
    }
  }

  function updateConnectionPill(offline) {
    const pill=$('network-status');
    pill.textContent=offline ? 'Offline' : storedLessons.has(state.currentId) ? 'Online · Lesson saved offline' : 'Online';
    pill.classList.toggle('offline',offline);
  }

  function updateNetwork() {
    const offline = navigator.onLine === false;
    listOfflineLessons(offline || !!$('load-warning').dataset.lesson);
    $('connection-line').dataset.offline = String(offline);
    updateConnectionPill(offline);
    $('network-detail').textContent = offline ? (state.topics.length ? 'Keep this tab open. Previously saved lessons may also be available.' : 'No catalog available yet. Reconnect to load the library.') : 'Study at your own pace.';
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

  function flatShelf() { return lowData || reducedMotion.matches || lowPower || !window.CSS?.supports('transform-style', 'preserve-3d'); }
  // Desktop keeps three covers even in low-power mode. Native scroll-snap is mobile only.
  function nativeShelf() { return mobile.matches && flatShelf(); }

  // Queue spans all loaded topics, even when the Library is filtered.
  function queueStats() {
    const rows = state.topics.filter(measured).map(topic => {
      const id = topic.meta.id;
      return { topic, missed: savedMissed(topic).length, score: state.progress.bestQuiz[id],
        visited: state.progress.visited.includes(id) };
    });
    const scores = rows.filter(r => typeof r.score === 'number');
    return { rows, visited: rows.filter(r => r.visited).length,
      avg: scores.length ? Math.round(scores.reduce((sum, r) => sum + r.score, 0) / scores.length) : null,
      mastered: Object.entries(state.progress.levels).filter(([id])=>measured(topicById(id))).flatMap(([,rows])=>Object.values(rows)).filter(row=>row.completed.includes(10)).length,
      pending: rows.reduce((sum, r) => sum + r.missed, 0) };
  }

  function weakRows(rows) {
    return rows.filter(r => r.missed || !r.visited || typeof r.score !== 'number' || r.score < 80)
      .sort((a, b) => (a.score ?? -1) - (b.score ?? -1) || b.missed - a.missed || a.topic.meta.title.localeCompare(b.topic.meta.title));
  }

  function switchPanel(view, focus = true) {
    if(view==='review'&&!reviewAllowed())return;
    panelView = view;
    openBook = null; bookFilter = '';
    if (view === 'menu' || view === 'library') {
      const subject = topicById(state.currentId)?.meta.subject;
      if (groupedTopics().some(([name]) => name === subject)) activeBook = subject;
    }
    renderSidebar();
    $('sidebar').scrollTop = 0;
    if (focus) (view === 'menu' || view === 'library' ? $('shelf-stage') || $('menu-review') || $('menu-bookmarks') : $('back-menu'))?.focus({preventScroll:true});
  }

  function renderMenu(nav) {
    const readingOnly=!reviewAllowed();
    const records=readingOnly?[]:reviewItems(true);
    const due=records.filter(r=>r.due).length;
    const misses=records.filter(r=>r.missed).length;
    const pending=records.filter(r=>r.pending).length;
    nav.insertAdjacentHTML('beforeend', `<div class="menu-features"><p class="eyebrow menu-section-label">STUDY TOOLS</p>
      ${readingOnly?'':`<button type="button" class="feature-row" id="menu-review"><span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 3 6m-3-6V6m0 6h6m2-4v5l3 2"/></svg></span><span class="feature-copy"><strong>Review Plan</strong><small>${misses} missed · ${pending} pending mastery</small></span>${due ? `<span class="queue-badge">${due} due today</span>` : ''}<span class="feature-chevron" aria-hidden="true">›</span></button>`}
      <button type="button" class="feature-row" id="menu-bookmarks"><span class="feature-icon" aria-hidden="true">${bookmarkIcon}</span><span class="feature-copy"><strong>Bookmarks</strong><small>Saved topics, questions &amp; formulas</small></span><span id="bookmark-count" class="queue-badge${bookmarkCount() ? '' : ' hidden'}">${bookmarkCount()}</span><span class="feature-chevron" aria-hidden="true">›</span></button>
      </div>`);
  }

  function renderQueue(nav) {
    const stats = queueStats();
    const missed = stats.rows.filter(r => r.missed).sort((a,b) => b.missed-a.missed || (a.score??-1)-(b.score??-1));
    const weak = weakRows(stats.rows);
    const row = (r, isMissed) => `<button type="button" class="queue-topic" ${isMissed ? 'data-queue-practice' : 'data-topic'}="${esc(r.topic.meta.id)}"><span><strong>${esc(r.topic.meta.title)}</strong><small>${isMissed ? `${r.missed} missed · Retake` : !r.visited ? 'Not visited · Open topic' : r.missed ? `${r.missed} missed · Open topic` : typeof r.score !== 'number' ? 'No quiz score · Open topic' : 'Open topic'}</small></span>${typeof r.score === 'number' ? `<span class="nav-score">${r.score}%</span>` : ''}</button>`;
    nav.innerHTML = `<button type="button" id="back-menu" class="back-shelf">← Back to Menu</button><p class="menu-intro">Saved on this browser. Academics and English across study levels.</p>${recommend()}
      ${measured(topicById(state.progress.lastTopic)) ? `<section class="queue-section"><h3>Continue reading</h3><button type="button" class="queue-topic" data-topic="${esc(state.progress.lastTopic)}"><span>${esc(topicById(state.progress.lastTopic).meta.title)}</span><span aria-hidden="true">→</span></button></section>` : ''}<section class="queue-section"><h3>Local study stats</h3><div class="queue-stats"><div><strong>${stats.visited}/${stats.rows.length}</strong><small>Visited</small></div><div><strong>${stats.avg === null ? '—' : stats.avg+'%'}</strong><small>Best avg.</small></div><div><strong>${stats.mastered}</strong><small>Level 10 tracks</small></div></div><p class="queue-note">Best average is the legacy quiz average. Level 10 tracks count complete progression tracks, not whole-syllabus credentials.</p></section>
      <section class="queue-section cram-launch"><p class="eyebrow">SHORT ON TIME?</p><h3>5-Minute Cram</h3><p>Up to 5 questions from weak topics, with formulas and common mistakes. No timer or score penalty.</p><button type="button" class="primary-btn" id="start-cram" ${stats.rows.length ? '' : 'disabled'}>Start rapid drill →</button></section>
      ${masteryPanel()}${paretoHtml()}<section class="queue-section"><h3>Missed questions <span class="queue-badge">${stats.pending}</span></h3>${missed.length ? missed.map(r=>row(r,true)).join('') : '<p class="queue-note">No saved mistakes yet. Try a topic quiz to build your review queue.</p><button type="button" class="queue-library" id="queue-library">Browse Library →</button>'}</section>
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
    state.progress.activity.cramSessions++;saveProgress();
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
          if(item){recordAssessment(topic,item,ok);diagnosisUI(card.querySelector('.explanation'),topic,item,!ok);}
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
    if (!state.currentId && loaded && !['trust','portfolio'].includes(baseView) && !activePack && !Bookshelf.isOpen())renderLanding();
    openDrawer(); switchPanel('review');
  }

  function renderSidebar() {
    clearTimeout(shelfScrollTimer);
    const nav = $('topic-nav');
    syncView();
    if (mobile.matches && $('sidebar').inert) return;
    $('sidebar').dataset.view = panelView;
    const academic = hasAcademicContext();
    const neutral = ['landing','trust','portfolio'].includes(baseView);
    const panelTitle = panelView === 'review' ? 'Review Plan' : panelView === 'bookmarks' ? 'Bookmarks' : neutral ? 'Study space' : PILLAR_INFO[activePillar].title;
    $('panel-title').textContent = panelTitle;
    $('panel-eyebrow').textContent = panelView === 'review' ? 'LOCAL PRACTICE' : panelView === 'bookmarks' ? 'SAVED FOR LATER' : academic ? 'YOUR LIBRARY' : neutral ? 'KitePorch' : 'YOUR WORKSPACE';
    // The category landing already owns book discovery. Keep its sidebar for
    // study tools; the opened bookshelf and lesson reader keep their navigation.
    const selecting = workspacePillar() && !activePack && !Bookshelf.isOpen() && !$('sidebar').classList.contains('bs-drawer');
    const count = $('library-count');
    count.classList.toggle('hidden', selecting || !academic || !['menu','library'].includes(panelView));
    if (!academic) count.textContent = '';
    if (panelView === 'review') { renderQueue(nav); return; }
    if (panelView === 'bookmarks') { renderBookmarks(nav); return; }
    if (neutral) {
      nav.innerHTML = '<p class="workspace-hint">Choose a pillar to open its workspace.</p>';
      renderMenu(nav); return;
    }
    if (baseView === 'topic' && state.currentId) {
      const current = topicById(state.currentId);
      if (current) {
        const topics = state.topics.filter(t => pillarOf(t) === activePillar && t.meta.subject === current.meta.subject)
          .sort((a,b) => (a.order || 0) - (b.order || 0) || a.meta.title.localeCompare(b.meta.title));
        nav.innerHTML = `<button type="button" class="back-shelf" data-lesson-shelf>← Back to Bookshelf</button>
          <h3 class="book-list-title">${esc(displaySubject(current.meta.subject))}</h3><div id="book-topic-list"></div>`;
        renderBookRows(topics);
        renderMenu(nav);
        return;
      }
    }
    if (selecting) {
      nav.replaceChildren();
      renderMenu(nav); return;
    }
    if (!academic) {
      const info=PILLAR_INFO[activePillar];
      nav.innerHTML=`<button type="button" class="back-shelf" data-home>← Back to home</button><p class="workspace-hint">${esc(info.focus)} · Reading library</p><section class="workspace-sidebar-plan" aria-label="Published lessons">${readingLibrary(activePillar,true)}</section>`;
      renderMenu(nav);return;
    }
    const groups = groupedTopics();
    const back = ''; // The shelf is the default menu; only topic lists need Back to shelf.
    const total = groups.reduce((sum, [,topics]) => sum + topics.length, 0);
    const pillarTotal = state.topics.filter(t => pillarOf(t) === activePillar).length;
    $('library-count').textContent = loaded ? `${total} of ${pillarTotal} topics · ${studyLevels[context]}` : 'Loading your library…';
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
    if (Bookshelf.sidebar(nav,groups)) return;
    if ($('sidebar').classList.contains('bs-drawer')) { Bookshelf.schoolSidebar(nav); return; }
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
      return `<button type="button" class="book-cover cover-${coverStyle(subject)} ${pos}" data-book-index="${i}" ${selected ? 'aria-current="true"' : ''} ${!flat && (pos === 'offstage' || (mobile.matches && !selected)) ? 'tabindex="-1" aria-hidden="true"' : ''}><span class="cover-series">KitePorch / STUDY LIBRARY</span><span class="cover-rule"></span><span class="cover-title">${esc(displaySubject(subject))}</span><span class="cover-count">${topics.length} ${topics.length === 1 ? 'topic' : 'topics'}</span><span class="cover-progress"><span class="cover-track"><span style="width:${visited/topics.length*100}%"></span></span><span>${visited}/${topics.length} visited</span></span><span class="sr-only"> Open topics</span></button>`;
    }).join('')}</div><div class="shelf-controls"><button type="button" id="book-prev" aria-label="Previous book" ${groups.length<2?'disabled':''}>←</button><span id="shelf-position" class="sr-only" aria-live="polite">${index+1} / ${groups.length}</span>${groups.length>4?'<select id="choose-book" aria-label="Choose a book">'+groups.map(([subject],i)=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+esc(displaySubject(subject))+'</option>').join('')+'</select>':''}<div class="shelf-dots ${groups.length>4?'hidden':''}" aria-label="Choose a book">${groups.map(([subject],i)=>`<button type="button" data-book-dot="${i}" aria-label="Select ${esc(displaySubject(subject))}" aria-pressed="${i===index}"><span></span></button>`).join('')}</div><button type="button" id="book-next" aria-label="Next book" ${groups.length<2?'disabled':''}>→</button></div><button type="button" id="open-book" class="primary-btn">Open ${esc(displaySubject(activeBook))}</button><p class="shelf-hint">Swipe or use the arrows to browse.</p>`;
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
      const score = measured(t) && own(state.progress.bestQuiz,id) ? `<span class="nav-score" aria-label="Best quiz score ${state.progress.bestQuiz[id]} percent">${state.progress.bestQuiz[id]}%</span>` : '';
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
        const selected = i === index;
        const position = selected ? 'front' : groups.length > 2 && i === (index - 1 + groups.length) % groups.length ? 'left' : i === (index + 1) % groups.length ? 'right' : 'offstage';
        cover.classList.remove('front', 'left', 'right', 'offstage');
        cover.classList.add(position);
        const hidden = !flat && (position === 'offstage' || (mobile.matches && !selected));
        cover.tabIndex = hidden ? -1 : 0;
        if (hidden) cover.setAttribute('aria-hidden', 'true'); else cover.removeAttribute('aria-hidden');
        if (selected) cover.setAttribute('aria-current', 'true'); else cover.removeAttribute('aria-current');
      });
      if($('choose-book'))$('choose-book').value=String(index);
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
      if (Bookshelf.isOpen() || !hasAcademicContext() || !topic || topic.meta.id === state.currentId || (id === 'mobile-resume' && !state.currentId)) {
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
    if(navigator.onLine!==false)$('network-status').textContent='Online';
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
    const previews = {
      academics:'Math, science and entrance exam practice',
      skills:'English, computing and practical skills',
      business:'Test ideas, set prices and plan operations'
    };
    return `<nav class="pillar-access" aria-label="Learning pillars">${pillars.map(id => {
      const info = PILLAR_INFO[id];
      return `<button type="button" class="pillar-button" data-pillar="${id}"
        ${!workspacePillar() && id==='academics'?'id="start-first"':''}
        ${workspacePillar()===id?'aria-current="page"':''}>
        <span class="pillar-icon" aria-hidden="true">${info.icon}</span>
        <span><strong>${esc(info.title)}</strong><span class="pillar-preview">${previews[id]}</span></span>
        <svg class="pillar-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>
      </button>`;
    }).join('')}</nav>`;
  }

  function renderLanding(scroll = true) {
    restoreConnectionLine();
    ++bookletRequest; bookletAbort?.abort();
    state.currentId = null;
    readerMode='full';quickReview=false;$('reader').dataset.readerMode='full';$('reader').classList.remove('quick-review');
    const info = workspacePillar() ? PILLAR_INFO[workspacePillar()] : null;
    $('study-layout').dataset.page = info ? 'pillar' : 'home';
    document.title = info ? `${info.title} — KitePorch` : 'KitePorch — Academics · Skills · Business';
    if (!info) {
      // Keep the live landing DOM when asynchronous topic loading completes.
      // This preserves keyboard focus and avoids replaying the entrance animation.
      if (!$('reader').querySelector('.minimal-landing .pillar-button:not(:disabled)')) {
        $('reader').innerHTML = `<div class="empty-state welcome-hub pillar-hub minimal-landing"><p class="imprint-label">Study Hub</p>
          <h1>What will you <em>study?</em></h1>
          <p class="pillar-prompt">Choose a subject or find a lesson by name.</p>
          <div id="home-actions" hidden></div>
          <button type="button" class="primary-btn landing-search" data-find-lesson>Find a lesson <span aria-hidden="true">→</span></button>
          ${pillarButtons()}
          <a class="back-to-site" href="../">← KitePorch home</a></div>`;
      }
    } else {
      const workspace = workspacePillar() === 'academics'
        ? `<section class="academic-workspace" aria-label="Bookshelf">
            <div class="level-heading">
              <span id="home-level-label">Study level</span>
              <output id="level-summary" for="home-context" aria-live="polite">${levelSummary()}</output>
            </div>
            <button type="button" id="home-context" class="study-level-trigger" aria-haspopup="dialog"
              aria-controls="study-level-modal" aria-labelledby="home-level-label home-level-name" aria-describedby="level-summary">
              <span id="home-level-name">${esc(studyLevels[context])}</span>
            </button>
            <button type="button" id="home-shelf" class="primary-btn" aria-controls="reader sidebar">
              Open Bookshelf <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
            </button>
          </section>`
        : `<section class="pillar-workspace"><p class="eyebrow">READING LIBRARY</p><p class="muted">${workspacePillar()==='skills'?'Read practical guides. English also offers quizzes and review.':'Read practical guides without grades or scores.'}</p>${readingLibrary(workspacePillar())}</section>`;
      $('reader').innerHTML = `<div class="empty-state welcome-hub pillar-hub pillar-workspace-page">
        <div class="workspace-title">
          <h1>Study <em>Hub</em><span class="sr-only"> — ${esc(info.title)}</span></h1>
          <svg class="book-stack" viewBox="0 0 82 60" aria-hidden="true">
            <circle cx="53" cy="25" r="23" fill="var(--peach)"/>
            <g transform="rotate(-5 41 33)">
              <path fill="#1b513f" d="M70 41H17a7 7 0 0 0 0 14h53Z"/>
              <path fill="#fffbec" d="M70 44H23a4 4 0 0 0 0 8h47Z"/>
              <path fill="#c88b38" d="M18 28h46a6.5 6.5 0 0 1 0 13H18Z"/>
              <path fill="#fffbec" d="M18 31h41a3.5 3.5 0 0 1 0 7H18Z"/>
              <g transform="rotate(-5 38 28)">
                <path fill="#b73b1b" d="M60 15H20a6.5 6.5 0 0 0 0 13h40Z"/>
                <path fill="#fffbec" d="M60 18H25a3.5 3.5 0 0 0 0 7h35Z"/>
              </g>
              <path fill="#b73b1b" d="M48 45h7v14l-3.5-3-3.5 3Z"/>
            </g>
          </svg>
        </div>
        ${pillarButtons()}
        ${workspace}
        <button type="button" class="pillar-back" data-home>← Back to home</button>
      </div>`;
    }
    renderHomeActions();
    storage.set('p001_visited', 'true');
    renderSidebar(); renderResume(); if(scroll) resetScroll();
  }

  function renderHome(scroll = true) {
    cancelNavigation();
    baseView = 'landing';activePack=null;
    panelView = 'menu'; openBook = null; activeBook = null; bookFilter = '';
    renderLanding(scroll);
  }

  function openPillar(id, {updateHash=true, focus=true} = {}) {
    cancelNavigation();
    if (!validPillar(id)) return false;
    if($('assessment-modal').open)closeAssessment();
    if (mobile.matches && $('sidebar').classList.contains('is-open')) closeDrawer(false);
    activatePillar(id); baseView = id;activePack=null;
    if (updateHash) {const url=new URL(location.href); url.hash=`pillar=${encodeURIComponent(id)}`; if(url.href!==location.href) history.pushState(null,'',url);}
    resetMenu(); renderLanding();
    if (focus) $('reader').focus({preventScroll:true});
    return true;
  }

  // Bookshelf metadata is display-only. Only a verified topic may open the reader.
  const Bookshelf = (() => {
    // QCU program list: https://qcu.edu.ph/about/history/
    // Each group is a study year in the linked edition. Unsequenced CHED
    // subjects have no QCU year or admission status attached to them.
    const programs = [
      {code: 'BSIT', name: 'Information Technology', edition: 2021,
        source: 'https://qcu.edu.ph/wp-content/uploads/2022/07/BSIT-2021-Applicable-for-BSIT-incoming-1st-yr-students-for-2021-2022-_-AY-2022-2023.pdf', courses: [
          [
            'Fundamentals of Programming', 'Gender and Society', 'Introduction to Computing',
            'Mathematics in the Modern World', 'National Service Training Program 1', 'People and the Earth’s Ecosystems',
            'Physical Fitness and Wellness', 'Web Systems and Technologies 1 (Electives)', 'Intermediate Programming',
            'National Service Training Program 2', 'Networking 1', 'Philippine Popular Culture',
            'Platform Technologies (Electives)', 'Purposive Communication', 'Rhythmic Activities',
            'Science, Technology and Society',
          ],
          [
            'Art Appreciation', 'Data Structures and Algorithms', 'Individual and Dual Sports',
            'Information Management', 'Networking 2', 'Object-Oriented Programming',
            'Systems Analysis and Design', 'Advanced Database Systems', 'Integrative Programming and Technologies 1',
            'Introduction to Human Computer Interaction', 'Readings in Philippine History', 'Software Engineering',
            'Team Sports', 'Understanding the Self',
          ],
          [
            'Architecture and Organization', 'Discrete Mathematics', 'Integrative Programming and Technologies 2 (Electives)',
            'Social Professional Issues 1', 'Systems Integration and Architecture 1', 'The Contemporary World',
            'The Life and Works of Rizal', 'Algorithms and Complexity', 'Application Development and Emerging Technologies',
            'Ethics', 'Fundamental of Information Assurance and Security 1', 'Quantitative Methods',
            'Systems Integration and Architecture 2 (Electives)',
          ],
          [
            'Automata Theory and Formal Language', 'Capstone Project and Research 1', 'Information Assurance and Security 2',
            'Practicum 1', 'Capstone Project and Research 2', 'Practicum 2',
            'Systems Administration and Maintenance',
          ],
        ]},
      {code: 'BSIE', name: 'Industrial Engineering', edition: 2021,
        source: 'https://qcu.edu.ph/wp-content/uploads/2022/07/BSIE-2021-Applicable-for-BSIE-incoming-1st-year-students-for-AY-2021-2022-_-AY-2022-2023.pdf', courses: [
          [
            'Calculus 1', 'Chemistry for Engineers', 'Gender and Society',
            'Mathematics in the Modern World', 'National Service Training Program 1', 'Physical Fitness and Wellness',
            'Principles of Industrial Engineering', 'Purposive Communication', 'Statistical Analysis for Industrial Engineering 1',
            'Calculus 2', 'Industrial Organization and Management', 'National Service Training Program 2',
            'People and the Earth’s Ecosystems', 'Physics for Engineers', 'Rhythmic Activities',
            'Science, Technology and Society', 'Statistical Analysis for Industrial Engineering 2', 'Understanding the Self',
          ],
          [
            'Computer-Aided Drafting', 'Differential Equations', 'Engineering Mechanics',
            'Financial Accounting', 'Individual and Dual Sports', 'Industrial Materials and Processes',
            'Philippine Popular Culture', 'Readings in Philippine History', 'Advanced Mathematics for Industrial Engineering',
            'Computer Fundamentals and Programming', 'Managerial Accounting', 'Principles of Economics',
            'Team Sports', 'Technopreneurship 101', 'The Contemporary World',
            'Work Study and Measurement',
          ],
          [
            'Art Appreciation', 'Elementary Electrical Engineering', 'Environmental Science',
            'Ergonomics 1', 'Ethics', 'IE Industry Immersion 1 (120 Hours)',
            'Operations Research 1', 'The Life and Works of Rizal', 'Basic Occupational Safety and Health',
            'Engineering Economics', 'Ergonomics 2', 'IE Elective 1',
            'IE Industry Immersion 2 (120 Hours)', 'Operations Research 2', 'Quality Management Systems',
            'Thermodynamics',
          ],
          [
            'IE Capstone Project', 'IE Elective 2', 'Operations Management',
            'Systems Engineering', 'IE Elective 3', 'Information System',
            'Integrative Engineering', 'Project Feasibility', 'Supply Chain Management',
          ],
        ]},
      {code: 'BSECE', name: 'Electronics Engineering', edition: 2021,
        source: 'https://qcu.edu.ph/wp-content/uploads/2022/07/BSECE-2021-Applicable-for-BSECE-incoming-1st-year-students-for-AY-2021-2022-_-AY-2022-2023.pdf', courses: [
          [
            'Calculus 1', 'Chemistry for Engineers', 'Engineering Data Analysis',
            'Gender and Society', 'Mathematics in the Modern World', 'National Service Training Program 1',
            'Physical Fitness and Wellness', 'Principles of Electronics Engineering', 'Understanding the Self',
            'Calculus 2', 'Computer Programming', 'Engineering Management',
            'National Service Training Program 2', 'People and the Earth’s Ecosystems', 'Physics for Engineers',
            'Purposive Communication', 'Rhythmic Activities', 'Science, Technology and Society',
          ],
          [
            'Art Appreciation', 'Computer-Aided Drafting', 'Differential Equations',
            'Environmental Science and Engineering', 'Individual and Dual Sports', 'Philippine Popular Culture',
            'Physics 2', 'Readings in Philippine History', 'The Life and Works of Rizal',
            'Advanced Engineering Mathematics for ECE', 'Circuits 1', 'Electromagnetics',
            'Electronics 1: Electronic Devices and Circuits', 'Ethics', 'Material Science and Engineering',
            'Team Sports', 'The Contemporary World',
          ],
          [
            'Circuits 2', 'Logic Circuits and Switching Theory', 'Electronics 2: Electronic Circuit Analysis and Design',
            'Engineering Economics', 'Methods of Research', 'On-the-Job Training / Practicum 1 (80 Hours)',
            'Technopreneurship 101', 'Communication 1: Principles of Communication System', 'Microprocessor and Microcontroller Systems and Design',
            'Electronics 3: Electronic Systems and Design', 'Feedback and Control Systems', 'Integrative Engineering 1: General Engineering and Applied Science',
            'On-the-Job Training / Practicum 2 (160 Hours)',
          ],
          [
            'Communication 2: Modulation and Coding Techniques', 'Design 1/Capstone Project', 'ECE Elective 1',
            'ECE Laws, Contracts, Ethics, Standards and Safety', 'Integrative Engineering 2: Electronics Systems and Technology', 'Seminars/Colloquium',
            'Communication 3: Data Communication', 'Transmission Media, Antenna System and Design', 'Design 2/Capstone Project',
            'ECE Elective 2', 'Signals, Spectra, Signal Processing',
          ],
        ]},
      {code: 'BSIS', name: 'Information Systems', edition: 2023,
        source: 'https://qcu.edu.ph/wp-content/uploads/2024/05/BSIS-curriculum_Signed-CHED-NCR_June-2023.pdf', courses: [
          [
            'Mathematics in the Modern World', 'Gender and Society', 'People and the Earth’s Ecosystems',
            'The Life and Works of Rizal', 'Introduction to Computing', 'Fundamentals of Programming',
            'Physical Fitness and Wellness', 'National Service Training Program 1', 'Purposive Communication',
            'Philippine Popular Culture', 'Web Systems and Technologies', 'Intermediate Programming',
            'Fundamentals of Information Systems', 'Organization and Management Concepts', 'Rhythmic Activities',
            'National Service Training Program 2',
          ],
          [
            'Art Appreciation', 'Data Structures and Algorithms', 'Information Management',
            'Discrete Mathematics', 'Professional Issues in IS', 'Financial Management',
            'Enterprise Systems', 'Individual and Dual Sports', 'Understanding the Self',
            'Science, Technology and Society', 'Readings in Philippine History', 'Business Process Management',
            'Human Computer Interaction', 'IT Infrastructure and Network Technologies', 'Object-Oriented Programming',
            'Team Sports',
          ],
          [
            'The Contemporary World', 'Algorithms and Complexity', 'Evaluation of Business Performance',
            'IT Audit and Controls', 'Systems Analysis and Design', 'Enterprise Architecture',
            'Ethics', 'Quantitative Methods', 'Automata Theory and Formal Languages',
            'IS Project Management 1', 'IS Innovations and New Technologies', 'Application Development and Emerging Technologies',
          ],
          [
            'Capstone Project 1', 'Practicum for Information Systems 1', 'IS Strategy Management and Acquisition',
            'Capstone Project 2', 'Practicum for Information Systems 2', 'Systems Administration and Maintenance',
          ],
        ]},
      {code: 'BSCS', name: 'Computer Science', edition: 2023,
        source: 'https://qcu.edu.ph/wp-content/uploads/2024/05/BSCS-curriculum_Signed-CHED-NCR_June-2023.pdf', courses: [
          [
            'Mathematics in the Modern World', 'Gender and Society', 'People and the Earth’s Ecosystems',
            'College Algebra', 'Introduction to Computing', 'Fundamentals of Programming',
            'Physical Fitness and Wellness', 'National Service Training Program 1', 'Science, Technology and Society',
            'Purposive Communication', 'Philippine Popular Culture', 'Readings in Philippine History',
            'Intermediate Programming', 'Discrete Structure 1', 'Rhythmic Activities',
            'National Service Training Program 2',
          ],
          [
            'The Life and Works of Rizal', 'Art Appreciation', 'Discrete Structure 2',
            'Data Structures and Algorithms', 'Information Management', 'Object-Oriented Programming',
            'Networks and Communications', 'Individual and Dual Sports', 'Ethics',
            'Architecture and Organization', 'Understanding the Self', 'Advanced Database Systems',
            'Programming Languages', 'Operating Systems', 'Information Assurance and Security',
            'Human Computer Interaction', 'Team Sports',
          ],
          [
            'The Contemporary World', 'Business Process Management', 'Algorithms and Complexity',
            'Application Development and Emerging Technologies', 'Integrative Programming and Technologies', 'Software Engineering 1',
            'System Fundamentals', 'Automata Theory and Formal Languages', 'Advanced Statistics with Computer Applications',
            'Systems Integration and Architecture', 'Software Engineering 2', 'Evaluation of Business Performance',
            'Graphics and Visual Computing',
          ],
          [
            'Social Issues and Professional Practice 1', 'Thesis Writing 1', 'Practicum',
            'Thesis Writing 2', 'Systems Administration and Maintenance', 'Intelligent Systems',
          ],
        ]},
      {code: 'BSCpE', name: 'Computer Engineering', edition: 0,
        source: 'https://legacy.ched.gov.ph/wp-content/uploads/2018/04/CMO-87-s.-2017-BS-Computer-Engineering.pdf', courses: [
          [
            'Embedded Systems', 'Logic Circuits and Design', 'Microprocessors',
            'Computer Architecture and Organization', 'Programming Logic and Design', 'Computer Networks and Security',
            'Computer Engineering as a Discipline', 'Fundamentals of Electrical Circuits', 'Fundamentals of Electronic Circuits',
            'Discrete Mathematics', 'Numerical Methods', 'Fundamentals of Mixed Signals and Sensors',
            'Computer Engineering Drafting and Design', 'Data Structures and Algorithms', 'Object Oriented Programming',
            'Software Design', 'Methods of Research', 'Operating Systems',
            'Data and Digital Communications', 'Digital Signal Processing', 'Feedback and Control Systems',
            'Introduction to HDL', 'Seminars and Fieldtrips', 'Basic Occupational Health and Safety',
            'CpE Laws and Professional Practice', 'Emerging Technologies in CpE', 'CpE Practice and Design 1',
            'CpE Practice and Design 2',
          ],
        ]},
      {code: 'BSEE', name: 'Electrical Engineering', edition: 0,
        source: 'https://legacy.ched.gov.ph/wp-content/uploads/2018/04/CMO-88-s.-2017-BS-Electrical-Engineering.pdf', courses: [
          [
            'Electrical Circuits 1', 'Power Systems Analysis', 'Electrical Machines 1',
            'Electrical Apparatus and Devices', 'Instrumentation and Control', 'Electrical Systems and Illumination Engineering Design',
            'Electrical Circuits 2', 'Electronic Circuits: Devices and Analysis', 'Fundamentals of Power Plant Engineering Design',
            'Electrical Machines 2', 'Industrial Electronics', 'Fundamentals of Electronic Communications',
            'Engineering Mathematics for EE', 'Electrical Standards and Practices', 'Research Methods',
            'Research Project or Capstone Design Project', 'Seminars and Colloquia', 'On-the-job Training',
          ],
        ]},
      {code: 'BSA', name: 'Accountancy', edition: 2025,
        source: 'https://qcu.edu.ph/wp-content/uploads/2025/10/2025-2026.BSA_.CurriculumP1.pdf', courses: [
          [
            'National Service Training Program 1', 'Physical Activities Toward Health and Fitness 1', 'Understanding the Self',
            'Gender and Society', 'People and the Earth’s Ecosystems', 'Mathematics in the Modern World',
            'Financial Accounting and Reporting 1', 'IT Application Tools in Business', 'Human Behavior in Organizations',
            'National Service Training Program 2', 'Physical Activities Toward Health and Fitness 2', 'Readings in Philippine History',
            'Science, Technology and Society', 'Purposive Communication', 'Philippine Popular Culture',
            'Financial Accounting and Reporting 2', 'Management Science', 'Conceptual Framework and Accounting Standards',
          ],
          [
            'Physical Activities Toward Health and Fitness 3', 'Ethics', 'The Contemporary World',
            'Operations Management and TQM', 'Intermediate Accounting 1', 'Financial Management',
            'Cost Accounting and Control', 'Law on Obligations and Contracts', 'Accounting Information System',
            'Physical Activities Toward Health and Fitness 4', 'Art Appreciation', 'Rizal’s Life and Works',
            'Intermediate Accounting 2', 'Income Taxation', 'Strategic Cost Management',
            'Statistical Analysis with Software Application', 'Auditing and Assurance Principles',
          ],
          [
            'Economic Development', 'Business Laws and Regulations', 'Business Taxation',
            'Intermediate Accounting 3', 'Governance, Business Ethics, Risk Management and Internal Control', 'Strategic Business Analysis',
            'Accounting Research Methods', 'Financial Markets', 'Regulatory Framework and Legal Issues in Business',
            'Accountancy Research', 'Accounting for Special Transactions', 'Auditing and Assurance: Concepts and Applications 1',
            'Accounting for Government and Non-Profit Organizations', 'Accounting for Business Combinations', 'Auditing in a CIS Environment',
            'Valuation Concepts and Methods', 'Strategic Management', 'International Business and Trade',
            'Principles and Methods in Teaching Accounting',
          ],
          [
            'Managerial Economics', 'Accounting Internship', 'Operations Auditing',
            'Auditing and Assurance: Concepts and Applications 2', 'Auditing and Assurance: Specialized Industries', 'Integrative Review: Financial Accounting and Reporting',
            'Integrative Review: Advanced Financial Accounting and Reporting', 'Integrative Review: Auditing', 'Integrative Review: Management Services',
            'Integrative Review: Taxation', 'Integrative Review: Regulatory Framework for Business Transactions', 'Integrative Review: Information Systems and Control',
          ],
        ]},
      {code: 'BSMA', name: 'Management Accounting', edition: 2022,
        source: 'https://qcu.edu.ph/wp-content/uploads/2022/07/BSMA-2022-Applicable-for-BSMA-incoming-1st-year-students-for-AY-2022-2023.pdf', courses: [
          [
            'Art Appreciation', 'Financial Accounting and Reporting', 'Gender and Society',
            'National Service Training Program 1', 'Philippine Popular Culture', 'Physical Fitness and Wellness',
            'The Contemporary World', 'Understanding the Self', 'Conceptual Framework and Accounting Standard',
            'IT Application Tools in Business', 'Mathematics in the Modern World', 'National Service Training Program 2',
            'Purposive Communication', 'Readings in Philippine History', 'Rhythmic Activities',
            'Rizal’s Life and Works',
          ],
          [
            'Cost Accounting and Control', 'Ethics', 'Financial Management',
            'Human Behavior in Organization', 'Individual and Dual Sports', 'Intermediate Accounting 1',
            'Law on Obligation and Contract', 'Managerial Economics', 'Science, Technology and Society',
            'Accounting Information System', 'Income Taxation', 'Intermediate Accounting 2',
            'Management Science', 'Operations Management and TQM', 'People and the Earth’s Ecosystems',
            'Statistical Analysis with Software Application', 'Strategic Cost Management', 'Team Sports',
          ],
          [
            'Business Law and Regulations', 'Business Taxation', 'Economic Development',
            'Human Resource Management (Elective 1)', 'Intermediate Accounting 3', 'International Business Trade',
            'Strategic Management', 'Valuation Concepts and Methods', 'Accounting for Business Combinations',
            'Accounting for Government and Non-Profit Organizations', 'Accounting Research Methods', 'Governance, Business Ethics, Risk Management and Internal Control',
            'Project Management', 'Regulatory Framework and Legal Issues in Business', 'Strategic Business Analysis',
          ],
          [
            'Financial Markets', 'Management Accounting Research', 'Performance Management Systems',
            'Strategic Tax Management', 'Sustainability and Strategic Audit', 'Management Accounting Internship',
            'Updates in Managerial Accounting (Elective 2)',
          ],
        ]},
      {code: 'BSEntrep', name: 'Entrepreneurship', edition: 2021,
        source: 'https://qcu.edu.ph/wp-content/uploads/2025/10/Curriculum-BS-ENTREP.pdf', courses: [
          [
            'National Service Training Program 1', 'Physical Activities Toward Health and Fitness 1', 'Understanding the Self',
            'Gender and Society', 'People and the Earth’s Ecosystems', 'Mathematics in the Modern World',
            'Entrepreneurial Marketing Strategies', 'Entrepreneurial Behavior', 'Microeconomics',
            'National Service Training Program 2', 'Physical Activities Toward Health and Fitness 2', 'Readings in Philippine History',
            'Science, Technology and Society', 'Purposive Communication', 'Philippine Popular Culture',
            'Financial Accounting and Reporting 1', 'Innovation Management', 'Programs and Policies on Enterprise Development',
          ],
          [
            'Physical Activities Toward Health and Fitness 3', 'Ethics', 'The Contemporary World',
            'Financial Management', 'Business Law and Taxation for MSMEs', 'Market Research and Consumer Behavior',
            'Opportunity Seeking', 'E-Commerce', 'Managing of a Service Enterprise',
            'Physical Activities Toward Health and Fitness 4', 'Art Appreciation', 'Rizal’s Life and Works',
            'Events Management', 'Human Resource Management', 'Business Plan Preparation',
            'Social Enterprise', 'Pricing and Costing', 'Operations Management (TQM)',
          ],
          [
            'Strategic Management', 'Supply Chain Management', 'International Business and Trade',
            'Managing a Manufacturing Enterprise', 'Business Plan Implementation 1: Product Development and Market Analysis', 'Business Plan Implementation 2',
            'Wholesale and Retail Sales Management', 'Franchising', 'Micro-financing',
          ],
        ]},
      {code: 'BECEd', name: 'Early Childhood Education', edition: 2022,
        source: 'https://qcu.edu.ph/wp-content/uploads/2022/07/BECEd-2022-Applicable-for-BECEd-incoming-1st-year-students-for-AY-2022-2023.pdf', courses: [
          [
            'Child Development', 'Health, Nutrition and Safety', 'National Service Training Program 1',
            'Physical Fitness and Wellness', 'Purposive Communication', 'Science, Technology and Society',
            'The Child and Adolescent Learner and Learning Principles', 'The Teaching Profession', 'Understanding the Self',
            'Foundation of Early Childhood Education', 'Foundation of Special and Inclusive Education', 'Gender and Society',
            'Mathematics in the Modern World', 'National Service Training Program 2', 'Play and Developmentally Appropriate Practices in Early Childhood Education',
            'Readings in Philippine History', 'Rhythmic Activities', 'The Teacher and the Community, School Culture and Organizational Leadership',
          ],
          [
            'Art Appreciation', 'Assessment in Learning 1', 'Creative Arts, Music and Movement in Early Childhood Education',
            'Facilitating Learner-Centered Teaching', 'Individual and Dual Sports', 'Numeracy Development',
            'People and the Earth’s Ecosystems', 'Philippine Popular Culture', 'The Contemporary World',
            'Assessment in Learning 2', 'Children’s Literature', 'Ethics',
            'Inclusive Education in Early Childhood Settings', 'Integrative Teaching Strategies', 'Rizal, Life, Works and Writing',
            'Team Sports', 'Technology for Teaching and Learning 1', 'The Teacher and the School Curriculum',
          ],
          [
            'Assessment of Children’s Development and Learning', 'Building and Enhancing New Literacies Across the Curriculum', 'Content and Pedagogy in the Mother Tongue Based Multilingual Education',
            'Science in Early Childhood Education', 'Social Studies in Early Childhood Education', 'Technology for Teaching and Learning 2',
            'Early Childhood Education Curriculum Models', 'Early Learning Environment', 'Field Study 1',
            'Guiding Children’s Behavior and Moral Development', 'Infant and Toddler Programs', 'Literacy Development',
          ],
          [
            'Family, School and Community Partnership', 'Field Study 2', 'Management of Early Childhood Education Program',
            'Research in Early Childhood Education', 'Teaching Internship',
          ],
        ]},
      {code: 'BSNEd', name: 'Special Needs Education', edition: 0,
        source: 'https://legacy.ched.gov.ph/wp-content/uploads/2017/11/CMO-No.-77-s.-2017.pdf', courses: [
          [
            'Early Childhood Inclusive Education', 'Curriculum and Pedagogy in Inclusive Education', 'Development of Individualized Education Plans',
            'Gifted and Talented Learners', 'Educational Assessment of Students with Additional Needs', 'Behavior Management and Modification',
            'Transition Education', 'Learners with Developmental Disabilities', 'Learners with Sensory and Physical Disabilities',
            'Learners with Emotional, Behavioral, Language and Communication Disabilities', 'Adapted Physical Education and Recreation, Music and Health', 'Instructional Adaptations in Language and Literacy Instruction',
            'Instructional Adaptations in Mathematics and Science Instruction', 'Research in Special Needs and Inclusive Education', 'Teaching Multi-grade Classes',
          ],
        ]},
    ];

    // A title can introduce a related lesson without claiming course completion.
    const links = new Map([
      ['Fundamentals of Programming','programming'], ['Computer Programming','programming'],
      ['Computer Fundamentals and Programming','programming'], ['Programming Logic and Design','programming'],
      ['Calculus 1','calculus-1'], ['Calculus 2','calculus-2'],
      ['Operations Research 1','or-1'], ['Operations Research 2','or-2'],
      ['Computer-Aided Drafting','engineering-drawing'], ['Engineering Economics','engineering-economy'],
      ['Physics for Engineers','physics-engineers'], ['Chemistry for Engineers','chemistry-engineers'],
      ['Industrial Materials and Processes','industrial-materials'], ['Engineering Management','engineering-management'],
      ['Ergonomics 1','ergonomics'], ['Basic Occupational Safety and Health','safety-management'],
      ['Statistical Analysis for Industrial Engineering 1','ie-statistics'],
      ['Work Study and Measurement','methods-engineering'], ['Supply Chain Management','supply-chain'],
      ['Statistical Analysis with Software Application','stats-sampling-hypothesis'],
      ['College Algebra','math-systems-linear'], ['Operations Management','production-planning'],
      ['Operations Management and TQM','quality-control'], ['Operations Management (TQM)','quality-control'],
      ['Quality Management Systems','quality-control'], ['Engineering Data Analysis','stats-descriptive']
    ]);
    const highlights = {
      BSIT: ['Fundamentals of Programming', 'Introduction to Human Computer Interaction', 'Data Structures and Algorithms',
        'Object-Oriented Programming', 'Advanced Database Systems', 'Networking 1', 'Web Systems and Technologies 1 (Electives)'],
      BSIE: ['Operations Research 1','Operations Management','Ergonomics 1','Quality Management Systems',
        'Work Study and Measurement','Supply Chain Management','Industrial Materials and Processes'],
      BSECE: ['Computer Programming','Circuits 1','Electromagnetics','Electronics 1: Electronic Devices and Circuits',
        'Feedback and Control Systems','Signals, Spectra, Signal Processing'],
      BSIS: ['Fundamentals of Information Systems','Enterprise Systems','Systems Analysis and Design','IT Audit and Controls','Business Process Management'],
      BSCS: ['Data Structures and Algorithms','Discrete Structure 1','Operating Systems','Programming Languages','Intelligent Systems'],
      BSA: ['Financial Accounting and Reporting 1','Auditing and Assurance Principles','Income Taxation','Financial Management','Cost Accounting and Control'],
      BSMA: ['Cost Accounting and Control','Income Taxation','Performance Management Systems','Valuation Concepts and Methods'],
      BSEntrep: ['Entrepreneurial Marketing Strategies','Business Plan Preparation','Opportunity Seeking','E-Commerce','Pricing and Costing'],
      BECEd: ['Child Development','Numeracy Development','Children’s Literature','Literacy Development','Infant and Toddler Programs']
    };

    // Original cover illustrations. Keep lettering in HTML for zoom and reflow.
    const motifs = {
      clock: '<path d="M12 62h42M18 51h20M7 40h29M20 29h21M63 9h18M72 9v6M95 23l6-7m-3-3 7 6"/><circle cx="72" cy="44" r="29"/><circle cx="72" cy="44" r="24"/><path class="foil" d="M72 44V20a24 24 0 0 1 22 33z"/><path d="M72 24v20l11 5"/>',
      code: '<path d="M17 14h85v51H17zM17 25h85M24 20h2m4 0h2m4 0h2M34 36l-9 8 9 8m22-16 9 8-9 8M49 32l-8 24M7 69h105l-7 5H14z"/><path class="foil" d="M74 34h20M74 41h12m-12 7h18m-18 7h10"/>',
      screen: '<path d="M9 19l62-9v43l-62 9zM14 23l52-7v29l-52 8zM40 58v9l-17 4 30-4-8-1v-9M80 24l27-4v38l-27 4zM85 29l17-3v22l-17 3z"/><path class="foil" d="M39 32l22 9-9 3 9 12-7 4-8-13-6 7zM86 13l-3-7m9 9 6-8m-2 11 9-3"/>',
      tree: '<path d="M60 13L32 32l-16 26m16-26 14 26m14-45 28 19-13 26m13-26 17 26"/><g class="foil"><circle cx="60" cy="13" r="7"/><circle cx="32" cy="32" r="6"/><circle cx="88" cy="32" r="6"/><circle cx="16" cy="58" r="6"/><circle cx="46" cy="58" r="6"/><circle cx="75" cy="58" r="6"/><circle cx="105" cy="58" r="6"/></g>',
      database: '<ellipse cx="60" cy="24" rx="22" ry="9"/><path d="M38 24v35c0 12 44 12 44 0V24M38 36c0 12 44 12 44 0M38 48c0 12 44 12 44 0M38 43H19V29m63 14h19v13"/><path class="foil" d="M8 15h22v14H8zM90 56h22v14H90zM44 36h4m-4 12h4m-4 12h4"/>',
      graph: '<path d="M14 6v63h96M19 59L91 8M31 11l68 53M16 45h89M48 12v55" opacity=".65"/><path class="foil" d="M18 60l30-22 9 7H18zM23 68L106 9"/><circle cx="48" cy="38" r="4"/>',
      circuit: '<path d="M43 23h34v34H43zM50 30h20v20H50zM43 30H28L14 16M43 39H12m31 9H28L15 61m62-31h12l15-15M77 40h30m-30 9h13l14 14M52 23V10m8 13V6m8 17V10M52 57v13m8-13v17m8-17v13"/><path class="foil" d="M55 35h10v10H55z"/><g class="foil"><circle cx="12" cy="14" r="3"/><circle cx="107" cy="40" r="3"/><circle cx="14" cy="62" r="3"/><circle cx="106" cy="13" r="3"/></g>',
      waves: '<path d="M5 41h110M15 10v60M5 41C23-35 40 117 60 41S96 117 115 41"/><path class="foil" d="M5 41Q12 12 19 41T33 41T47 41T61 41T75 41T89 41T103 41T117 41"/>',
      crates: '<path d="M60 4L37 16v25l23 12 23-12V16zM37 16l23 12 23-12M60 28v25M37 31L12 44v22l22 12 22-12V51M12 44l22 12 17-8M34 56v22M83 31l25 13v22L86 78 64 66V51m44-7L86 56l-17-8m17 8v22"/><path class="foil" d="M48 10l23 12v10l5-3V19L54 7zM24 38l21 12v9l-6 3v-9L18 41z"/>',
      factory: '<path d="M9 68V33l24-16v16l24-16v16l24-16v51zM14 68h99M87 68l4-55h12l5 55M91 21h12M23 68V50h42v18M23 56h42M23 62h42"/><path class="foil" d="M16 37h11v7H16zm17 0h11v7H33zm17 0h11v7H50zm17 0h8v7h-8z"/>',
      person: '<circle cx="60" cy="42" r="34"/><path d="M27 10h66v64H27zM60 6v70M17 33h86M37 65l46-48" opacity=".55"/><circle class="foil" cx="60" cy="21" r="6"/><path class="foil" d="M29 27l23 3h16l23-3v4l-24 5-1 13 12 21h-6L60 53 48 70h-6l12-21-1-13-24-5z"/>',
      stats: '<path d="M8 66h106M12 13v53M22 66V55h12v11m3 0V40h12v26m3 0V22h12v44m3 0V33h12v33m3 0V50h12v16"/><path class="foil" d="M6 61C41 61 36 10 59 10s19 51 55 51"/>',
      money: '<path d="M12 66h96M18 62V44h12v18m8 0V35h12v27m8 0V26h12v36m8 0V16h12v46M13 34l29-13 13 2 35-17M79 5l11 1-5 10"/><circle class="foil" cx="90" cy="52" r="18"/><path d="M85 62V42h7a6 6 0 0 1 0 12h-7m-4-7h20m-20 4h20"/>',
      book: '<path d="M60 28Q37 12 10 20v42q29-5 50 9 21-14 50-9V20Q83 12 60 28v43M19 30q16-4 32 5m-32 4q16-4 32 5m-32 4q16-4 32 5m18-18q16-9 32-5m-32 14q16-9 32-5m-32 14q16-9 32-5"/><path class="foil" d="M77 19v34l7-7 7 3V16z"/>',
      atom: '<g transform="translate(60 40)"><ellipse rx="48" ry="14"/><ellipse rx="48" ry="14" transform="rotate(55)"/><ellipse rx="48" ry="14" transform="rotate(-55)"/><circle class="foil" r="5"/><circle cx="45" cy="5" r="3" class="foil"/></g>',
      orbit: '<path d="M8 60L110 17M15 28l92 38M26 10l71 63M17 28l11-17 40 25 14-25 27 6-12 56L8 60zM82 11l15 62M28 11L8 60l60-24 29 37"/><g class="foil"><circle cx="68" cy="36" r="5"/><circle cx="82" cy="11" r="3"/><circle cx="8" cy="60" r="3"/><circle cx="109" cy="17" r="3"/><circle cx="28" cy="11" r="3"/><circle cx="97" cy="73" r="3"/></g>',
      geometry: '<path d="M13 63L43 9l31 54zM43 9v54m-30 0 45-26m-30 0 46 26M62 17h42v46H62z"/><circle cx="82" cy="44" r="24" class="foil"/><path d="M62 63l42-46M62 17l42 46"/>',
      balance: '<path d="M60 9v58m-25 3h50M26 24l68-8M26 24L11 51h30zm68-8L79 43h30zM11 51a16 13 0 0 0 30 0M79 43a16 13 0 0 0 30 0"/><circle class="foil" cx="60" cy="20" r="5"/>',
      sprout: '<path d="M60 68V42M36 65q21-5 24 5 6-10 26-5M60 53L31 29m29 12 29-28M8 58q21-7 52 5 24-12 52-5v12q-22-6-52 5-29-11-52-5z"/><path class="foil" d="M60 53Q26 59 18 18q37 0 42 35ZM60 41Q59 8 102 5 94 39 60 41Z"/>'
    };
    const themes = [
      ['#133648','#236278'],['#104238','#24745d'],['#542238','#8f3543'],
      ['#202949','#3d5582'],['#493162','#714c86'],['#124950','#277982'],
      ['#82311d','#ba5125'],['#55401a','#956322'],['#243f30','#517655']
    ];
    const designs = [
      [/programming|software|operating systems|automata|capstone/i,'code'],
      [/human computer|web |computing|platform|interface|computer application/i,'screen'],
      [/work study|time management|project management/i,'clock'],
      [/society|social|cultural|gender|humanities/i,'person'],
      [/algebra|economics|quantitative/i,'graph'],
      [/database|information management|enterprise systems|accounting information/i,'database'],
      [/algorithms|structure|management concepts|system[s]? analysis/i,'tree'],
      [/network|communication system|internet|supply chain|trade|logistics/i,'orbit'],
      [/circuits|electronics|digital |embedded|processor|computer engineering/i,'circuit'],
      [/signal|electr|wave|power|modulation|sound/i,'waves'],
      [/statistic|probability|analysis|quality|data |assessment/i,'stats'],
      [/calculus|operations? research|equation|functions|sampling/i,'graph'],
      [/math|trigono|drawing|drafting|architecture|geometry|discrete|design/i,'geometry'],
      [/physics|chemistry|science|motion|energy|force|mechanics|thermodynamics/i,'atom'],
      [/industrial|production|manufactur|operations management|facilities|industry/i,'factory'],
      [/ergonomics|human|learner|behavior|fitness|health|sport|child development/i,'person'],
      [/account|income|cost|business|commerce|financ|valuation|market|economic|pricing|tax/i,'money'],
      [/law|ethic|justice|governance|audit|regulatory/i,'balance'],
      [/early|inclusive|development|environment|plant|ecosystem|teaching/i,'sprout'],
      [/education|learning|literature|philippine|writing|history|english|research/i,'book']
    ];
    // Keep the same binding and visual cue in previews, year lists and filters.
    const bindings = new Map([
      ['Computer Programming',0], ['Fundamentals of Programming',0], ['Introduction to Human Computer Interaction',1],
      ['Data Structures and Algorithms',2], ['Object-Oriented Programming',3],
      ['Advanced Database Systems',4], ['Networking 1',5], ['Operations Research 1',6],
      ['Operations Management',7], ['Ergonomics 1',8], ['Quality Management Systems',0],
      ['Work Study and Measurement',5], ['Supply Chain Management',6]
    ]);
    function cover(title, label) {
      const index = bindings.get(title) ?? Array.from(title).reduce((hash,c) => (hash*31 + c.charCodeAt(0)) >>> 0,0);
      const motif = /supply chain|materials and processes/i.test(title) ? 'crates'
        : designs.find(([match]) => match.test(title))?.[1] || ['book','geometry','orbit','tree'][index%4];
      const [ink, shade] = themes[index % themes.length];
      const short = title.replace(/ \(Electives?\)$/,'').replace(/^Introduction to Human Computer Interaction$/,'Human–Computer Interaction')
        .replace('Industrial Engineering','IE').replace('Information Technology','IT')
        .replace('Human Computer Interaction','Human–Computer Interaction');
      return `<span class="bs-cover" style="--ink:${ink};--shade:${shade}" aria-hidden="true">
        <span class="bs-edition">${esc(label)}</span>
        <span class="bs-lettering">${esc(short)}</span>
        <svg viewBox="0 0 120 80" focusable="false">${motifs[motif]}</svg>
      </span>`;
    }

    const isOpen = () => baseView === 'academics' && !!$('bookshelf');
    const college = () => context === 'college_broad';
    const selected = () => programs.find(p => p.code === $('bookshelf')?.dataset.program);
    const topicTitle = t => t.meta.title.split(' · ')[0];
    const chip = (code, name, active) => `<button type="button" class="bs-chip" data-program="${code}"
      aria-pressed="${code === active}" title="${esc(name)}">${code === 'all' ? 'All programs' : code}</button>`;
    function course(program, title, year) {
      const t = topicById(links.get(title));
      return {title, code:program.code, year:program.edition ? year : 0,
        topic:t && topicRelevant(t) ? t : null};
    }
    function catalogRows(program) {
      if (program) {
        return program.courses.map((list, i) => ({
          title: program.edition ? 'Year ' + (i+1) : 'CHED subject guide',
          books: list.map(title => course(program,title,i+1))
        }));
      }
      return programs.map(p => {
        const books = p.courses.flatMap((list,i) => list.map(title => course(p,title,i+1)));
        const priority = highlights[p.code] || [];
        const rank = b => priority.includes(b.title) ? priority.indexOf(b.title) : b.topic ? 50 : 100;
        books.sort((a,b) => rank(a)-rank(b));
        return {title:p.code + ' · ' + p.name, books, program:p};
      });
    }
    function lessonRows() {
      return groupedTopics().map(([subject,items]) => ({
        title:displaySubject(subject), books:items.map(topic => ({title:topicTitle(topic),topic,code:'Lesson'}))
      }));
    }
    function rows(program, available) {
      if (!college()) {
        const subjects = lessonRows();
        const singles = subjects.filter(row => row.books.length === 1);
        if (singles.length < 2) return subjects;
        const strands = singles.map(row => ({...row.books[0],code:row.title}));
        return [{title:'Senior High strands',books:strands}, ...subjects.filter(row => row.books.length > 1)];
      }
      const result = catalogRows(program);
      // Every college lesson remains accessible, including topics that are
      // independent of the published degree outlines.
      const used = new Set(result.flatMap(row => row.books.map(b => b.topic?.meta.id)));
      const extra = lessonRows().map(row => ({
        title:row.title, books:row.books.filter(b => !used.has(b.topic.meta.id))
      })).filter(row => row.books.length && (!program || row.title === 'Mathematics' || row.title === 'Statistics & Probability'));
      result.splice(program ? result.length : 2, 0, ...extra);
      return result.map(row => ({...row, books:available ? row.books.filter(b => b.topic) : row.books}))
        .filter(row => row.books.length);
    }

    function card(book) {
      const {topic,code,title,year} = book;
      const label = code + (year ? ' · Y' + year : '');
      const drawing = cover(title, label);
      const name = `<span class="bs-name">${esc(title)}</span>`;
      if (!topic) return `<div class="bs-item bs-soon">${drawing}${name}<span class="bs-meta">Coming Soon</span></div>`;
      const id = topic.meta.id;
      const visited = state.progress.visited.includes(id);
      return `<button type="button" class="bs-item" data-topic="${esc(id)}" title="${esc(topic.meta.title)}">
        ${drawing}${name}<span class="bs-meta">${visited ? '✓ Visited' : 'Read'} · ${topic.entry.minutes} min</span>
        <span class="sr-only">Open lesson: ${esc(topic.meta.title)}</span></button>`;
    }

    function feature(program) {
      const items = groupedTopics().flatMap(([,items]) => items);
      if (!items.length) return '';
      const courses = program ? catalogRows(program).flatMap(row => row.books) : [];
      const relevant = [...new Set(courses.map(b => b.topic).filter(Boolean))];
      const pool = relevant.length ? relevant : program
        ? items.filter(t => ['Mathematics','Statistics and Probability'].includes(t.meta.subject)) : items;
      if (!pool.length) return '';
      const last = pool.find(t => t.meta.id === state.progress.lastTopic);
      const first = college() && !program ? topicById('programming') : null;
      const t = last || first || pool.find(t => !state.progress.visited.includes(t.meta.id)) || pool[0];
      const visited = pool.filter(item => state.progress.visited.includes(item.meta.id)).length;
      const label = program && relevant.length ? program.code : t.meta.id === 'programming' ? 'BSIT' : displaySubject(t.meta.subject);
      const title = topicTitle(t);
      const scope = program ? relevant.length ? program.code : 'foundation' : college() ? 'college' : '';
      const count = pool.length === 1 ? 'lesson' : 'lessons';
      const subtitle = t.meta.title.split(' · ')[1] || t.entry.summary.split('. ')[0];
      return `<div class="bs-feature">
        ${cover(title,label)}
        <div class="bs-info">
          <span class="bs-kicker">${last ? 'Continue reading' : !relevant.length && program ? 'From your library' : 'Featured lesson'}</span>
          <strong>${esc(title)}</strong>
          <span class="bs-desc">${esc(subtitle)} · ${t.entry.minutes} min</span>
          <div class="bs-actions">
            <button type="button" class="bs-read" data-topic="${esc(t.meta.id)}">${last ? 'Continue reading' : 'Start reading'}</button>
            <button type="button" class="bs-plan" data-bs-plan>Review Plan</button>
          </div>
          <span class="bs-progress"><progress value="${visited}" max="${pool.length}" aria-label="Lessons visited"></progress>
            ${visited} of ${pool.length} ${scope} ${count} visited</span>
        </div>
      </div>`;
    }

    function rowMarkup(row) {
      const heading = esc(row.title);
      const guide = row.program && !row.program.edition ? '<small>CHED guide</small>' : '';
      const more = row.books.length > 1;
      const action = row.program ? `data-browse="${row.program.code}"` : 'data-bs-expand aria-expanded="false"';
      return `<section class="bs-row" aria-label="${heading}">
        <div class="bs-rowhead"><h2>${heading}${guide}</h2>
          ${more ? `<button type="button" class="bs-more" ${action} aria-label="See all: ${heading}">See all</button>
          <button type="button" data-turn="-1" aria-label="Previous books: ${heading}">‹</button>
          <button type="button" data-turn="1" aria-label="Next books: ${heading}">›</button>` : ''}
        </div>
        <div class="bs-track" tabindex="0" role="group" aria-label="${heading} books">
          ${row.books.slice(0,row.program ? 8 : undefined).map(card).join('')}
        </div></section>`;
    }

    function syncArrows(track) {
      const row = track.parentElement;
      const end = track.scrollWidth-track.clientWidth;
      const expanded = row.classList.contains('bs-expanded');
      const arrows = row.querySelectorAll('[data-turn]');
      if (!arrows.length) return;
      const chips = track.matches('.bs-chips');
      const overflow = end > 2 && !expanded;
      for (const button of arrows) {
        // Keep arrow space stable when resizing the filter strip.
        if (!chips) button.hidden = !overflow;
        button.setAttribute('aria-disabled',String(button.dataset.turn === '1' ? track.scrollLeft >= end-2 : track.scrollLeft <= 2));
      }
      const toggle = row.querySelector('[data-bs-expand]');
      if (toggle) toggle.hidden = !overflow && !expanded;
      if (!chips) track.tabIndex = overflow ? 0 : -1;
    }
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
      for (const {target} of entries) if (target.isConnected) syncArrows(target);
    }) : null;
    function watch(root) {
      observer?.disconnect();
      root.querySelectorAll('.bs-track,.bs-chips').forEach(track => {
        track.onscroll = () => syncArrows(track);
        observer?.observe(track);
        syncArrows(track);
      });
    }

    function sections(program, available) {
      const list = rows(program,available);
      const foundationsOnly = available && program && !list.some(row => row.books.some(b => b.code === program.code));
      const message = foundationsOnly ? '<p class="bs-empty">No program lessons yet. Showing shared foundations.</p>' : '';
      const source = program ? `<div class="bs-source"><strong>${esc(program.name)}</strong>
        <a href="${program.source}" target="_blank" rel="noopener noreferrer">${program.edition ? 'QCU study plan · '+program.edition : 'CHED guide · sample subjects'} ↗</a></div>` : '';
      return source + message + list.map(rowMarkup).join('') + (college() ? `<div class="bs-note">
        ${program?.edition ? 'Years follow the linked edition.' : program ? 'These subjects follow CHED guidance. QCU sequencing may differ.' :
        'Program shelves preview selected subjects. Choose a program to browse its full list.'}
        KitePorch lessons cover individual topics. Coming Soon titles have no lesson yet.
        <a href="https://qcu.edu.ph/about/history/" target="_blank" rel="noopener noreferrer">QCU program list ↗</a></div>` : '');
    }

    function update(program, replace = true) {
      const root = $('bookshelf');
      const code = program?.code || 'all';
      root.dataset.program = code;
      if (replace) {
        const available = !!$('bs-available')?.checked;
        history.replaceState({...history.state, shelfAvailable:available},'','#pillar=academics&shelf='+code);
      }
      const chips = root.querySelector('.bs-chips');
      if (chips) {
        for (const b of chips.children) b.setAttribute('aria-pressed',String(b.dataset.program === code));
        const active = chips.querySelector('[aria-pressed=true]');
        const left = active.getBoundingClientRect().left-chips.getBoundingClientRect().left;
        if (left < 0 || left+active.offsetWidth > chips.clientWidth) chips.scrollLeft += left-12;
      }
      root.querySelector('.bs-mobile').innerHTML = feature(program);
      root.querySelector('.bs-rows').innerHTML = sections(program,!!$('bs-available')?.checked);
      watch(root);
      if (!mobile.matches && !$('sidebar').inert) {
        resetMenu();
        $('sidebar').scrollTop = 0;
      }
    }

    function open(code='all', push=true) {
      if (!loaded) return;
      if (baseView !== 'academics' || state.currentId || activePack) openPillar('academics',{updateHash:false,focus:false});
      if (mobile.matches && !$('sidebar').inert) closeDrawer(false);
      cancelNavigation();
      const program = college() && programs.find(p => p.code === code);
      const selectedCode = program?.code || 'all';
      const hash = '#pillar=academics&shelf='+selectedCode;
      if (push && location.hash !== hash) history.pushState(null,'',hash);
      document.title = 'Bookshelf — KitePorch';
      $('reader').innerHTML = `<div id="bookshelf" class="bs-view">
        <div class="bs-trail"><button type="button" data-pillar="academics">Academics</button>
          <span aria-hidden="true">›</span><h1>${college() ? 'College' : esc(studyLevels[context])} Bookshelf</h1>
          ${college() ? '<label><input type="checkbox" id="bs-available"> Available only</label>' : ''}</div>
        ${college() ? `<div class="bs-filters"><strong>College programs</strong>
          <button type="button" data-turn="-1" aria-label="Previous programs">‹</button>
          <div class="bs-chips" role="group" aria-label="Filter by program">
            ${chip('all','All programs',selectedCode)}${programs.map(p=>chip(p.code,p.name,selectedCode)).join('')}
          </div>
          <button type="button" data-turn="1" aria-label="More programs">›</button>
        </div>` : ''}
        <div class="bs-mobile"></div><div class="bs-rows"></div></div>`;
      if (!mobile.matches && $('sidebar').inert) openDrawer(false);
      if ($('bs-available')) $('bs-available').checked = history.state?.shelfAvailable === true;
      update(program,false);
      renderResume();
      resetScroll();
      $('reader').focus({preventScroll:true});
    }

    function sidebar(nav, groups) {
      if (!isOpen()) return false;
      $('panel-title').textContent = 'Bookshelf';
      nav.innerHTML = `<div class="bs-side">${feature(selected())}
        <label for="bs-subject">Browse by subject</label>
        <select id="bs-subject"><option value="">Choose a subject</option>
          ${groups.map(([name,topics]) => `<option value="${esc(name)}">${esc(displaySubject(name))} (${topics.length})</option>`).join('')}
        </select></div>`;
      renderMenu(nav);
      return true;
    }

    function handle(event) {
      const button = event.target.closest('button');
      if (!button || !button.closest('.bs-view,.bs-side')) return false;
      const d = button.dataset;
      if (button.hasAttribute('data-bs-plan')) { prepareReview(); return true; }
      if (d.program || d.browse) {
        const code = d.program || d.browse;
        update(programs.find(p => p.code === code));
        if (d.browse) {
          resetScroll();
          $('bookshelf').querySelector('[aria-pressed=true]').focus({preventScroll:true});
        }
        return true;
      }
      const row = button.closest('.bs-row,.bs-filters');
      if (!row) return false;
      const track = row.querySelector('.bs-track,.bs-chips');
      if (d.turn) {
        if (button.getAttribute('aria-disabled') !== 'true') {
          const stride = track.matches('.bs-chips') ? track.clientWidth * .8
            : track.children[1].offsetLeft-track.children[0].offsetLeft;
          track.scrollBy({left:Number(d.turn)*Math.max(1,Math.floor((track.clientWidth+12)/stride))*stride,
            behavior:reducedMotion.matches?'instant':'smooth'});
        }
        return true;
      }
      if (button.hasAttribute('data-bs-expand')) {
        const expanded = row.classList.toggle('bs-expanded');
        button.textContent = expanded ? 'Show less' : 'See all';
        button.setAttribute('aria-expanded',String(expanded));
        button.setAttribute('aria-label',button.textContent + ': ' + row.getAttribute('aria-label'));
        track.scrollLeft=0;
        syncArrows(track);
        return true;
      }
      return false;
    }
    function schoolSidebar(nav) {
      nav.innerHTML = `<div class="bs-view bs-school">
          <div id="shelf-stage" tabindex="-1">${feature(null)}</div>${sections(null,false)}</div>`;
      renderMenu(nav);
      watch(nav);
    }

    function enter() {
      if (!loaded) return;
      // The two school levels keep their mobile drawer and its original
      // close/focus behavior. No college program filters apply to these rows.
      if (!college() && mobile.matches) {
        showHomePanel();
        $('sidebar').classList.add('bs-drawer');
        renderSidebar();
        ($('shelf-stage') || $('drawer-close')).focus({preventScroll:true});
      } else open();
    }
    return {isOpen, open, enter, sidebar, schoolSidebar, handle, selected, update};
  })();

  function exploreAcademics() {
    if (activePillar !== 'academics' || workspacePillar() !== 'academics') openPillar('academics', {focus:false});
    Bookshelf.enter();
  }

  function animateBrand(button, animations) {
    function play(node, frames, duration, delay=0) {
      const keyframes = frames.map(frame => ({...frame, easing:'ease-in-out'}));
      animations.push(node.animate(keyframes, {duration, delay}));
    }
    const mark = button.querySelector('.brand-mark');
    const svg = mark.querySelector('svg');
    const rest = { transform:'none', filter:'none' };
    const raised = { transform:'translateY(-2px) scale(1.12)', filter:'drop-shadow(0 3px 3px rgba(56,32,19,.24))' };
    play(mark, [rest, {...raised,offset:.22}, {...raised,offset:.74}, rest], 960);
    play(svg, [{transform:'rotate(0deg)'}, {transform:'rotate(360deg)'}], 840, 60);

    // The four kite panels separate briefly, then settle before navigation.
    const shifts = ['-2px,-1.5px', '2px,-1.5px', '-2px,1.5px', '2px,1.5px'];
    svg.querySelectorAll('path').forEach((piece, i) => {
      const apart = {transform: `translate(${shifts[i]})`};
      play(piece, [{transform:'none'}, {...apart,offset:120/300},
        {...apart,offset:140/300}, {transform:'none'}], 300);
    });

    // Wipe each line independently. The compact header only shows its subtitle in motion.
    const [name, subtitle] = button.querySelector('.brand-name').children;
    const visible = {opacity:1, clipPath:'inset(0 0% 0 0)', transform:'none'};
    const start = {opacity:0, clipPath:'inset(0 100% 0 0)', transform:mobile.matches ? 'translateX(-2px)' : 'translateX(-5px)'};
    const reveal = (offset) => [visible, {...visible,opacity:0,offset:.1},
      {...start,offset}, {...start,opacity:1,offset:offset+.01}];
    play(name, [...reveal(.16), visible], 710);
    play(subtitle, mobile.matches
      ? [{...start,offset:.27}, {...start,opacity:1,offset:.28}, {...visible,offset:.84},
         {...visible,opacity:0}]
      : [...reveal(.27), visible], 920);
  }

  async function returnToSite(event) {
    const button = event.currentTarget;
    if (button.classList.contains('is-returning')) return;
    const navigate = () => navigator.onLine === false ? goHome() : location.assign('../');
    if (reducedMotion.matches || !button.animate) return navigate();

    const animations = [];
    const cancel = () => animations.forEach(a => a.cancel());
    let leaving = false;
    const onHide = () => { leaving = true; cancel(); };
    const onMotion = () => { if (reducedMotion.matches) cancel(); };
    button.classList.add('is-returning');
    window.addEventListener('pagehide', onHide, {once:true});
    reducedMotion.addEventListener('change', onMotion);
    try {
      animateBrand(button, animations);
      await Promise.allSettled(animations.map(a => a.finished));
    } finally {
      cancel();
      reducedMotion.removeEventListener('change', onMotion);
      // Paint the original artwork before leaving, even on a slow frame.
      if (!leaving) await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      window.removeEventListener('pagehide', onHide);
      button.classList.remove('is-returning');
      if (!leaving) navigate();
    }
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
    if (!topic.ready) {
      // Only commit a new route once the lesson can be displayed. A history
      // traversal may have already changed the URL before this call.
      requestLesson(topic,()=>openTopic(id,{updateHash:updateHash || location.hash!=='#topic='+id,focus,force}));
      return true;
    }
    cancelNavigation();
    activatePillar(pillarOf(topic)); baseView = 'topic';
    if (panelView === 'review' || panelView === 'bookmarks') {
      panelView = 'menu'; openBook = null; bookFilter = '';
    }
    if (updateHash) setHash(id);
    if (mobile.matches && !$('sidebar').inert) closeDrawer(false);
    if (state.currentId === id && !force) {
      if (GUIDED_CASE_PILOT && readerMode === 'full') GuidedCases.mount(topic);
      renderSidebar(); renderResume();
      if (focus) $('reader').focus({ preventScroll: true });
      return true;
    }
    state.currentId = id;activePack=null;readerMode='full';quickReview=false;$('reader').dataset.readerMode='full';
    if (!openBook && groupedTopics().some(([subject]) => subject === topic.meta.subject)) activeBook = topic.meta.subject;
    try {
      renderTopic(topic);
    } catch (error) {
      console.warn('KitePorch: unable to render topic', id, error);
      // A damaged lesson must not prevent access to the rest of the library.
      state.currentId = null;
      if (updateHash) history.replaceState(history.state, '', location.pathname + location.search);
      renderHome();
      notify('This topic could not be displayed. Other loaded topics remain available.');
      return false;
    }
    $('study-layout').dataset.page = 'topic';
    state.progress.lastTopic = id;
    if (measured(topic) && !state.progress.visited.includes(id)) state.progress.visited.push(id);
    saveProgress();
    document.title = `${topic.meta.title} — KitePorch`;
    storage.set('p001_visited','true');
    renderSidebar(); renderResume(); resetScroll();
    if (focus) $('reader').focus({ preventScroll: true });
    return true;
  }


  function routeFromHash(force = false) {
    cancelNavigation();
    if ($('study-level-modal').open) closeDialog($('study-level-modal'));
    if ($('assessment-modal').open) closeAssessment();
    if ($('cram-modal').open) endCram();
    const {params,id,canonicalized}=parseRoute(location.hash,topicById);
    if(canonicalized)history.replaceState(history.state,'','#'+params.toString());
    if (id && openTopic(id, { updateHash: false, focus: false, force })) return;
    let pack=params.get('pack');
    if (!id && pack?.startsWith('group-') && pack.length<8000) {
      try {
        const ids=Navigation.packIds(pack.slice(6).split('.'),topicById);
        const canonical='group-'+ids.join('.');
        if (canonical!==pack) {
          params.set('pack',canonical);
          history.replaceState(history.state,'','#'+params.toString());
          pack=canonical;
        }
        PACKS[pack]={title:'Classroom review',ids};
      } catch {
        renderHome();
        notify('This pack contains an unavailable lesson. Check the original code.');
        return;
      }
    }
    if(!id&&pack&&openPack(pack,{updateHash:false}))return;
    const view=params.get('view');if(!id&&['trust','portfolio'].includes(view)){openInfo(view,{updateHash:false});return;}
    const pillar = params.get('pillar');
    if (!id && pillar === 'academics' && params.has('shelf')) {
      Bookshelf.open(params.get('shelf'),false); return;
    }
    if (!id && validPillar(pillar)) { openPillar(pillar, {updateHash:false,focus:false}); return; }
    if (baseView !== 'landing' || state.currentId !== null) renderHome();
    else if (force) renderLanding(false);
    if (id && loaded && !incompleteLibrary) {
      history.replaceState(history.state, '', location.pathname + location.search);
      notify('That topic is not available in the loaded library.');
    }
  }


  const ReaderMarkup = (() => {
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
          if(image)return u.origin===location.origin && u.pathname.startsWith(new URL('./',location.href).pathname);
          return ['http:', 'https:', 'mailto:'].includes(u.protocol);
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
        if (tag === 'IMG') { if(lowData){const alt=document.createElement('span');alt.textContent=el.alt||'[Image omitted in low-data mode]';el.replaceWith(alt);}else{el.loading='lazy';el.decoding='async';} }
        if (tag === 'INPUT') {
          if (el.type !== 'checkbox') el.remove();
          else { el.disabled = true; el.tabIndex = -1; }
        }
      }
      for (const block of template.content.querySelectorAll('pre')) {
        block.tabIndex = 0;
        block.setAttribute('role','region');
        block.setAttribute('aria-label','Code example');
      }
      for (const table of template.content.querySelectorAll('table')) {
        const wrap = document.createElement('div'); wrap.className = 'table-scroll'; wrap.tabIndex = 0;
        const heading = table.previousElementSibling;
        const label = heading?.matches('h2,h3,h4') ? heading.textContent : 'Scrollable table';
        wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', label);
        for (const th of table.querySelectorAll('thead th')) th.scope = 'col';
        table.before(wrap); wrap.append(table);
      }
      return template.content;
    }

    function section(title, content, extra = '') {
      return content ? `<section class="reader-section" ${extra}><h2>${esc(title)}</h2>${content}</section>` : '';
    }
    return Object.freeze({renderMarkdown, section});
  })();
  const {renderMarkdown, section} = ReaderMarkup;


  const bookletCache = new Map();
  let bookletRequest = 0, bookletAbort;

  async function refreshBooklet(explicit) {
    const request=++bookletRequest;
    bookletAbort?.abort();
    const topic=topicById(state.currentId);
    if(!topic)return;
    const targets=[];
    if(readerMode==='book' && $('booklet-link'))targets.push('');
    if($('print-modal').open)targets.push('print-');
    if(!targets.length)return;
    const root=new URL('./',document.baseURI),url=explicit||pdfUrl(topic,document.baseURI);
    const update=(message,available=false,retryable=false)=>{
      for(const prefix of targets){
        const link=$(prefix+'booklet-link'),status=$(prefix+'book-status');
        if(!link || !status)continue;
        $(prefix+'book-retry')?.remove();
        status.textContent=message;
        link.classList.toggle('hidden',!available);
        link.removeAttribute('href');
        if(available){
          const {pdf_pages:pages,pdf_bytes:bytes}=topic.entry;
          link.textContent=pages && bytes
            ? `Download PDF · ${pages} ${pages===1?'page':'pages'} · ${Math.round(bytes/1000)} kB`
            : 'Download PDF';
          link.href=url;
        }
        if(retryable){
          const retry=document.createElement('button');
          retry.id=prefix+'book-retry';
          retry.type='button';
          retry.textContent='Retry PDF';
          retry.onclick=()=>refreshBooklet();
          status.after(retry);
        }
      }
    };
    if(navigator.onLine===false){
      update('You’re offline. Reconnect for the PDF or open a downloaded copy from your files.');
      return;
    }
    if(!url||!url.startsWith(root.href)||!/\.pdf$/i.test(new URL(url).pathname)){update('Booklet not uploaded yet');return;}
    const controller=new AbortController();
    bookletAbort=controller;
    const stale=()=>request!==bookletRequest || state.currentId!==topic.meta.id;
    let outcome=bookletCache.get(url);
    if(!outcome){
      update('Checking for the topic’s PDF…');
      try {
        const head=await sendJob({pdf:url},true);
        outcome=LessonLoader.bookletState(head.status,head.type);
      }catch{
        if(stale())return;
        // The page can still check the file if Workers are unavailable.
        const timer=setTimeout(()=>controller.abort(),8000);
        try{
          const response=await fetch(url,{method:'HEAD',signal:controller.signal,redirect:'error'});
          await response.arrayBuffer();
          outcome=LessonLoader.bookletState(response.status,response.headers.get('content-type'));
        }catch{
          outcome='unconfirmed';
        }finally{
          clearTimeout(timer);
        }
      }
      if(outcome==='available')bookletCache.set(url,outcome);
    }
    if(stale())return;
    if(outcome==='available'){
      update('',true);
      return;
    }
    update(outcome==='missing' ? 'Booklet not uploaded yet'
      : 'Could not confirm the booklet. Check your connection and try again.',false,true);
  }

  function jumpSection(id) {
    if(id === 'notes-section' || !['full','quick'].includes(readerMode))setReaderMode('full');
    const section = $(id);
    if (!section || !$('reader').contains(section)) return;
    const title = id === 'notes-section' &&
      section.querySelector(':scope > :is(h2,h3,h4):first-child, .notes-empty h2');
    const target = title || section;
    target.scrollIntoView({block:'start', behavior:reducedMotion.matches?'instant':'smooth'});
    target.setAttribute('tabindex','-1'); target.focus({preventScroll:true});
    updateProgress();
  }

  // Program references describe the setting, not endorsement of a lesson.
  function courseFitNote(entry) {
    const fit = {
      'math-functions': 'General algebra review. Start with substituting numbers into a formula. No specific grade or curriculum is assumed.',
      'general-math': 'Senior high General Mathematics. Practice modeling a bill with fixed and per-page charges. The reference identifies the subject, not a specific competency.',
      'production-planning': 'Industrial Engineering review. Compare takt time with cycle time. The program reference does not confirm a course schedule or exam coverage.'
    }[entry.id];
    if (!fit) return '';
    const references = new Map([
      ['https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf','DepEd · Strengthened SHS overview (PDF)'],
      ['https://qcu.edu.ph/academics/colleges-and-courses-offered/college-of-engineering/','QCU · Engineering programs']
    ]);
    const links = entry.sources.filter(url => references.has(url)).map(url =>
      `<a href="${esc(url)}" rel="noreferrer">${esc(references.get(url))}</a>`);
    return `<details class="lesson-note" data-full-only>
      <summary>Course fit and sources</summary>
      <p>${esc(fit)}</p>
      <p>Original examples and exercises by KitePorch. Lesson checked by KitePorch on <time>${esc(entry.last_verified)}</time>.</p>
      ${links.join(' · ')}
    </details>`;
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
    const meta = [m.last_verified ? `Last verified: ${text(m.last_verified)}` : 'Last verified: Not specified', m.verified_by ? 'Verified by: KitePorch' : 'Verifier not specified', `License: ${text(m.license) || 'Not specified'}`];
    const modeOptions = [['full','Full Reader'],['quick','Quick Review'],['flip','Flip Cards'],['cram','Cram Mode'],['book','Book']];
    const prereqs = list(m.prerequisites).map(id => topicById(id)).filter(Boolean);
    $('reader').classList.toggle('quick-review', quickReview);
    const sections = [['overview-section','Overview'], ...(terms?[['terms-section','Terms']]:[]), ...(formulas?[['formulas-section','Formulas']]:[]), ['notes-section','Notes'], ...(problems?[['worked-section','Examples']]:[])];
    $('reader').innerHTML = `<header class="topic-heading"><div class="meta topic-meta-strip"><span id="topic-network-slot"></span><span class="subject-crumb">${esc(m.subject)} / Study notes</span><span class="verification-meta">${meta.map(esc).join(' · ')}</span></div><div class="bookmark-card-heading topic-title-row"><h1>${esc(m.title)}</h1><div class="title-bookmark">${bookmarkButton('topics', m.id)}</div></div></header>
      <div class="reader-actions study-toolbar"><div class="reader-modes" role="group" aria-label="Study mode">${modeOptions.map(([id,label])=>`<button type="button" data-mode="${id}" aria-pressed="${readerMode===id}">${label}</button>`).join('')}</div><label class="mobile-mode-label" for="mobile-reader-mode">Reader mode <select id="mobile-reader-mode">${modeOptions.map(([id,label])=>`<option value="${id}"${readerMode===id?' selected':''}>${label}</option>`).join('')}</select></label><div class="reader-utilities">${measured(topic)?`<button type="button" id="jump-quiz" title="Go to Quiz">${actionIcons.quiz}<span class="action-long">Go to Quiz</span><span class="action-short">Quiz</span></button>`:''}<details class="reader-more"><summary>More tools</summary><div class="reader-more-actions">${measured(topic)?`<button type="button" data-assessment="practice" title="Practice Problems">${actionIcons.shelf}<span class="action-long">Practice Problems</span><span class="action-short">Practice</span></button><button type="button" data-assessment="spot" title="Spot the Mistake">${actionIcons.review}<span class="action-long">Spot the Mistake</span><span class="action-short">Mistake</span></button>`:''}<button type="button" id="print-trigger" aria-haspopup="dialog" title="Print / Save PDF">${actionIcons.print}<span class="action-long">Print / Save PDF</span><span class="action-short">Print</span></button></div></details><div class="mobile-topic-bookmark">${bookmarkButton('topics', m.id)}</div></div></div>
      <nav class="topic-anchors" aria-label="In this topic">${sections.map(([id,label])=>`<button type="button" data-section="${id}">${label}</button>`).join('')}</nav>
      <div id="overview-section" class="summary">
        <span class="eyebrow">THE BIG IDEA</span>
        <p>${text(m.summary) ? esc(m.summary) : 'Read the topic notes and reference material.'}</p>
        ${m.id === 'math-functions' ? `
          <details class="lesson-note" data-full-only lang="fil">
            <summary><span lang="en">Setup fee</span> · Paliwanag sa Filipino</summary>
            <p>Sa halimbawang ito, isang beses lang sinisingil ang ₱3 sa bawat order. Ang ₱2 naman ay para sa bawat pahina.</p>
            <p>Kung 4 na pahina ang ipi-print mo sa iisang order, magkano ang babayaran mo?</p>
            <details>
              <summary>Tingnan ang sagot</summary>
              <p>₱11. Ang apat na pahina ay ₱8 (4 × ₱2). Idagdag ang ₱3 nang isang beses lang dahil iisa ang order.</p>
            </details>
          </details>` : ''}
      </div>
      ${section('Learning objectives', objectives ? `<ul>${objectives}</ul>` : '', 'data-full-only')}
      ${prereqs.length ? `<p class="when" data-full-only>Need a refresher? Open a prerequisite · ${prereqs.map(t => `<a href="#topic=${encodeURIComponent(t.meta.id)}">${esc(t.meta.title)}</a>`).join(' · ')}</p>` : ''}
      ${courseFitNote(topic.entry)}
      ${section('Key terms', terms ? `<ul class="term-list">${terms}</ul>` : '', 'id="terms-section"')}
      ${section('Formula reference', formulas, 'id="formulas-section"')}
      ${!terms && !formulas ? '<p class="sheet-empty">No formulas or key terms are listed for this topic.</p>' : ''}
      <div class="body-content" id="notes-section" role="region" aria-label="Lesson notes" data-full-only></div>
      ${section('Step-by-step worked problems', problems ? `<button type="button" id="expand-all-problems">Expand All Steps in All Problems</button>${problems}` : '', 'id="worked-section"')}
      <div id="alternate-reader" class="hidden"></div><button type="button" class="report-topic" data-report-topic>Copy correction template</button><p class="print-only print-canonical">KitePorch · #topic=${esc(m.id)} · ${esc(m.license||'License not specified')}</p><section class="print-only" id="print-full-quiz"></section>`;
    $('topic-network-slot').replaceWith($('connection-line'));
    updateNetwork();
    const notes = $('notes-section');
    try {
      notes.append(renderMarkdown(topic.body));
      if (!notes.textContent.trim() && !notes.querySelector('img[src]')) {
        notes.innerHTML = `<section class="notes-empty"><h2>Lesson notes aren’t available yet</h2>
          <p>You can still use the overview or choose another lesson.</p>
          <button type="button" data-lesson-shelf>Back to Bookshelf</button></section>`;
      }
    }
    catch (error) {
      console.warn('KitePorch: Markdown rendering failed', error);
      const p = document.createElement('p'); p.textContent = topic.body; p.style.whiteSpace = 'pre-wrap';
      $('reader').querySelector('.body-content').append(p);
      notify('Markdown formatting was unavailable. Plain text is shown instead.');
    }
    if (GUIDED_CASE_PILOT) GuidedCases.mount(topic);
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
    if(!readerModes.includes(mode))return;const topic=topicById(state.currentId);if(!topic)return;
    if(mode===readerMode)return;readerMode=mode;quickReview=mode==='quick';++bookletRequest;bookletAbort?.abort();
    if (GUIDED_CASE_PILOT) {
      GuidedCases.clear();
      if (mode === 'full') GuidedCases.mount(topic);
    }
    $('reader').dataset.readerMode=mode;$('reader').classList.toggle('quick-review',quickReview);
    $('mobile-reader-mode').value=mode;
    for(const b of $('reader').querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
    const alternate=$('alternate-reader');alternate.classList.toggle('hidden',['full','quick'].includes(mode));
    if(mode==='flip'){flipIndex=0;renderFlip(topic);}else if(mode==='cram')renderCramReader(topic);else if(mode==='book')bookModePanel(topic);else alternate.replaceChildren();
    updateProgress();
  }

  function openPractice(id) {
    const topic = topicById(id);
    if(topic&&!topic.ready)return requestLesson(topic,()=>openPractice(id));
    if (!measured(topic) || !openTopic(id)) return;
    const items = savedMissed(topic);
    openAssessment(topic, 'quiz', items.length ? items : null);
  }

  function copySolution(card) {
    const topic = topicById(state.currentId);
    const problem = list(topic?.meta.worked_problems)[Number(card.dataset.problemIndex)];
    if (!problem) return;
    const message = [`KitePorch — ${topic.meta.title}`, `Problem: ${text(problem.problem)}`, `Given: ${text(problem.given)}`, `Required: ${text(problem.required)}`, ...list(problem.steps).map((step,i) => `Step ${i+1}: ${text(step)}`), `Answer: ${text(problem.answer)}`, ...(text(problem.common_mistakes) ? [`Common mistakes: ${text(problem.common_mistakes)}`] : []), location.href].join('\n');
    copyText(message, 'Worked solution copied.');
  }

  function printAuthoredQuiz(topic) {
    if(!measured(topic))return '';
    const questions=list(topic.meta.quiz);
    const originals=questions.filter(q=>!q.variant && !q.starter && !q.transfer);
    const selected=list(topic.meta.booklet_quiz).map(id=>questions.find(q=>q.id===id)).filter(Boolean);
    const items=originals.length ? originals : selected.length===3 ? selected : LEVELS.map(d=>questions.find(q=>q.difficulty===d)).filter(Boolean);
    return items.length ? `<h2>Independent review questions</h2>${items.map((q,i)=>`<div class="quiz-card"><strong>${i+1}. ${esc(q.question)}</strong>${list(q.choices).length?`<ol>${list(q.choices).map(c=>`<li>${esc(c)}</li>`).join('')}</ol>`:''}</div>`).join('')}<h3>Answer key</h3>${items.map((q,i)=>'<p>'+(i+1)+'. '+esc(q.answer)+' · '+esc(q.explanation)+'</p>').join('')}` : '';
  }
  function focusQuiz() { const topic=topicById(state.currentId); if(topic) openAssessment(topic,'quiz'); }

  function renderSearch(query) {
    const normalized = CatalogSearch.normalize(query);
    const tokens = normalized.split(/\s+/).filter(Boolean);
    const lessons=rankTopics(state.topics,normalized,tokens);
    if(!tokens.length) {
      const preferred=workspacePillar() || 'academics';
      const priority=hit=>Number(pillarOf(hit.topic)===preferred && topicRelevant(hit.topic));
      lessons.sort((a,b)=>priority(b)-priority(a));
    }
    const pillarHits = pillars.filter(id => !tokens.length || tokens.every(t=>`${PILLAR_INFO[id].title} ${PILLAR_INFO[id].focus} ${PILLAR_INFO[id].description} ${PILLAR_INFO[id].planned.join(' ')}`.toLowerCase().includes(t))).map(id=>({pillar:id,topic:{meta:{title:PILLAR_INFO[id].title,subject:'Workspace'}},snippet:PILLAR_INFO[id].description}));
    const actions=commands(normalized);
    searchHits=[...lessons,...pillarHits,...actions];
    const res=$('search-results');
    const counts=[[lessons,'lesson'],[pillarHits,'workspace'],[actions,'command']];
    $('search-count').textContent=searchHits.length
      ? counts.map(([rows,label])=>`${rows.length} ${label}${rows.length===1?'':'s'}`).join(' · ')
      : loaded?'No matches. Try a shorter term or the subject name.':'Loading lessons…';
    let index=0;
    res.innerHTML=counts.map(([rows,label])=>{
      if(!rows.length)return '';
      const title=label[0].toUpperCase()+label.slice(1)+'s';
      const options=rows.map(hit=>{
        const i=index++;
        const snippet=hit.snippet===hit.topic.meta.id ? hit.topic.meta.summary : hit.snippet;
        return `<div id="search-option-${i}" class="search-item" role="option" aria-selected="false" data-search-index="${i}"><strong>${esc(hit.topic.meta.title)}</strong><span class="search-subject">${esc(hit.topic.meta.subject)}</span><div class="search-snippet">${esc(snippet)}</div></div>`;
      }).join('');
      return `<div role="group" aria-label="${title}"><div class="search-label" aria-hidden="true">${title}</div>${options}</div>`;
    }).join('');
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
    if(hit.action){hit.action();return;}
    if(hit.pillar) openPillar(hit.pillar); else openTopic(hit.topic.meta.id);
  }

  function showDialog(dialog, keepDrawer = false) {
    if (dialog.open) return;
    if (mobile.matches && !keepDrawer) closeDrawer(false);
    dialog.classList.remove('hidden');
    dialog.showModal();
  }

  function closeDialog(dialog) {
    if (dialog.id==='import-modal') {resetPreview(); $('import-text').value='';}
    if (dialog.open) dialog.close();
    dialog.classList.add('hidden');
  }

  function openAbout(trigger) {
    const dialog = $('about-modal');
    // Keep the menu and the reader in place, even halfway through a lesson.
    trigger.focus({preventScroll:true});
    showDialog(dialog, true);
    dialog.scrollTop = 0;
  }

  function openSearch() {
    if ($('exam-modal').open || $('pack-modal').open || $('import-modal').open || $('copy-modal').open || $('print-modal').open || $('cram-modal').open || $('assessment-modal').open) return;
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
    $('sidebar').classList.add('is-open');
    $('study-layout').classList.add('library-open');
    $('sidebar').inert = false;
    resetMenu();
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
    $('sidebar').classList.remove('is-open','bs-drawer'); $('study-layout').classList.remove('library-open');
    $('drawer-backdrop').classList.add('hidden'); document.body.classList.remove('drawer-open');
    for (const id of ['menu-toggle','rail-toggle']) $(id).setAttribute('aria-expanded','false');
    $('menu-toggle').setAttribute('aria-label','Open menu');
    $('sidebar').removeAttribute('role'); $('sidebar').removeAttribute('aria-modal');
    $('topbar').inert = false; $('main-content').inert = false;
    if (wasOpen && restoreFocus) $(mobile.matches?'menu-toggle':'rail-toggle').focus({preventScroll:true});
    $('sidebar').inert = true;
    resetMenu();
  }

  const readingThemes = {white:'Light', warm:'Warm Paper', dark:'Dark'};
  function nextTheme() {
    const names = Object.keys(readingThemes);
    return names[(names.indexOf(document.documentElement.dataset.theme) + 1) % names.length];
  }
  function setTheme(theme, persist = true) {
    const next = Object.hasOwn(readingThemes, theme) ? theme : 'white';
    document.documentElement.dataset.theme = next;
    const label = readingThemes[next];
    $('theme-label').textContent = label;
    const action = 'Switch to ' + readingThemes[nextTheme()];
    $('theme-toggle').setAttribute('aria-label', label + ' theme. ' + action);
    $('theme-toggle').title = action;
    document.querySelector('meta[name="theme-color"]').content =
      {white:'#faf9f3', warm:'#f6efdf', dark:'#11231f'}[next];
    if (persist && !storage.set('p001_theme', next)) notify('Theme changed for this session only.');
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
    const link=topic?topicUrl(topic.meta.id):activePack?canonicalUrl()+'#pack='+activePack:canonicalUrl();
    const message=shareMessage(topic,readerMode,link,PACKS[activePack]?.title);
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
    // A storage event can arrive between the two writes in a different
    // process. Read after that writer releases its lock.
    window.addEventListener('storage', e => {
      if (e.key===null || e.key===BOOKMARK_KEY || e.key===PROGRESS_KEY || e.key===checkpointKey)
        exclusive(followOtherTab).catch(()=>pauseSaving(unavailable));
      if (e.key?.startsWith(recoveryPrefix)) showSaveWarning();
    });
    window.addEventListener('pageshow',followOtherTab);
    $('home-btn').addEventListener('click', returnToSite);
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
      
      if(e.target.id==='low-data'){lowData=e.target.checked;storage.set('p001_low_data',String(lowData));document.documentElement.dataset.lowData=String(lowData);renderSidebar();}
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
    $('reader').addEventListener('change', e => {
      if (e.target.id === 'mobile-reader-mode') setReaderMode(e.target.value);
    });
    function returnToShelf() {
      const pillar = activePillar;
      openPillar(pillar);
      if (pillar === 'academics') Bookshelf.enter();
    }

    $('reader').addEventListener('click', e => {
      if (e.target.closest('[data-lesson-shelf]')) return returnToShelf();
      if (Bookshelf.handle(e)) return;
      const pillar = e.target.closest('.pillar-button[data-pillar]');
      const pill = e.target.closest('.recall-pill');
      const step = e.target.closest('.reveal-next');
      const topic = e.target.closest('[data-topic]');
      const mode = e.target.closest('[data-mode]');
      const practice = e.target.closest('[data-practice]');
      const homeBook = e.target.closest('[data-home-book]');
      const expand = e.target.closest('.expand-steps');
      const copy = e.target.closest('.copy-solution');
      if(e.target.closest('[data-about]'))openAbout(e.target.closest('[data-about]'));
      else if(e.target.closest('[data-info]'))openInfo(e.target.closest('[data-info]').dataset.info);
      else if(e.target.closest('[data-find-lesson]'))openSearch();
      else if(e.target.closest('[data-clear-local]'))clearLocal();
      else if(e.target.closest('[data-pack]'))openPack(e.target.closest('[data-pack]').dataset.pack);
      else if(e.target.closest('[data-copy-pack]'))copyText(`${canonicalUrl()}#pack=${e.target.closest('[data-copy-pack]').dataset.copyPack}`,'Study pack link copied.');
      else if(e.target.closest('[data-impact-copy]'))copyText(JSON.stringify(impactData(),null,2),'Impact Ledger copied.');
      else if(e.target.closest('[data-impact-download]')){const u=URL.createObjectURL(new Blob([JSON.stringify(impactData(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='kiteporch-impact.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
      else if(e.target.closest('[data-study-pack-copy]'))copyStudyPack();
      else if(e.target.closest('[data-report-topic]')){const t=topicById(state.currentId);if(t)copyText(`KitePorch correction report\nLesson: ${t.meta.title}\nTopic: ${t.meta.id}\nLesson version: ${t.meta.version}\nHub: ${RELEASE}\nView: ${readerMode}\nSection or question: [specify]\nIssue: [describe]\nSuggested correction and evidence: [optional]\n${topicUrl(t.meta.id)}`,'Template copied. Fill it in and share it separately. Nothing has been sent.');}
      else if(e.target.closest('[data-assessment]')) {const topic=topicById(state.currentId); if(topic)openAssessment(topic,e.target.closest('[data-assessment]').dataset.assessment);}
      else if (mode) setReaderMode(mode.dataset.mode);
      else if (practice) openPractice(practice.dataset.practice);
      else if (e.target.closest('[data-section]')) jumpSection(e.target.closest('[data-section]').dataset.section);
      else if (pillar && !pillar.disabled) { openPillar(pillar.dataset.pillar); }
      else if (e.target.closest('button[data-pillar]')) openPillar(e.target.closest('button[data-pillar]').dataset.pillar);
      else if (e.target.closest('[data-home]')) goHome();
      else if (e.target.closest('#home-context')) openStudyLevels($('home-context'));
      else if (e.target.closest('#home-shelf')) Bookshelf.enter();
      else if (e.target.closest('[data-open-workspace]')) showHomePanel();
      else if (homeBook) { openDrawer(); drillBook(homeBook.dataset.homeBook); }
      else if (expand) revealStep(expand, true);
      else if (e.target.closest('#expand-all-problems')) {
        for (const button of $('reader').querySelectorAll('.reveal-next:not(:disabled)')) revealStep(button, true);
      }
      else if (copy) copySolution(copy.closest('.problem-card'));
      else if (e.target.closest('#print-trigger')) { showDialog($('print-modal')); refreshBooklet(); }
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
    $('reader').addEventListener('change', e => {
      if (e.target.id === 'bs-available') Bookshelf.update(Bookshelf.selected());
    });
    $('sidebar').addEventListener('change', e => {
      if (e.target.id === 'choose-book') selectBook(Number(e.target.value));
      if (e.target.id === 'bs-subject' && e.target.value) drillBook(e.target.value);
    });
    $('sidebar').addEventListener('click', e => {
      if (Bookshelf.handle(e)) return;
      const topic = e.target.closest('[data-topic]');
      const cover = e.target.closest('[data-book-index]');
      const dot = e.target.closest('[data-book-dot]');
      if (cover && performance.now() < ignoreClickUntil) return;
      const practice = e.target.closest('[data-queue-practice]');
      const savedOpen = e.target.closest('[data-bookmark-open]');
      const savedRemove = e.target.closest('[data-bookmark-remove]');
      const info = e.target.closest('[data-info]');
      if(e.target.closest('[data-about]'))openAbout(e.target.closest('[data-about]'));
      else if (info) {
        // Keep native link actions such as Ctrl/Cmd-click and opening a new tab.
        if (info.matches('a[href]')) {
          if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
        }
        openInfo(info.dataset.info);
      }
      else if (e.target.closest('button[data-pillar]')) openPillar(e.target.closest('button[data-pillar]').dataset.pillar);
      else if (e.target.closest('[data-lesson-shelf]')) returnToShelf();
      else if (e.target.closest('[data-home]')) goHome();
      else if (savedOpen) bookmarkAction(savedOpen.dataset.bookmarkOpen, false);
      else if (savedRemove) bookmarkAction(savedRemove.dataset.bookmarkRemove, true);
      else if (e.target.closest('#menu-bookmarks')) switchPanel('bookmarks');
      else if (e.target.closest('[data-review-item]')) {
        const b=e.target.closest('[data-review-item]');
        openReviewItem(topicById(b.dataset.reviewTopic),b.dataset.reviewItem);
      }
      else if (practice) openPractice(practice.dataset.queuePractice);
      else if (topic) openTopic(topic.dataset.topic);
      else if (e.target.closest('#queue-library,#bookmark-library')) { exploreAcademics(); }
      else if(e.target.closest('[data-review-page]')){const b=e.target.closest('[data-review-page]'),key=b.dataset.reviewPage;if(['due','pending'].includes(key)){reviewPage[key]+=Number(b.dataset.reviewDelta)||0;const top=$('sidebar').scrollTop;renderSidebar();$('sidebar').scrollTop=top;$(`topic-nav`).querySelector(`[data-review-page="${key}"]:not(:disabled)`)?.focus({preventScroll:true});}}
      else if (e.target.closest('#menu-review')) prepareReview();
      else if (e.target.closest('#back-menu')) switchPanel('menu');
      else if (e.target.closest('#start-cram')) sampleTopics(5).then(()=>{if(panelView==='review')startCram();});
      else if (cover) drillBook(groupedTopics()[Number(cover.dataset.bookIndex)]?.[0]); else if (dot) selectBook(Number(dot.dataset.bookDot), true);
      else if (e.target.closest('#book-prev')) moveBook(-1, true);
      else if (e.target.closest('#book-next')) moveBook(1, true);
      else if (e.target.closest('#open-book')) drillBook();
      else if (e.target.closest('#back-shelf')) { switchPanel('menu'); }
    });
    $('topic-nav').addEventListener('input', e => { if(e.target.id==='book-filter'){bookFilter=e.target.value;renderBookRows();} });
    $('topic-nav').addEventListener('keydown',e=>{
      if(!e.target.closest('#shelf-stage.shelf-stage') || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();moveBook(e.key==='ArrowLeft'?-1:1,true);
    });
    $('topic-nav').addEventListener('pointerdown', e => {
      const stage=e.target.closest('#shelf-stage.shelf-stage');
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
        if($('choose-book'))$('choose-book').value=String(i);
        covers.forEach((c,j)=>{c.classList.toggle('front',j===i);c.removeAttribute('aria-current');c.setAttribute('aria-label',`${displaySubject(groups[j][0])}, ${groups[j][1].length} topics. Open topics`);});nearest.setAttribute('aria-current','true');
        $('shelf-position').textContent=`${i+1} / ${groups.length}`;
        $('open-book').textContent=`Open ${displaySubject(activeBook)}`;
        $('topic-nav').querySelectorAll('[data-book-dot]').forEach((d,j)=>d.setAttribute('aria-pressed',String(i===j)));
      },100);
    },true);
    const levelDialog = $('study-level-modal');
    $('student-context').addEventListener('click', e => openStudyLevels(e.currentTarget));
    $('level-close').addEventListener('click', () => closeDialog(levelDialog));
    $('level-choices').addEventListener('click', e => {
      const choice = e.target.closest('[data-study-level]');
      if (!choice) return;
      closeDialog(levelDialog);
      setContext(choice.dataset.studyLevel);
    });
    for(const id of ['menu-toggle','rail-toggle']) $(id).addEventListener('click',()=> $('sidebar').classList.contains('is-open')?closeDrawer():openDrawer());
    $('drawer-close').addEventListener('click',()=>closeDrawer());
    $('drawer-backdrop').addEventListener('click',()=>closeDrawer());
    {
      const controls = [
        $('menu-toggle'),
        $('rail-toggle'),
        $('sidebar')
      ];

      let previousMobile = mobile.matches;
      let lostDrawerFocus = false;

      for (const control of controls) {
        control.addEventListener('focusout', event => {
          lostDrawerFocus =
            event.relatedTarget === null &&
            previousMobile !== mobile.matches;
        });
      }

      mobile.addEventListener('change', () => {
        const active = document.activeElement;

        const transferFocus =
          controls.some(control => control.contains(active)) ||
          (active === document.body && lostDrawerFocus);

        previousMobile = mobile.matches;
        lostDrawerFocus = false;

        syncViewport();

        if (transferFocus && !document.querySelector('dialog[open]')) {
          const destination = $(
            mobile.matches ? 'menu-toggle' : 'drawer-close'
          );

          if (document.activeElement !== destination) {
            destination.focus({preventScroll:true});
          }
        }
      });
    }
    reducedMotion.addEventListener('change',renderSidebar);
    $('theme-toggle').addEventListener('click', () => setTheme(nextTheme()));
    $('export-btn').addEventListener('click',exportProgress);
    $('share-btn').addEventListener('click', shareTopic);
    $('print-close').addEventListener('click', () => closeDialog($('print-modal')));
    $('print-full').addEventListener('click', () => printTopic(false));
    $('print-sheet').addEventListener('click', () => printTopic(true));
    window.addEventListener('beforeprint',()=>{
      const section=$('print-full-quiz'), topic=topicById(state.currentId);
      if (section && topic && !section.childNodes.length) section.innerHTML=printAuthoredQuiz(topic);
    });
    window.addEventListener('afterprint', clearPrintMode);
    for(const event of ['online','offline']){
      window.addEventListener(event, () => { updateNetwork(); if(state.currentId) refreshBooklet(); });
    }
    $('import-btn').addEventListener('click', () => {
      $('import-text').value = ''; resetPreview();
      showDialog($('import-modal')); $('import-text').focus();
    });
    for (const id of ['import-cancel', 'import-close']) $(id).addEventListener('click', () => closeDialog($('import-modal')));
    $('cram-close').addEventListener('click', endCram);
    $('assessment-close').addEventListener('click', closeAssessment);
    $('copy-close').addEventListener('click', () => closeDialog($('copy-modal')));
    $('import-text').addEventListener('input',resetPreview);
    $('import-form').addEventListener('submit', async e => {
      e.preventDefault();
      if ($('import-confirm').disabled) return;
      try {
        const raw=$('import-text').value;
        if (!loaded || blocked) throw Error('Unavailable');
        if (!preview || preview.raw!==raw) return reviewImport(raw);
        $('import-confirm').disabled=true;
        await applyImport(preview.imported,preview.revision);
        closeDialog($('import-modal'));
        notify('Imported. Restore the previous snapshot from the menu if needed.');
      } catch (error) {
        resetPreview();
        $('import-error').textContent=error.message==='Unsupported schema'
          ? 'This code uses a different progress format. Keep the code and try an updated Study Hub. Your progress is unchanged.'
          : 'Import stopped. Check the code, storage space and changes from other tabs. Review it again before replacing progress.';
        $('import-error').classList.remove('hidden');
        $('import-text').focus();
      } finally { $('import-confirm').disabled=false; }
    });
    const about = $('about-modal');
    $('about-close').addEventListener('click', () => closeDialog(about));
    $('about-return').addEventListener('click', () => {
      closeDialog(about);
      if (mobile.matches && $('sidebar').classList.contains('is-open')) closeDrawer();
    });
    for (const dialog of document.querySelectorAll('dialog.modal')) {
      dialog.addEventListener('cancel', e => { e.preventDefault(); if(dialog.id==='exam-modal')exitExam();else if(dialog.id==='cram-modal')endCram();else if(dialog.id==='assessment-modal')closeAssessment();else closeDialog(dialog); });
      dialog.addEventListener('click', e => { if (e.target === dialog) {if(dialog.id==='exam-modal')exitExam();else if(dialog.id==='cram-modal')endCram();else if(dialog.id==='assessment-modal')closeAssessment();else closeDialog(dialog);} });
    }
    document.querySelector('.skip-link').addEventListener('click', e => {
      e.preventDefault(); $('reader').focus(); $('reader').scrollIntoView({ block: 'start' });
    });
    document.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        const dialog = document.querySelector('dialog[open]');
        if (dialog) { e.preventDefault(); if(dialog.id==='exam-modal')exitExam();else if(dialog.id==='cram-modal')endCram();else if(dialog.id==='assessment-modal')closeAssessment();else closeDialog(dialog); return; }
      }
      if (levelDialog.open) {
        if (e.key === 'Tab') {
          const first = $('level-close'), last = $('level-choices').lastElementChild;
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
      }
      // The About dialog is above the drawer. Keep Tab and study shortcuts inside it.
      if (about.open) {
        if (e.key === 'Tab') {
          const first = $('about-close'), last = $('about-return');
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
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
        if ($('exam-modal').open || $('pack-modal').open || $('import-modal').open || $('copy-modal').open || $('print-modal').open || $('cram-modal').open || $('assessment-modal').open) return;
        e.preventDefault(); openSearch();
      }
    });
    window.addEventListener('hashchange', () => { if (loaded) routeFromHash(); });
    // Fragment changes, including history traversal, already fire hashchange.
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

  function init() {
    // Keep navigation available even if the initial network request stalls.
    setTimeout(finishLoader,15000);
    readStored();
    window.addEventListener('pagehide',saveSeparateCopy);
    document.addEventListener('visibilitychange',()=>{
      if(!document.hidden && baseView==='landing')renderHomeActions();
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSeparateCopy();else exclusive(followOtherTab).catch(()=>pauseSaving(unavailable));});
    $('exam-close').onclick=exitExam;
    $('pack-submit').onclick=openPackCode;
    $('pack-close').onclick=()=>closeDialog($('pack-modal'));
    document.addEventListener('click',e=>{if(e.target.closest('[data-exam]'))offerExam();});
    $('undo-import').onclick=rollbackImport;
    $('open-pack').onclick=()=>showDialog($('pack-modal'));


    document.documentElement.dataset.lowData=String(lowData);
    bindEvents();
    window.addEventListener('error',event=>{if(event.error){faults++;$('loading-hw')?.classList.add('hidden');notify('A tool encountered an error. Return home or reload; saved data has not been cleared.');}});
    window.addEventListener('unhandledrejection',()=>{faults++;$('loading-hw')?.classList.add('hidden');notify('A request could not finish. Try again when connected.');});
    baseView = 'landing';
    syncView();
    syncViewport();
    window.addEventListener('pageshow', e => { if (e.persisted) syncViewport(); });
    $('reader-level-name').textContent = studyLevels[context];
    setTheme(storage.get('p001_theme') || document.documentElement.dataset.theme, false);
    updateNetwork();
    renderHome(false);
    if (/Mac|iPhone|iPad/i.test(navigator.platform || '')) $('shortcut-label').textContent = '⌘ K';
    loadAllTopics();
  }

  // Only matching, integrity-checked assets can start a session or write saved work.
  function safeInit(){try{init();}catch(error){delete document.documentElement.dataset.starting;$('loading-hw')?.classList.add('hidden');$('reader')?.setAttribute('aria-busy','false');showWarning('The workspace could not initialize. Reload to retry; saved data has not been cleared.',[],false);console.warn('KitePorch initialization failed',error);}}
  document.addEventListener('hallweng-ready',safeInit,{once:true});
})();
