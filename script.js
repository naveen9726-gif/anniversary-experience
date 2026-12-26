/**
 * Interactive Indian Wedding Anniversary Experience
 * -------------------------------------------------
 * Centralized scene state machine managing:
 *   OPENING -> PLAYING_VIDEO -> FIREWORKS -> WEDDING_REVEAL
 *   -> MILESTONES <-> MILESTONE_DETAIL -> COUNTER -> LETTER
 *
 * All couple data, paths, and copy live in `config.js`.
 */

(function () {
  'use strict';

  const cfg = window.celebrationConfig;
  if (!cfg) {
    console.error('celebrationConfig not found. Ensure config.js loads before script.js.');
    return;
  }

  const STATES = Object.freeze({
    OPENING: 'opening',
    PLAYING_VIDEO: 'playing-video',
    FIREWORKS: 'fireworks',
    WEDDING: 'wedding',
    MILESTONES: 'milestones',
    MILESTONE_DETAIL: 'milestone-detail',
    COUNTER: 'counter',
    LETTER: 'letter'
  });

  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  const appState = {
    scene: STATES.OPENING,
    muted: !cfg.audio?.enabledByDefault,
    videoTriggered: false,
    fireworksStarted: false,
    milestoneIndex: 0,
    albumPhotoIndex: 0,
    enabledMilestones: (cfg.milestones || []).filter((m) => m.enabled !== false),
    counterTimer: null,
    letterOpened: false,
    detailAnimationTimer: null,
    swipeStartX: null,
    swipeStartY: null,
    optionalFireworksAudio: null
  };

  // DOM References
  const el = {
    audioToggle: document.getElementById('audioToggle'),

    sceneOpening: document.getElementById('sceneOpening'),
    openingImage: document.getElementById('openingImage'),
    openingVideo: document.getElementById('openingVideo'),
    handsGlow: document.getElementById('handsGlow'),
    handsHotspot: document.getElementById('handsHotspot'),
    openingTapButton: document.getElementById('openingTapButton'),
    openingPromptTop: document.getElementById('openingPromptTop'),
    openingPromptAction: document.getElementById('openingPromptAction'),

    sceneFireworks: document.getElementById('sceneFireworks'),
    fireworksCanvas: document.getElementById('fireworksCanvas'),

    sceneWedding: document.getElementById('sceneWedding'),
    weddingPhotoContainer: document.getElementById('weddingPhotoContainer'),
    weddingFrameOverlay: document.getElementById('weddingFrameOverlay'),
    weddingQuote: document.getElementById('weddingQuote'),
    weddingCoupleNames: document.getElementById('weddingCoupleNames'),
    weddingDate: document.getElementById('weddingDate'),
    weddingLocation: document.getElementById('weddingLocation'),
    discoverJourneyBtn: document.getElementById('discoverJourneyBtn'),
    discoverJourneyLabel: document.getElementById('discoverJourneyLabel'),

    sceneMilestones: document.getElementById('sceneMilestones'),
    chapterCounter: document.getElementById('chapterCounter'),
    milestoneStage: document.getElementById('milestoneStage'),
    milestoneCardSlot: document.getElementById('milestoneCardSlot'),
    milestonePrev: document.getElementById('milestonePrev'),
    milestoneNext: document.getElementById('milestoneNext'),
    milestoneDots: document.getElementById('milestoneDots'),
    continueStoryBtn: document.getElementById('continueStoryBtn'),

    sceneMilestoneDetail: document.getElementById('sceneMilestoneDetail'),
    detailBackBtn: document.getElementById('detailBackBtn'),
    detailChapterLabel: document.getElementById('detailChapterLabel'),
    detailInner: document.getElementById('detailInner'),

    sceneCounter: document.getElementById('sceneCounter'),
    counterBackdrop: document.getElementById('counterBackdrop'),
    counterHeading: document.getElementById('counterHeading'),
    counterSince: document.getElementById('counterSince'),
    countYears: document.getElementById('countYears'),
    countMonths: document.getElementById('countMonths'),
    countDays: document.getElementById('countDays'),
    countHours: document.getElementById('countHours'),
    countMinutes: document.getElementById('countMinutes'),
    countSeconds: document.getElementById('countSeconds'),
    counterClosing: document.getElementById('counterClosing'),
    oneLastSurpriseBtn: document.getElementById('oneLastSurpriseBtn'),
    oneLastSurpriseLabel: document.getElementById('oneLastSurpriseLabel'),

    sceneLetter: document.getElementById('sceneLetter'),
    letterParticles: document.getElementById('letterParticles'),
    letterScroll: document.getElementById('letterScroll'),
    envelopeWrap: document.getElementById('envelopeWrap'),
    envelopePrompt: document.getElementById('envelopePrompt'),
    envelopeAction: document.getElementById('envelopeAction'),
    envelopeTapBtn: document.getElementById('envelopeTapBtn'),
    waxSealInitials: document.getElementById('waxSealInitials'),
    letterSheet: document.getElementById('letterSheet'),
    letterArtOverlay: document.getElementById('letterArtOverlay'),
    letterGreeting: document.getElementById('letterGreeting'),
    letterBody: document.getElementById('letterBody'),
    letterSignoff: document.getElementById('letterSignoff'),
    letterCouple: document.getElementById('letterCouple'),
    letterAnniversary: document.getElementById('letterAnniversary'),
    replayStoryBtn: document.getElementById('replayStoryBtn'),
    whatsappShareBtn: document.getElementById('whatsappShareBtn')
  };

  const fireworks = new window.FireworksShow(el.fireworksCanvas);
  const letterAmbient = new window.LetterAmbient(el.letterParticles);

  /* ========================================================================
     Utility Helpers
     ======================================================================== */

  function safeUrl(path) {
    if (!path) return '';
    // Properly encode non-ASCII characters (e.g., U+2026 ellipsis in MP4 filename)
    return encodeURI(path);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toRoman(num) {
    return ROMAN[num - 1] || String(num);
  }

  function getFilename(path) {
    if (!path) return '';
    const parts = path.split('/');
    return parts[parts.length - 1];
  }

  function createPlaceholderPlate(title, path) {
    const plate = document.createElement('div');
    plate.className = 'placeholder-plate';
    plate.innerHTML = `
      <svg class="placeholder-emblem" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
        <path d="M20 7C16.8 13.4 14.5 17.5 20 25C25.5 17.5 23.2 13.4 20 7Z"/>
        <path d="M20 25C13.6 22.8 9.2 19 7.2 12.8C13.2 14.8 16.8 18.6 20 25Z"/>
        <path d="M20 25C26.4 22.8 30.8 19 32.8 12.8C26.8 14.8 23.2 18.6 20 25Z"/>
        <path d="M8 29.5Q20 33 32 29.5"/>
        <circle cx="20" cy="33.5" r="1.4" fill="currentColor" stroke="none"/>
      </svg>
      <p class="placeholder-title">${escapeHtml(title)}</p>
      ${cfg.showPlaceholderHints && path ? `<span class="placeholder-hint">${escapeHtml(getFilename(path))}</span>` : ''}
    `;
    return plate;
  }

  /**
   * Renders an actual photograph/illustration if present, otherwise smoothly
   * substitutes a tasteful heirloom ivory album plate (never a broken image).
   */
  function mountImageOrPlaceholder(container, src, alt, placeholderTitle, className = '') {
    container.innerHTML = '';
    if (!src) {
      container.appendChild(createPlaceholderPlate(placeholderTitle, src));
      return;
    }

    const img = document.createElement('img');
    img.alt = alt || placeholderTitle;
    img.decoding = 'async';
    img.loading = 'lazy';
    if (className) img.className = className;

    let settled = false;
    img.addEventListener('error', () => {
      if (settled) return;
      settled = true;
      container.innerHTML = '';
      container.appendChild(createPlaceholderPlate(placeholderTitle, src));
    });
    img.addEventListener('load', () => {
      settled = true;
    });

    img.src = safeUrl(src);
    container.appendChild(img);
  }

  function tryLoadOptionalOverlay(imgEl, src) {
    if (!src || !imgEl) return;
    imgEl.hidden = true;
    imgEl.addEventListener('load', () => {
      imgEl.hidden = false;
    }, { once: true });
    imgEl.addEventListener('error', () => {
      imgEl.hidden = true;
      imgEl.removeAttribute('src');
    }, { once: true });
    imgEl.src = safeUrl(src);
  }

  function updateAudioButtonUI() {
    el.audioToggle.classList.toggle('is-muted', appState.muted);
    el.audioToggle.setAttribute('aria-label', appState.muted ? 'Unmute audio' : 'Mute audio');
    const isDark = appState.scene === STATES.FIREWORKS || appState.scene === STATES.COUNTER;
    el.audioToggle.classList.toggle('is-dark', isDark);
  }

  function setActiveScene(sceneName) {
    appState.scene = sceneName;
    const map = {
      [STATES.OPENING]: el.sceneOpening,
      [STATES.PLAYING_VIDEO]: el.sceneOpening,
      [STATES.FIREWORKS]: el.sceneFireworks,
      [STATES.WEDDING]: el.sceneWedding,
      [STATES.MILESTONES]: el.sceneMilestones,
      [STATES.MILESTONE_DETAIL]: el.sceneMilestoneDetail,
      [STATES.COUNTER]: el.sceneCounter,
      [STATES.LETTER]: el.sceneLetter
    };

    const allScenes = [
      el.sceneOpening,
      el.sceneFireworks,
      el.sceneWedding,
      el.sceneMilestones,
      el.sceneMilestoneDetail,
      el.sceneCounter,
      el.sceneLetter
    ];

    allScenes.forEach((sec) => {
      const shouldKeepOpeningUnderFireworks =
        sceneName === STATES.FIREWORKS && sec === el.sceneOpening;
      const isTarget = sec === map[sceneName] || shouldKeepOpeningUnderFireworks;
      sec.classList.toggle('is-active', isTarget);
      sec.setAttribute('aria-hidden', String(!isTarget));
    });

    updateAudioButtonUI();
  }

  /* ========================================================================
     Scene 1: Opening Union (Initial Illustration -> Video -> Fireworks)
     ======================================================================== */

  function initOpeningScene() {
    el.openingImage.src = safeUrl(cfg.opening.illustration);
    el.openingVideo.src = safeUrl(cfg.opening.video);
    el.openingVideo.load();

    el.openingPromptTop.textContent = cfg.opening.promptTop;
    el.openingPromptAction.textContent = cfg.opening.promptAction;

    if (cfg.opening.glowAnchor) {
      el.handsGlow.style.left = `${cfg.opening.glowAnchor.x}%`;
      el.handsGlow.style.top = `${cfg.opening.glowAnchor.y}%`;
    }

    el.openingVideo.muted = appState.muted;

    const triggerUnion = (e) => {
      if (e) e.preventDefault();
      startUnionSequence();
    };

    el.handsHotspot.addEventListener('click', triggerUnion);
    el.openingTapButton.addEventListener('click', triggerUnion);

    // Reveal video cleanly only once a decoded frame is playing (zero black flash)
    el.openingVideo.addEventListener('playing', () => {
      if (appState.scene === STATES.PLAYING_VIDEO) {
        el.openingVideo.classList.add('is-visible');
      }
    });

    // Optional early trigger synced to the moment hands join
    el.openingVideo.addEventListener('timeupdate', () => {
      const triggerAt = cfg.opening.fireworksTriggerSeconds;
      if (
        typeof triggerAt === 'number' &&
        triggerAt > 0 &&
        appState.scene === STATES.PLAYING_VIDEO &&
        !appState.fireworksStarted &&
        el.openingVideo.currentTime >= triggerAt
      ) {
        beginFireworks();
      }
    });

    el.openingVideo.addEventListener('ended', () => {
      if (!appState.fireworksStarted) {
        beginFireworks();
      }
    });

    // Defensive fallback if video fails to decode/play on restricted devices
    el.openingVideo.addEventListener('error', () => {
      if (appState.scene === STATES.PLAYING_VIDEO && !appState.fireworksStarted) {
        beginFireworks();
      }
    });
  }

  function startUnionSequence() {
    if (appState.scene !== STATES.OPENING || appState.videoTriggered) return;

    appState.videoTriggered = true;
    appState.fireworksStarted = false;
    appState.scene = STATES.PLAYING_VIDEO;
    el.sceneOpening.classList.add('is-playing');
    el.handsHotspot.disabled = true;
    el.openingTapButton.disabled = true;

    el.audioToggle.hidden = false;
    updateAudioButtonUI();

    el.openingVideo.currentTime = 0;
    el.openingVideo.muted = appState.muted;

    const playPromise = el.openingVideo.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.catch(() => {
        // Retry muted if mobile in-app browser restricts unmuted audio playback
        el.openingVideo.muted = true;
        appState.muted = true;
        updateAudioButtonUI();
        el.openingVideo.play().catch(() => {
          // Graceful fallback straight to fireworks if video cannot play at all
          setTimeout(() => {
            if (!appState.fireworksStarted) beginFireworks();
          }, 900);
        });
      });
    }
  }

  /* ========================================================================
     Scene 2: Diwali-Style Fireworks Celebration
     ======================================================================== */

  function beginFireworks() {
    if (appState.fireworksStarted) return;
    appState.fireworksStarted = true;

    el.sceneFireworks.classList.remove('is-fading-out', 'is-revealing-wedding');
    setActiveScene(STATES.FIREWORKS);

    // Optional fireworks audio ONLY if supplied and configured (never invented)
    if (cfg.audio?.fireworksSrc && !appState.muted) {
      if (!appState.optionalFireworksAudio) {
        appState.optionalFireworksAudio = new Audio(safeUrl(cfg.audio.fireworksSrc));
      }
      appState.optionalFireworksAudio.currentTime = 0;
      appState.optionalFireworksAudio.muted = appState.muted;
      appState.optionalFireworksAudio.play().catch(() => {});
    }

    fireworks.start({
      durationMs: cfg.fireworks.durationMs || 6200,
      revealStartsAtRatio: cfg.fireworks.revealStartsAtRatio ?? 0.76,
      onRevealStart: () => {
        // Reveal Scene 3 underneath the disappearing golden sparks
        el.sceneFireworks.classList.add('is-revealing-wedding');
        el.sceneWedding.classList.add('is-active', 'is-revealed');
        el.sceneWedding.setAttribute('aria-hidden', 'false');
        el.sceneOpening.classList.remove('is-active');
        el.sceneOpening.setAttribute('aria-hidden', 'true');
        el.openingVideo.pause();
      },
      onComplete: () => {
        el.sceneFireworks.classList.add('is-fading-out');
        el.sceneFireworks.classList.remove('is-active');
        el.sceneFireworks.setAttribute('aria-hidden', 'true');
        el.sceneFireworks.classList.remove('is-revealing-wedding', 'is-fading-out');
        appState.scene = STATES.WEDDING;
        updateAudioButtonUI();
      }
    });
  }

  /* ========================================================================
     Scene 3: Where It All Began (Wedding Photograph Reveal)
     ======================================================================== */

  function initWeddingScene() {
    mountImageOrPlaceholder(
      el.weddingPhotoContainer,
      cfg.wedding.photo,
      `${cfg.couple.brideName} and ${cfg.couple.groomName}'s wedding photograph`,
      'Our Wedding Portrait',
      'framed-photo'
    );
    tryLoadOptionalOverlay(el.weddingFrameOverlay, cfg.wedding.frameOverlay);

    el.weddingQuote.textContent = (cfg.wedding.quote || []).join('\n');
    el.weddingCoupleNames.textContent = `${cfg.couple.brideName} & ${cfg.couple.groomName}`;
    el.weddingDate.textContent = cfg.couple.weddingDateLabel || '';

    if (cfg.couple.weddingLocation) {
      el.weddingLocation.textContent = cfg.couple.weddingLocation;
      el.weddingLocation.hidden = false;
    } else {
      el.weddingLocation.hidden = true;
    }

    el.discoverJourneyLabel.textContent = cfg.wedding.buttonLabel || 'Discover Our Journey';

    el.discoverJourneyBtn.addEventListener('click', () => {
      renderMilestoneCard(appState.milestoneIndex, 'none');
      setActiveScene(STATES.MILESTONES);
    });
  }

  /* ========================================================================
     Scene 4: Milestones Storybook (ONE Card Visible at a Time)
     ======================================================================== */

  function initMilestonesScene() {
    renderMilestoneDots();

    el.milestonePrev.addEventListener('click', () => stepMilestone(-1));
    el.milestoneNext.addEventListener('click', () => stepMilestone(1));

    // Horizontal swipe navigation for mobile
    el.milestoneStage.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      appState.swipeStartX = e.touches[0].clientX;
      appState.swipeStartY = e.touches[0].clientY;
    }, { passive: true });

    el.milestoneStage.addEventListener('touchend', (e) => {
      if (appState.swipeStartX === null || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - appState.swipeStartX;
      const dy = e.changedTouches[0].clientY - appState.swipeStartY;
      appState.swipeStartX = null;
      appState.swipeStartY = null;

      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) stepMilestone(1);
        else stepMilestone(-1);
      }
    }, { passive: true });

    el.detailBackBtn.addEventListener('click', closeMilestoneDetail);

    el.continueStoryBtn.addEventListener('click', () => {
      startCounterScene();
    });
  }

  function renderMilestoneDots() {
    el.milestoneDots.innerHTML = '';
    appState.enabledMilestones.forEach((m, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'milestone-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', m.title);
      dot.setAttribute('aria-selected', String(idx === appState.milestoneIndex));
      dot.classList.toggle('is-active', idx === appState.milestoneIndex);
      dot.addEventListener('click', () => {
        if (idx === appState.milestoneIndex) return;
        const dir = idx > appState.milestoneIndex ? 'right' : 'left';
        appState.milestoneIndex = idx;
        renderMilestoneCard(idx, dir);
      });
      el.milestoneDots.appendChild(dot);
    });
  }

  function stepMilestone(delta) {
    const next = appState.milestoneIndex + delta;
    if (next < 0 || next >= appState.enabledMilestones.length) return;
    appState.milestoneIndex = next;
    renderMilestoneCard(next, delta > 0 ? 'right' : 'left');
  }

  function renderMilestoneCard(index, direction = 'none') {
    const list = appState.enabledMilestones;
    if (!list.length) {
      el.milestoneCardSlot.innerHTML = '';
      el.chapterCounter.textContent = '';
      el.milestonePrev.disabled = true;
      el.milestoneNext.disabled = true;
      return;
    }

    const milestone = list[index];
    el.chapterCounter.textContent = `${toRoman(index + 1)} / ${toRoman(list.length)}`;
    el.milestonePrev.disabled = index === 0;
    el.milestoneNext.disabled = index === list.length - 1;

    Array.from(el.milestoneDots.children).forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-selected', String(i === index));
    });

    const card = document.createElement('article');
    card.className = 'milestone-folio-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${milestone.title}. ${milestone.tapHint || 'Tap to explore memory.'}`);

    if (direction === 'right') card.classList.add('slide-from-right');
    else if (direction === 'left') card.classList.add('slide-from-left');

    card.innerHTML = `
      <span class="card-chapter">${escapeHtml(milestone.chapterLabel || `Chapter ${toRoman(index + 1)}`)}</span>
      <div class="card-visual"></div>
      <div>
        <h3 class="card-title">${escapeHtml(milestone.title)}</h3>
        <p class="card-date">${escapeHtml(milestone.date || '')}</p>
        <p class="card-desc">${escapeHtml(milestone.shortDescription || '')}</p>
      </div>
      <span class="card-tap-hint">${escapeHtml(milestone.tapHint || 'Tap to open memory')}</span>
    `;

    const visualBox = card.querySelector('.card-visual');
    mountImageOrPlaceholder(
      visualBox,
      milestone.illustration || (milestone.photos && milestone.photos[0]?.src),
      milestone.title,
      milestone.title
    );

    const open = () => openMilestoneDetail(milestone);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    el.milestoneCardSlot.innerHTML = '';
    el.milestoneCardSlot.appendChild(card);
  }

  function openMilestoneDetail(milestone) {
    if (appState.detailAnimationTimer) {
      clearTimeout(appState.detailAnimationTimer);
      appState.detailAnimationTimer = null;
    }

    appState.albumPhotoIndex = 0;
    el.detailChapterLabel.textContent = milestone.chapterLabel || milestone.title;
    el.detailInner.innerHTML = '';

    const stage = document.createElement('div');
    const anim = milestone.animationType || 'fade';
    stage.className = `memory-stage anim-${anim}${anim === 'album' ? ' album-stage' : ''}`;

    const photos = (milestone.photos && milestone.photos.length)
      ? milestone.photos
      : [{ src: milestone.illustration || '', caption: milestone.title }];

    // Underlying actual photo layer(s)
    if (anim === 'album') {
      photos.forEach((p, idx) => {
        const layer = document.createElement('div');
        layer.className = `memory-photo-layer${idx === 0 ? ' is-current' : ''}`;
        mountImageOrPlaceholder(layer, p.src, p.caption || milestone.title, p.caption || milestone.title);
        stage.appendChild(layer);
      });
    } else {
      const photoLayer = document.createElement('div');
      photoLayer.className = 'memory-photo-layer';
      mountImageOrPlaceholder(photoLayer, photos[0].src, photos[0].caption || milestone.title, photos[0].caption || milestone.title);
      stage.appendChild(photoLayer);
    }

    // Signature thematic animation layers
    if (anim === 'cradle') {
      const cradleCover = document.createElement('div');
      cradleCover.className = 'cradle-overlay';
      mountImageOrPlaceholder(cradleCover, milestone.illustration, milestone.title, 'Flower-Decorated Cradle');
      const bloom = document.createElement('div');
      bloom.className = 'memory-golden-bloom';
      stage.appendChild(cradleCover);
      stage.appendChild(bloom);
    } else if (anim === 'doors') {
      const toran = document.createElement('div');
      toran.className = 'door-toran';
      const doorLeft = document.createElement('div');
      doorLeft.className = 'door-panel door-left';
      doorLeft.innerHTML = '<span class="door-ring" aria-hidden="true"></span>';
      const doorRight = document.createElement('div');
      doorRight.className = 'door-panel door-right';
      doorRight.innerHTML = '<span class="door-ring" aria-hidden="true"></span>';
      const doorArt = document.createElement('div');
      doorArt.className = 'door-art-under';
      if (milestone.illustration) {
        // Show supplied door artwork above the CSS fallback door only if the image exists
        const testImg = new Image();
        testImg.onload = () => {
          doorArt.appendChild(testImg);
          doorLeft.style.opacity = '0.35';
          doorRight.style.opacity = '0.35';
        };
        testImg.src = safeUrl(milestone.illustration);
        testImg.style.width = '100%';
        testImg.style.height = '100%';
        testImg.style.objectFit = 'cover';
        testImg.alt = milestone.title;
      }
      stage.appendChild(doorArt);
      stage.appendChild(doorLeft);
      stage.appendChild(doorRight);
      stage.appendChild(toran);
    } else if (anim === 'reveal') {
      const veil = document.createElement('div');
      veil.className = 'reveal-veil';
      const beam = document.createElement('div');
      beam.className = 'headlight-sweep';
      stage.appendChild(veil);
      stage.appendChild(beam);
    }

    const titleEl = document.createElement('h2');
    titleEl.className = 'detail-title';
    titleEl.textContent = milestone.title;

    const dateEl = document.createElement('p');
    dateEl.className = 'detail-date';
    dateEl.textContent = milestone.date || '';

    const captionEl = document.createElement('p');
    captionEl.className = 'detail-caption';
    captionEl.textContent = photos[0].caption || '';

    el.detailInner.appendChild(titleEl);
    el.detailInner.appendChild(dateEl);
    if (milestone.subjectName) {
      const subject = document.createElement('p');
      subject.className = 'detail-subject-name';
      subject.textContent = milestone.subjectName;
      el.detailInner.appendChild(subject);
    }
    el.detailInner.appendChild(stage);
    el.detailInner.appendChild(captionEl);

    // Multi-photo album controls
    if (anim === 'album' && photos.length > 1) {
      const controls = document.createElement('div');
      controls.className = 'album-controls';
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'nav-arrow';
      prevBtn.setAttribute('aria-label', 'Previous photograph');
      prevBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="15 18 9 12 15 6"/></svg>';

      const counterSpan = document.createElement('span');
      counterSpan.className = 'album-count';
      counterSpan.textContent = `1 / ${photos.length}`;

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'nav-arrow';
      nextBtn.setAttribute('aria-label', 'Next photograph');
      nextBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="9 18 15 12 9 6"/></svg>';

      const updateAlbum = (newIdx) => {
        appState.albumPhotoIndex = (newIdx + photos.length) % photos.length;
        const layers = stage.querySelectorAll('.memory-photo-layer');
        layers.forEach((l, i) => l.classList.toggle('is-current', i === appState.albumPhotoIndex));
        counterSpan.textContent = `${appState.albumPhotoIndex + 1} / ${photos.length}`;
        captionEl.textContent = photos[appState.albumPhotoIndex].caption || '';
      };

      prevBtn.addEventListener('click', () => updateAlbum(appState.albumPhotoIndex - 1));
      nextBtn.addEventListener('click', () => updateAlbum(appState.albumPhotoIndex + 1));

      controls.appendChild(prevBtn);
      controls.appendChild(counterSpan);
      controls.appendChild(nextBtn);
      el.detailInner.appendChild(controls);
    }

    const divider = document.createElement('div');
    divider.className = 'gold-divider';
    divider.innerHTML = '<span></span><i></i><span></span>';
    el.detailInner.appendChild(divider);

    const msgEl = document.createElement('p');
    msgEl.className = 'detail-message';
    msgEl.textContent = milestone.message || '';
    el.detailInner.appendChild(msgEl);

    setActiveScene(STATES.MILESTONE_DETAIL);

    // Trigger signature animation right after overlay settles
    appState.detailAnimationTimer = setTimeout(() => {
      stage.classList.add('is-triggered');
    }, 260);
  }

  function closeMilestoneDetail() {
    if (appState.detailAnimationTimer) {
      clearTimeout(appState.detailAnimationTimer);
      appState.detailAnimationTimer = null;
    }
    // Returns strictly to the exact previously selected milestone index
    setActiveScene(STATES.MILESTONES);
  }

  /* ========================================================================
     Scene 5: Cumulative Time Together (Timezone- & Leap-Year-Accurate)
     ======================================================================== */

  function parseLocalDateParts(isoString) {
    const match = String(isoString || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?/);
    if (!match) return { year: 2000, month: 1, day: 1, hour: 0, minute: 0, second: 0 };
    return {
      year: Number(match[1]),
      month: Number(match[2]),
      day: Number(match[3]),
      hour: Number(match[4] || 0),
      minute: Number(match[5] || 0),
      second: Number(match[6] || 0)
    };
  }

  function getPartsInTimezone(date, timeZone) {
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const out = {};
      fmt.formatToParts(date).forEach((p) => {
        if (p.type !== 'literal') out[p.type] = Number(p.value);
      });
      if (out.hour === 24) out.hour = 0;
      return out;
    } catch {
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
        hour: date.getHours(),
        minute: date.getMinutes(),
        second: date.getSeconds()
      };
    }
  }

  /**
   * Resolves a wall-clock wedding datetime in the configured IANA timezone
   * to its exact UTC epoch timestamp (ms), accurately accounting for offsets.
   */
  function resolveZonedTimestamp(parts, timeZone) {
    const approxUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
    const asInZone = getPartsInTimezone(new Date(approxUtc), timeZone);
    const zoneUtc = Date.UTC(asInZone.year, asInZone.month - 1, asInZone.day, asInZone.hour, asInZone.minute, asInZone.second);
    const offset = zoneUtc - approxUtc;
    return approxUtc - offset;
  }

  function daysInMonth(year, month1Based) {
    return new Date(Date.UTC(year, month1Based, 0)).getUTCDate();
  }

  function computeCumulativeElapsed(weddingIso, timeZone, nowDate = new Date()) {
    const start = parseLocalDateParts(weddingIso);
    const startMs = resolveZonedTimestamp(start, timeZone);
    const diffMs = Math.max(0, nowDate.getTime() - startMs);

    const now = getPartsInTimezone(nowDate, timeZone);

    // Completed calendar months & years in the couple's configured timezone
    let totalMonths = (now.year - start.year) * 12 + (now.month - start.month);

    // Handle anniversary day boundary (including Feb 29 leap-day weddings -> Feb 28 in non-leap years)
    const effectiveAnnivDay = Math.min(start.day, daysInMonth(now.year, now.month));
    const currentSecondsOfDay = now.hour * 3600 + now.minute * 60 + now.second;
    const startSecondsOfDay = start.hour * 3600 + start.minute * 60 + start.second;

    if (
      now.day < effectiveAnnivDay ||
      (now.day === effectiveAnnivDay && currentSecondsOfDay < startSecondsOfDay)
    ) {
      totalMonths -= 1;
    }

    totalMonths = Math.max(0, totalMonths);
    const completedYears = Math.floor(totalMonths / 12);

    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    return {
      years: completedYears,
      months: totalMonths,
      days: totalDays,
      hours: totalHours,
      minutes: totalMinutes,
      seconds: totalSeconds
    };
  }

  function initCounterScene() {
    el.counterHeading.textContent = cfg.counter.heading || 'Every Second, Together';
    el.counterSince.textContent = `Since ${cfg.couple.weddingDateLabel}${cfg.couple.weddingLocation ? ' · ' + cfg.couple.weddingLocation : ''}`;
    el.counterClosing.textContent = cfg.counter.closingLine || '';
    el.oneLastSurpriseLabel.textContent = cfg.counter.buttonLabel || 'One Last Surprise';

    // Load optional couple/lifetime background subtly if supplied
    const bgSrc = cfg.counter.backgroundCouplePhoto || cfg.counter.backgroundArt;
    if (bgSrc) {
      const probe = new Image();
      probe.onload = () => {
        el.counterBackdrop.style.backgroundImage = `url("${safeUrl(bgSrc)}")`;
      };
      probe.src = safeUrl(bgSrc);
    }

    el.oneLastSurpriseBtn.addEventListener('click', () => {
      stopCounterTimer();
      setActiveScene(STATES.LETTER);
      letterAmbient.start();
    });
  }

  function updateCounterDOM() {
    const t = computeCumulativeElapsed(cfg.couple.weddingDateTime, cfg.couple.timezone);
    const fmt = (n) => n.toLocaleString('en-US');

    el.countYears.textContent = fmt(t.years);
    el.countMonths.textContent = fmt(t.months);
    el.countDays.textContent = fmt(t.days);
    el.countHours.textContent = fmt(t.hours);
    el.countMinutes.textContent = fmt(t.minutes);
    el.countSeconds.textContent = fmt(t.seconds);

    el.countSeconds.classList.add('is-tick');
    setTimeout(() => el.countSeconds.classList.remove('is-tick'), 200);
  }

  function startCounterScene() {
    updateCounterDOM();
    stopCounterTimer();
    appState.counterTimer = setInterval(updateCounterDOM, 1000);
    setActiveScene(STATES.COUNTER);
  }

  function stopCounterTimer() {
    if (appState.counterTimer !== null) {
      clearInterval(appState.counterTimer);
      appState.counterTimer = null;
    }
  }

  /* ========================================================================
     Scene 6: A Letter From the Heart + Replay + WhatsApp Share
     ======================================================================== */

  function initLetterScene() {
    const initials = cfg.couple.initials
      || `${cfg.couple.brideName.charAt(0)} & ${cfg.couple.groomName.charAt(0)}`;
    el.waxSealInitials.textContent = initials;
    el.envelopePrompt.textContent = cfg.letter.envelopePrompt;
    el.envelopeAction.textContent = cfg.letter.envelopeAction;
    el.letterGreeting.textContent = cfg.letter.greeting || '';
    el.letterSignoff.textContent = cfg.letter.signOff || '';
    el.letterCouple.textContent = `${cfg.couple.brideName} & ${cfg.couple.groomName}`;
    el.letterAnniversary.textContent = cfg.letter.anniversaryGreeting || 'Happy Anniversary';

    tryLoadOptionalOverlay(el.letterArtOverlay, cfg.letter.artOverlay);

    el.letterBody.innerHTML = '';
    (cfg.letter.paragraphs || []).forEach((line) => {
      const p = document.createElement('p');
      p.textContent = line;
      el.letterBody.appendChild(p);
    });

    // Build WhatsApp share link using the actual live page URL
    const pageUrl = window.location.href.split('#')[0];
    const shareText = `${cfg.share.message}\n${pageUrl}`;
    el.whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

    const openEnvelope = () => {
      if (appState.letterOpened) return;
      appState.letterOpened = true;
      el.envelopeWrap.classList.add('is-opening');

      // Wait for seal release + flap fold + letter slide peek
      setTimeout(() => {
        el.sceneLetter.classList.add('is-opened');
        el.letterSheet.setAttribute('aria-hidden', 'false');
        el.letterScroll.scrollTop = 0;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.sceneLetter.classList.add('is-letter-visible');
          });
        });
      }, 980);
    };

    el.envelopeWrap.addEventListener('click', openEnvelope);
    el.envelopeTapBtn.addEventListener('click', openEnvelope);
    el.envelopeWrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });

    el.replayStoryBtn.addEventListener('click', replayExperience);
  }

  /* ========================================================================
     Audio Toggle & Full Replay Reset
     ======================================================================== */

  function initAudioToggle() {
    el.audioToggle.addEventListener('click', () => {
      appState.muted = !appState.muted;
      el.openingVideo.muted = appState.muted;
      if (appState.optionalFireworksAudio) {
        appState.optionalFireworksAudio.muted = appState.muted;
      }
      updateAudioButtonUI();
    });
  }

  function replayExperience() {
    // 1. Stop timers, particles & fireworks cleanly
    stopCounterTimer();
    fireworks.stop();
    letterAmbient.stop();
    if (appState.detailAnimationTimer) {
      clearTimeout(appState.detailAnimationTimer);
      appState.detailAnimationTimer = null;
    }

    // 2. Reset audio
    if (appState.optionalFireworksAudio) {
      appState.optionalFireworksAudio.pause();
      appState.optionalFireworksAudio.currentTime = 0;
    }

    // 3. Reset video playback & Scene 1 UI
    el.openingVideo.pause();
    el.openingVideo.currentTime = 0;
    el.openingVideo.classList.remove('is-visible');
    el.sceneOpening.classList.remove('is-playing');
    el.handsHotspot.disabled = false;
    el.openingTapButton.disabled = false;

    // 4. Reset Scene 2 & Scene 3 reveal states
    el.sceneFireworks.classList.remove('is-fading-out', 'is-revealing-wedding');
    el.sceneWedding.classList.remove('is-revealed');

    // 5. Reset Scene 4 milestone state
    appState.milestoneIndex = 0;
    appState.albumPhotoIndex = 0;
    el.detailInner.innerHTML = '';

    // 6. Reset Scene 6 envelope & letter state
    appState.letterOpened = false;
    el.envelopeWrap.classList.remove('is-opening');
    el.sceneLetter.classList.remove('is-opened', 'is-letter-visible');
    el.letterSheet.setAttribute('aria-hidden', 'true');
    el.letterScroll.scrollTop = 0;

    // 7. Reset flags and return to Opening Scene
    appState.videoTriggered = false;
    appState.fireworksStarted = false;
    el.audioToggle.hidden = true;
    setActiveScene(STATES.OPENING);
  }

  /* ========================================================================
     Bootstrap & Debug Hook (non-intrusive for QA verification)
     ======================================================================== */

  function init() {
    initOpeningScene();
    initWeddingScene();
    initMilestonesScene();
    initCounterScene();
    initLetterScene();
    initAudioToggle();
    setActiveScene(STATES.OPENING);

    // Expose read-only state & helper for clean QA / automated testing
    window.__anniversaryApp = {
      getState: () => appState.scene,
      getMilestonesCount: () => appState.enabledMilestones.length,
      computeElapsed: (iso, tz, now) => computeCumulativeElapsed(iso, tz, now),
      jumpTo: (scene) => {
        if (scene === STATES.OPENING) replayExperience();
        else if (scene === STATES.FIREWORKS) beginFireworks();
        else if (scene === STATES.WEDDING) {
          fireworks.stop();
          el.sceneWedding.classList.add('is-revealed');
          setActiveScene(STATES.WEDDING);
        } else if (scene === STATES.MILESTONES) {
          fireworks.stop();
          renderMilestoneCard(appState.milestoneIndex, 'none');
          setActiveScene(STATES.MILESTONES);
        } else if (scene === STATES.COUNTER) {
          fireworks.stop();
          startCounterScene();
        } else if (scene === STATES.LETTER) {
          fireworks.stop();
          stopCounterTimer();
          setActiveScene(STATES.LETTER);
          letterAmbient.start();
        }
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
