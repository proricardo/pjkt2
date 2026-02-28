/* =========================================================
   PROJEKT — script.js
   ========================================================= */

/* ---------- Particle Network Canvas ---------- */
(function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles, raf;
  const mouse = { x: null, y: null };
  const COLORS = ['#818CF8', '#A78BFA', '#6366F1', '#F97316'];
  const COUNT = window.innerWidth > 768 ? 70 : 35;
  const LINK_DIST = 130;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function () {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.r  = Math.random() * 1.8 + 0.8;
    this.a  = Math.random() * 0.5 + 0.2;
    this.c  = COLORS[Math.floor(Math.random() * COLORS.length)];
  };
  Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W) this.vx *= -1;
    if (this.y < 0 || this.y > H) this.vy *= -1;
    if (mouse.x !== null) {
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const d  = Math.hypot(dx, dy);
      if (d < 90) {
        const f = (90 - d) / 90;
        this.x += dx * f * 0.018;
        this.y += dy * f * 0.018;
      }
    }
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.c + Math.round(this.a * 255).toString(16).padStart(2, '0');
    ctx.fill();
  };

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.hypot(dx, dy);
        if (d < LINK_DIST) {
          const op = (1 - d / LINK_DIST) * 0.28;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(129,140,248,${op})`;
          ctx.lineWidth   = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(loop);
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, () => new Particle());
    if (raf) cancelAnimationFrame(raf);
    loop();
  }

  window.addEventListener('resize', init);
  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  // Pause when off-screen (perf)
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { if (!raf) loop(); }
    else { cancelAnimationFrame(raf); raf = null; }
  });
  obs.observe(canvas);

  init();
})();

/* ---------- Nav scroll behaviour ---------- */
(function initNav() {
  const nav    = document.getElementById('nav');
  const bar    = document.querySelector('.announcement-bar');
  const toggle = document.getElementById('nav-toggle');
  const mobile = document.getElementById('nav-mobile');
  const links  = mobile ? mobile.querySelectorAll('a') : [];

  function onScroll() {
    const scrolled = window.scrollY > 20;
    nav.classList.toggle('scrolled', scrolled);
    if (bar) bar.style.transform = scrolled ? 'translateY(-100%)' : '';
  }

  toggle && toggle.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.forEach(a => a.addEventListener('click', () => {
    mobile.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---------- Scroll Reveal ---------- */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
})();

/* ---------- Stat Counter ---------- */
(function initCounters() {
  const els = document.querySelectorAll('.stat-number[data-target]');
  if (!els.length) return;
  function animateCount(el, target) {
    let start = 0;
    const dur  = 1800;
    const step = timestamp => {
      if (!start) start = timestamp;
      const prog = Math.min((timestamp - start) / dur, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      el.textContent = Math.floor(ease * target);
      if (prog < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target, +e.target.dataset.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
})();

/* ---------- Smooth Scroll (anchor links) ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const bar    = document.querySelector('.announcement-bar');
      const nav    = document.getElementById('nav');
      const offset = (bar ? bar.offsetHeight : 0) + (nav ? nav.offsetHeight : 0) + 16;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});

/* ---------- WhatsApp FAB ---------- */
(function initFab() {
  const fab = document.getElementById('whatsapp-fab');
  if (!fab) return;
  window.addEventListener('scroll', () => {
    fab.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
})();

/* ---------- Contact Form ---------- */
(function initForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = 'Enviando…';
    btn.disabled = true;

    // Simulated submission — replace with actual endpoint / EmailJS / Formspree
    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.style.display = 'flex';
    }, 1200);
  });
})();

/* ---------- Active nav link on scroll ---------- */
(function initActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => obs.observe(s));
})();
