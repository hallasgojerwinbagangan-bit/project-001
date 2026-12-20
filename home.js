'use strict';

// Honor the explicit Study Hub choice on return, including back-forward cache.
function syncReadingTheme() {
  let theme;
  try { theme = localStorage.getItem('p001_theme'); } catch {}
  const dark = theme === 'dark' || (!theme && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#11231f' : '#faf6ea';
}
syncReadingTheme();
addEventListener('pageshow', syncReadingTheme);

// Keep shared URLs local. The Hub validates the lesson or pack itself.
function forwardStudyLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (!(params.get('topic') || params.get('pack') ||
    params.get('pillar') === 'academics' ||
    ['trust','portfolio'].includes(params.get('view')))) return false;
  const hub = new URL('./study-hub/', location.href);
  hub.search = location.search;
  hub.hash = location.hash;
  location.replace(hub);
  return true;
}

// Keep native swipe, wheel and keyboard scrolling. One paint per frame at most.
function setupParallax() {
  const art = document.querySelector('.press');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let previous = -1;
  function paint() {
    frame = 0;
    const distance = Math.min(800, Math.max(0, window.scrollY));
    if (previous === distance) return;
    previous = distance;
    art.style.setProperty('--picture-y', distance * .05 + 'px');
    art.style.setProperty('--sheet-y', distance * .025 + 'px');
    art.style.setProperty('--receipt-y', distance * -.075 + 'px');
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function syncMotion() {
    if (reduced.matches) {
      removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      addEventListener('scroll', schedule, {passive:true});
      schedule();
    }
  }
  reduced.addEventListener?.('change', syncMotion);
  syncMotion();
}

function setupHome() {
  const byId = id => document.getElementById(id);
  let pages = 10;
  function update(delta) {
    pages = Math.min(99, Math.max(1, pages + delta));
    byId('qty').textContent = pages;
    byId('mult').textContent = pages + ' × ₱2';
    byId('amount').textContent = '₱' + pages * 2;
    byId('total').textContent = '₱' + (pages * 2 + 3);
    byId('summary').textContent = pages + (pages === 1 ? ' page costs ' : ' pages cost ') + byId('total').textContent;
    byId('less').disabled = pages === 1;
    byId('more').disabled = pages === 99;
  }
  byId('less').onclick = () => update(-1);
  byId('more').onclick = () => update(1);
  byId('less').hidden = byId('more').hidden = false;
  byId('hint').textContent = 'Try changing the page count.';

  const dialog = byId('panel');
  if (dialog.showModal) {
    byId('close').onclick = () => dialog.close();
    for (const button of document.querySelectorAll('[data-about]')) {
      button.onclick = () => dialog.showModal();
      button.hidden = false;
    }
  }

  setupParallax();

  // No reveal animation is needed for access. A missed callback leaves the content readable.
  if (window.IntersectionObserver && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('fresh');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
  }
}

addEventListener('hashchange', forwardStudyLink);
if (!forwardStudyLink()) setupHome();
