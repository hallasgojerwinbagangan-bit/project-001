const state = {
  topics: [],
  currentId: null,
  progress: JSON.parse(localStorage.getItem("p001_progress") || "{}")
};

if (!state.progress.bestQuiz) state.progress.bestQuiz = {};
if (!state.progress.lastTopic) state.progress.lastTopic = null;

function saveProgress() {
  localStorage.setItem("p001_progress", JSON.stringify(state.progress));
}

function parseTopicFile(raw, path) {
  const clean = raw.replace(/\r\n/g, "\n");
  const m = clean.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!m) return { path, meta: { title: path, subject: "Other" }, body: clean };
  const meta = window.jsyaml.load(m[1]) || {};
  return { path, meta, body: m[2] };
}

function renderRecallPills(md) {
  return md.replace(/\{\{([^|{}]+)\|([^}]+)\}\}/g, (_, term, def) => {
    return `<span class="recall-pill" title="Tap to reveal"><span class="pill-term">${term}</span><span class="pill-def">${def}</span></span>`;
  });
}

async function loadAllTopics() {
  const paths = await fetch("topics.json").then(r => r.json());
  const files = await Promise.all(
    paths.map(p => fetch(p.path).then(r => r.text()).then(t => parseTopicFile(t, p.path)))
  );
  state.topics = files;
  renderSidebar();
  renderResume();
  routeFromHash();
}

function renderSidebar() {
  const nav = document.getElementById("topic-nav");
  nav.innerHTML = "";
  const bySubject = {};
  state.topics.forEach(t => {
    const s = t.meta.subject || "Other";
    (bySubject[s] = bySubject[s] || []).push(t);
  });

  Object.keys(bySubject).forEach(subject => {
    const h = document.createElement("h4");
    h.textContent = subject;
    nav.appendChild(h);
    bySubject[subject].forEach(t => {
      const btn = document.createElement("button");
      btn.className = "nav-item" + (state.currentId === t.meta.id ? " active" : "");
      const best = state.progress.bestQuiz[t.meta.id];
      btn.innerHTML = `${t.meta.title}${best ? `<span class="nav-score">${best}%</span>` : ""}`;
      btn.onclick = () => openTopic(t.meta.id);
      nav.appendChild(btn);
    });
  });
}

