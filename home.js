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
    ['academics','skills','business'].includes(params.get('pillar')) ||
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

function setupQuote() {
  const get = id => document.getElementById(id);
  const fields = ['hours','rate','expenses'].map(get);
  const copy = get('copy-quote');
  const manual = get('quote-text');
  const status = get('copy-status');
  const total = get('quote-total');
  const whole = new Intl.NumberFormat('en-PH');
  const decimal = new Intl.NumberFormat('en-PH', {minimumFractionDigits:2, maximumFractionDigits:2});
  const pesos = cents => '₱' + (cents % 100 ? decimal : whole).format(cents / 100);
  const limits = ['Use 0.01 to 9,999.99 hours.', 'Enter an hourly rate from ₱0.01 to ₱9,999,999.99.',
    'Use ₱0 to ₱9,999,999.99 for expenses.'];
  let quote = '';

  function calculate() {
    status.textContent = '';
    manual.hidden = true;
    manual.value = '';
    const errors = [];
    fields.forEach((field, i) => {
      if (field.validity.valid) {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      } else {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', 'quote-error');
        errors.push(field.validity.stepMismatch
          ? ['Hours','Hourly rate','Expenses'][i] + ' can have up to two decimal places.' : limits[i]);
      }
    });
    get('quote-error').textContent = errors.join(' ');
    copy.disabled = errors.length > 0;
    if (copy.disabled) {
      quote = '';
      get('labor-detail').textContent = 'Work';
      for (const id of ['labor-cost','expense-cost','quote-total']) get(id).textContent = '—';
      return;
    }
    // Multiply hundredths of an hour by centavos, then round the work charge once.
    const [time,rate,cost] = fields.map(f => Math.round(f.valueAsNumber * 100));
    const work = Math.round(time * rate / 100);
    const detail = whole.format(time / 100) + (time === 100 ? ' hour' : ' hours') + ' × ' + pesos(rate);
    get('labor-detail').textContent = detail;
    get('labor-cost').textContent = pesos(work);
    get('expense-cost').textContent = pesos(cost);
    total.textContent = pesos(work + cost);
    total.classList.toggle('large', total.textContent.length > 10);
    quote = ['Project quote', detail + ' = ' + pesos(work), 'Expenses  ' + pesos(cost),
      'Total  ' + total.textContent].join('\n');
  }
  copy.addEventListener('click', async () => {
    const snapshot = quote;
    if (!snapshot) return;
    try {
      await navigator.clipboard.writeText(snapshot);
      if (snapshot === quote) status.textContent = 'Quote copied.';
    } catch {
      if (snapshot !== quote) return;
      manual.value = snapshot;
      manual.hidden = false;
      status.textContent = 'Select and copy the quote below.';
      manual.focus();
      manual.select();
    }
  });
  fields.forEach(field => field.addEventListener('input', calculate));
  addEventListener('pageshow', calculate);
  calculate();
  get('freelance').hidden = false;
  document.querySelector('.tool-link').hidden = false;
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

  setupQuote();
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
