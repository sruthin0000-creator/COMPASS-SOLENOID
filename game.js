(() => {
  'use strict';

  const LOGICAL_WIDTH = 800;
  const LOGICAL_HEIGHT = 500;
  const WORLD_WIDTH = 2400;
  const BEST_SCORE_KEY = 'compass_solenoid_best_score';
  const PROGRESS_KEY = 'compass_solenoid_progress';

  const STATES = {
    MENU: 'MENU',
    INSTRUCTIONS: 'INSTRUCTIONS',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAME_OVER: 'GAME_OVER',
    VICTORY: 'VICTORY',
  };

  const LEVELS = {
    1: {
      code: '01',
      name: 'Flux Foundry',
      speedMult: 1.0,
      spawnBase: 1.4,
      platforms: [
        { x: 0, y: 472, width: WORLD_WIDTH, height: 28 },
        { x: 110, y: 365, width: 170, height: 18 },
        { x: 520, y: 365, width: 170, height: 18 },
        { x: 315, y: 265, width: 170, height: 18 },
        { x: 860, y: 360, width: 200, height: 18 },
        { x: 1160, y: 260, width: 180, height: 18 },
        { x: 1450, y: 350, width: 210, height: 18 },
        { x: 1780, y: 255, width: 190, height: 18 },
        { x: 2080, y: 365, width: 180, height: 18 },
      ],
      nodes: [
        { id: 'n1', x: 600, y: 335 },
        { id: 'n2', x: 1250, y: 230 },
      ],
      doors: [
        { x: 1380, y: 312, width: 22, height: 160, requiredNodes: ['n1', 'n2'] },
      ],
      zones: [
        { x: 480, y: 400, width: 220, height: 72, type: 'high' },
        { x: 900, y: 400, width: 260, height: 72, type: 'zero' },
      ],
      crystals: [
        { x: 195, y: 335 },
        { x: 400, y: 235 },
        { x: 960, y: 330 },
        { x: 1550, y: 320 },
        { x: 1875, y: 225 },
      ],
      storms: [
        { x: 740, y: 120, width: 140, height: 352 },
        { x: 1620, y: 100, width: 150, height: 372 },
      ],
      checkpoints: [
        { x: 820, y: 448 },
        { x: 1520, y: 326 },
      ],
      exit: { x: 2260, y: 422 },
    },
    2: {
      code: '02',
      name: 'Magnetic Maze',
      speedMult: 1.5,
      spawnBase: 0.9,
      platforms: [
        { x: 0, y: 472, width: WORLD_WIDTH, height: 28 },
        { x: 80, y: 375, width: 150, height: 18 },
        { x: 325, y: 315, width: 140, height: 18, moveRange: 80, moveSpeed: 2.3 },
        { x: 570, y: 375, width: 150, height: 18 },
        { x: 190, y: 205, width: 140, height: 18 },
        { x: 470, y: 205, width: 140, height: 18 },
        { x: 880, y: 340, width: 150, height: 18, moveRange: 95, moveSpeed: 2.5 },
        { x: 1150, y: 230, width: 150, height: 18 },
        { x: 1420, y: 350, width: 170, height: 18 },
        { x: 1720, y: 245, width: 150, height: 18, moveRange: 100, moveSpeed: 2.6 },
        { x: 2020, y: 360, width: 180, height: 18 },
      ],
      nodes: [
        { id: 'n1', x: 260, y: 175 },
        { id: 'n2', x: 960, y: 310 },
        { id: 'n3', x: 1230, y: 200 },
        { id: 'n4', x: 1505, y: 320, timed: true },
        { id: 'n5', x: 1800, y: 215, timed: true },
      ],
      doors: [
        { x: 1340, y: 312, width: 22, height: 160, requiredNodes: ['n1', 'n2', 'n3'] },
        { x: 1940, y: 312, width: 22, height: 160, requiredNodes: ['n4', 'n5'] },
      ],
      zones: [
        { x: 520, y: 400, width: 230, height: 72, type: 'zero' },
        { x: 1020, y: 400, width: 220, height: 72, type: 'high' },
      ],
      crystals: [
        { x: 155, y: 345 },
        { x: 260, y: 175 },
        { x: 645, y: 345 },
        { x: 1230, y: 200 },
        { x: 1800, y: 215 },
      ],
      storms: [
        { x: 760, y: 100, width: 140, height: 372 },
        { x: 1120, y: 100, width: 130, height: 372 },
        { x: 1500, y: 100, width: 160, height: 372 },
      ],
      checkpoints: [
        { x: 880, y: 316 },
        { x: 1480, y: 326 },
      ],
      exit: { x: 2260, y: 422 },
    },
    3: {
      code: '03',
      name: 'Event Horizon',
      speedMult: 1.75,
      spawnBase: 0.75,
      platforms: [
        { x: 0, y: 472, width: WORLD_WIDTH, height: 28 },
        { x: 70, y: 380, width: 130, height: 18 },
        { x: 600, y: 380, width: 130, height: 18 },
        { x: 250, y: 295, width: 120, height: 18 },
        { x: 430, y: 295, width: 120, height: 18 },
        { x: 335, y: 190, width: 130, height: 18 },
        { x: 890, y: 365, width: 140, height: 18 },
        { x: 1130, y: 260, width: 140, height: 18 },
        { x: 1390, y: 180, width: 130, height: 18 },
        { x: 1650, y: 310, width: 150, height: 18 },
        { x: 1960, y: 230, width: 150, height: 18 },
      ],
      nodes: [
        { id: 'n1', x: 400, y: 160 },
        { id: 'n2', x: 1200, y: 230 },
      ],
      doors: [
        { x: 1560, y: 312, width: 22, height: 160, requiredNodes: ['n1', 'n2'] },
      ],
      zones: [
        { x: 560, y: 400, width: 240, height: 72, type: 'high' },
        { x: 1080, y: 400, width: 280, height: 72, type: 'zero' },
      ],
      crystals: [
        { x: 135, y: 350 },
        { x: 310, y: 265 },
        { x: 960, y: 335 },
        { x: 1455, y: 150 },
        { x: 2035, y: 200 },
      ],
      storms: [
        { x: 740, y: 90, width: 150, height: 382 },
        { x: 1740, y: 90, width: 160, height: 382 },
      ],
      checkpoints: [
        { x: 920, y: 341 },
        { x: 1680, y: 286 },
      ],
      boss: { x: 2050, y: 200, hp: 5 },
      exit: { x: 2260, y: 422 },
    },
  };

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const scoreEl = document.getElementById('score');
  const hullEl = document.getElementById('hull');
  const crystalsEl = document.getElementById('crystals');
  const bestScoreEl = document.getElementById('best-score');
  const stateEl = document.getElementById('game-state');
  const hudLevelEl = document.getElementById('hud-level');
  const btnMuteEl = document.getElementById('btn-mute');
  const finalScoreEl = document.getElementById('final-score');
  const victoryScoreEl = document.getElementById('victory-score');

  const overlays = {
    menu: document.getElementById('menu-overlay'),
    instructions: document.getElementById('instructions-overlay'),
    pause: document.getElementById('pause-overlay'),
    gameover: document.getElementById('gameover-overlay'),
    victory: document.getElementById('victory-overlay'),
  };

  const levelButtons = document.querySelectorAll('.level-btn');

  const sound = {
    ctx: null,
    muted: false,
    musicTimer: null,

    ensureContext() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },

    tone(freq, duration, type = 'sine', vol = 0.08, slideTo = null) {
      if (this.muted) return;
      this.ensureContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);

      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    },

    playJump() { this.tone(240, 0.14, 'triangle', 0.09, 480); },
    playPulse() { this.tone(180, 0.28, 'sawtooth', 0.08, 620); },
    playCrystal() { this.tone(580, 0.16, 'sine', 0.1, 920); },
    playUnlock() { this.tone(420, 0.22, 'triangle', 0.1, 840); },
    playHit() { this.tone(140, 0.24, 'square', 0.1, 55); },
    playVictory() {
      this.tone(440, 0.15, 'triangle', 0.09, 660);
      setTimeout(() => this.tone(660, 0.25, 'triangle', 0.09, 880), 120);
    },

    startMusic() {
      if (this.musicTimer || this.muted) return;
      const notes = [110, 130.8, 146.8, 164.8];
      let step = 0;
      this.musicTimer = setInterval(() => {
        if (!this.muted && game.state === STATES.PLAYING) {
          this.tone(notes[step % notes.length], 0.35, 'sine', 0.025);
          step += 1;
        }
      }, 450);
    },

    toggleMute() {
      this.muted = !this.muted;
      if (btnMuteEl) btnMuteEl.textContent = this.muted ? 'SFX: OFF' : 'SFX: ON';
    },
  };

  function setupCanvasResolution() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = LOGICAL_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function loadBestScore() {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY)) || 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      localStorage.setItem(BEST_SCORE_KEY, String(value));
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlocked: Math.max(1, Number(parsed.unlocked) || 1),
          completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        };
      }
    } catch {
      // Ignore storage errors.
    }
    return { unlocked: 1, completed: [] };
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors.
    }
  }

  const input = {
    keys: new Set(),
    init() {
      window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        this.keys.add(e.code);

        if (e.code === 'Space') {
          if (game.state === STATES.MENU || game.state === STATES.GAME_OVER) {
            game.start();
          }
        } else if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
          if (game.state === STATES.PLAYING) {
            game.triggerMagneticPulse();
          }
        } else if (e.code === 'KeyP') {
          game.togglePause();
        } else if (e.code === 'Escape') {
          if (game.state === STATES.INSTRUCTIONS || game.state === STATES.PAUSED) {
            game.goToMenu();
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        this.keys.delete(e.code);
      });
    },
    isDown(code) {
      return this.keys.has(code);
    },
  };

  class Platform {
    constructor({ x, y, width, height, moveRange = 0, moveSpeed = 0 }) {
      this.baseX = x;
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.moveRange = moveRange;
      this.moveSpeed = moveSpeed;
      this.phase = 0;
      this.dx = 0;
    }

    update(dt) {
      if (this.moveRange > 0) {
        const prevX = this.x;
        this.phase += dt * this.moveSpeed;
        this.x = this.baseX + Math.sin(this.phase) * this.moveRange;
        this.dx = this.x - prevX;
      } else {
        this.dx = 0;
      }
    }

    draw(context) {
      context.save();
      context.fillStyle = '#131a33';
      context.fillRect(this.x, this.y, this.width, this.height);

      context.strokeStyle = '#283566';
      context.lineWidth = 1.5;
      context.strokeRect(this.x, this.y, this.width, this.height);

      context.fillStyle = '#38bdf8';
      context.fillRect(this.x, this.y, this.width, 3);
      context.restore();
    }
  }

  class MagneticNode {
    constructor({ id, x, y, timed = false }) {
      this.id = id;
      this.x = x;
      this.y = y;
      this.radius = 14;
      this.activated = false;
      this.timed = timed;
      this.timer = 0;
      this.maxTime = 6.5;
      this.pulse = 0;
    }

    update(dt) {
      this.pulse += dt * (this.activated ? 6 : 2.5);
      if (this.activated && this.timed) {
        this.timer -= dt;
        if (this.timer <= 0) {
          this.activated = false;
          this.timer = 0;
        }
      }
    }

    draw(context) {
      const glow = this.activated ? '#10b981' : this.timed ? '#f59e0b' : '#a855f7';
      const ringR = this.radius + 5 + Math.sin(this.pulse) * 2;

      context.save();
      context.strokeStyle = glow;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(this.x, this.y, ringR, 0, Math.PI * 2);
      context.stroke();

      if (this.activated && this.timed) {
        const pct = Math.max(0, this.timer / this.maxTime);
        context.strokeStyle = '#facc15';
        context.lineWidth = 3;
        context.beginPath();
        context.arc(
          this.x,
          this.y,
          this.radius + 10,
          -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * pct
        );
        context.stroke();
      }

      context.fillStyle = this.activated ? '#10b981' : '#1e1b4b';
      context.shadowColor = glow;
      context.shadowBlur = this.activated ? 14 : 8;
      context.beginPath();
      context.arc(this.x, this.y, this.radius * 0.65, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  class PinLockDoor {
    constructor({ x, y, width, height, requiredNodes }) {
      this.x = x;
      this.baseY = y;
      this.y = y;
      this.width = width;
      this.height = height;
      this.requiredNodes = requiredNodes;
      this.open = false;
    }

    update(dt, nodes) {
      const allActive = this.requiredNodes.every((id) => {
        const node = nodes.find((n) => n.id === id);
        return node && node.activated;
      });
      this.open = allActive;
      const targetY = this.open ? this.baseY - this.height + 12 : this.baseY;
      this.y += (targetY - this.y) * Math.min(1, dt * 6);
    }

    draw(context, nodes) {
      context.save();
      context.fillStyle = this.open ? 'rgba(16, 185, 129, 0.25)' : '#1e293b';
      context.fillRect(this.x, this.y, this.width, this.height);

      context.strokeStyle = this.open ? '#10b981' : '#f43f5e';
      context.lineWidth = 2;
      context.strokeRect(this.x, this.y, this.width, this.height);

      // Pin-lock indicator lights
      this.requiredNodes.forEach((id, idx) => {
        const node = nodes.find((n) => n.id === id);
        const active = node && node.activated;
        context.fillStyle = active ? '#10b981' : '#f43f5e';
        context.beginPath();
        context.arc(this.x + this.width / 2, this.y + 18 + idx * 18, 4, 0, Math.PI * 2);
        context.fill();
      });
      context.restore();
    }
  }

  class FrictionZone {
    constructor({ x, y, width, height, type }) {
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.type = type; // 'high' | 'zero'
      this.phase = 0;
    }

    contains(px, py) {
      return px >= this.x && px <= this.x + this.width && py >= this.y && py <= this.y + this.height;
    }

    update(dt) {
      this.phase += dt * (this.type === 'zero' ? 90 : 25);
    }

    draw(context) {
      const isZero = this.type === 'zero';
      const color = isZero ? 'rgba(34, 211, 238, 0.16)' : 'rgba(245, 158, 11, 0.18)';
      const border = isZero ? '#22d3ee' : '#f59e0b';
      const label = isZero ? 'ZERO FRICTION' : 'HIGH FRICTION';

      context.save();
      context.fillStyle = color;
      context.fillRect(this.x, this.y, this.width, this.height);

      context.strokeStyle = border;
      context.lineWidth = 1.5;
      context.setLineDash([6, 4]);
      context.strokeRect(this.x, this.y, this.width, this.height);
      context.setLineDash([]);

      // Animated directional streaks
      context.strokeStyle = isZero ? 'rgba(34, 211, 238, 0.45)' : 'rgba(245, 158, 11, 0.45)';
      context.lineWidth = 1.5;
      const spacing = 36;
      const offset = this.phase % spacing;
      for (let lx = this.x + offset; lx < this.x + this.width - 10; lx += spacing) {
        context.beginPath();
        if (isZero) {
          context.moveTo(lx, this.y + this.height * 0.5);
          context.lineTo(lx + 14, this.y + this.height * 0.5);
        } else {
          context.moveTo(lx, this.y + this.height - 10);
          context.lineTo(lx, this.y + 18);
        }
        context.stroke();
      }

      context.fillStyle = border;
      context.font = 'bold 11px system-ui, sans-serif';
      context.textAlign = 'center';
      context.fillText(label, this.x + this.width / 2, this.y + 14);
      context.restore();
    }
  }

  class EnergyCrystal {
    constructor({ x, y }) {
      this.x = x;
      this.baseY = y;
      this.y = y;
      this.radius = 11;
      this.collected = false;
      this.phase = Math.random() * Math.PI * 2;
    }

    update(dt) {
      if (this.collected) return;
      this.phase += dt * 3.5;
      this.y = this.baseY + Math.sin(this.phase) * 4;
    }

    draw(context) {
      if (this.collected) return;
      context.save();
      context.translate(this.x, this.y);
      context.fillStyle = '#22d3ee';
      context.shadowColor = '#22d3ee';
      context.shadowBlur = 12;

      context.beginPath();
      context.moveTo(0, -this.radius);
      context.lineTo(this.radius * 0.72, 0);
      context.lineTo(0, this.radius);
      context.lineTo(-this.radius * 0.72, 0);
      context.closePath();
      context.fill();

      context.strokeStyle = '#ecfeff';
      context.lineWidth = 1.5;
      context.stroke();
      context.restore();
    }
  }

  class Player {
    constructor() {
      this.radius = 14;
      this.accelX = 1650;
      this.maxSpeedX = 320;
      this.damping = 10;
      this.gravity = 1150;
      this.jumpForce = -520;
      this.floorY = 472 - this.radius;
      this.reset();
    }

    reset() {
      this.x = LOGICAL_WIDTH / 2;
      this.y = this.floorY;
      this.vx = 0;
      this.vy = 0;
      this.grounded = true;
      this.angle = 0;
      this.azimuthAngle = 0;
      this.pulseCooldown = 0;
      this.hp = 3;
      this.maxHp = 3;
      this.invulnTimer = 0;
    }

    overlapsPlatform(p) {
      return (
        this.x + this.radius > p.x &&
        this.x - this.radius < p.x + p.width &&
        this.y + this.radius > p.y &&
        this.y - this.radius < p.y + p.height
      );
    }

    update(dt, platforms, zones = []) {
      let activeZone = null;
      for (const z of zones) {
        if (z.contains(this.x, this.y)) {
          activeZone = z.type;
          break;
        }
      }

      const maxSpeed =
        activeZone === 'high' ? 170 : activeZone === 'zero' ? 430 : this.maxSpeedX;
      const damping =
        activeZone === 'high' ? 28 : activeZone === 'zero' ? 0.25 : this.damping;
      const accel = activeZone === 'high' ? 1100 : this.accelX;

      let moveDir = 0;
      if (input.isDown('KeyA') || input.isDown('ArrowLeft')) moveDir -= 1;
      if (input.isDown('KeyD') || input.isDown('ArrowRight')) moveDir += 1;

      if (moveDir !== 0) {
        this.vx += moveDir * accel * dt;
        this.vx = Math.max(-maxSpeed, Math.min(maxSpeed, this.vx));
      } else {
        // Exponential damping for smooth deceleration.
        this.vx *= Math.exp(-damping * dt);
        if (Math.abs(this.vx) < 4) this.vx = 0;
      }

      const jumpPressed =
        input.isDown('KeyW') || input.isDown('ArrowUp') || input.isDown('Space');

      if (jumpPressed && this.grounded) {
        this.vy = this.jumpForce;
        this.grounded = false;
        sound.playJump();
      } else if (!jumpPressed && this.vy < -140) {
        // Variable jump height when releasing early.
        this.vy *= Math.exp(-12 * dt);
      }

      this.vy += this.gravity * dt;

      // Horizontal movement & solid collision resolution
      this.x += this.vx * dt;
      this.x = Math.max(this.radius, Math.min(WORLD_WIDTH - this.radius, this.x));
      for (const p of platforms) {
        if (this.overlapsPlatform(p)) {
          if (this.vx > 0) {
            this.x = p.x - this.radius;
            this.vx = 0;
          } else if (this.vx < 0) {
            this.x = p.x + p.width + this.radius;
            this.vx = 0;
          }
        }
      }

      // Vertical movement & solid collision resolution
      this.grounded = false;
      this.y += this.vy * dt;
      for (const p of platforms) {
        if (this.overlapsPlatform(p)) {
          if (this.vy > 0) {
            this.y = p.y - this.radius;
            this.vy = 0;
            this.grounded = true;
            if (p.dx) {
              this.x = Math.max(this.radius, Math.min(WORLD_WIDTH - this.radius, this.x + p.dx));
            }
          } else if (this.vy < 0) {
            this.y = p.y + p.height + this.radius;
            this.vy = 0;
          }
        }
      }

      if (this.y < this.radius + 8) {
        this.y = this.radius + 8;
        if (this.vy < 0) this.vy = 0;
      }

      this.angle = (this.vx / this.maxSpeedX) * 0.28;
      if (this.pulseCooldown > 0) {
        this.pulseCooldown = Math.max(0, this.pulseCooldown - dt);
      }
      if (this.invulnTimer > 0) {
        this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      }
    }

    draw(context, orb) {
      if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 12) % 2 === 0) {
        return;
      }
      // Azimuth-needle solenoid ring pointing toward the Solar Orb
      if (orb) {
        this.azimuthAngle = Math.atan2(orb.y - this.y, orb.x - this.x);
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.azimuthAngle);

        context.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        context.lineWidth = 1.5;
        context.beginPath();
        context.arc(0, 0, this.radius + 9, 0, Math.PI * 2);
        context.stroke();

        context.fillStyle = '#facc15';
        context.beginPath();
        context.moveTo(this.radius + 14, 0);
        context.lineTo(this.radius + 6, -4);
        context.lineTo(this.radius + 6, 4);
        context.closePath();
        context.fill();
        context.restore();
      }

      context.save();
      context.translate(this.x, this.y);
      context.rotate(this.angle);

      context.fillStyle = '#38bdf8';
      context.beginPath();
      context.moveTo(0, -this.radius - 4);
      context.lineTo(this.radius * 0.85, this.radius);
      context.lineTo(0, this.radius * 0.55);
      context.lineTo(-this.radius * 0.85, this.radius);
      context.closePath();
      context.fill();

      context.strokeStyle = '#e0f2fe';
      context.lineWidth = 1.5;
      context.stroke();

      // Thruster flame when moving or airborne
      if (!this.grounded || Math.abs(this.vx) > 25) {
        const flicker = 6 + Math.random() * 6;
        context.fillStyle = '#38bdf8';
        context.beginPath();
        context.moveTo(-4, this.radius * 0.75);
        context.lineTo(0, this.radius + flicker);
        context.lineTo(4, this.radius * 0.75);
        context.closePath();
        context.fill();
      }
      context.restore();
    }
  }

  class Orb {
    constructor() {
      this.radius = 9;
      this.respawn();
    }

    respawn() {
      const margin = 48;
      this.x = margin + Math.random() * (WORLD_WIDTH - margin * 2);
      this.y = margin + Math.random() * (430 - margin);
      this.pulse = 0;
    }

    update(dt) {
      this.pulse += dt * 4;
    }

    draw(context) {
      const r = this.radius + Math.sin(this.pulse) * 2;
      context.save();
      context.fillStyle = '#facc15';
      context.shadowColor = '#facc15';
      context.shadowBlur = 12;
      context.beginPath();
      context.arc(this.x, this.y, r, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  class Hazard {
    constructor(speedMult, cameraX = 0) {
      this.radius = 12;
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) {
        this.x = cameraX + Math.random() * LOGICAL_WIDTH;
        this.y = -this.radius;
      } else if (edge === 1) {
        this.x = cameraX + LOGICAL_WIDTH + this.radius;
        this.y = Math.random() * LOGICAL_HEIGHT;
      } else if (edge === 2) {
        this.x = cameraX + Math.random() * LOGICAL_WIDTH;
        this.y = LOGICAL_HEIGHT + this.radius;
      } else {
        this.x = cameraX - this.radius;
        this.y = Math.random() * LOGICAL_HEIGHT;
      }

      const targetX = cameraX + LOGICAL_WIDTH * (0.25 + Math.random() * 0.5);
      const targetY = LOGICAL_HEIGHT * (0.25 + Math.random() * 0.5);
      const angle = Math.atan2(targetY - this.y, targetX - this.x);
      const speed = (110 + Math.random() * 90) * speedMult;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
    }

    update(dt) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
    }

    isOffscreen(cameraX = 0) {
      const pad = 60;
      return (
        this.x < cameraX - pad ||
        this.x > cameraX + LOGICAL_WIDTH + pad ||
        this.y < -pad ||
        this.y > LOGICAL_HEIGHT + pad
      );
    }

    draw(context) {
      context.save();
      context.fillStyle = '#f43f5e';
      context.shadowColor = '#f43f5e';
      context.shadowBlur = 10;
      context.beginPath();
      context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 140;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.life = 0.45 + Math.random() * 0.25;
      this.maxLife = this.life;
      this.color = color;
    }

    update(dt) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.life -= dt;
    }

    draw(context) {
      const alpha = Math.max(0, this.life / this.maxLife);
      context.save();
      context.globalAlpha = alpha;
      context.fillStyle = this.color;
      context.beginPath();
      context.arc(this.x, this.y, 3, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  class MagneticStorm {
    constructor({ x, y, width, height }) {
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.timer = 0;
      this.active = false;
    }

    contains(px, py, radius) {
      return (
        px + radius > this.x &&
        px - radius < this.x + this.width &&
        py + radius > this.y &&
        py - radius < this.y + this.height
      );
    }

    update(dt) {
      this.timer = (this.timer + dt) % 4.0;
      this.active = this.timer >= 1.8; // 1.8s warning, 2.2s active storm
    }

    draw(context) {
      const isWarning = !this.active;
      const blink = Math.floor(this.timer * 8) % 2 === 0;

      context.save();
      context.fillStyle = this.active
        ? 'rgba(244, 63, 94, 0.24)'
        : blink
          ? 'rgba(250, 204, 21, 0.14)'
          : 'rgba(250, 204, 21, 0.05)';
      context.fillRect(this.x, this.y, this.width, this.height);

      context.strokeStyle = this.active ? '#f43f5e' : '#facc15';
      context.lineWidth = 1.5;
      context.setLineDash([8, 6]);
      context.strokeRect(this.x, this.y, this.width, this.height);
      context.setLineDash([]);

      if (this.active) {
        // Lightning/static arcs
        context.strokeStyle = 'rgba(251, 113, 133, 0.75)';
        context.lineWidth = 2;
        const arcX = this.x + ((this.timer * 190) % (this.width - 20)) + 10;
        context.beginPath();
        context.moveTo(arcX, this.y);
        context.lineTo(arcX - 10, this.y + this.height * 0.45);
        context.lineTo(arcX + 10, this.y + this.height * 0.7);
        context.lineTo(arcX - 4, this.y + this.height);
        context.stroke();
      }

      context.fillStyle = isWarning ? '#facc15' : '#f43f5e';
      context.font = 'bold 11px system-ui, sans-serif';
      context.textAlign = 'center';
      context.fillText(
        this.active ? 'MAGNETIC STORM!' : 'STORM WARNING',
        this.x + this.width / 2,
        this.y + 16
      );
      context.restore();
    }
  }

  class Checkpoint {
    constructor({ x, y }) {
      this.x = x;
      this.y = y;
      this.radius = 16;
      this.activated = false;
    }

    draw(context) {
      const color = this.activated ? '#10b981' : '#64748b';
      context.save();
      context.strokeStyle = color;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(this.x, this.y + 24);
      context.lineTo(this.x, this.y - 20);
      context.stroke();

      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = this.activated ? 12 : 0;
      context.beginPath();
      context.moveTo(this.x, this.y - 20);
      context.lineTo(this.x + 16, this.y - 12);
      context.lineTo(this.x, this.y - 4);
      context.closePath();
      context.fill();
      context.restore();
    }
  }

  class MagneticGuardian {
    constructor({ x, y, hp = 5 }) {
      this.baseX = x;
      this.baseY = y;
      this.x = x;
      this.y = y;
      this.radius = 32;
      this.hp = hp;
      this.maxHp = hp;
      this.phase = 0;
      this.attackTimer = 0;
      this.hitFlash = 0;
      this.defeated = false;
    }

    update(dt, player, hazards) {
      if (this.defeated) return;
      this.phase += dt * 1.6;
      this.x = this.baseX + Math.sin(this.phase) * 90;
      this.y = this.baseY + Math.cos(this.phase * 1.5) * 45;

      if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);

      this.attackTimer += dt;
      if (this.attackTimer >= 1.8) {
        this.attackTimer = 0;
        const baseAngle = Math.atan2(player.y - this.y, player.x - this.x);
        [-0.28, 0, 0.28].forEach((offset) => {
          const h = new Hazard(1.2, 0);
          h.x = this.x;
          h.y = this.y;
          h.vx = Math.cos(baseAngle + offset) * 210;
          h.vy = Math.sin(baseAngle + offset) * 210;
          hazards.push(h);
        });
      }
    }

    draw(context) {
      if (this.defeated) return;
      context.save();
      context.translate(this.x, this.y);

      // Outer magnetic ring
      context.strokeStyle = this.hitFlash > 0 ? '#ffffff' : '#f43f5e';
      context.lineWidth = 3;
      context.beginPath();
      context.arc(0, 0, this.radius + 8, 0, Math.PI * 2);
      context.stroke();

      // Core
      context.fillStyle = this.hitFlash > 0 ? '#fde047' : '#be123c';
      context.shadowColor = '#f43f5e';
      context.shadowBlur = 18;
      context.beginPath();
      context.arc(0, 0, this.radius, 0, Math.PI * 2);
      context.fill();

      // Health bar above boss
      const barW = 76;
      const barH = 7;
      context.shadowBlur = 0;
      context.fillStyle = '#0f172a';
      context.fillRect(-barW / 2, -this.radius - 20, barW, barH);
      context.fillStyle = '#f43f5e';
      context.fillRect(-barW / 2, -this.radius - 20, barW * (this.hp / this.maxHp), barH);
      context.restore();
    }
  }

  class ExitPortal {
    constructor({ x, y }) {
      this.x = x;
      this.y = y;
      this.radius = 24;
      this.phase = 0;
    }

    update(dt) {
      this.phase += dt * 3;
    }

    draw(context) {
      context.save();
      context.strokeStyle = '#10b981';
      context.lineWidth = 3;
      context.shadowColor = '#10b981';
      context.shadowBlur = 16;
      context.beginPath();
      context.arc(this.x, this.y, this.radius + Math.sin(this.phase) * 3, 0, Math.PI * 2);
      context.stroke();

      context.fillStyle = 'rgba(16, 185, 129, 0.25)';
      context.beginPath();
      context.arc(this.x, this.y, this.radius * 0.7, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = '#a7f3d0';
      context.font = 'bold 11px system-ui, sans-serif';
      context.textAlign = 'center';
      context.fillText('EXIT', this.x, this.y + 4);
      context.restore();
    }
  }

  class MagneticPulse {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 18;
      this.maxRadius = 180;
      this.life = 0.45;
      this.maxLife = 0.45;
    }

    update(dt) {
      this.life -= dt;
      const progress = 1 - Math.max(0, this.life / this.maxLife);
      this.radius = 18 + progress * (this.maxRadius - 18);
    }

    draw(context) {
      const alpha = Math.max(0, this.life / this.maxLife);
      context.save();
      context.globalAlpha = alpha;
      context.strokeStyle = '#38bdf8';
      context.lineWidth = 3;
      context.shadowColor = '#38bdf8';
      context.shadowBlur = 12;
      context.beginPath();
      context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      context.stroke();

      context.strokeStyle = '#a855f7';
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(this.x, this.y, this.radius * 0.65, 0, Math.PI * 2);
      context.stroke();
      context.restore();
    }
  }

  const game = {
    state: STATES.MENU,
    selectedLevel: 1,
    progress: loadProgress(),
    score: 0,
    crystalsCollected: 0,
    bestScore: loadBestScore(),
    player: new Player(),
    orb: new Orb(),
    platforms: [],
    nodes: [],
    doors: [],
    zones: [],
    crystals: [],
    storms: [],
    checkpoints: [],
    boss: null,
    exitPortal: null,
    hazards: [],
    particles: [],
    pulses: [],
    cameraX: 0,
    shakeTimer: 0,
    hazardTimer: 0,
    lastTime: 0,

    init() {
      setupCanvasResolution();
      window.addEventListener('resize', setupCanvasResolution);
      input.init();
      this.bindUI();
      this.syncLevelButtons();
      this.syncHud();
      this.syncOverlays();
      requestAnimationFrame((ts) => this.loop(ts));
    },

    bindUI() {
      levelButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectLevel(Number(btn.dataset.level));
        });
      });

      document.getElementById('btn-play').addEventListener('click', () => this.start());
      document.getElementById('btn-continue').addEventListener('click', () => {
        this.selectLevel(this.progress.unlocked);
        this.start();
      });
      document.getElementById('btn-reset-progress').addEventListener('click', () => this.resetProgress());
      document.getElementById('btn-instructions').addEventListener('click', () => this.showInstructions());
      document.getElementById('btn-back-menu').addEventListener('click', () => this.goToMenu());
      document.getElementById('btn-resume').addEventListener('click', () => this.togglePause());
      document.getElementById('btn-pause-menu').addEventListener('click', () => this.goToMenu());
      document.getElementById('btn-retry').addEventListener('click', () => this.start());
      document.getElementById('btn-gameover-menu').addEventListener('click', () => this.goToMenu());
      document.getElementById('btn-next-sector').addEventListener('click', () => {
        const next = this.selectedLevel < 3 ? this.selectedLevel + 1 : 1;
        this.selectLevel(next);
        this.start();
      });
      document.getElementById('btn-victory-menu').addEventListener('click', () => this.goToMenu());
      if (btnMuteEl) btnMuteEl.addEventListener('click', () => sound.toggleMute());
    },

    selectLevel(levelNum) {
      if (!LEVELS[levelNum] || levelNum > this.progress.unlocked) return;
      this.selectedLevel = levelNum;
      this.syncLevelButtons();
      this.syncHud();
    },

    syncLevelButtons() {
      levelButtons.forEach((btn) => {
        const lvl = Number(btn.dataset.level);
        const isLocked = lvl > this.progress.unlocked;
        const isCleared = this.progress.completed.includes(lvl);

        btn.disabled = isLocked;
        btn.classList.toggle('locked', isLocked);
        btn.classList.toggle('cleared', isCleared);
        btn.classList.toggle('active', lvl === this.selectedLevel);

        let statusEl = btn.querySelector('.lvl-status');
        if (!statusEl) {
          statusEl = document.createElement('span');
          statusEl.className = 'lvl-status';
          btn.appendChild(statusEl);
        }
        statusEl.textContent = isLocked ? 'LOCKED' : isCleared ? 'CLEARED' : 'READY';
      });

      const hasProgress = this.progress.unlocked > 1 || this.progress.completed.length > 0;
      const btnContinue = document.getElementById('btn-continue');
      const btnReset = document.getElementById('btn-reset-progress');
      if (btnContinue) btnContinue.classList.toggle('hidden', !hasProgress);
      if (btnReset) btnReset.classList.toggle('hidden', !hasProgress);
    },

    resetProgress() {
      this.progress = { unlocked: 1, completed: [] };
      saveProgress(this.progress);
      this.selectedLevel = 1;
      this.syncLevelButtons();
      this.syncHud();
    },

    showInstructions() {
      this.state = STATES.INSTRUCTIONS;
      this.syncHud();
      this.syncOverlays();
    },

    goToMenu() {
      this.state = STATES.MENU;
      this.hazards = [];
      this.particles = [];
      this.pulses = [];
      this.storms = [];
      this.boss = null;
      this.shakeTimer = 0;
      this.player.reset();
      this.cameraX = 0;
      this.syncHud();
      this.syncOverlays();
    },

    start() {
      sound.ensureContext();
      sound.startMusic();
      this.score = 0;
      this.crystalsCollected = 0;
      const levelCfg = LEVELS[this.selectedLevel];
      this.platforms = levelCfg.platforms.map((p) => new Platform(p));
      this.nodes = (levelCfg.nodes || []).map((n) => new MagneticNode(n));
      this.doors = (levelCfg.doors || []).map((d) => new PinLockDoor(d));
      this.zones = (levelCfg.zones || []).map((z) => new FrictionZone(z));
      this.crystals = (levelCfg.crystals || []).map((c) => new EnergyCrystal(c));
      this.storms = (levelCfg.storms || []).map((s) => new MagneticStorm(s));
      this.checkpoints = (levelCfg.checkpoints || []).map((cp) => new Checkpoint(cp));
      this.boss = levelCfg.boss ? new MagneticGuardian(levelCfg.boss) : null;
      this.exitPortal = levelCfg.exit ? new ExitPortal(levelCfg.exit) : null;
      this.player.reset();
      this.cameraX = Math.max(0, Math.min(WORLD_WIDTH - LOGICAL_WIDTH, this.player.x - LOGICAL_WIDTH * 0.4));
      this.orb.respawn();
      this.hazards = [];
      this.particles = [];
      this.pulses = [];
      this.hazardTimer = 0;
      this.state = STATES.PLAYING;
      this.syncHud();
      this.syncOverlays();
    },

    togglePause() {
      if (this.state === STATES.PLAYING) {
        this.state = STATES.PAUSED;
      } else if (this.state === STATES.PAUSED) {
        this.state = STATES.PLAYING;
      }
      this.syncHud();
      this.syncOverlays();
    },

    completeLevel() {
      this.state = STATES.VICTORY;
      sound.playVictory();
      this.score += 100;
      if (this.score > this.bestScore) {
        this.bestScore = this.score;
        saveBestScore(this.bestScore);
      }
      if (!this.progress.completed.includes(this.selectedLevel)) {
        this.progress.completed.push(this.selectedLevel);
      }
      if (this.selectedLevel >= this.progress.unlocked && this.selectedLevel < 3) {
        this.progress.unlocked = this.selectedLevel + 1;
      }
      saveProgress(this.progress);
      this.syncLevelButtons();
      victoryScoreEl.textContent = String(this.score);
      this.syncHud();
      this.syncOverlays();
    },

    endGame() {
      this.state = STATES.GAME_OVER;
      if (this.score > this.bestScore) {
        this.bestScore = this.score;
        saveBestScore(this.bestScore);
      }
      finalScoreEl.textContent = String(this.score);
      this.syncHud();
      this.syncOverlays();
    },

    syncHud() {
      hudLevelEl.textContent = LEVELS[this.selectedLevel].code;
      hullEl.textContent = `${this.player.hp}/${this.player.maxHp}`;
      crystalsEl.textContent = `${this.crystalsCollected}/${this.crystals.length}`;
      scoreEl.textContent = String(this.score);
      bestScoreEl.textContent = String(this.bestScore);
      stateEl.textContent = this.state;
    },

    syncOverlays() {
      overlays.menu.classList.toggle('hidden', this.state !== STATES.MENU);
      overlays.instructions.classList.toggle('hidden', this.state !== STATES.INSTRUCTIONS);
      overlays.pause.classList.toggle('hidden', this.state !== STATES.PAUSED);
      overlays.gameover.classList.toggle('hidden', this.state !== STATES.GAME_OVER);
      overlays.victory.classList.toggle('hidden', this.state !== STATES.VICTORY);
    },

    triggerMagneticPulse() {
      if (this.player.pulseCooldown > 0) return;
      this.player.pulseCooldown = 1.6;
      sound.playPulse();
      this.pulses.push(new MagneticPulse(this.player.x, this.player.y));
      this.spawnBurst(this.player.x, this.player.y, '#38bdf8', 16);

      // Pull Solar Orb closer if within magnetic range
      const orbDx = this.player.x - this.orb.x;
      const orbDy = this.player.y - this.orb.y;
      const orbDist = Math.hypot(orbDx, orbDy);
      if (orbDist > 1 && orbDist < 280) {
        this.orb.x += (orbDx / orbDist) * 75;
        this.orb.y += (orbDy / orbDist) * 75;
      }

      // Repel nearby hazards away from the player
      for (const h of this.hazards) {
        const dx = h.x - this.player.x;
        const dy = h.y - this.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 200) {
          const pushSpeed = 240;
          h.vx = (dx / dist) * pushSpeed;
          h.vy = (dy / dist) * pushSpeed;
        }
      }

      // Activate nearby magnetic nodes for pin-lock puzzles
      for (const node of this.nodes) {
        if (!node.activated) {
          const dist = Math.hypot(node.x - this.player.x, node.y - this.player.y);
          if (dist < 200) {
            node.activated = true;
            if (node.timed) node.timer = node.maxTime;
            sound.playUnlock();
            this.score += 25;
            this.spawnBurst(node.x, node.y, '#10b981', 18);
            this.syncHud();
          }
        }
      }

      // Damage Magnetic Guardian boss if within pulse range
      if (this.boss && !this.boss.defeated) {
        const distToBoss = Math.hypot(this.boss.x - this.player.x, this.boss.y - this.player.y);
        if (distToBoss < 220) {
          this.boss.hp -= 1;
          this.boss.hitFlash = 0.2;
          this.score += 50;
          this.spawnBurst(this.boss.x, this.boss.y, '#facc15', 20);
          if (this.boss.hp <= 0) {
            this.boss.defeated = true;
            this.score += 250;
            this.spawnBurst(this.boss.x, this.boss.y, '#f43f5e', 40);
            this.spawnBurst(this.boss.x, this.boss.y, '#38bdf8', 30);
          }
          this.syncHud();
        }
      }
    },

    damagePlayer(amount = 1) {
      if (this.player.invulnTimer > 0 || this.state !== STATES.PLAYING) return;
      this.player.hp = Math.max(0, this.player.hp - amount);
      this.player.invulnTimer = 1.1;
      this.shakeTimer = 0.22;
      sound.playHit();
      this.spawnBurst(this.player.x, this.player.y, '#f43f5e', 18);
      this.syncHud();
      if (this.player.hp <= 0) {
        this.endGame();
      }
    },

    spawnBurst(x, y, color, count = 12) {
      if (this.particles.length > 120) return;
      for (let i = 0; i < count; i += 1) {
        this.particles.push(new Particle(x, y, color));
      }
    },

    update(dt) {
      if (this.state !== STATES.PLAYING) return;
      if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

      const levelCfg = LEVELS[this.selectedLevel];
      this.platforms.forEach((p) => p.update(dt));
      this.zones.forEach((z) => z.update(dt));
      this.nodes.forEach((n) => n.update(dt));
      this.doors.forEach((d) => d.update(dt, this.nodes));
      const solids = [...this.platforms, ...this.doors.filter((d) => !d.open)];
      this.player.update(dt, solids, this.zones);
      const targetCamX = Math.max(
        0,
        Math.min(WORLD_WIDTH - LOGICAL_WIDTH, this.player.x - LOGICAL_WIDTH * 0.4)
      );
      this.cameraX += (targetCamX - this.cameraX) * Math.min(1, dt * 8);
      this.orb.update(dt);

      const distToOrb = Math.hypot(this.player.x - this.orb.x, this.player.y - this.orb.y);
      if (distToOrb < this.player.radius + this.orb.radius) {
        this.score += 10;
        this.spawnBurst(this.orb.x, this.orb.y, '#facc15', 14);
        this.orb.respawn();
        this.syncHud();
      }

      for (const crystal of this.crystals) {
        crystal.update(dt);
        if (!crystal.collected) {
          const dist = Math.hypot(this.player.x - crystal.x, this.player.y - crystal.y);
          if (dist < this.player.radius + crystal.radius) {
            crystal.collected = true;
            this.crystalsCollected += 1;
            sound.playCrystal();
            this.score += 50;
            this.spawnBurst(crystal.x, crystal.y, '#22d3ee', 16);
            this.syncHud();
          }
        }
      }

      this.hazardTimer += dt;
      const spawnInterval = Math.max(0.35, levelCfg.spawnBase - this.score * 0.004);
      if (this.hazardTimer >= spawnInterval) {
        this.hazardTimer = 0;
        this.hazards.push(new Hazard(levelCfg.speedMult, this.cameraX));
      }

      for (const cp of this.checkpoints) {
        if (!cp.activated) {
          const dist = Math.hypot(this.player.x - cp.x, this.player.y - cp.y);
          if (dist < this.player.radius + cp.radius) {
            cp.activated = true;
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 1);
            this.spawnBurst(cp.x, cp.y - 10, '#10b981', 14);
            this.syncHud();
          }
        }
      }

      if (this.boss && !this.boss.defeated) {
        this.boss.update(dt, this.player, this.hazards);
        const distToBoss = Math.hypot(this.player.x - this.boss.x, this.player.y - this.boss.y);
        if (distToBoss < this.player.radius + this.boss.radius) {
          this.damagePlayer(1);
        }
      }

      if (this.exitPortal && (!this.boss || this.boss.defeated)) {
        this.exitPortal.update(dt);
        const distToExit = Math.hypot(
          this.player.x - this.exitPortal.x,
          this.player.y - this.exitPortal.y
        );
        if (distToExit < this.player.radius + this.exitPortal.radius) {
          this.completeLevel();
          return;
        }
      }

      for (const storm of this.storms) {
        storm.update(dt);
        if (storm.active && storm.contains(this.player.x, this.player.y, this.player.radius)) {
          this.damagePlayer(1);
        }
      }

      for (let i = this.hazards.length - 1; i >= 0; i -= 1) {
        const h = this.hazards[i];
        h.update(dt);

        const dist = Math.hypot(this.player.x - h.x, this.player.y - h.y);
        if (dist < this.player.radius + h.radius - 2) {
          this.hazards.splice(i, 1);
          this.damagePlayer(1);
          continue;
        }

        if (h.isOffscreen(this.cameraX)) {
          this.hazards.splice(i, 1);
        }
      }

      for (let i = this.particles.length - 1; i >= 0; i -= 1) {
        this.particles[i].update(dt);
        if (this.particles[i].life <= 0) {
          this.particles.splice(i, 1);
        }
      }

      for (let i = this.pulses.length - 1; i >= 0; i -= 1) {
        this.pulses[i].update(dt);
        if (this.pulses[i].life <= 0) {
          this.pulses.splice(i, 1);
        }
      }
    },

    drawGrid() {
      ctx.save();
      // Deep space gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
      bgGrad.addColorStop(0, '#050814');
      bgGrad.addColorStop(1, '#0b142c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // Subtle sci-fi stars (parallax)
      ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
      for (let i = 0; i < 45; i += 1) {
        const sx = ((i * 173 - this.cameraX * 0.25) % LOGICAL_WIDTH + LOGICAL_WIDTH) % LOGICAL_WIDTH;
        const sy = (i * 97) % (LOGICAL_HEIGHT - 60);
        ctx.fillRect(sx, sy, (i % 2) + 1, (i % 2) + 1);
      }

      // Sci-fi grid (scrolling with camera)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const step = 40;
      const offsetX = -(this.cameraX % step);
      for (let x = offsetX; x < LOGICAL_WIDTH; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, LOGICAL_HEIGHT);
        ctx.stroke();
      }
      for (let y = step; y < LOGICAL_HEIGHT; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(LOGICAL_WIDTH, y);
        ctx.stroke();
      }
      ctx.restore();
    },

    render() {
      ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawGrid();

      ctx.save();
      const shakeX = this.shakeTimer > 0 ? (Math.random() - 0.5) * 8 : 0;
      const shakeY = this.shakeTimer > 0 ? (Math.random() - 0.5) * 8 : 0;
      ctx.translate(-this.cameraX + shakeX, shakeY);
      this.platforms.forEach((p) => p.draw(ctx));
      this.zones.forEach((z) => z.draw(ctx));
      this.storms.forEach((s) => s.draw(ctx));
      this.checkpoints.forEach((cp) => cp.draw(ctx));
      if (this.boss) this.boss.draw(ctx);
      if (this.exitPortal && (!this.boss || this.boss.defeated)) this.exitPortal.draw(ctx);
      this.doors.forEach((d) => d.draw(ctx, this.nodes));
      this.nodes.forEach((n) => n.draw(ctx));
      this.crystals.forEach((c) => c.draw(ctx));
      this.orb.draw(ctx);
      this.hazards.forEach((h) => h.draw(ctx));
      this.pulses.forEach((p) => p.draw(ctx));
      this.particles.forEach((p) => p.draw(ctx));
      this.player.draw(ctx, this.orb);
      ctx.restore();
    },

    loop(timestamp) {
      if (!this.lastTime) this.lastTime = timestamp;
      const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000);
      this.lastTime = timestamp;

      this.update(dt);
      this.render();
      requestAnimationFrame((ts) => this.loop(ts));
    },
  };

  game.init();
})();
