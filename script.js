// ============================================
// TIMELINE SCRUB BAR + TIMECODE READOUT
// ============================================
(function () {
  const fill = document.getElementById('scrubFill');
  const head = document.getElementById('scrubHead');
  const readout = document.getElementById('tcReadout');
  const TOTAL_SECONDS = 190; // fictional project duration for the timecode motif

  function formatTC(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);
    const f = Math.floor((totalSeconds % 1) * 30);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  }

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    fill.style.width = (progress * 100) + '%';
    head.style.left = (progress * 100) + '%';
    readout.textContent = formatTC(progress * TOTAL_SECONDS);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ============================================
// MOBILE NAV TOGGLE
// ============================================
(function () {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });
})();

// ============================================
// REEL VIDEOS: click to open fullscreen with sound
// ============================================
(function () {
  const frames = document.querySelectorAll('.phone-frame');
  const lightbox = document.getElementById('videoLightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');
  if (!lightbox || !lightboxVideo) return;

  function openLightbox(src, poster) {
    lightboxVideo.src = src;
    if (poster) lightboxVideo.poster = poster;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lightboxVideo.currentTime = 0;
    lightboxVideo.muted = false;
    lightboxVideo.play().catch(() => {});
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
  }

  frames.forEach((frame) => {
    const video = frame.querySelector('video');
    frame.addEventListener('click', () => {
      openLightbox(video.currentSrc || video.getAttribute('src'), video.poster);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
})();

// ============================================
// REEL RAIL: arrow navigation
// ============================================
(function () {
  const wrap = document.getElementById('reelRailWrap');
  const prevBtn = document.getElementById('railPrev');
  const nextBtn = document.getElementById('railNext');
  if (!wrap || !prevBtn || !nextBtn) return;

  function step() {
    return wrap.clientWidth * 0.75;
  }

  prevBtn.addEventListener('click', () => {
    wrap.scrollBy({ left: -step(), behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    wrap.scrollBy({ left: step(), behavior: 'smooth' });
  });
})();

// ============================================
// RUBRO FILTER
// ============================================
(function () {
  const bar = document.getElementById('rubroFilter');
  const wrap = document.getElementById('reelRailWrap');
  if (!bar || !wrap) return;
  const chips = bar.querySelectorAll('.rubro-chip');
  const cards = document.querySelectorAll('#reelRail .reel-card');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.classList.toggle('is-active', c === chip));
      cards.forEach((card) => { card.hidden = !(f === 'all' || card.dataset.rubro === f); });
      wrap.scrollTo({ left: 0 });
    });
  });
})();

// ============================================
// FAQ ACCORDION
// ============================================
(function () {
  const items = document.querySelectorAll('.faq-item');

  items.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
})();

// ============================================
// SCROLL REVEAL
// ============================================
(function () {
  const targets = document.querySelectorAll(
    '.section-head, .service-card, .gallery-item, .reel-card, .contact-title, .contact-section .section-sub, .contact-actions, .plan-card, .time-note, .ba-card, .feedback-item'
  );
  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach((el) => observer.observe(el));
})();
