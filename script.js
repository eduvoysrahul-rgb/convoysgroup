// ===== EDIT THESE =====
const CONFIG = {
  // Google Apps Script Web App URL (saves every enquiry to Google Sheet + emails eduvoysrahul@gmail.com)
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycbzLQ9EcG8s2HCO0STHybF2FbNX_-Zwa1N4MYoCWnmtx1q1R_zR1xNDmdX61g1tMZIcX/exec'
};

// Authentic venture quick-view details derived strictly from brand copy
const VENTURES = {
  eduvoys: {
    num: '01',
    name: 'Eduvoys',
    sector: 'Education & Career Development',
    desc: 'Connecting students and working professionals with educational programs, career guidance, skill development and professional growth opportunities.',
    points: [
      'Educational programs aligned to learner goals',
      'Practical career guidance and direction',
      'Skill development for students and working professionals',
      'Long-term professional growth opportunities'
    ]
  },
  'eduvoys-capital': {
    num: '02',
    name: 'Eduvoys Capital',
    sector: 'Finance, Trading & Learning',
    desc: 'Building a learning-focused financial community around Indian and Forex markets, gold, silver, cryptocurrencies and trading education.',
    points: [
      'Indian equity and Forex market learning community',
      'Precious metals perspectives across gold and silver',
      'Cryptocurrency market literacy and awareness',
      'Structured trading education focused on clarity'
    ]
  },
  'eduvoys-india': {
    num: '03',
    name: 'Eduvoys India',
    sector: 'International Education & Global Opportunities',
    desc: 'Connecting aspiring students with overseas education, international academic programs and global learning opportunities.',
    points: [
      'Overseas education pathways for aspiring students',
      'International academic program guidance',
      'Global learning and exposure opportunities',
      'End-to-end clarity for study-abroad journeys'
    ]
  },
  'convoys-estate': {
    num: '04',
    name: 'Convoys Estate',
    sector: 'Real Estate & Property Solutions',
    desc: 'Exploring opportunities in residential and commercial real estate, property transactions, buying, selling and investments.',
    points: [
      'Residential and commercial property opportunities',
      'Transparent buying and selling support',
      'Structured real estate transaction pathways',
      'Long-term property investment exploration'
    ]
  }
};

const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Brief luxury entrance curtain (never stalls page load)
const preloader = document.getElementById('preloader');
const revealHero = () => {
  if (preloader) preloader.classList.add('done');
  document.body.classList.add('ready');
};
if (prefersReduced) {
  revealHero();
} else {
  const readyTimer = setTimeout(revealHero, 680);
  addEventListener('load', () => {
    clearTimeout(readyTimer);
    setTimeout(revealHero, 220);
  }, { once: true });
}

// Dark / light theme toggle with persistence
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
applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });
}

// Refined cursor aura (desktop fine pointers only)
if (!prefersReduced && matchMedia('(pointer: fine)').matches) {
  const dot = document.getElementById('cursorDot');
  const ringEl = document.getElementById('cursorRing');
  if (dot && ringEl) {
    let mx = -100, my = -100, rx = -100, ry = -100, started = false;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
      if (!started) {
        rx = mx; ry = my; started = true;
        document.body.classList.add('cursor-on');
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on'));
    document.addEventListener('mouseenter', () => { if (started) document.body.classList.add('cursor-on'); });

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ringEl.style.left = `${rx}px`;
      ringEl.style.top = `${ry}px`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.querySelectorAll('a,button,.vcard,.r-chip,.bridge-node').forEach(el => {
      el.addEventListener('pointerenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('pointerleave', () => document.body.classList.remove('cursor-hover'));
    });
  }
}

// Sticky header, top progress bar, circular back-to-top ring & subtle scroll parallax
const hdr = document.querySelector('header');
const scrollBar = document.getElementById('scrollBar');
const tt = document.querySelector('.totop');
const ring = document.getElementById('ringProgress');
const ringLen = 2 * Math.PI * 22;
const heroGlow = document.getElementById('heroGlow');
const footerWm = document.getElementById('footerWatermark');
const railDots = [...document.querySelectorAll('.cr-dot')];

const onScroll = () => {
  const y = scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const pct = Math.min(1, Math.max(0, y / max));

  hdr.classList.toggle('stuck', y > 24);
  if (scrollBar) scrollBar.style.width = `${(pct * 100).toFixed(2)}%`;
  if (ring) ring.style.strokeDashoffset = `${(ringLen * (1 - pct)).toFixed(2)}`;
  tt.classList.toggle('show', y > 520);

  if (!prefersReduced) {
    if (heroGlow && y < 1200) heroGlow.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
    if (footerWm) {
      const distBottom = max - y;
      if (distBottom < 700) footerWm.style.transform = `translateX(-50%) translateY(${(distBottom * 0.06).toFixed(1)}px)`;
    }
  }

  if (y < 260 && railDots.length) {
    railDots.forEach(d => d.classList.toggle('active', d.dataset.sec === 'top'));
  }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

tt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// Mobile menu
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

// Active nav & chapter rail section highlight
const navLinks = [...menu.querySelectorAll('a[href^="#"]')].filter(a => !a.classList.contains('btn'));
const tracked = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    railDots.forEach(d => d.classList.toggle('active', d.dataset.sec === entry.target.id));
  });
}, { rootMargin: '-38% 0px -52% 0px' });
tracked.forEach(sec => navIO.observe(sec));

