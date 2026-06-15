'use strict';

/* ══ CURSOR ══ */
const curDot  = document.getElementById('curDot');
const curRing = document.getElementById('curRing');
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let rx = mx, ry = my;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('mouseleave', () => { curDot.classList.add('hidden'); curRing.classList.add('hidden'); });
document.addEventListener('mouseenter', () => { curDot.classList.remove('hidden'); curRing.classList.remove('hidden'); });

document.querySelectorAll('a,button,.pc,.ais-item,.svc-card').forEach(el => {
  el.addEventListener('mouseenter', () => curRing.classList.add('big'));
  el.addEventListener('mouseleave', () => curRing.classList.remove('big'));
});

(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  curDot.style.left  = mx + 'px';
  curDot.style.top   = my + 'px';
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

/* ══ NAV ══ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 60);
}, { passive: true });

/* ══ BURGER ══ */
const burger = document.getElementById('burger');
const mob    = document.getElementById('mob');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mob.classList.toggle('open');
  document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
});
mob.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    mob.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ══ HERO BG SCALE IN ══ */
const heroBgImg = document.getElementById('heroBgImg');
if (heroBgImg) {
  if (heroBgImg.complete) heroBgImg.classList.add('loaded');
  else heroBgImg.addEventListener('load', () => heroBgImg.classList.add('loaded'));
}

/* ══ HERO BIG TEXT ══ */
const heroBig = document.getElementById('heroBig');
if (heroBig) setTimeout(() => heroBig.classList.add('in'), 200);

/* ══ COUNTERS ══ */
function animCount(el) {
  const target = +el.dataset.n;
  const dur = 1600;
  const start = performance.now();
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(ease * target);
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
let countedHero = false;
const heroObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countedHero) {
    countedHero = true;
    document.querySelectorAll('.cnt').forEach(animCount);
  }
}, { threshold: .3 });
const heroSection = document.getElementById('hero');
if (heroSection) heroObs.observe(heroSection);

/* ══ TEXT SCRAMBLE ══ */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

function scramble(el, finalText, duration = 900) {
  let start = null;
  const len = finalText.length;
  function frame(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const revealed = Math.floor(progress * len);
    let out = '';
    for (let i = 0; i < len; i++) {
      if (finalText[i] === ' ') { out += ' '; continue; }
      if (i < revealed) {
        out += finalText[i];
      } else {
        out += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
    }
    el.textContent = out;
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = finalText;
  }
  requestAnimationFrame(frame);
}

/* ══ REVEAL + SCRAMBLE on scroll ══ */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('in');
    // Scramble section titles
    if (el.classList.contains('section-title') || el.classList.contains('contact-title')) {
      const plain = el.textContent.trim();
      if (plain.length < 80) scramble(el, plain, 800);
    }
    revObs.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.rv').forEach(el => revObs.observe(el));

/* ══ MANIFESTO LINES ══ */
const manifestoObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    manifestoObs.unobserve(entry.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll('[data-manifesto]').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.12) + 's';
  manifestoObs.observe(el);
});

/* ══ MAGNETIC BUTTONS ══ */
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
    btn.style.transform  = 'translate(0,0)';
    setTimeout(() => btn.style.transition = '', 500);
  });
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform .1s linear';
  });
});

/* ══ VIDEO HOVER in portfolio ══ */
document.querySelectorAll('.pc').forEach(card => {
  const vid = card.querySelector('video');
  if (!vid) return;
  card.addEventListener('mouseenter', () => { vid.play().catch(() => {}); });
  card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
});

/* ══ VIDEO HOVER in alive photos ══ */
document.querySelectorAll('.av').forEach(card => {
  const vid = card.querySelector('video');
  if (!vid) return;
  card.addEventListener('mouseenter', () => { vid.play().catch(() => {}); });
  card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
});

/* ══ SERVICE CARDS — 3D TILT ══ */
document.querySelectorAll('.svc-card').forEach(card => {
  card.style.transition = 'background .4s, transform .1s linear';

  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const cx    = rect.left + rect.width  / 2;
    const cy    = rect.top  + rect.height / 2;
    const dx    = (e.clientX - cx) / (rect.width  / 2);
    const dy    = (e.clientY - cy) / (rect.height / 2);
    const tiltX =  dy * 5;   // max 5°
    const tiltY = -dx * 5;
    card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.015)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'background .4s var(--ease), transform .5s cubic-bezier(.16,1,.3,1)';
    card.style.transform  = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
    setTimeout(() => card.style.transition = 'background .4s var(--ease)', 500);
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'background .4s var(--ease), transform .1s linear';
  });
});


/* ══ DRAG SCROLL (portfolio + AI showcase) ══ */
function makeDraggable(el) {
  if (!el) return;
  let isDown = false, startX, scrollLeft;
  let velX = 0, lastX = 0, lastT = 0;
  let animId;

  el.addEventListener('mousedown', e => {
    isDown = true; el.classList.add('drag');
    startX = e.pageX - el.offsetLeft;
    scrollLeft = el.scrollLeft;
    velX = 0; lastX = e.pageX; lastT = Date.now();
    cancelAnimationFrame(animId);
  });
  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false; el.classList.remove('drag');
    // Momentum
    (function momentum() {
      if (Math.abs(velX) < 0.5) return;
      velX *= 0.94;
      el.scrollLeft -= velX;
      animId = requestAnimationFrame(momentum);
    })();
  });
  window.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.5;
    el.scrollLeft = scrollLeft - walk;
    const now = Date.now();
    const dt = now - lastT || 1;
    velX = (e.pageX - lastX) / dt * 16;
    lastX = e.pageX; lastT = now;
  });

  // Touch
  let touchStartX, touchScrollLeft;
  el.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].pageX;
    touchScrollLeft = el.scrollLeft;
  }, { passive: true });
  el.addEventListener('touchmove', e => {
    const dx = touchStartX - e.touches[0].pageX;
    el.scrollLeft = touchScrollLeft + dx;
  }, { passive: true });
}

makeDraggable(document.getElementById('portOuter'));
makeDraggable(document.getElementById('aisScroll'));
makeDraggable(document.getElementById('aliveScroll'));

/* ══ FLOAT CTA ══ */
const fcta = document.getElementById('fcta');
window.addEventListener('scroll', () => {
  fcta.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
}, { passive: true });

/* ══ PARALLAX on hero bg ══ */
window.addEventListener('scroll', () => {
  if (!heroBgImg) return;
  const y = window.scrollY;
  heroBgImg.style.transform = `scale(1) translateY(${y * 0.18}px)`;
}, { passive: true });
