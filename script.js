// ===== EDIT THESE =====
const CONFIG = {
  // Google Apps Script Web App URL (saves every enquiry to Google Sheet + emails eduvoysrahul@gmail.com)
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycbzLQ9EcG8s2HCO0STHybF2FbNX_-Zwa1N4MYoCWnmtx1q1R_zR1xNDmdX61g1tMZIcX/exec'
};

const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// dark / light theme toggle with persistence
const themeBtn = document.getElementById('themeToggle');
const themeMeta = document.getElementById('themeColor');
const applyTheme = theme => {
  document.documentElement.setAttribute('data-theme', theme);
  const isLight = theme === 'light';
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  }
  if (themeMeta) themeMeta.setAttribute('content', isLight ? '#f8f4ec' : '#050504');
  try { localStorage.setItem('convoys-theme', theme); } catch {}
};
const initialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
applyTheme(initialTheme);
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });
}

// sticky header, top progress bar & circular back-to-top ring
const hdr = document.querySelector('header');
const scrollBar = document.getElementById('scrollBar');
const tt = document.querySelector('.totop');
const ring = document.getElementById('ringProgress');
const ringLen = 2 * Math.PI * 22;

const onScroll = () => {
  const y = scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const pct = Math.min(1, Math.max(0, y / max));

  hdr.classList.toggle('stuck', y > 24);
  if (scrollBar) scrollBar.style.width = `${(pct * 100).toFixed(2)}%`;
  if (ring) ring.style.strokeDashoffset = `${(ringLen * (1 - pct)).toFixed(2)}`;
  tt.classList.toggle('show', y > 520);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

tt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// mobile menu
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
const closeMenu = () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
};
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

// active nav section highlight
const navLinks = [...menu.querySelectorAll('a[href^="#"]')].filter(a => !a.classList.contains('btn'));
const tracked = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-38% 0px -52% 0px' });
tracked.forEach(sec => navIO.observe(sec));

// reveal on scroll with subtle stagger
const rvEls = [...document.querySelectorAll('.rv')];
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
rvEls.forEach(el => io.observe(el));

// venture spotlight glow following cursor
if (!prefersReduced) {
  document.querySelectorAll('.vcard').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });

  // gentle parallax tilt on hero emblem
  const stage = document.getElementById('orbitStage');
  if (stage && matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      stage.style.transform = `translate3d(${dx * 10}px, ${dy * 10}px, 0)`;
    });
    stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
  }
}

// ventures filter tabs
const filterBtns = [...document.querySelectorAll('.f-btn')];
const vcards = [...document.querySelectorAll('.vcard')];
const vGrid = document.querySelector('.ventures-grid');
const applyFilter = cat => {
  filterBtns.forEach(b => {
    const on = b.dataset.filter === cat;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  let nonFutureVisible = 0;
  vcards.forEach(card => {
    const match = cat === 'all' || card.dataset.cat === cat || card.dataset.cat === 'future';
    card.classList.toggle('hidden', !match);
    if (match) {
      card.classList.add('in');
      if (card.dataset.cat !== 'future') nonFutureVisible++;
    }
  });
  if (vGrid) vGrid.classList.toggle('single-match', nonFutureVisible === 1);
};
filterBtns.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

// footer venture links apply matching filter
document.querySelectorAll('[data-jump-cat]').forEach(link => {
  link.addEventListener('click', () => applyFilter(link.dataset.jumpCat));
});

// contact form role chips sync + venture inquiry prefill
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
const roleSelect = form.elements.role;
const roleChips = [...document.querySelectorAll('.r-chip')];

const setRole = value => {
  roleSelect.value = value;
  roleChips.forEach(c => c.classList.toggle('active', c.dataset.pickRole === value));
};
roleChips.forEach(chip => chip.addEventListener('click', () => setRole(chip.dataset.pickRole)));
roleSelect.addEventListener('change', () => setRole(roleSelect.value));

document.querySelectorAll('[data-venture]').forEach(link => {
  link.addEventListener('click', () => {
    const venture = link.dataset.venture;
    if (link.dataset.role) setRole(link.dataset.role);
    if (!form.elements.msg.value.trim()) {
      form.elements.msg.value = `Hi The Convoys Group team, I would like to connect regarding ${venture}.`;
    }
    setTimeout(() => form.elements.name.focus({ preventScroll: true }), 450);
  });
});

// contact form: instant thank-you, email sent in the background
form.addEventListener('submit', e => {
  e.preventDefault();
  if (form._honey.value) return; // spam trap

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    msg.className = 'err';
    msg.textContent = 'Please enter your name and a valid email address.';
    return;
  }

  const data = {
    name,
    email,
    phone: form.elements.phone.value.trim(),
    role: form.elements.role.value,
    message: form.elements.msg.value.trim()
  };

  const btn = form.querySelector('button');
  btn.disabled = true;
  msg.className = 'ok';
  msg.textContent = 'Sending your message...';

  // Send URLSearchParams (simple CORS POST — no preflight on Google Apps Script)
  const params = new URLSearchParams(data);
  fetch(CONFIG.appsScriptUrl, {
    method: 'POST',
    redirect: 'follow',
    body: params
  })
    .then(async r => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const text = await r.text();
      let res = null;
      try { res = JSON.parse(text); } catch {}
      if (res && res.ok === false) throw new Error(res.error || 'Apps Script error');
      form.reset();
      setRole('Entrepreneur');
      msg.className = 'ok';
      msg.textContent = 'Thank you! Your message has been sent. We will get back to you soon.';
    })
    .catch(err => {
      console.error('Form submit error:', err);
      msg.className = 'err';
      msg.textContent = 'Could not send message (' + (err && err.message ? err.message : 'network error') + '). Please check Apps Script deployment access and try again.';
    })
    .finally(() => {
      setTimeout(() => { btn.disabled = false; }, 1200);
    });
});

document.getElementById('yr').textContent = new Date().getFullYear();
