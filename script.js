/**
 * ============================================================================
 *  ARJUN & SRAVANI — ROYAL SOUTH INDIAN DIGITAL WEDDING INVITATION
 *  Interactive Engine, GSAP Choreography, Audio Synth & Card Exporter
 * ============================================================================
 */
(() => {
  'use strict';

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (id) => document.getElementById(id);

  /* --------------------------------------------------------------------------
   * 1. Toast Feedback Helper
   * ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const el = $('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3000);
  }

  /* --------------------------------------------------------------------------
   * 2. Apply Theme & Hydrate DOM from config.js
   * ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement.style;
    const map = {
      maroon: '--maroon',
      maroonDeep: '--maroon-deep',
      gold: '--gold',
      goldLight: '--gold-light',
      goldDark: '--gold-dark',
      ivory: '--ivory',
      ivoryWarm: '--ivory-warm',
      emerald: '--emerald',
      emeraldLight: '--emerald-light',
      ink: '--ink',
      inkMuted: '--ink-muted'
    };
    Object.entries(map).forEach(([key, cssVar]) => {
      if (theme[key]) root.setProperty(cssVar, theme[key]);
    });
  }

  function setText(id, value) {
    const el = $(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  function setImage(id, src, alt) {
    const el = $(id);
    if (!el || !src) return;
    el.src = src;
    if (alt !== undefined) el.alt = alt;
  }

  function buildMandalaRingPetals() {
    const group = document.querySelector('.mandala-petals');
    if (!group) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (360 / count) * i;
      const petal = document.createElementNS(svgNS, 'path');
      petal.setAttribute('d', 'M110 8 C116 20 116 28 110 34 C104 28 104 20 110 8 Z');
      petal.setAttribute('fill', 'none');
      petal.setAttribute('stroke', 'currentColor');
      petal.setAttribute('stroke-width', '1.1');
      petal.setAttribute('transform', `rotate(${angle} 110 110)`);
      group.appendChild(petal);
    }
  }

  function hydrateContent() {
    applyTheme(cfg.theme);
    buildMandalaRingPetals();

    document.title = `${cfg.couple.displayNames} — Wedding Invitation | ${cfg.couple.weddingDateLabel}`;

    // Opening Doors
    setText('open-top-line', cfg.opening.topLine);
    setText('open-monogram', cfg.opening.monogram);
    setText('open-bottom-line', cfg.opening.bottomLine);
    setText('open-btn-label', cfg.opening.buttonLabel);
    setImage('mandap-reveal-img', cfg.opening.mandapRevealImage, '');
    setImage('door-img-left', cfg.opening.doorPanelImage, '');
    setImage('door-img-right', cfg.opening.doorPanelImage, '');

    // Hero
    setImage('hero-couple-img', cfg.hero.image, `${cfg.couple.displayNames} in traditional South Indian wedding attire`);
    setText('hero-tagline', cfg.hero.tagline);
    setText('hero-couple-title', cfg.hero.coupleTitle);
    setText('hero-date', cfg.hero.dateText);
    setText('hero-location', cfg.hero.locationText);
    setText('hero-scroll-hint', cfg.hero.scrollHint);

    // Divine Blessings
    setImage('ganesha-img', cfg.blessings.ganeshaImage, 'Lord Ganesha auspicious illustration');
    setText('blessings-telugu', cfg.blessings.teluguHeading);
    setText('blessings-message', cfg.blessings.message);
    setText('blessings-subnote', cfg.blessings.subNote);
    setImage('sacred-union-accent-img', cfg.blessings.sacredUnionAccent, '');

    // Meet the Bride & Groom
    setText('couple-eyebrow', cfg.coupleSection.eyebrow);
    setText('couple-title', cfg.coupleSection.title);
    setText('groom-label', cfg.coupleSection.groomLabel);
    setText('bride-label', cfg.coupleSection.brideLabel);
    setText('groom-full-name', cfg.couple.groomFull);
    setText('bride-full-name', cfg.couple.brideFull);
    setText('groom-parents', cfg.couple.groomRelationLine);
    setText('bride-parents', cfg.couple.brideRelationLine);
    setText('groom-intro', cfg.couple.groomIntro);
    setText('bride-intro', cfg.couple.brideIntro);
    setText('couple-transition-line', cfg.coupleSection.transitionLine);
    setImage('groom-portrait-img', cfg.coupleSection.groomImage, `Portrait of groom ${cfg.couple.groomFull}`);
    setImage('bride-portrait-img', cfg.coupleSection.brideImage, `Portrait of bride ${cfg.couple.brideFull}`);

    // Families
    setText('families-eyebrow', cfg.families.eyebrow);
    setText('families-title', cfg.families.title);
    setText('families-subtitle', cfg.families.subtitle);

    const gf = cfg.families.groomFamily;
    setImage('groom-family-img', gf.image, gf.familyName);
    setText('groom-family-side', gf.sideLabel);
    setText('groom-family-name', gf.familyName);
    setText('groom-family-parents', gf.parents);
    setText('groom-family-message', gf.message);
    setText('groom-family-origin', gf.hostedBy);

    const bf = cfg.families.brideFamily;
    setImage('bride-family-img', bf.image, bf.familyName);
    setText('bride-family-side', bf.sideLabel);
    setText('bride-family-name', bf.familyName);
    setText('bride-family-parents', bf.parents);
    setText('bride-family-message', bf.message);
    setText('bride-family-origin', bf.hostedBy);

    // Gallery
    setText('gallery-eyebrow', cfg.gallery.eyebrow);
    setText('gallery-title', cfg.gallery.title);
    setText('gallery-subtitle', cfg.gallery.subtitle);
    renderGallery();

    // Events Timeline
    setText('events-eyebrow', cfg.events.eyebrow);
    setText('events-title', cfg.events.title);
    setText('events-subtitle', cfg.events.subtitle);
    renderTimeline();

    // Countdown
    setText('countdown-eyebrow', cfg.countdown.eyebrow);
    setText('countdown-heading', cfg.countdown.heading);
    setText('countdown-subtext', cfg.countdown.subtext);
    setText('countdown-complete-title', cfg.countdown.completedTitle);
    setText('countdown-complete-message', cfg.countdown.completedMessage);

    // Venue
    setText('venue-eyebrow', cfg.venue.eyebrow);
    setText('venue-name', cfg.venue.name);
    setText('venue-city', cfg.venue.city);
    setText('venue-address', cfg.venue.addressLine);
    setText('venue-landmark', cfg.venue.landmark);
    setImage('venue-photo-img', cfg.venue.image, `${cfg.venue.name}, ${cfg.venue.city}`);
    const dirBtn = $('btn-directions');
    if (dirBtn) dirBtn.href = cfg.venue.mapsUrl;
    const demoNote = $('venue-demo-note');
    if (demoNote) {
      demoNote.textContent = cfg.venue.mapsDemoNotice || '';
      demoNote.hidden = !cfg.venue.mapsIsDemo;
    }

    // Traditional Wedding Card
    setText('card-eyebrow', cfg.weddingCard.eyebrow);
    setText('card-title', cfg.weddingCard.title);
    setText('card-envelope-prompt', cfg.weddingCard.envelopePrompt);
    setText('ic-telugu', cfg.weddingCard.headingTelugu);
    setText('ic-intro', cfg.weddingCard.cardIntro);
    setText('ic-groom-name', cfg.couple.groomFull);
    setText('ic-groom-parents', cfg.couple.groomRelationLine);
    setText('ic-bride-name', cfg.couple.brideFull);
    setText('ic-bride-parents', cfg.couple.brideRelationLine);
    setText('ic-date', formatWeddingDateFull(cfg.couple.weddingDateISO));
    setText('ic-time', cfg.couple.weddingTimeLabel);
    setText('ic-venue-name', cfg.venue.name);
    setText('ic-venue-city', cfg.venue.city);
    setText('envelope-monogram', cfg.couple.monogram);
    setText('btn-download-label', cfg.weddingCard.downloadLabel);
    setText('btn-whatsapp-label', cfg.weddingCard.whatsappLabel);

    const scheduleList = $('ic-schedule');
    if (scheduleList) {
      scheduleList.innerHTML = '';
      cfg.events.items.forEach((ev) => {
        const li = document.createElement('li');
        li.textContent = `${ev.name} — ${ev.date.replace(' 2027', '')}, ${ev.time}`;
        scheduleList.appendChild(li);
      });
    }

    // Finale
    setImage('finale-img', cfg.finale.image, `${cfg.couple.displayNames} beneath the wedding mandap`);
    setText('finale-message', cfg.finale.message);
    setText('finale-signoff', cfg.finale.signOff);
    setText('finale-date', cfg.finale.subDate);
    setText('btn-replay-label', cfg.finale.replayLabel);

    const d = new Date(cfg.couple.weddingDateISO);
    if (!Number.isNaN(d.getTime())) {
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      setText('footer-monogram', `${cfg.couple.monogram} · ${dd} · ${mm} · ${d.getFullYear()}`);
    }

    // Graceful door image error fallback
    ['door-img-left', 'door-img-right'].forEach((id) => {
      const img = $(id);
      if (img) {
        img.addEventListener('error', () => img.classList.add('is-missing'), { once: true });
      }
    });
  }

  function formatWeddingDateFull(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return cfg.couple.weddingDateLabel;
    try {
      return new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: cfg.couple.timezone || 'Asia/Kolkata'
      }).format(d);
    } catch {
      return cfg.couple.weddingDateLabel;
    }
  }

  /* --------------------------------------------------------------------------
   * 3. Render Editorial Gallery & Timeline
   * ------------------------------------------------------------------------ */
  function renderGallery() {
    const grid = $('editorial-gallery');
    if (!grid) return;
    grid.innerHTML = '';

    cfg.gallery.items.forEach((item, index) => {
      const figure = document.createElement('button');
      figure.type = 'button';
      figure.className = `gallery-item reveal-up ${item.layout === 'wide' ? 'gallery-item--wide' : ''}`;
      figure.setAttribute('role', 'listitem');
      figure.setAttribute('aria-label', `View ${item.category}: ${item.caption}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || item.caption;
      img.loading = 'lazy';
      img.decoding = 'async';

      const cap = document.createElement('div');
      cap.className = 'gallery-item__caption';
      cap.innerHTML = `
        <span class="gallery-item__category">${escapeHtml(item.category)}</span>
        <p class="gallery-item__text">${escapeHtml(item.caption)}</p>
      `;

      figure.append(img, cap);
      figure.addEventListener('click', () => openLightbox(index));
      grid.appendChild(figure);
    });
  }

  function renderTimeline() {
    const container = $('events-timeline');
    if (!container) return;

    // Keep spine element, remove any previous items
    container.querySelectorAll('.timeline-event').forEach((n) => n.remove());

    cfg.events.items.forEach((ev) => {
      const article = document.createElement('article');
      article.className = `timeline-event timeline-event--${ev.theme || 'wedding'} reveal-up`;

      article.innerHTML = `
        <span class="timeline-event__node" aria-hidden="true"></span>
        <div class="timeline-event__body">
          <div class="timeline-event__media">
            <img src="${escapeAttr(ev.image)}" alt="${escapeAttr(ev.name)}" loading="lazy" decoding="async" />
          </div>
          <div class="timeline-event__details">
            <span class="timeline-event__motif" aria-hidden="true"></span>
            <p class="timeline-event__datetime">
              <span>${escapeHtml(ev.date)}</span>
              <span aria-hidden="true">|</span>
              <span>${escapeHtml(ev.time)}</span>
            </p>
            <h3 class="timeline-event__title">${escapeHtml(ev.name)}</h3>
            <p class="timeline-event__subtitle">${escapeHtml(ev.subtitle || '')}</p>
            <p class="timeline-event__desc">${escapeHtml(ev.description || '')}</p>
            <div class="timeline-event__meta">
              ${ev.dressCode ? `<span><strong>Attire:</strong> ${escapeHtml(ev.dressCode)}</span>` : ''}
              ${ev.venueNote ? `<span><strong>Space:</strong> ${escapeHtml(ev.venueNote)}</span>` : ''}
            </div>
          </div>
        </div>
      `;
      container.appendChild(article);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
   * 4. Traditional Audio Engine (Local MP3 OR Web Audio Temple Bell + Raga)
   * ------------------------------------------------------------------------ */
  const audioEngine = (() => {
    let ctx = null;
    let masterGain = null;
    let musicEl = null;
    let bellEl = null;
    let melodyTimer = null;
    let droneNodes = [];
    let isMuted = false;
    let isPlaying = false;

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = cfg.audio.volume ?? 0.42;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function ringTempleBell() {
      if (isMuted) return;
      if (cfg.audio.bellSrc) {
        if (!bellEl) {
          bellEl = new Audio(cfg.audio.bellSrc);
          bellEl.volume = Math.min(1, (cfg.audio.volume ?? 0.42) + 0.15);
        }
        bellEl.currentTime = 0;
        bellEl.play().catch(() => {});
        return;
      }

      const ac = ensureContext();
      if (!ac) return;
      const now = ac.currentTime;

      // Authentic resonant South Indian brass bell harmonics
      const partials = [
        { freq: 528, gain: 0.34, decay: 4.2 },
        { freq: 1056, gain: 0.18, decay: 3.1 },
        { freq: 1584, gain: 0.12, decay: 2.3 },
        { freq: 2145, gain: 0.08, decay: 1.8 },
        { freq: 2790, gain: 0.05, decay: 1.2 },
        { freq: 392, gain: 0.14, decay: 4.6 }
      ];

      partials.forEach((p) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(p.gain, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + p.decay + 0.05);
      });
    }

    function startMusic() {
      if (isPlaying) return;
      isPlaying = true;
      updateToggleUI();

      if (cfg.audio.musicSrc) {
        if (!musicEl) {
          musicEl = new Audio(cfg.audio.musicSrc);
          musicEl.loop = true;
          musicEl.volume = cfg.audio.volume ?? 0.42;
        }
        musicEl.muted = isMuted;
        musicEl.play().catch(() => {});
        return;
      }

      const ac = ensureContext();
      if (!ac) return;
      startTanpuraDrone(ac);
      scheduleRagaMohanamMelody(ac);
    }

    function startTanpuraDrone(ac) {
      stopDrone();
      // Warm serene Sa–Pa tanpura drone (D3 & A3)
      const freqs = [146.83, 220.0, 293.66];
      const droneFilter = ac.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 540;
      droneFilter.connect(masterGain);

      freqs.forEach((f, idx) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = idx === 2 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        g.gain.value = idx === 0 ? 0.055 : 0.032;

        // Subtle meditative amplitude sway
        const lfo = ac.createOscillator();
        const lfoGain = ac.createGain();
        lfo.frequency.value = 0.14 + idx * 0.05;
        lfoGain.gain.value = 0.012;
        lfo.connect(lfoGain);
        lfoGain.connect(g.gain);

        osc.connect(g);
        g.connect(droneFilter);
        osc.start();
        lfo.start();
        droneNodes.push(osc, lfo);
      });
    }

    function stopDrone() {
      droneNodes.forEach((n) => {
        try {
          n.stop();
        } catch {}
      });
      droneNodes = [];
    }

    function playFluteNote(ac, freq, duration, offset, vol) {
      const start = ac.currentTime + offset;
      const osc = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const g = ac.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, start);

      // Gentle flute vibrato
      const vib = ac.createOscillator();
      const vibGain = ac.createGain();
      vib.frequency.value = 5.1;
      vibGain.gain.value = freq * 0.008;
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      const g2 = ac.createGain();
      g2.gain.value = 0.09;

      filter.type = 'lowpass';
      filter.frequency.value = 1600;

      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(vol, start + 0.18);
      g.gain.setValueAtTime(vol * 0.85, start + Math.max(0.2, duration - 0.35));
      g.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      filter.connect(g);
      g.connect(masterGain);

      osc.start(start);
      osc2.start(start);
      vib.start(start);
      osc.stop(start + duration + 0.05);
      osc2.stop(start + duration + 0.05);
      vib.stop(start + duration + 0.05);
    }

    function scheduleRagaMohanamMelody(ac) {
      clearTimeout(melodyTimer);
      // Auspicious South Indian Raga Mohanam (D pentatonic: Sa Re Ga Pa Dha Sa)
      const N = {
        S: 293.66,
        R: 329.63,
        G: 369.99,
        P: 440.0,
        D: 493.88,
        S2: 587.33,
        R2: 659.25,
        G2: 739.99
      };
      const phrases = [
        [
          [N.G, 1.3],
          [N.P, 1.1],
          [N.D, 1.6],
          [N.P, 1.0],
          [N.G, 1.8]
        ],
        [
          [N.S, 1.1],
          [N.R, 1.1],
          [N.G, 1.5],
          [N.P, 2.0]
        ],
        [
          [N.P, 1.0],
          [N.D, 1.1],
          [N.S2, 1.8],
          [N.D, 1.1],
          [N.P, 1.6]
        ],
        [
          [N.S2, 1.1],
          [N.R2, 1.3],
          [N.G2, 1.9],
          [N.R2, 0.9],
          [N.S2, 1.8],
          [N.D, 1.4]
        ],
        [
          [N.G, 1.2],
          [N.R, 1.1],
          [N.S, 2.2]
        ]
      ];

      let phraseIndex = 0;
      const playNextPhrase = () => {
        if (!isPlaying || !ctx) return;
        const phrase = phrases[phraseIndex % phrases.length];
        phraseIndex++;
        let t = 0;
        phrase.forEach(([freq, dur]) => {
          playFluteNote(ac, freq, dur * 1.08, t, 0.125);
          t += dur;
        });
        melodyTimer = setTimeout(playNextPhrase, (t + 1.3) * 1000);
      };

      playNextPhrase();
    }

    function toggleMute() {
      isMuted = !isMuted;
      if (musicEl) musicEl.muted = isMuted;
      if (masterGain && ctx) {
        const target = isMuted ? 0 : cfg.audio.volume ?? 0.42;
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(target, ctx.currentTime + 0.18);
      }
      updateToggleUI();
      showToast(isMuted ? 'Music muted' : 'Music playing');
    }

    function updateToggleUI() {
      const btn = $('audio-toggle');
      const label = $('audio-toggle-label');
      if (!btn) return;
      btn.hidden = false;
      btn.classList.toggle('is-muted', isMuted);
      btn.setAttribute('aria-pressed', String(isMuted));
      if (label) label.textContent = isMuted ? 'Unmute music' : 'Mute music';
    }

    return { ringTempleBell, startMusic, toggleMute };
  })();

  /* --------------------------------------------------------------------------
   * 5. Flower Petals & Golden Particle Canvases
   * ------------------------------------------------------------------------ */
  function createPetalSystem(canvasId, options = {}) {
    const canvas = $(canvasId);
    if (!canvas || prefersReducedMotion) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let rafId = null;
    let running = true;
    const count = options.count ?? 26;
    const palette = options.palette || [
      'rgba(255, 248, 231, 0.78)', // jasmine
      'rgba(244, 178, 60, 0.65)',  // marigold
      'rgba(212, 175, 55, 0.72)',  // antique gold dust
      'rgba(182, 46, 70, 0.52)'    // royal rose petal
    ];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const particles = Array.from({ length: count }, () => spawn(true));

    function spawn(randomY) {
      const isGold = Math.random() < 0.34;
      return {
        x: Math.random() * (width || window.innerWidth),
        y: randomY ? Math.random() * (height || window.innerHeight) : -20 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isGold ? 0.25 + Math.random() * 0.45 : 0.45 + Math.random() * 0.85,
        size: isGold ? 1.8 + Math.random() * 2.4 : 4.5 + Math.random() * 6.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        isGold,
        color: isGold ? 'rgba(240, 216, 135, 0.72)' : palette[Math.floor(Math.random() * palette.length)]
      };
    }

    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayPhase += 0.015;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 30 || p.x < -30 || p.x > width + 30) {
          particles[i] = spawn(false);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;

        if (p.isGold) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = requestAnimationFrame(step);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    step();

    return {
      stop: () => {
        running = false;
        cancelAnimationFrame(rafId);
      }
    };
  }

  function fireOpeningBurst() {
    const canvas = $('opening-burst-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height * 0.48;
    const colors = ['#FFF8E7', '#FFD563', '#F5A623', '#D4AF37', '#B8293D', '#FFF1C2'];

    const burst = Array.from({ length: 130 }, (_, idx) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 8.5;
      const isSpark = idx % 2 === 0;
      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        gravity: isSpark ? 0.08 : 0.11,
        life: 1,
        decay: 0.008 + Math.random() * 0.009,
        size: isSpark ? 2.2 + Math.random() * 3 : 6 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.14,
        isSpark,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of burst) {
        if (p.life <= 0) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.rotSpeed;
        p.life -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.isSpark) {
          ctx.shadowColor = '#FFD460';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive > 0) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, width, height);
    }

    tick();
  }

  /* --------------------------------------------------------------------------
   * 6. Opening Cinematic Royal Doors Sequence
   * ------------------------------------------------------------------------ */
  let isOpening = false;
  let scrollTriggersInitialized = false;

  function setupOpeningDoors() {
    const openBtn = $('open-invitation-btn');
    const overlay = $('door-overlay');
    const leftDoor = $('door-left');
    const rightDoor = $('door-right');
    const main = $('invitation-main');
    const replayBtn = $('btn-replay');

    if (!openBtn || !overlay) return;

    function openDoors() {
      if (isOpening) return;
      isOpening = true;

      audioEngine.ringTempleBell();
      overlay.classList.add('is-opening');

      setTimeout(() => {
        if (cfg.audio.startAfterOpen) audioEngine.startMusic();
      }, 650);

      fireOpeningBurst();

      const hasGSAP = typeof window.gsap !== 'undefined' && !prefersReducedMotion;
      if (hasGSAP) {
        const tl = window.gsap.timeline();
        tl.to(
          leftDoor,
          { rotateY: -112, duration: 2.35, ease: 'power3.inOut' },
          0.12
        )
          .to(
            rightDoor,
            { rotateY: 112, duration: 2.35, ease: 'power3.inOut' },
            0.12
          )
          .add(() => overlay.classList.add('is-fading-to-hero'), 1.85)
          .add(() => finishOpening(), 2.55);
      } else {
        leftDoor.style.transition = 'transform 1.8s cubic-bezier(0.32, 0.72, 0, 1)';
        rightDoor.style.transition = 'transform 1.8s cubic-bezier(0.32, 0.72, 0, 1)';
        leftDoor.style.transform = 'rotateY(-112deg)';
        rightDoor.style.transform = 'rotateY(112deg)';
        setTimeout(finishOpening, prefersReducedMotion ? 120 : 1950);
      }
    }

    function finishOpening() {
      document.body.classList.remove('doors-locked');
      main.removeAttribute('aria-hidden');
      overlay.classList.add('is-dismissed');
      window.scrollTo({ top: 0, behavior: 'auto' });

      animateHeroEntrance();

      if (!scrollTriggersInitialized) {
        initScrollAnimations();
        scrollTriggersInitialized = true;
      } else if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    }

    function replayInvitation() {
      window.scrollTo({ top: 0, behavior: 'auto' });
      isOpening = false;
      overlay.classList.remove('is-dismissed', 'is-opening', 'is-fading-to-hero');
      document.body.classList.add('doors-locked');
      main.setAttribute('aria-hidden', 'true');

      if (typeof window.gsap !== 'undefined') {
        window.gsap.set([leftDoor, rightDoor], { rotateY: 0 });
      } else {
        leftDoor.style.transform = 'rotateY(0deg)';
        rightDoor.style.transform = 'rotateY(0deg)';
      }

      // Close envelope again so the replay feels fresh
      const env = $('envelope');
      if (env) {
        env.classList.remove('is-open');
        env.setAttribute('aria-expanded', 'false');
      }
    }

    openBtn.addEventListener('click', openDoors);
    if (replayBtn) replayBtn.addEventListener('click', replayInvitation);

    const audioBtn = $('audio-toggle');
    if (audioBtn) audioBtn.addEventListener('click', audioEngine.toggleMute);
  }

  function animateHeroEntrance() {
    if (typeof window.gsap === 'undefined' || prefersReducedMotion) return;
    window.gsap.fromTo(
      '.hero-stagger',
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform'
      }
    );
  }

  /* --------------------------------------------------------------------------
   * 7. GSAP & ScrollTrigger Choreography
   * ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined' || prefersReducedMotion) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Subtle Hero Parallax
    gsap.to('.hero-section__media', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Opposing Bride & Groom Portrait Entrance + Union Emblem Bloom
    const isDesktop = window.innerWidth >= 860;
    gsap.from('#groom-feature', {
      x: isDesktop ? -80 : -36,
      opacity: 0,
      duration: 1.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#couple-showcase',
        start: 'top 78%',
        once: true
      }
    });

    gsap.from('#bride-feature', {
      x: isDesktop ? 80 : 36,
      opacity: 0,
      duration: 1.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#couple-showcase',
        start: 'top 78%',
        once: true
      }
    });

    gsap.from('#couple-union-emblem', {
      scale: 0.5,
      opacity: 0,
      duration: 0.9,
      delay: 0.25,
      ease: 'back.out(1.6)',
      scrollTrigger: {
        trigger: '#couple-showcase',
        start: 'top 74%',
        once: true
      }
    });

    // Timeline Vertical Spine Draw
    gsap.to('#timeline-spine-fill', {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#events-timeline',
        start: 'top 75%',
        end: 'bottom 68%',
        scrub: 0.4
      }
    });

    // Editorial Subtle Parallax on Gallery Photos
    document.querySelectorAll('.gallery-item').forEach((item, i) => {
      gsap.fromTo(
        item,
        { y: i % 2 === 0 ? 18 : 34 },
        {
          y: i % 2 === 0 ? -12 : -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '#editorial-gallery',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    // Generic Graceful Fade-Up Reveals
    document.querySelectorAll('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Auto-open Traditional Wedding Card Envelope smoothly on scroll
    ScrollTrigger.create({
      trigger: '#envelope-stage',
      start: 'top 66%',
      once: true,
      onEnter: () => setEnvelopeOpen(true)
    });
  }

  /* --------------------------------------------------------------------------
   * 8. Full-Screen Gallery Lightbox with Touch Swipe & Keyboard Controls
   * ------------------------------------------------------------------------ */
  let currentLightboxIndex = 0;

  function openLightbox(index) {
    const lb = $('lightbox');
    if (!lb) return;
    currentLightboxIndex = index;
    updateLightboxSlide();
    lb.hidden = false;
    document.body.classList.add('lightbox-open');
  }

  function closeLightbox() {
    const lb = $('lightbox');
    if (!lb) return;
    lb.hidden = true;
    document.body.classList.remove('lightbox-open');
  }

  function stepLightbox(delta) {
    const total = cfg.gallery.items.length;
    currentLightboxIndex = (currentLightboxIndex + delta + total) % total;
    updateLightboxSlide();
  }

  function updateLightboxSlide() {
    const item = cfg.gallery.items[currentLightboxIndex];
    if (!item) return;
    const img = $('lightbox-img');
    img.src = item.src;
    img.alt = item.alt || item.caption;
    setText('lightbox-category', item.category);
    setText('lightbox-caption', item.caption);
    setText('lightbox-counter', `${currentLightboxIndex + 1} / ${cfg.gallery.items.length}`);
  }

  function setupLightbox() {
    const closeBtn = $('lightbox-close');
    const backdrop = $('lightbox-backdrop');
    const prevBtn = $('lightbox-prev');
    const nextBtn = $('lightbox-next');
    const stage = $('lightbox-stage');
    const lb = $('lightbox');

    closeBtn?.addEventListener('click', closeLightbox);
    backdrop?.addEventListener('click', closeLightbox);
    prevBtn?.addEventListener('click', () => stepLightbox(-1));
    nextBtn?.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // Touch swipe support
    let touchStartX = 0;
    stage?.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    stage?.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
   * 9. Live IST Countdown Timer
   * ------------------------------------------------------------------------ */
  function startCountdown() {
    const targetMs = new Date(cfg.couple.weddingDateISO).getTime();
    const grid = $('countdown-grid');
    const complete = $('countdown-complete');

    function update() {
      const diff = targetMs - Date.now();
      if (Number.isNaN(targetMs) || diff <= 0) {
        if (grid) grid.hidden = true;
        if (complete) complete.hidden = false;
        return false;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      setText('cd-days', String(days).padStart(3, '0'));
      setText('cd-hours', String(hours).padStart(2, '0'));
      setText('cd-minutes', String(mins).padStart(2, '0'));
      setText('cd-seconds', String(secs).padStart(2, '0'));
      return true;
    }

    if (update()) {
      const timer = setInterval(() => {
        if (!update()) clearInterval(timer);
      }, 1000);
    }
  }

  /* --------------------------------------------------------------------------
   * 10. Venue Calendar (.ics) & Native Share / Clipboard Fallback
   * ------------------------------------------------------------------------ */
  function formatICSDate(date) {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }

  function downloadCalendarInvite() {
    const start = new Date(cfg.couple.weddingDateISO);
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Royal South Indian Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@royal-wedding-invitation`,
      `DTSTAMP:${formatICSDate(new Date())}`,
      `DTSTART:${formatICSDate(start)}`,
      `DTEND:${formatICSDate(end)}`,
      `SUMMARY:${cfg.venue.calendarTitle}`,
      `DESCRIPTION:${cfg.venue.calendarDescription}`,
      `LOCATION:${cfg.venue.calendarLocation}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cfg.couple.groomShort}-${cfg.couple.brideShort}-Wedding.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Wedding saved to your calendar file');
  }

  async function shareInvitation() {
    const url = window.location.href;
    const shareData = {
      title: cfg.venue.shareTitle,
      text: cfg.venue.shareText,
      url
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${cfg.venue.shareText}\n${url}`);
      showToast('Invitation link copied to clipboard');
    } catch {
      window.prompt('Copy this wedding invitation link:', url);
    }
  }

  /* --------------------------------------------------------------------------
   * 11. Envelope Animation & High-Resolution Printable Wedding Card Export
   * ------------------------------------------------------------------------ */
  function setEnvelopeOpen(open) {
    const env = $('envelope');
    if (!env) return;
    env.classList.toggle('is-open', open);
    env.setAttribute('aria-expanded', String(open));
  }

  function setupEnvelopeAndCard() {
    const env = $('envelope');
    if (env) {
      env.addEventListener('click', () => {
        setEnvelopeOpen(!env.classList.contains('is-open'));
      });
      env.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setEnvelopeOpen(!env.classList.contains('is-open'));
        }
      });
    }

    $('btn-calendar')?.addEventListener('click', downloadCalendarInvite);
    $('btn-share')?.addEventListener('click', shareInvitation);
    $('btn-download-card')?.addEventListener('click', downloadWeddingCard);
    $('btn-whatsapp-card')?.addEventListener('click', shareOnWhatsApp);
  }

  function shareOnWhatsApp() {
    const url = window.location.href;
    const msg = `${cfg.weddingCard.whatsappMessage} ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  }

  async function downloadWeddingCard() {
    // Allow customers to supply a pre-designed PDF/PNG in assets/cards/
    if (cfg.weddingCard.usePrebuiltFile && cfg.weddingCard.prebuiltFile) {
      const a = document.createElement('a');
      a.href = cfg.weddingCard.prebuiltFile;
      a.download = cfg.weddingCard.downloadFilename || 'Wedding-Invitation';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Downloading wedding invitation card...');
      return;
    }

    showToast('Preparing your printable wedding card...');
    try {
      await document.fonts.ready;
    } catch {}

    const canvas = document.createElement('canvas');
    const W = 1400;
    const H = 1960;
    canvas.width = W;
    canvas.height = H;
    const c = canvas.getContext('2d');

    const maroon = cfg.theme.maroon || '#650D1B';
    const gold = cfg.theme.gold || '#D4AF37';
    const goldDark = cfg.theme.goldDark || '#9D7B1D';
    const ivory = cfg.theme.ivory || '#FFF8E7';
    const emerald = cfg.theme.emerald || '#12372A';
    const ink = cfg.theme.ink || '#2B1418';
    const muted = cfg.theme.inkMuted || '#634147';

    // Warm ivory background with soft radial aura
    c.fillStyle = ivory;
    c.fillRect(0, 0, W, H);
    const aura = c.createRadialGradient(W / 2, H * 0.45, 80, W / 2, H * 0.45, 820);
    aura.addColorStop(0, 'rgba(212, 175, 55, 0.16)');
    aura.addColorStop(1, 'rgba(255, 248, 231, 0)');
    c.fillStyle = aura;
    c.fillRect(0, 0, W, H);

    // Ornate layered frames
    c.strokeStyle = maroon;
    c.lineWidth = 10;
    c.strokeRect(46, 46, W - 92, H - 92);

    c.strokeStyle = gold;
    c.lineWidth = 4;
    c.strokeRect(72, 72, W - 144, H - 144);

    c.save();
    c.setLineDash([6, 8]);
    c.strokeStyle = goldDark;
    c.lineWidth = 2;
    c.strokeRect(92, 92, W - 184, H - 184);
    c.restore();

    // Corner gold diamonds
    [
      [72, 72],
      [W - 72, 72],
      [72, H - 72],
      [W - 72, H - 72]
    ].forEach(([cx, cy]) => {
      c.save();
      c.translate(cx, cy);
      c.rotate(Math.PI / 4);
      c.fillStyle = gold;
      c.fillRect(-10, -10, 20, 20);
      c.restore();
    });

    c.textAlign = 'center';

    // Sacred Telugu Blessing
    c.fillStyle = maroon;
    c.font = '600 48px "Noto Serif Telugu", Georgia, serif';
    c.fillText(cfg.weddingCard.headingTelugu, W / 2, 230);

    // Top ornament line
    drawCardDivider(c, W / 2, 290, 260, gold);

    // Header label
    c.fillStyle = goldDark;
    c.font = '500 22px "Montserrat", sans-serif';
    c.fillText('WEDDING INVITATION', W / 2, 355);

    // Intro copy
    c.fillStyle = muted;
    c.font = 'italic 34px "Cormorant Garamond", Georgia, serif';
    wrapCanvasText(
      c,
      cfg.weddingCard.cardIntro,
      W / 2,
      445,
      980,
      46
    );

    // Groom Name & Parents
    c.fillStyle = maroon;
    c.font = '400 116px "Great Vibes", Georgia, cursive';
    c.fillText(cfg.couple.groomFull, W / 2, 690);
    c.fillStyle = ink;
    c.font = '500 30px "Cormorant Garamond", Georgia, serif';
    c.fillText(cfg.couple.groomRelationLine, W / 2, 750);

    // Ampersand
    c.fillStyle = goldDark;
    c.font = 'italic 76px "Cinzel", Georgia, serif';
    c.fillText('&', W / 2, 855);

    // Bride Name & Parents
    c.fillStyle = maroon;
    c.font = '400 116px "Great Vibes", Georgia, cursive';
    c.fillText(cfg.couple.brideFull, W / 2, 995);
    c.fillStyle = ink;
    c.font = '500 30px "Cormorant Garamond", Georgia, serif';
    c.fillText(cfg.couple.brideRelationLine, W / 2, 1055);

    drawCardDivider(c, W / 2, 1130, 320, gold);

    // Shubha Muhurtham Block
    c.fillStyle = emerald;
    c.font = '600 24px "Montserrat", sans-serif';
    c.fillText('SHUBHA MUHURTHAM', W / 2, 1205);

    c.fillStyle = maroon;
    c.font = '600 50px "Cinzel", Georgia, serif';
    c.fillText(formatWeddingDateFull(cfg.couple.weddingDateISO), W / 2, 1278);

    c.fillStyle = ink;
    c.font = '500 30px "Montserrat", sans-serif';
    c.fillText(cfg.couple.weddingTimeLabel, W / 2, 1332);

    // Ceremony Schedule Summary
    let y = 1415;
    c.fillStyle = muted;
    c.font = '400 26px "Montserrat", sans-serif';
    cfg.events.items.forEach((ev) => {
      c.fillText(`${ev.name}   ·   ${ev.date}, ${ev.time}`, W / 2, y);
      y += 42;
    });

    drawCardDivider(c, W / 2, y + 20, 260, gold);

    // Venue
    c.fillStyle = goldDark;
    c.font = '600 21px "Montserrat", sans-serif';
    c.fillText('VENUE', W / 2, y + 84);

    c.fillStyle = maroon;
    c.font = '600 44px "Cormorant Garamond", Georgia, serif';
    c.fillText(cfg.venue.name, W / 2, y + 142);

    c.fillStyle = ink;
    c.font = '400 26px "Montserrat", sans-serif';
    c.fillText(cfg.venue.city, W / 2, y + 188);

    // Export high-res PNG
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          showToast('Could not generate card image');
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = cfg.weddingCard.downloadFilename || 'Wedding-Invitation.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Wedding card downloaded successfully');
      },
      'image/png',
      1
    );
  }

  function drawCardDivider(ctx, cx, y, halfLen, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - halfLen, y);
    ctx.lineTo(cx - 24, y);
    ctx.moveTo(cx + 24, y);
    ctx.lineTo(cx + halfLen, y);
    ctx.stroke();

    ctx.translate(cx, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = color;
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();
  }

  function wrapCanvasText(ctx, text, x, startY, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let y = startY;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y);
        line = words[i];
        y += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, y);
  }

  /* --------------------------------------------------------------------------
   * 12. Bootstrap
   * ------------------------------------------------------------------------ */
  function init() {
    hydrateContent();
    setupOpeningDoors();
    setupLightbox();
    setupEnvelopeAndCard();
    startCountdown();

    createPetalSystem('petals-canvas', { count: window.innerWidth < 640 ? 14 : 24 });
    createPetalSystem('finale-petals-canvas', {
      count: window.innerWidth < 640 ? 18 : 30,
      palette: [
        'rgba(255, 248, 231, 0.85)',
        'rgba(240, 216, 135, 0.78)',
        'rgba(244, 178, 60, 0.65)'
      ]
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
