/**
 * Diwali-Style Grand Fireworks Canvas Engine
 * ------------------------------------------
 * Multi-wave choreographed wedding celebration featuring:
 *  - Golden chrysanthemum, brocade crown, double-ring peony, willow,
 *    and secondary crackling sub-burst shells
 *  - Rich Indian wedding palette: antique gold, diamond ivory,
 *    bridal crimson, emerald green, and royal amethyst
 *  - Flanking golden anar (flower-pot) fountains during peak/finale
 *  - Adaptive DPR cap, particle budgets, and reduced-motion support
 *  - Safe cleanup on exit or replay
 */

(function (global) {
  'use strict';

  const PALETTES = {
    goldCrown: ['#FFF3C4', '#F4CE72', '#E0A842', '#C58425'],
    crimsonGold: ['#FFD9D0', '#E83E38', '#B81F28', '#F2C96B'],
    emeraldGold: ['#E2FFEB', '#3CD07A', '#1F9E59', '#F0CD78'],
    amethystPearl: ['#F4E4FF', '#B76BF2', '#7E39C6', '#FFF8E7'],
    ivoryGold: ['#FFFFFF', '#FFF1C8', '#EAC36B', '#D9A03C'],
    royalMix: ['#FFF3C4', '#F04E4E', '#3DD683', '#BA70F5', '#F3C968']
  };

  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  class FireworksShow {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.rafId = null;
      this.running = false;
      this.startTime = 0;
      this.lastTime = 0;
      this.width = 0;
      this.height = 0;
      this.dpr = 1;

      this.rockets = [];
      this.particles = [];
      this.flashes = [];
      this.fountains = [];
      this.schedule = [];
      this.revealFired = false;
      this.completeFired = false;

      this.durationMs = 6200;
      this.revealRatio = 0.76;
      this.reducedMotion = false;
      this.onRevealStart = null;
      this.onComplete = null;
      this.maxParticles = 950;
      this.scaleFactor = 1;

      this._boundResize = this.resize.bind(this);
      this._boundTick = this.tick.bind(this);
    }

    resize() {
      const rect = this.canvas.parentElement
        ? this.canvas.parentElement.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };

      this.width = Math.max(300, Math.floor(rect.width));
      this.height = Math.max(400, Math.floor(rect.height));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      // Adaptive performance budget for mid-range mobile devices
      const cores = navigator.hardwareConcurrency || 4;
      const isNarrow = this.width < 420;
      if (cores <= 4 && isNarrow) {
        this.maxParticles = 620;
        this.scaleFactor = 0.72;
      } else if (isNarrow) {
        this.maxParticles = 820;
        this.scaleFactor = 0.86;
      } else {
        this.maxParticles = 1050;
        this.scaleFactor = 1;
      }
    }

    start(options = {}) {
      this.stop();

      this.durationMs = options.durationMs || 6200;
      this.revealRatio = typeof options.revealStartsAtRatio === 'number'
        ? options.revealStartsAtRatio
        : 0.76;
      this.onRevealStart = typeof options.onRevealStart === 'function' ? options.onRevealStart : null;
      this.onComplete = typeof options.onComplete === 'function' ? options.onComplete : null;
      this.reducedMotion = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );

      this.resize();
      window.addEventListener('resize', this._boundResize, { passive: true });

      this.rockets = [];
      this.particles = [];
      this.flashes = [];
      this.fountains = [];
      this.revealFired = false;
      this.completeFired = false;
      this.buildChoreography();

      this.running = true;
      this.startTime = performance.now();
      this.lastTime = this.startTime;
      this.ctx.clearRect(0, 0, this.width, this.height);

      // Immediate opening flourish so there is zero dead delay on Scene 2 entry
      if (this.reducedMotion) {
        this.spawnBurst(this.width * 0.5, this.height * 0.3, 'goldCrown', 'chrysanthemum', 0.8);
      } else {
        this.spawnBurst(this.width * 0.5, this.height * 0.28, 'goldCrown', 'chrysanthemum', 1.15);
        this.spawnBurst(this.width * 0.25, this.height * 0.36, 'crimsonGold', 'ring', 0.92);
        this.spawnBurst(this.width * 0.75, this.height * 0.34, 'emeraldGold', 'peony', 0.9);
      }

      this.rafId = requestAnimationFrame(this._boundTick);
    }

    stop() {
      this.running = false;
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      window.removeEventListener('resize', this._boundResize);
      this.rockets = [];
      this.particles = [];
      this.flashes = [];
      this.fountains = [];
      this.schedule = [];
      if (this.ctx) {
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    buildChoreography() {
      const s = [];
      const dur = this.durationMs;

      if (this.reducedMotion) {
        s.push({ t: 700, type: 'burst', x: 0.32, y: 0.34, palette: 'crimsonGold', style: 'peony', size: 0.65 });
        s.push({ t: 1600, type: 'burst', x: 0.68, y: 0.3, palette: 'emeraldGold', style: 'peony', size: 0.65 });
        s.push({ t: 2600, type: 'burst', x: 0.5, y: 0.26, palette: 'goldCrown', style: 'willow', size: 0.75 });
        s.push({ t: 3700, type: 'burst', x: 0.38, y: 0.4, palette: 'amethystPearl', style: 'peony', size: 0.65 });
        s.push({ t: 4300, type: 'burst', x: 0.62, y: 0.28, palette: 'ivoryGold', style: 'chrysanthemum', size: 0.7 });
        this.schedule = s.sort((a, b) => a.t - b.t);
        return;
      }

      // Phase 1: Opening salvo rockets (0.05s – 0.9s)
      s.push({ t: 60, type: 'rocket', sx: 0.18, tx: 0.22, ty: 0.28, palette: 'goldCrown', style: 'willow', size: 1.0 });
      s.push({ t: 180, type: 'rocket', sx: 0.82, tx: 0.78, ty: 0.26, palette: 'amethystPearl', style: 'chrysanthemum', size: 1.02 });
      s.push({ t: 320, type: 'rocket', sx: 0.48, tx: 0.52, ty: 0.19, palette: 'ivoryGold', style: 'crackle', size: 1.18 });
      s.push({ t: 540, type: 'rocket', sx: 0.32, tx: 0.36, ty: 0.35, palette: 'crimsonGold', style: 'ring', size: 0.95 });

      // Phase 2: Rich overlapping celebration (0.9s – 3.9s)
      const paletteKeys = Object.keys(PALETTES);
      const styles = ['chrysanthemum', 'peony', 'ring', 'willow', 'crackle'];
      let cursor = 820;
      const midEnd = Math.min(dur * 0.63, 4000);

      while (cursor < midEnd) {
        const count = Math.random() < 0.55 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          const sx = rand(0.12, 0.88);
          const tx = Math.min(0.9, Math.max(0.1, sx + rand(-0.14, 0.14)));
          s.push({
            t: cursor + i * rand(90, 190),
            type: 'rocket',
            sx,
            tx,
            ty: rand(0.16, 0.48),
            palette: pick(paletteKeys),
            style: pick(styles),
            size: rand(0.84, 1.16)
          });
        }
        // Periodic direct mid-sky bursts for nonstop layered density
        if (Math.random() < 0.55) {
          s.push({
            t: cursor + 220,
            type: 'burst',
            x: rand(0.16, 0.84),
            y: rand(0.22, 0.58),
            palette: pick(paletteKeys),
            style: pick(styles),
            size: rand(0.75, 1.05)
          });
        }
        cursor += rand(320, 480);
      }

      // Flanking golden anar (flower-pot) fountains during peak & finale
      s.push({ t: 1600, type: 'fountain', x: 0.11, dur: 2900 });
      s.push({ t: 1700, type: 'fountain', x: 0.89, dur: 2800 });

      // Phase 3: Grand Finale Volley (overlapping multi-layered explosions)
      const fBase = Math.max(midEnd + 100, dur * 0.65);
      const finale = [
        { dt: 0, x: 0.22, y: 0.28, palette: 'crimsonGold', style: 'chrysanthemum', size: 1.15 },
        { dt: 110, x: 0.78, y: 0.27, palette: 'emeraldGold', style: 'chrysanthemum', size: 1.15 },
        { dt: 220, x: 0.5, y: 0.2, palette: 'goldCrown', style: 'willow', size: 1.38 },
        { dt: 360, x: 0.34, y: 0.42, palette: 'amethystPearl', style: 'ring', size: 1.1 },
        { dt: 460, x: 0.66, y: 0.4, palette: 'ivoryGold', style: 'crackle', size: 1.18 },
        { dt: 580, x: 0.18, y: 0.5, palette: 'goldCrown', style: 'peony', size: 1.0 },
        { dt: 660, x: 0.82, y: 0.52, palette: 'royalMix', style: 'chrysanthemum', size: 1.08 },
        { dt: 800, x: 0.5, y: 0.32, palette: 'ivoryGold', style: 'chrysanthemum', size: 1.45 }
      ];

      finale.forEach((item) => {
        s.push({
          t: fBase + item.dt,
          type: 'burst',
          x: item.x,
          y: item.y,
          palette: item.palette,
          style: item.style,
          size: item.size
        });
      });

      this.schedule = s.sort((a, b) => a.t - b.t);
    }

    spawnRocket(sx, tx, ty, paletteKey, style, size) {
      const startX = sx * this.width;
      const startY = this.height + 10;
      const targetX = tx * this.width;
      const targetY = ty * this.height;
      const flightTime = rand(0.42, 0.62);
      const colors = PALETTES[paletteKey] || PALETTES.goldCrown;

      this.rockets.push({
        x: startX,
        y: startY,
        vx: (targetX - startX) / flightTime,
        vy: (targetY - startY) / flightTime - 0.5 * 220 * flightTime,
        age: 0,
        flightTime,
        paletteKey,
        style,
        size,
        color: colors[0],
        trail: [{ x: startX, y: startY }]
      });
    }

    spawnBurst(cx, cy, paletteKey, style, size = 1) {
      const colors = PALETTES[paletteKey] || PALETTES.goldCrown;
      const baseCount = Math.floor(
        (style === 'chrysanthemum' ? 76 : style === 'willow' ? 68 : style === 'ring' ? 70 : style === 'crackle' ? 58 : 62)
        * this.scaleFactor
        * Math.min(1.25, size)
      );

      // Soft localized burst glow (never a harsh full-screen white flash)
      this.flashes.push({
        x: cx,
        y: cy,
        radius: 68 * size,
        maxRadius: 155 * size,
        color: colors[0],
        alpha: this.reducedMotion ? 0.14 : 0.28,
        life: 0.42,
        age: 0
      });

      const available = Math.max(0, this.maxParticles - this.particles.length);
      const count = Math.min(baseCount, available);

      for (let i = 0; i < count; i++) {
        let angle;
        let speed;
        let color;
        let drag = 0.962;
        let gravity = 98;
        let life = rand(1.15, 1.85);
        let radius = rand(1.5, 2.7) * Math.min(1.15, size);
        let crackle = false;

        if (style === 'ring') {
          const isInner = i % 3 === 0;
          angle = (i / count) * Math.PI * 2 + rand(-0.04, 0.04);
          speed = (isInner ? rand(72, 92) : rand(142, 162)) * size;
          color = isInner ? colors[3] : colors[i % 2 === 0 ? 0 : 1];
          drag = 0.955;
          gravity = 72;
          life = rand(1.1, 1.55);
        } else if (style === 'willow') {
          angle = rand(0, Math.PI * 2);
          speed = rand(45, 185) * size;
          color = i % 4 === 0 ? colors[0] : colors[1];
          drag = 0.946;
          gravity = 132;
          life = rand(1.65, 2.45);
          radius = rand(1.2, 2.2);
        } else if (style === 'crackle') {
          angle = rand(0, Math.PI * 2);
          speed = rand(55, 175) * size;
          color = pick(colors);
          drag = 0.958;
          gravity = 88;
          life = rand(0.95, 1.45);
          crackle = i % 7 === 0;
        } else if (style === 'chrysanthemum') {
          angle = (i / count) * Math.PI * 2 + rand(-0.05, 0.05);
          speed = rand(60, 215) * size * (0.65 + 0.35 * Math.random());
          color = pick(colors);
          drag = 0.956;
          gravity = 84;
          life = rand(1.25, 2.0);
        } else {
          // Peony
          angle = rand(0, Math.PI * 2);
          speed = rand(45, 190) * size;
          color = pick(colors);
          drag = 0.952;
          gravity = 92;
          life = rand(1.05, 1.7);
        }

        if (this.reducedMotion) {
          speed *= 0.62;
          gravity *= 0.45;
          life *= 1.15;
        }

        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          drag,
          gravity,
          life,
          age: 0,
          radius,
          twinkle: Math.random() < 0.45,
          crackle,
          crackleDone: false,
          history: [{ x: cx, y: cy }]
        });
      }
    }

    spawnSecondaryCrackle(x, y, baseColor) {
      const subCount = Math.min(8, Math.max(0, this.maxParticles - this.particles.length));
      for (let i = 0; i < subCount; i++) {
        const angle = (i / Math.max(1, subCount)) * Math.PI * 2 + rand(-0.2, 0.2);
        const speed = rand(38, 86);
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 2 === 0 ? '#FFF6D8' : baseColor,
          drag: 0.93,
          gravity: 110,
          life: rand(0.45, 0.78),
          age: 0,
          radius: rand(1.1, 1.9),
          twinkle: true,
          crackle: false,
          crackleDone: true,
          history: [{ x, y }]
        });
      }
    }

    tick(now) {
      if (!this.running) return;
      const dt = Math.min(0.045, (now - this.lastTime) / 1000);
      this.lastTime = now;
      const elapsed = now - this.startTime;
      const ctx = this.ctx;

      // Clear with soft transparent trail fade so sky transitions cleanly into wedding photo
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = this.reducedMotion ? 'rgba(0,0,0,0.16)' : 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.globalCompositeOperation = 'lighter';

      // Process choreographed timeline events
      while (this.schedule.length && this.schedule[0].t <= elapsed) {
        const ev = this.schedule.shift();
        if (ev.type === 'rocket') {
          this.spawnRocket(ev.sx, ev.tx, ev.ty, ev.palette, ev.style, ev.size);
        } else if (ev.type === 'burst') {
          this.spawnBurst(ev.x * this.width, ev.y * this.height, ev.palette, ev.style, ev.size);
        } else if (ev.type === 'fountain') {
          this.fountains.push({
            x: ev.x * this.width,
            y: this.height - 4,
            age: 0,
            dur: ev.dur,
            emitAccum: 0
          });
        }
      }

      // Update flanking anar fountains
      for (let i = this.fountains.length - 1; i >= 0; i--) {
        const f = this.fountains[i];
        f.age += dt * 1000;
        f.emitAccum += dt;
        if (f.age <= f.dur && f.emitAccum >= 0.045 && this.particles.length < this.maxParticles) {
          f.emitAccum = 0;
          const burst = this.scaleFactor < 0.8 ? 2 : 3;
          for (let j = 0; j < burst; j++) {
            const angle = -Math.PI / 2 + rand(-0.34, 0.34);
            const speed = rand(180, 320);
            this.particles.push({
              x: f.x + rand(-4, 4),
              y: f.y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              color: j === 0 ? '#FFF5D2' : '#E9B959',
              drag: 0.982,
              gravity: 270,
              life: rand(0.65, 1.15),
              age: 0,
              radius: rand(1.1, 2.1),
              twinkle: true,
              crackle: false,
              crackleDone: true,
              history: [{ x: f.x, y: f.y }]
            });
          }
        }
        if (f.age > f.dur) this.fountains.splice(i, 1);
      }

      // Update & draw soft localized burst glows
      for (let i = this.flashes.length - 1; i >= 0; i--) {
        const fl = this.flashes[i];
        fl.age += dt;
        const p = fl.age / fl.life;
        if (p >= 1) {
          this.flashes.splice(i, 1);
          continue;
        }
        const r = fl.radius + (fl.maxRadius - fl.radius) * p;
        const a = fl.alpha * (1 - p) * (1 - p);
        const grad = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, r);
        grad.addColorStop(0, `rgba(255, 240, 198, ${a})`);
        grad.addColorStop(0.55, `rgba(224, 168, 66, ${a * 0.42})`);
        grad.addColorStop(1, 'rgba(224, 168, 66, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw rockets
      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.age += dt;
        r.vy += 220 * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        ctx.strokeStyle = 'rgba(248, 224, 160, 0.85)';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(r.trail[0].x, r.trail[0].y);
        for (let t = 1; t < r.trail.length; t++) {
          ctx.lineTo(r.trail[t].x, r.trail[t].y);
        }
        ctx.stroke();

        // Spark head
        ctx.fillStyle = '#FFF9E2';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (r.age >= r.flightTime) {
          this.spawnBurst(r.x, r.y, r.paletteKey, r.style, r.size);
          this.rockets.splice(i, 1);
        }
      }

      // Update & draw spark particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.age += dt;
        if (pt.age >= pt.life) {
          this.particles.splice(i, 1);
          continue;
        }

        const dragPow = Math.pow(pt.drag, dt * 60);
        pt.vx *= dragPow;
        pt.vy = pt.vy * dragPow + pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        pt.history.push({ x: pt.x, y: pt.y });
        if (pt.history.length > 5) pt.history.shift();

        const ratio = pt.age / pt.life;
        let alpha = 1 - Math.pow(ratio, 1.55);
        if (pt.twinkle && ratio > 0.45 && Math.random() < 0.35) {
          alpha *= 0.35;
        }

        if (pt.crackle && !pt.crackleDone && ratio > 0.46) {
          pt.crackleDone = true;
          this.spawnSecondaryCrackle(pt.x, pt.y, pt.color);
        }

        // Curved spark trail
        if (pt.history.length >= 2) {
          ctx.strokeStyle = pt.color;
          ctx.globalAlpha = alpha * 0.68;
          ctx.lineWidth = Math.max(0.8, pt.radius * 0.72);
          ctx.beginPath();
          ctx.moveTo(pt.history[0].x, pt.history[0].y);
          for (let h = 1; h < pt.history.length; h++) {
            ctx.lineTo(pt.history[h].x, pt.history[h].y);
          }
          ctx.stroke();
        }

        // Bright glowing core tip
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius * (1 - ratio * 0.42), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      // Trigger smooth wedding reveal under disappearing embers
      if (!this.revealFired && elapsed >= this.durationMs * this.revealRatio) {
        this.revealFired = true;
        if (this.onRevealStart) this.onRevealStart();
      }

      // Finish cleanly after embers dissipate
      const doneTime = this.durationMs + 1350;
      if (elapsed >= doneTime || (elapsed >= this.durationMs && this.particles.length === 0 && this.rockets.length === 0)) {
        if (!this.completeFired) {
          this.completeFired = true;
          const cb = this.onComplete;
          this.stop();
          if (cb) cb();
        }
        return;
      }

      this.rafId = requestAnimationFrame(this._boundTick);
    }
  }

  /**
   * Gentle floating golden motes & ivory jasmine petals for Scene 6 (Letter)
   */
  class LetterAmbient {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.rafId = null;
      this.running = false;
      this.motes = [];
      this.width = 0;
      this.height = 0;
      this._boundResize = this.resize.bind(this);
      this._boundTick = this.tick.bind(this);
    }

    resize() {
      const rect = this.canvas.parentElement
        ? this.canvas.parentElement.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };
      this.width = Math.max(300, Math.floor(rect.width));
      this.height = Math.max(400, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    start() {
      this.stop();
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.resize();
      window.addEventListener('resize', this._boundResize, { passive: true });
      const count = reduced ? 10 : 28;
      this.motes = Array.from({ length: count }, () => ({
        x: rand(0, this.width),
        y: rand(-40, this.height),
        vx: rand(-10, 10),
        vy: rand(10, 26),
        size: rand(2, 5.2),
        petal: Math.random() < 0.32,
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.6, 0.6),
        alpha: rand(0.28, 0.68),
        phase: rand(0, Math.PI * 2)
      }));
      this.running = true;
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this._boundTick);
    }

    stop() {
      this.running = false;
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      window.removeEventListener('resize', this._boundResize);
      if (this.ctx) this.ctx.clearRect(0, 0, this.width, this.height);
    }

    tick(now) {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      for (const m of this.motes) {
        m.phase += dt * 1.4;
        m.x += (m.vx + Math.sin(m.phase) * 8) * dt;
        m.y += m.vy * dt;
        m.rot += m.rotSpeed * dt;

        if (m.y > this.height + 20) {
          m.y = -18;
          m.x = rand(0, this.width);
        }
        if (m.x < -20) m.x = this.width + 16;
        if (m.x > this.width + 20) m.x = -16;

        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot);
        ctx.globalAlpha = m.alpha * (0.7 + 0.3 * Math.sin(m.phase * 1.7));

        if (m.petal) {
          // Soft jasmine ivory petal
          ctx.fillStyle = '#FFF9EA';
          ctx.strokeStyle = 'rgba(197, 154, 75, 0.32)';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, m.size * 1.35, m.size * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          // Shimmering gold dust mote
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, m.size * 1.4);
          grad.addColorStop(0, 'rgba(232, 194, 108, 0.95)');
          grad.addColorStop(1, 'rgba(214, 176, 98, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, m.size * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      this.rafId = requestAnimationFrame(this._boundTick);
    }
  }

  global.FireworksShow = FireworksShow;
  global.LetterAmbient = LetterAmbient;
})(window);
