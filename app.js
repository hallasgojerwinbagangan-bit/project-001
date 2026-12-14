/* Project 001 — static study space. No server-side services required. */
(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const list = value => Array.isArray(value) ? value : [];
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const safeId = id => typeof id === 'string' && id.trim() === id && id.length > 0 && id.length <= 200 && !/[\u0000-\u001f\u007f]/.test(id) && !['__proto__', 'constructor', 'prototype'].includes(id);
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
  let reviewing = false;
  let quickReview = false;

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
    return { lastTopic, bestQuiz, visited: [...new Set([...visited, ...Object.keys(missedByTopic)])], missedByTopic };
  }

  function readProgress() {
    try { return normalizeProgress(JSON.parse(storage.get('p001_progress') || '{}')); }
    catch (_) { return normalizeProgress(null); }
  }

  const state = { topics: [], currentId: null, progress: readProgress() };

  function notify(message) {
    clearTimeout(toastTimer);
    const box = $('toast');
    box.textContent = message;
    box.classList.remove('hidden');
    toastTimer = setTimeout(() => box.classList.add('hidden'), 4000);
  }

  function saveProgress() {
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
    for (const field of ['key_terms', 'formulas', 'worked_problems', 'quiz']) {
      if (meta[field] != null && (!Array.isArray(meta[field]) || meta[field].some(item => !record(item)))) {
        throw new Error(`Invalid ${field} list`);
      }
    }
    // A malformed quiz should not strand learners in an unfinishable session.
    for (const q of list(meta.quiz)) {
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
        return parseTopicFile(await (await fetchChecked(path)).text(), path);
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
          console.warn('Project 001: topic could not be refreshed', path, result.reason);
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
      console.error('Project 001: library loading failed', error);
      loaded = true;
      showWarning(`Unable to load the topic library. ${error.message || 'Please try again.'}`, [], true);
      if (!state.currentId) renderHome();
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

  function groupedTopics() {
    const groups = new Map();
    for (const t of state.topics) {
      const subject = t.meta.subject;
      if (!groups.has(subject)) groups.set(subject, []);
      groups.get(subject).push(t);
    }
    return [...groups.entries()].sort((a, b) => {
      const rank = s => SUBJECTS.includes(s) ? SUBJECTS.indexOf(s) : SUBJECTS.length;
      return rank(a[0]) - rank(b[0]);
    });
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
    return quizEntries(topic).filter(entry => ids.has(entry.id)).map(entry => entry.question);
  }

  function practiceTopics() {
    return state.topics.map(topic => ({ topic, missed: savedMissed(topic).length,
      score: state.progress.bestQuiz[topic.meta.id] }))
      .filter(entry => entry.missed || (typeof entry.score === 'number' && entry.score < 100))
      .sort((a,b) => b.missed - a.missed || (a.score ?? 100) - (b.score ?? 100));
  }

  function homeProgress() {
    const scores = Object.values(state.progress.bestQuiz);
    const avg = scores.length ? `${Math.round(scores.reduce((sum,n) => sum+n,0)/scores.length)}%` : 'Not yet recorded';
    const weak = practiceTopics();
    return `<section class="local-progress" aria-label="Your saved progress"><p class="eyebrow">ON THIS BROWSER</p><p class="progress-summary"><strong>Topics visited: ${state.progress.visited.length}</strong><span>Best quiz average: ${avg}</span></p><p class="when">Saved on this device, not an account. Older progress records may only include your last topic and quiz scores.</p>${weak.length ? `<button type="button" id="practice-toggle" aria-expanded="false" aria-controls="practice-list">Mistake-Only Practice / Review Weak Topics (${weak.length})</button><div id="practice-list" class="hidden">${weak.map(({topic,missed,score}) => `<button type="button" class="practice-item" data-practice="${esc(topic.meta.id)}"><strong>${esc(topic.meta.title)}</strong><span>${missed ? `Retake ${missed} missed ${missed === 1 ? 'question' : 'questions'}` : 'Full quiz — no saved missed questions'}${typeof score === 'number' ? ` · Best ${score}%` : ''}</span></button>`).join('')}</div>` : ''}</section>`;
  }

  function updateNetwork() {
    const offline = navigator.onLine === false;
    const pill = $('network-status');
    pill.textContent = offline ? 'Offline' : 'Online';
    pill.classList.toggle('offline', offline);
    $('network-detail').textContent = offline ? (state.topics.length ? 'Loaded topics still work. Keep this page open.' : 'No topics loaded yet. Reconnect to load the library.') : 'Study at your own pace.';
  }

  function renderSidebar() {
    const nav = $('topic-nav');
    nav.innerHTML = groupedTopics().map(([subject, topics]) => `<h4>${esc(subject)}</h4>${topics.map(t => {
      const id = t.meta.id;
      const active = state.currentId === id;
      const score = own(state.progress.bestQuiz, id) ? `<span class="nav-score" aria-label="Best quiz score ${state.progress.bestQuiz[id]} percent">${state.progress.bestQuiz[id]}%</span>` : '';
      return `<button type="button" class="nav-item${active ? ' active' : ''}" data-topic="${esc(id)}"${active ? ' aria-current="page"' : ''}><span class="nav-title">${esc(t.meta.title)}</span>${score}</button>`;
    }).join('')}`).join('') || `<p class="muted">${loaded ? 'No topics available.' : 'Loading topics…'}</p>`;
  }

  function renderResume() {
    const topic = topicById(state.progress.lastTopic);
    for (const id of ['resume-banner', 'mobile-resume']) {
      const box = $(id);
      if (!topic || topic.meta.id === state.currentId) {
        box.classList.add('hidden'); box.replaceChildren(); continue;
      }
      box.classList.remove('hidden');
      box.innerHTML = `<p class="eyebrow">CONTINUE READING</p><strong>${esc(topic.meta.title)}</strong><button type="button" class="primary-btn"${id === 'resume-banner' ? ' id="resume-btn"' : ''} data-topic="${esc(topic.meta.id)}">Resume where you left off <span aria-hidden="true">→</span></button>`;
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

  function renderHome() {
    state.currentId = null;
    $('reader').classList.remove('quick-review');
    document.title = 'Project 001 — Study without distractions';
    const groups = groupedTopics();
    const first = topicById('math-functions') || groups[0]?.[1][0];
    const count = state.topics.length;
    $('reader').innerHTML = `<div class="empty-state">
      <p class="eyebrow">PROJECT 001 / STUDY SPACE</p>
      <p class="trust-line">Free forever · No login · Works offline once loaded · No ads</p><p class="when offline-note">Keep this page open when offline. Reopening or refreshing offline depends on your browser cache.</p>
      <h1>Make room for understanding.</h1>
      <p class="intro">A free, focused reviewer for Industrial Engineering students and college entrance examinees. Explore the essentials of mathematics, statistics and physics, one concept at a time.</p>
      <div class="home-actions"><button id="start-first" class="primary-btn" type="button"${first ? ` data-topic="${esc(first.meta.id)}"` : ' disabled'}>Start studying <span aria-hidden="true">→</span></button><button id="home-search" type="button">Find a concept</button></div>
      <p class="home-note">${count} ${count === 1 ? 'topic' : 'topics'} available · No account needed · Learn at your own pace</p>
    </div>${homeProgress()}${groups.length ? `<section class="home-library"><p class="eyebrow">THE COLLECTION</p><h2>Choose a subject</h2>${groups.map(([subject, topics], i) => `<button class="subject-card" type="button" data-topic="${esc(topics[0].meta.id)}"><span class="subject-number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="subject-copy"><strong>${esc(subject)}</strong><small>${topics.length} ${topics.length === 1 ? 'topic' : 'topics'} · Open collection</small></span><span aria-hidden="true">→</span></button>`).join('')}</section>` : ''}`;
    renderSidebar(); renderResume(); resetScroll();
  }

  function goHome() {
    setHash(null);
    closeDrawer(false);
    renderHome();
    $('reader').focus({ preventScroll: true });
  }

  function openTopic(id, { updateHash = true, focus = true, force = false } = {}) {
    const topic = topicById(id);
    if (!topic) return false;
    if (updateHash) setHash(id);
    closeDrawer(false);
    if (state.currentId === id && !force) {
      if (focus) $('reader').focus({ preventScroll: true });
      return true;
    }
    state.currentId = id;
    state.progress.lastTopic = id;
    if (!state.progress.visited.includes(id)) state.progress.visited.push(id);
    saveProgress();
    document.title = `${topic.meta.title} — Project 001`;
    renderTopic(topic);
    renderSidebar(); renderResume(); resetScroll();
    if (focus) $('reader').focus({ preventScroll: true });
    return true;
  }

  function routeFromHash(force = false) {
    const params = new URLSearchParams(location.hash.slice(1));
    const id = params.get('topic');
    if (id && openTopic(id, { updateHash: false, focus: false, force })) return;
    if (force || state.currentId !== null) renderHome();
    if (id && loaded) notify('That topic is not available in the loaded library.');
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

  function renderTopic(topic) {
    const m = topic.meta;
    const objectives = list(m.objectives).map(o => `<li>${esc(o)}</li>`).join('');
    const terms = list(m.key_terms).map(k => `<li><strong>${esc(k.term)}</strong> — ${esc(k.definition)}</li>`).join('');
    const formulas = list(m.formulas).map(f => `<div class="formula-card"><h3>${esc(f.name)}</h3><div class="formula-expr" tabindex="0" role="region" aria-label="${esc(f.name)} formula">${esc(f.expr)}</div><div class="when"><strong>When to use:</strong> ${esc(f.when)}</div></div>`).join('');
    const problems = list(m.worked_problems).map((p, index) => {
      const steps = list(p.steps);
      return `<div class="problem-card" data-problem="${esc(p.id || index + 1)}" data-problem-index="${index}"><div class="card-kicker"><span>Worked problem ${String(index + 1).padStart(2, '0')}</span><span>${steps.length} ${steps.length === 1 ? 'step' : 'steps'}</span></div><h3>${esc(p.problem)}</h3><dl class="problem-data"><dt>Given</dt><dd>${esc(p.given) || '—'}</dd><dt>Required</dt><dd>${esc(p.required) || '—'}</dd></dl><div class="steps-wrap" id="steps-${index}">${steps.map((s, i) => `<div class="step-item" data-step="${i}"><strong>Step ${i + 1}</strong>${esc(s)}</div>`).join('')}</div><div class="step-actions"><button type="button" class="reveal-next" aria-controls="steps-${index} answer-${index}">${steps.length ? 'Reveal Next Step' : 'Reveal Answer'} <span aria-hidden="true">→</span></button><button type="button" class="expand-steps" aria-controls="steps-${index} answer-${index}">Expand All Steps</button><button type="button" class="copy-solution">Copy solution</button><span class="when step-count" aria-live="polite">${steps.length ? `0 of ${steps.length} steps` : 'Solution available'}</span></div><div id="answer-${index}" class="problem-answer hidden" aria-live="polite"><p><strong>Final answer</strong><br>${esc(p.answer)}</p>${text(p.common_mistakes) ? `<p class="mistake-note"><strong>Common mistakes:</strong> ${esc(p.common_mistakes)}</p>` : ''}</div></div>`;
    }).join('');
    const meta = [m.last_verified ? `Last verified: ${text(m.last_verified)}` : 'Last verified: Not specified', m.verified_by ? `Verified by: ${text(m.verified_by)}` : 'Verified by: Not specified', `License: ${text(m.license) || 'Not specified'}`];
    const prereqs = list(m.prerequisites).map(id => topicById(id)).filter(Boolean);
    $('reader').classList.toggle('quick-review', quickReview);
    $('reader').innerHTML = `<header class="topic-heading"><p class="eyebrow">${esc(m.subject)} / STUDY NOTES</p><h1>${esc(m.title)}</h1><div class="meta"><span>${esc(m.subject)}</span>${meta.map(s => `<span>${esc(s)}</span>`).join('')}</div></header>
      <div class="reader-actions"><div class="reader-modes" role="group" aria-label="Study mode"><button type="button" data-mode="full" aria-pressed="${!quickReview}">Full Reader</button><button type="button" data-mode="quick" aria-pressed="${quickReview}">Quick Review</button></div><button type="button" id="print-trigger" aria-haspopup="dialog">Print / Save PDF</button><button type="button" id="jump-quiz">Go to quiz</button></div>
      ${text(m.summary) ? `<div class="summary"><span class="eyebrow">THE BIG IDEA</span><p>${esc(m.summary)}</p></div>` : ''}
      ${section('Learning objectives', objectives ? `<ul>${objectives}</ul>` : '', 'data-full-only')}
      ${prereqs.length ? `<p class="when" data-full-only>Related foundations: ${prereqs.map(t => `<a href="#topic=${encodeURIComponent(t.meta.id)}">${esc(t.meta.title)}</a>`).join(' · ')}</p>` : ''}
      ${section('Key terms', terms ? `<ul class="term-list">${terms}</ul>` : '', 'id="terms-section"')}
      ${section('Formula reference', formulas, 'id="formulas-section"')}
      ${!terms && !formulas ? '<p class="sheet-empty">No formulas or key terms are listed for this topic.</p>' : ''}
      <div class="body-content" data-full-only></div>
      ${section('Step-by-step worked problems', problems ? `<button type="button" id="expand-all-problems">Expand All Steps in All Problems</button>${problems}` : '', 'id="worked-section"')}
      <section class="reader-section" id="quiz-section"><h2>Quick check quiz</h2><div id="saved-review" class="hidden"></div><div id="quiz-container"></div><div id="print-full-quiz" class="print-only"></div></section>`;
    try { $('reader').querySelector('.body-content').append(renderMarkdown(topic.body)); }
    catch (error) {
      console.error('Project 001: Markdown rendering failed', error);
      const p = document.createElement('p'); p.textContent = topic.body; p.style.whiteSpace = 'pre-wrap';
      $('reader').querySelector('.body-content').append(p);
      notify('Markdown formatting was unavailable. Plain text is shown instead.');
    }
    startQuiz(topic);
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

  function refreshSavedReview(topic) {
    const box = $('saved-review');
    if (!box) return;
    const count = savedMissed(topic).length;
    box.classList.toggle('hidden', !count || reviewing);
    box.innerHTML = count && !reviewing ? `<p>${count} missed ${count === 1 ? 'question' : 'questions'} saved from earlier practice.</p><button type="button" id="saved-retake" class="primary-btn">Retake Missed Questions (${count})</button>` : '';
  }

  function openPractice(id) {
    const topic = topicById(id);
    if (!topic || !openTopic(id)) return;
    const subset = savedMissed(topic);
    startQuiz(topic, subset.length ? subset : null);
    focusQuiz();
  }

  function copySolution(card) {
    const topic = topicById(state.currentId);
    const problem = list(topic?.meta.worked_problems)[Number(card.dataset.problemIndex)];
    if (!problem) return;
    const message = [`Project 001 — ${topic.meta.title}`, `Problem: ${text(problem.problem)}`, `Given: ${text(problem.given)}`, `Required: ${text(problem.required)}`, ...list(problem.steps).map((step,i) => `Step ${i+1}: ${text(step)}`), `Answer: ${text(problem.answer)}`, ...(text(problem.common_mistakes) ? [`Common mistakes: ${text(problem.common_mistakes)}`] : []), location.href].join('\n');
    copyText(message, 'Worked solution copied.');
  }

  function startQuiz(topic, subset = null) {
    const container = $('quiz-container');
    const isRetake = subset !== null;
    reviewing = isRetake;
    const items = isRetake ? subset : list(topic.meta.quiz);
    refreshSavedReview(topic);
    const printQuiz = $('print-full-quiz');
    // A full-topic printout includes all questions even when studying a missed-only subset.
    const otherQuestions = isRetake ? list(topic.meta.quiz).map((question, index) => ({question, index})).filter(entry => !items.includes(entry.question)) : [];
    printQuiz.innerHTML = otherQuestions.length ? `<h3>Other questions in this topic</h3>${otherQuestions.map(({question:q,index:i}) => `<div class="quiz-card"><strong>${i+1}. ${esc(q.question)}</strong><ol type="A">${list(q.choices).map((c,j) => { const choice = choiceInfo(c,j); return `<li>${esc(choice.letter)}. ${esc(choice.label)}</li>`; }).join('')}</ol></div>`).join('')}` : '';
    if (!items.length) {
      container.innerHTML = '<p class="when">No quiz questions are available for this topic.</p>';
      return;
    }
    let answered = 0;
    const missed = [];
    container.innerHTML = `<p class="quiz-intro">${isRetake ? 'Review the questions you missed. This attempt does not change your saved best score.' : 'Check your understanding. Select one answer per question, then review the explanation.'}</p><div class="quiz-items"></div><div id="quiz-status" role="status" aria-live="polite"><p>0 of ${items.length} answered</p></div>`;
    const area = container.querySelector('.quiz-items');
    const status = $('quiz-status');
    items.forEach((question, index) => {
      const card = document.createElement('section');
      card.className = 'quiz-card';
      card.innerHTML = `<div class="card-kicker"><span>${isRetake ? 'Review question' : 'Question'} ${String(index + 1).padStart(2, '0')} / ${items.length}</span><span class="difficulty">${esc(question.difficulty || 'normal')}</span></div><h3 id="quiz-question-${index}">${esc(question.question)}</h3><div class="choices" role="group" aria-labelledby="quiz-question-${index}"></div><div class="explanation hidden" aria-live="polite"><strong>Why:</strong> ${esc(question.explanation || 'No explanation supplied.')}<div class="copy-explanation-wrap"><button type="button" class="copy-explanation">Copy explanation</button></div></div>`;
      const correctIndex = correctChoiceIndex(question);
      const choices = list(question.choices).map(choiceInfo);
      card.querySelector('.copy-explanation').addEventListener('click', () => copyText([
        `Project 001 — ${topic.meta.title}`, text(question.question),
        `Correct answer: ${choices[correctIndex]?.raw || text(question.answer)}`,
        `Why: ${text(question.explanation) || 'No explanation supplied.'}`, location.href
      ].join('\n'), 'Quiz explanation copied.'));
      const buttons = choices.map((choice, choiceIndex) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'quiz-choice';
        b.innerHTML = `<span class="choice-letter">${esc(choice.letter)}</span><span class="choice-text">${esc(choice.label)}</span><span class="choice-feedback"></span>`;
        b.addEventListener('click', () => {
          if (card.dataset.done) return;
          card.dataset.done = '1';
          answered++;
          const correct = choiceIndex === correctIndex;
          if (!correct) missed.push(question);
          buttons.forEach((choiceButton, i) => {
            choiceButton.disabled = true;
            if (i === correctIndex) {
              choiceButton.classList.add('correct');
              choiceButton.querySelector('.choice-feedback').textContent = 'Correct';
            } else if (i === choiceIndex) {
              choiceButton.classList.add('wrong');
              choiceButton.querySelector('.choice-feedback').textContent = 'Wrong';
            }
          });
          card.querySelector('.explanation').classList.remove('hidden');
          if (answered < items.length) status.innerHTML = `<p>${answered} of ${items.length} answered</p>`;
          else finishQuiz();
          updateProgress();
        });
        card.querySelector('.choices').append(b);
        return b;
      });
      area.append(card);
    });

    function finishQuiz() {
      const correct = items.length - missed.length;
      const pct = Math.round(correct / items.length * 100);
      const id = topic.meta.id;
      const prev = own(state.progress.bestQuiz, id) ? state.progress.bestQuiz[id] : -1;
      if (!isRetake && pct > prev) state.progress.bestQuiz[id] = pct;
      const entries = quizEntries(topic);
      const attemptedIds = new Set(entries.filter(entry => items.includes(entry.question)).map(entry => entry.id));
      const missedIds = entries.filter(entry => missed.includes(entry.question)).map(entry => entry.id);
      const remaining = isRetake ? [...list(state.progress.missedByTopic[id]).filter(qid => !attemptedIds.has(qid)), ...missedIds] : missedIds;
      if (remaining.length) state.progress.missedByTopic[id] = [...new Set(remaining)];
      else delete state.progress.missedByTopic[id];
      if (!state.progress.visited.includes(id)) state.progress.visited.push(id);
      saveProgress(); renderSidebar(); refreshSavedReview(topic);
      status.innerHTML = `<strong>Score: ${correct}/${items.length} (${pct}%)</strong><p>${missed.length ? 'Revisit the concepts below to strengthen your understanding.' : 'All questions answered correctly.'}</p>`;
      if (missed.length) {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'primary-btn';
        button.textContent = `Review Missed Questions (${missed.length})`;
        button.addEventListener('click', () => { startQuiz(topic, missed.slice()); focusQuiz(); });
        status.append(button);
      } else if (isRetake) {
        const button = document.createElement('button'); button.type = 'button'; button.textContent = 'Return to full quiz';
        button.addEventListener('click', () => { startQuiz(topic); focusQuiz(); });
        status.append(button);
      }
    }
  }

  function focusQuiz() {
    const section = $('quiz-section');
    section.scrollIntoView({ block: 'start' });
    section.querySelector('.quiz-choice')?.focus({ preventScroll: true });
    updateProgress();
  }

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
    openTopic(hit.topic.meta.id);
  }

  function showDialog(dialog) {
    if (dialog.open) return;
    closeDrawer(false);
    dialog.classList.remove('hidden');
    dialog.showModal();
  }

  function closeDialog(dialog) {
    if (dialog.open) dialog.close();
    dialog.classList.add('hidden');
  }

  function openSearch() {
    if ($('import-modal').open || $('copy-modal').open || $('print-modal').open) return;
    if (!$('search-modal').open) {
      $('search-input').value = '';
      renderSearch('');
      showDialog($('search-modal'));
    }
    $('search-input').focus();
  }

  function openDrawer() {
    if (!mobile.matches) return;
    $('sidebar').classList.add('is-open');
    $('drawer-backdrop').classList.remove('hidden');
    document.body.classList.add('drawer-open');
    $('menu-toggle').setAttribute('aria-expanded', 'true');
    $('menu-toggle').setAttribute('aria-label', 'Close topic library');
    $('sidebar').setAttribute('role', 'dialog');
    $('sidebar').setAttribute('aria-modal', 'true');
    $('sidebar').inert = false;
    $('topbar').inert = true; $('main-content').inert = true;
    $('drawer-close').focus();
  }

  function closeDrawer(restoreFocus = true) {
    const wasOpen = $('sidebar').classList.contains('is-open');
    $('sidebar').classList.remove('is-open');
    $('drawer-backdrop').classList.add('hidden');
    document.body.classList.remove('drawer-open');
    $('menu-toggle').setAttribute('aria-expanded', 'false');
    $('menu-toggle').setAttribute('aria-label', 'Open topic library');
    $('sidebar').removeAttribute('role'); $('sidebar').removeAttribute('aria-modal');
    $('topbar').inert = false; $('main-content').inert = false;
    if (wasOpen && restoreFocus && mobile.matches) $('menu-toggle').focus();
    $('sidebar').inert = mobile.matches;
  }

  function setTheme(theme, persist = true) {
    const next = theme === 'warm' ? 'warm' : 'white';
    document.documentElement.dataset.theme = next;
    $('theme-label').textContent = next === 'warm' ? 'Paper' : 'White';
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
    if (own(value, 'missedByTopic') && !record(value.missedByTopic)) throw new Error('missedByTopic must be an object');
    return normalizeProgress(value);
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
    const message = topic ? `Project 001 — Free reviewer: ${topic.meta.title} (${topic.meta.subject}) with step-by-step solutions & quiz. No login needed: ${location.href}` : `Project 001 — Free reviewer for Mathematics, Statistics and Physics. No login needed: ${location.href}`;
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
    $('reader').addEventListener('click', e => {
      const pill = e.target.closest('.recall-pill');
      const step = e.target.closest('.reveal-next');
      const topic = e.target.closest('[data-topic]');
      const mode = e.target.closest('[data-mode]');
      const practice = e.target.closest('[data-practice]');
      const expand = e.target.closest('.expand-steps');
      const copy = e.target.closest('.copy-solution');
      if (mode) setReaderMode(mode.dataset.mode);
      else if (practice) openPractice(practice.dataset.practice);
      else if (e.target.closest('#practice-toggle')) {
        const open = $('practice-list').classList.toggle('hidden') === false;
        $('practice-toggle').setAttribute('aria-expanded', String(open));
      }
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
      else if (e.target.closest('#home-search')) openSearch();
    });
    $('mobile-resume').addEventListener('click', e => {
      const topic = e.target.closest('[data-topic]');
      if (topic) openTopic(topic.dataset.topic);
    });
    $('sidebar').addEventListener('click', e => {
      const topic = e.target.closest('[data-topic]');
      if (topic) openTopic(topic.dataset.topic);
    });
    $('menu-toggle').addEventListener('click', () => $('sidebar').classList.contains('is-open') ? closeDrawer() : openDrawer());
    $('drawer-close').addEventListener('click', () => closeDrawer());
    $('drawer-backdrop').addEventListener('click', () => closeDrawer());
    mobile.addEventListener('change', () => closeDrawer(false));
    $('theme-toggle').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'warm' ? 'white' : 'warm'));
    $('export-btn').addEventListener('click', () => copyText(encodeProgress(state.progress), 'Progress code copied.'));
    $('share-btn').addEventListener('click', shareTopic);
    $('print-close').addEventListener('click', () => closeDialog($('print-modal')));
    $('print-full').addEventListener('click', () => printTopic(false));
    $('print-sheet').addEventListener('click', () => printTopic(true));
    window.addEventListener('afterprint', clearPrintMode);
    window.addEventListener('online', updateNetwork);
    window.addEventListener('offline', updateNetwork);
    $('import-btn').addEventListener('click', () => {
      $('import-text').value = ''; $('import-error').classList.add('hidden');
      showDialog($('import-modal')); $('import-text').focus();
    });
    for (const id of ['import-cancel', 'import-close']) $(id).addEventListener('click', () => closeDialog($('import-modal')));
    $('copy-close').addEventListener('click', () => closeDialog($('copy-modal')));
    $('import-form').addEventListener('submit', e => {
      e.preventDefault();
      try {
        const imported = decodeProgress($('import-text').value);
        state.progress = imported;
        const saved = saveProgress();
        if (state.currentId) {
          renderSidebar(); renderResume();
          const topic = topicById(state.currentId);
          if (topic) refreshSavedReview(topic);
        } else renderHome();
        closeDialog($('import-modal'));
        if (saved) notify('Progress imported.');
      } catch (_) {
        $('import-error').textContent = 'Invalid progress code. Paste a valid Project 001 export; your existing progress has not changed.';
        $('import-error').classList.remove('hidden');
        $('import-text').focus();
      }
    });
    for (const dialog of document.querySelectorAll('dialog.modal')) {
      dialog.addEventListener('cancel', e => { e.preventDefault(); closeDialog(dialog); });
      dialog.addEventListener('click', e => { if (e.target === dialog) closeDialog(dialog); });
    }
    document.querySelector('.skip-link').addEventListener('click', e => {
      e.preventDefault(); $('reader').focus(); $('reader').scrollIntoView({ block: 'start' });
    });
    document.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        const dialog = document.querySelector('dialog[open]');
        if (dialog) { e.preventDefault(); closeDialog(dialog); return; }
      }
      if ($('sidebar').classList.contains('is-open')) {
        if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
        if (e.key === 'Tab') {
          const items = [...$('sidebar').querySelectorAll('button:not(:disabled),a[href]')].filter(el => el.getClientRects().length);
          const first = items[0], last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
          return;
        }
      }
      const target = e.target;
      const typing = target instanceof HTMLElement && (target.matches('input,textarea,select') || target.isContentEditable);
      const shortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
      if (shortcut || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        if ($('import-modal').open || $('copy-modal').open || $('print-modal').open) return;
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

  function init() {
    bindEvents();
    closeDrawer(false);
    setTheme(storage.get('p001_theme'), false);
    updateNetwork();
    if (/Mac|iPhone|iPad/i.test(navigator.platform || '')) $('shortcut-label').textContent = '⌘ K';
    loadAllTopics();
  }

  // The scripts are deferred, but this also works if app.js is loaded at the end of body.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