function renderResume() {
  const box = document.getElementById("resume-banner");
  const last = state.progress.lastTopic;
  const t = state.topics.find(x => x.meta.id === last);
  if (!t || state.currentId === last) {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");
  box.innerHTML = `<div>Resume where you left off:</div><strong>${t.meta.title}</strong><br><button class="primary-btn" id="resume-btn">Resume →</button>`;
  document.getElementById("resume-btn").onclick = () => openTopic(last);
}

function openTopic(id) {
  const t = state.topics.find(x => x.meta.id === id);
  if (!t) return;
  state.currentId = id;
  state.progress.lastTopic = id;
  saveProgress();
  window.location.hash = `topic=${encodeURIComponent(id)}`;
  renderTopic(t);
  renderSidebar();
  renderResume();
  document.getElementById("reader").scrollTo(0, 0);
  window.scrollTo(0, 0);
}

function renderTopic(t) {
  const m = t.meta;
  const reader = document.getElementById("reader");

  const keyTermsHtml = (m.key_terms || []).map(k =>
    `<li><strong>${k.term}:</strong> ${k.definition}</li>`
  ).join("");

  const formulasHtml = (m.formulas || []).map(f =>
    `<div class="formula-card"><div class="formula-expr">${f.name}: ${f.expr}</div><div class="when">When to use: ${f.when}</div></div>`
  ).join("");

  const bodyHtml = window.marked.parse(renderRecallPills(t.body || ""));

  const problemsHtml = (m.worked_problems || []).map(p => `
    <div class="problem-card" data-problem="${p.id}">
      <h3>Worked Problem</h3>
      <p><strong>Problem:</strong> ${p.problem}</p>
      <p><strong>Given:</strong> ${p.given} · <strong>Required:</strong> ${p.required}</p>
      <div class="steps-wrap">
        ${(p.steps || []).map((s, i) => `<div class="step-item" data-step="${i}">Step ${i + 1}: ${s}</div>`).join("")}
      </div>
      <div class="step-actions">
        <button class="reveal-next" data-problem="${p.id}">Reveal Next Step</button>
      </div>
      <div class="problem-answer hidden">
        <p><strong>Answer:</strong> ${p.answer}</p>
        <p class="when"><strong>Common mistakes:</strong> ${p.common_mistakes || ""}</p>
      </div>
    </div>
  `).join("");

  reader.innerHTML = `
    <h1>${m.title}</h1>
    <div class="meta">${m.subject} · Last verified ${m.last_verified || ""} · License ${m.license || ""}</div>
    <div class="summary"><strong>Summary:</strong> ${m.summary || ""}</div>
    ${keyTermsHtml ? `<h3>Key Terms</h3><ul>${keyTermsHtml}</ul>` : ""}
    ${formulasHtml ? `<h3>Formulas</h3>${formulasHtml}` : ""}
    <div class="body-content">${bodyHtml}</div>
    <h2>Step-by-Step Worked Problems</h2>
    ${problemsHtml}
    <h2>Quick Check Quiz</h2>
    <div id="quiz-container"></div>
  `;

  bindRecallPills();
  bindWorkedProblems();
  startQuiz(t);
}

function bindRecallPills() {
  document.querySelectorAll(".recall-pill").forEach(p => {
    p.onclick = () => p.classList.toggle("revealed");
  });
}

function bindWorkedProblems() {
  document.querySelectorAll(".reveal-next").forEach(btn => {
    btn.onclick = () => {
      const card = btn.closest(".problem-card");
      const next = card.querySelector(".step-item:not(.show)");
      if (next) {
        next.classList.add("show");
        if (!card.querySelector(".step-item:not(.show)")) {
          card.querySelector(".problem-answer").classList.remove("hidden");
          btn.textContent = "All steps shown";
          btn.disabled = true;
        }
      }
    };
  });
}

function startQuiz(topic, subset = null) {
  const container = document.getElementById("quiz-container");
  const items = subset ? subset : (topic.meta.quiz || []);
  let missed = [];
  let answeredCount = 0;
  container.innerHTML = `<p>Answer the questions below. Missed questions can be retaken alone.</p>`;

  items.forEach((q, idx) => {
    const card = document.createElement("div");
    card.className = "quiz-card";
    card.innerHTML = `
      <div><strong>Q${idx + 1} (${q.difficulty || "normal"}):</strong> ${q.question}</div>
      <div class="choices"></div>
      <div class="explanation hidden"><strong>Why:</strong> ${q.explanation || ""}</div>
    `;
    const choicesDiv = card.querySelector(".choices");
    (q.choices || []).forEach(c => {
      const b = document.createElement("button");
      b.className = "quiz-choice";
      b.textContent = c;
      b.onclick = () => {
        if (card.dataset.done) return;
        card.dataset.done = "1";
        answeredCount++;
        const correctLetter = (q.answer || "").trim().toUpperCase();
        const isCorrect = c.trim().toUpperCase().startsWith(correctLetter + ".");
        if (isCorrect) {
          b.classList.add("correct");
        } else {
          b.classList.add("wrong");
          missed.push(q);
        }
        card.querySelector(".explanation").classList.remove("hidden");
        checkQuizDone();
      };
      choicesDiv.appendChild(b);
    });
    container.appendChild(card);
  });

  const status = document.createElement("div");
  status.id = "quiz-status";
  status.style.marginTop = "12px";
  container.appendChild(status);

  function checkQuizDone() {
    if (answeredCount < items.length) return;
    const total = items.length;
    const correct = total - missed.length;
    const pct = Math.round((correct / total) * 100);
    const prev = state.progress.bestQuiz[topic.meta.id] || 0;
    if (!subset && pct > prev) {
      state.progress.bestQuiz[topic.meta.id] = pct;
      saveProgress();
    }
    status.innerHTML = `<p><strong>Score: ${correct}/${total} (${pct}%)</strong></p>`;
    if (missed.length > 0) {
      const retakeBtn = document.createElement("button");
      retakeBtn.className = "primary-btn";
      retakeBtn.textContent = `Review Missed Questions (${missed.length})`;
      retakeBtn.onclick = () => startQuiz(topic, missed.slice());
      status.appendChild(retakeBtn);
    } else {
      status.innerHTML += `<p class="when">Perfect score! All concepts correct.</p>`;
    }
  }
}

function renderSearch(query) {
  const res = document.getElementById("search-results");
  const q = query.trim().toLowerCase();
  if (!q) { res.innerHTML = ""; return; }

  const hits = [];
  state.topics.forEach(t => {
    const titleMatch = (t.meta.title || "").toLowerCase().includes(q);
    const summaryMatch = (t.meta.summary || "").toLowerCase().includes(q);
    const termsMatch = (t.meta.key_terms || []).some(k =>
      k.term.toLowerCase().includes(q) || k.definition.toLowerCase().includes(q)
    );
    const bodyMatch = (t.body || "").toLowerCase().includes(q);
    if (titleMatch || summaryMatch || termsMatch || bodyMatch) {
      hits.push({
        topic: t,
        score: (titleMatch ? 4 : 0) + (termsMatch ? 2 : 0) + (summaryMatch ? 2 : 0) + (bodyMatch ? 1 : 0),
        snippet: t.meta.summary || ""
      });
    }
  });

  hits.sort((a, b) => b.score - a.score);
  res.innerHTML = hits.length
    ? hits.map(h => `
      <div class="search-item" data-id="${h.topic.meta.id}">
        <div><strong>${h.topic.meta.title}</strong> <span class="when">(${h.topic.meta.subject})</span></div>
        <div class="search-snippet">${h.snippet}</div>
      </div>
    `).join("")
    : `<p class="when">No matches found.</p>`;

  res.querySelectorAll(".search-item").forEach(el => {
    el.onclick = () => {
      closeSearch();
      openTopic(el.dataset.id);
    };
  });
}

function openSearch() {
  document.getElementById("search-modal").classList.remove("hidden");
  const input = document.getElementById("search-input");
  input.value = "";
  renderSearch("");
  input.focus();
}
function closeSearch() {
  document.getElementById("search-modal").classList.add("hidden");
}

function routeFromHash() {
  const m = window.location.hash.match(/topic=([^&]+)/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    if (state.topics.find(t => t.meta.id === id)) {
      openTopic(id);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("search-trigger").onclick = openSearch;
  document.getElementById("search-input").oninput = e => renderSearch(e.target.value);
  document.getElementById("search-modal").onclick = e => {
    if (e.target.id === "search-modal") closeSearch();
  };

  document.getElementById("home-btn").onclick = () => {
    state.currentId = null;
    window.location.hash = "";
    document.getElementById("reader").innerHTML = `<div class="empty-state"><h1>Free, calm, no-login reviewer.</h1><p>Press <kbd>Ctrl K</kbd> or <kbd>/</kbd> to search topics.</p></div>`;
  };

  document.getElementById("start-first").onclick = () => openTopic("math-functions");

  document.getElementById("theme-toggle").onclick = () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "warm" ? "white" : "warm";
    html.setAttribute("data-theme", next);
    localStorage.setItem("p001_theme", next);
    document.getElementById("theme-toggle").textContent = `Theme: ${next === "warm" ? "Warm Paper" : "White"}`;
  };
  const savedTheme = localStorage.getItem("p001_theme") || "white";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("theme-toggle").textContent = `Theme: ${savedTheme === "warm" ? "Warm Paper" : "White"}`;

  document.getElementById("export-btn").onclick = () => {
    const code = btoa(JSON.stringify(state.progress));
    navigator.clipboard?.writeText(code);
    alert("Progress code copied to clipboard:\n" + code);
  };
  document.getElementById("import-btn").onclick = () => document.getElementById("import-modal").classList.remove("hidden");
  document.getElementById("import-cancel").onclick = () => document.getElementById("import-modal").classList.add("hidden");
  document.getElementById("import-confirm").onclick = () => {
    try {
      const val = document.getElementById("import-text").value.trim();
      state.progress = JSON.parse(atob(val));
      saveProgress();
      location.reload();
    } catch {
      alert("Invalid progress code.");
    }
  };
  document.getElementById("share-btn").onclick = () => {
    navigator.clipboard?.writeText(window.location.href);
    alert("Link copied: " + window.location.href);
  };

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
    }
  });

  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    document.getElementById("progress-bar").style.width = `${scrolled || 0}%`;
  });

  loadAllTopics();
});
