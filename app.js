<!doctype html>
<html lang="en" data-theme="white" data-current-view="landing" data-workspace-view="landing" data-academic-context="false">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="A free learning workspace for academics, freelance skills and aspiring entrepreneurs.">
  <meta name="color-scheme" content="light">
  <title>HAllWENG TOOL — Academics · Skills · Business</title>
  <script>try { if (localStorage.getItem('p001_theme') === 'warm') document.documentElement.dataset.theme = 'warm'; } catch (_) {}</script>
  <style>svg{width:19px;height:19px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.skip-link:not(:focus){position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}.hidden{display:none!important}</style>
  <link rel="stylesheet" href="./style.css?v=hallweng-20261215-flagship-r1">
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/js-yaml/4.1.0/js-yaml.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
  <script defer src="./app.js?v=hallweng-20261215-flagship-r1"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function () {
      const expected = 'hallweng-20261215-flagship-r1';
      const css = getComputedStyle(document.documentElement).getPropertyValue('--p001-release').trim();
      const js = document.documentElement.dataset.p001AppRelease;
      if (css !== expected || js !== expected) {
        document.getElementById('release-warning').classList.remove('hidden');
      }
    }, { once: true });
  </script>
</head>
<body>
  <a class="skip-link" href="#reader">Skip to reading area</a>
  <div id="progress-bar" role="progressbar" aria-label="Page scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>
  <header class="topbar" id="topbar">
    <div class="brand-group">
      <button id="menu-toggle" class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="sidebar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>Menu</span></button>
      <button id="home-btn" class="brand" type="button" aria-label="HAllWENG TOOL home"><span class="brand-mark" aria-hidden="true">01</span><span class="brand-name">HAllWENG TOOL<small>THE STUDY SPACE</small></span></button>
    </div>
    <button id="search-trigger" class="search-btn" type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><span>Search anything</span><kbd id="shortcut-label">Ctrl K</kbd></button>
    <div class="context-control hidden"><label for="student-context">Study level</label><select id="student-context" aria-label="Student context"><option>Senior High</option><option selected>College (Broad)</option><option>Review for Upcoming College</option></select></div>
    <div id="pillar-indicator" class="pillar-indicator hidden" aria-live="polite"></div>
    <div class="top-actions" aria-label="Study tools">
      <button id="theme-toggle" type="button" title="Switch reading theme"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg><span id="theme-label">White</span></button>
      <button id="share-btn" type="button" title="Share reviewer" aria-label="Share reviewer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 12a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-1 1" transform="translate(1 0) scale(.92)"/></svg><span>Share</span></button>
    </div>
  </header>
  <div class="layout" id="study-layout" data-page="home">
    <div class="library-rail"><button type="button" id="rail-toggle" aria-expanded="false" aria-controls="sidebar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Menu</button></div>
    <aside id="sidebar" class="sidebar" data-view="menu" inert aria-label="HAllWENG TOOL menu">
      <div class="sidebar-heading"><div><p class="eyebrow" id="panel-eyebrow">HAllWENG TOOL</p><h2 id="panel-title">Study space</h2></div><button id="drawer-close" class="icon-btn drawer-close" type="button" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
      <p id="library-count" class="library-count hidden" aria-live="polite"></p>
      <nav id="topic-nav" aria-label="Study menu"><p class="workspace-hint">Choose a pillar to open its workspace.</p></nav>
      <section class="menu-utilities" aria-label="Progress tools"><p class="eyebrow">PROGRESS TOOLS</p>
        <button id="export-btn" type="button" title="Export progress"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/></svg><span>Export Progress</span></button>
        <button id="import-btn" type="button" title="Import progress" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5"/></svg><span>Import Progress</span></button>
        <p class="when">Export copies a progress code. Paste it on another phone/browser to continue where you left off.</p>
      </section>
      <div id="resume-banner" class="resume hidden"></div>
      <div class="sidebar-footer"><span class="status-dot"></span> HAllWENG TOOL · Free to learn.</div>
    </aside>
    <button id="drawer-backdrop" class="drawer-backdrop hidden" type="button" tabindex="-1" aria-label="Close menu"></button>
    <main class="reader-wrap" id="main-content">
      <div class="connection-line" id="connection-line"><span id="network-status" class="network-pill" role="status">Checking connection</span><span id="network-detail"></span></div>
      <div id="release-warning" class="hidden" role="alert">The website files are from different releases or did not load. Refresh the page after the matching HTML, CSS and JavaScript have been deployed.</div>
      <div id="load-warning" class="load-warning hidden" role="status"></div>
      <div id="mobile-resume" class="resume mobile-resume hidden"></div>
      <article id="reader" class="reader" tabindex="-1" aria-busy="true"><div class="empty-state welcome-hub pillar-hub minimal-landing"><h1>Hello there :)</h1><p class="pillar-prompt">What are we building today?</p><nav class="pillar-access" aria-label="Learning pillars"><button type="button" class="pillar-button" id="start-first" data-pillar="academics" aria-label="Academics — Students" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l9-5 9 5-9 5-9-5zm4 3v6c3 3 7 3 10 0v-6m4-3v8"/></svg><strong>Academics</strong></button><button type="button" class="pillar-button" data-pillar="skills" aria-label="Skills — Freelancers" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v3h4v-3"/></svg><strong>Skills</strong></button><button type="button" class="pillar-button" data-pillar="business" aria-label="Business — Aspiring Entrepreneurs" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 16v-4h4v4m2 0V8h4v8m2 0V4h4v12"/></svg><strong>Business</strong></button></nav></div></article>
      <footer class="reader-footer">HAllWENG TOOL <span>Export copies a progress code. Paste it on another phone/browser to continue where you left off.</span></footer>
    </main>
  </div>
  <dialog id="search-modal" class="modal hidden" aria-labelledby="search-title">
    <div class="modal-box search-box">
      <div class="modal-heading"><h2 id="search-title">Find a concept</h2><button class="icon-btn" id="search-close" type="button" aria-label="Close search">×</button></div>
      <div class="search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input id="search-input" type="search" placeholder="Topics, formulas, questions…" autocomplete="off" spellcheck="false" role="combobox" aria-label="Search the topic library" aria-autocomplete="list" aria-expanded="true" aria-controls="search-results"></div>
      <div id="search-count" class="search-count" role="status"></div>
      <div id="search-results" class="search-results" role="listbox" aria-label="Matching topics"></div>
      <div class="search-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></div>
    </div>
  </dialog>
  <dialog id="import-modal" class="modal hidden" aria-labelledby="import-title">
    <form class="modal-box" id="import-form"><div class="modal-heading"><h2 id="import-title">Import progress</h2><button id="import-close" class="icon-btn" type="button" aria-label="Close import">×</button></div><p class="muted">Export copies a progress code. Paste it on another phone/browser to continue where you left off. Import replaces the progress in this browser, including on shared devices.</p><label for="import-text">Progress code</label><textarea id="import-text" rows="5" placeholder="Paste your code here…" spellcheck="false" required></textarea><p id="import-error" class="form-error hidden" role="alert"></p><div class="modal-actions"><button id="import-cancel" type="button">Cancel</button><button id="import-confirm" class="primary-btn" type="submit">Import progress</button></div></form>
  </dialog>
  <dialog id="print-modal" class="modal hidden" aria-labelledby="print-title"><div class="modal-box"><div class="modal-heading"><h2 id="print-title">Print / Save PDF</h2><button id="print-close" class="icon-btn" type="button" aria-label="Close print options">×</button></div><p class="muted">Choose a black-and-white layout. Select Save as PDF in your browser's print screen to keep a copy.</p><div class="print-options"><button id="print-full" type="button" class="primary-btn">Print Full Topic</button><button id="print-sheet" type="button">Print Formula + Key Terms Sheet Only</button></div></div></dialog>
  <dialog id="copy-modal" class="modal hidden" aria-labelledby="copy-title"><div class="modal-box"><div class="modal-heading"><h2 id="copy-title">Copy manually</h2><button id="copy-close" type="button" class="icon-btn" aria-label="Close copy dialog">×</button></div><p>Automatic clipboard access is unavailable. Select and copy the text below.</p><textarea id="copy-text" rows="4" readonly aria-label="Text to copy"></textarea></div></dialog>
  <dialog id="cram-modal" class="modal hidden" aria-labelledby="cram-title">
    <div class="modal-box cram-box"><div class="modal-heading"><div><p class="eyebrow">REVIEW PLAN / QUICK PRACTICE</p><h2 id="cram-title">5-Minute Cram</h2></div><button id="cram-close" class="icon-btn" type="button" aria-label="Close cram drill">×</button></div><div id="cram-content"></div></div>
  </dialog>
  <dialog id="assessment-modal" class="modal hidden assessment-modal" aria-labelledby="assessment-title"><div class="modal-box assessment-box"><div class="modal-heading"><div><p class="eyebrow" id="assessment-topic">ASSESSMENT</p><h2 id="assessment-title">Study practice</h2></div><button type="button" class="icon-btn" id="assessment-close" aria-label="Close assessment">×</button></div><div id="assessment-content"></div></div></dialog>
  <div id="toast" class="toast hidden" role="status" aria-live="polite"></div>
  <noscript><p class="noscript">HAllWENG TOOL needs JavaScript to load topics and run quizzes.</p></noscript>
</body>
</html>