// Scroll reveal
const rvEls = [...document.querySelectorAll('.rv')];
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
rvEls.forEach(el => io.observe(el));

// Card cursor spotlight & subtle medallion parallax
if (!prefersReduced) {
  document.querySelectorAll('.vcard').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });

  const stage = document.getElementById('orbitStage');
  if (stage && matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      stage.style.transform = `translate3d(${dx * 11}px, ${dy * 11}px, 0)`;
    });
    stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
  }

  // Tactile magnetic micro-lift on primary CTA buttons & theme toggle
  if (matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn.solid, .theme-toggle').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.14;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - 1.5).toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
}

// Ventures filter tabs with animated sliding gold thumb
const filterBtns = [...document.querySelectorAll('.f-btn')];
const filterThumb = document.getElementById('filterThumb');
const vcards = [...document.querySelectorAll('.vcard')];
const vGrid = document.querySelector('.ventures-grid');

const moveThumb = activeBtn => {
  if (!filterThumb || !activeBtn) return;
  filterThumb.style.width = `${activeBtn.offsetWidth}px`;
  filterThumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
};

const applyFilter = cat => {
  let activeBtn = null;
  filterBtns.forEach(b => {
    const on = b.dataset.filter === cat;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
    if (on) activeBtn = b;
  });
  moveThumb(activeBtn);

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
addEventListener('resize', () => moveThumb(filterBtns.find(b => b.classList.contains('active'))), { passive: true });
requestAnimationFrame(() => moveThumb(filterBtns.find(b => b.classList.contains('active'))));

document.querySelectorAll('[data-jump-cat]').forEach(link => {
  link.addEventListener('click', () => applyFilter(link.dataset.jumpCat));
});

// Venture quick-view luxury modal
const modal = document.getElementById('ventureModal');
const vmNum = document.getElementById('vmNum');
const vmSector = document.getElementById('vmSector');
const vmTitle = document.getElementById('vmTitle');
const vmDesc = document.getElementById('vmDesc');
const vmPoints = document.getElementById('vmPoints');
const vmCta = document.getElementById('vmCta');

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
};

const openModal = id => {
  const v = VENTURES[id];
  if (!v || !modal) return;
  vmNum.textContent = v.num;
  vmSector.textContent = v.sector;
  vmTitle.textContent = v.name;
  vmDesc.textContent = v.desc;
  vmPoints.innerHTML = '';
  v.points.forEach(pt => {
    const li = document.createElement('li');
    li.textContent = pt;
    vmPoints.appendChild(li);
  });
  vmCta.dataset.venture = v.name;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
};

document.querySelectorAll('[data-open-venture]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.openVenture));
});
document.querySelectorAll('[data-close-modal]').forEach(el => {
  el.addEventListener('click', closeModal);
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMenu();
    closeModal();
  }
});

// Contact form role chips sync + venture inquiry prefill
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');
const btnLabel = submitBtn.querySelector('.btn-label');
const roleSelect = form.elements.role;
const roleChips = [...document.querySelectorAll('.r-chip')];

const setRole = value => {
  roleSelect.value = value;
  roleChips.forEach(c => c.classList.toggle('active', c.dataset.pickRole === value));
};
roleChips.forEach(chip => chip.addEventListener('click', () => setRole(chip.dataset.pickRole)));
roleSelect.addEventListener('change', () => setRole(roleSelect.value));

const prefillVenture = (venture, role) => {
  if (role) setRole(role);
  if (venture && !form.elements.msg.value.trim()) {
    form.elements.msg.value = `Hi The Convoys Group team, I would like to connect regarding ${venture}.`;
  }
  setTimeout(() => form.elements.name.focus({ preventScroll: true }), 450);
};

document.querySelectorAll('[data-venture]').forEach(link => {
  link.addEventListener('click', () => prefillVenture(link.dataset.venture, link.dataset.role));
});
if (vmCta) {
  vmCta.addEventListener('click', () => prefillVenture(vmCta.dataset.venture));
}

const showFormMsg = (type, text) => {
  msg.className = type;
  const icon = type === 'ok'
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>';
  msg.innerHTML = icon + '<span></span>';
  msg.querySelector('span').textContent = text;
};

// Contact form submit -> Google Apps Script Web App
form.addEventListener('submit', e => {
  e.preventDefault();
  if (form._honey.value) return;

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    showFormMsg('err', 'Please enter your name and a valid email address.');
    return;
  }

  const data = {
    name,
    email,
    phone: form.elements.phone.value.trim(),
    role: form.elements.role.value,
    message: form.elements.msg.value.trim()
  };

  submitBtn.disabled = true;
  submitBtn.classList.add('loading');
  btnLabel.textContent = 'Sending...';
  msg.className = '';
  msg.innerHTML = '';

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
      showFormMsg('ok', 'Thank you! Your message has been sent. We will get back to you soon.');
    })
    .catch(err => {
      console.error('Form submit error:', err);
      showFormMsg('err', 'Could not send message (' + (err && err.message ? err.message : 'network error') + '). Please check Apps Script deployment access and try again.');
    })
    .finally(() => {
      submitBtn.classList.remove('loading');
      btnLabel.textContent = 'Send message';
      setTimeout(() => { submitBtn.disabled = false; }, 900);
    });
});

document.getElementById('yr').textContent = new Date().getFullYear();
