'use strict';

// Keep shared URLs local. The Hub validates the lesson or pack itself.
function forwardStudyLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (!(params.get('topic') || params.get('pack') ||
    ['academics','skills','business'].includes(params.get('pillar')) ||
    ['trust','portfolio'].includes(params.get('view')))) return false;
  const hub = new URL('./study-hub/', location.href);
  hub.search = location.search;
  hub.hash = location.hash;
  location.replace(hub);
  return true;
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
  byId('hint').textContent = 'Change the page count to see which part of the price stays the same.';

  const dialog = byId('panel');
  if (dialog.showModal) {
    byId('close').onclick = () => dialog.close();
    for (const button of document.querySelectorAll('[data-about]')) {
      button.onclick = () => dialog.showModal();
      button.hidden = false;
    }
  }

  // Nothing starts hidden. A missed callback leaves the content readable.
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
