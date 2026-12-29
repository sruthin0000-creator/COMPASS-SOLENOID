(() => {
  'use strict';

  const LOGICAL_WIDTH = 800;
  const LOGICAL_HEIGHT = 500;
  const BEST_SCORE_KEY = 'compass_solenoid_best_score';

  const STATES = {
    MENU: 'MENU',
    INSTRUCTIONS: 'INSTRUCTIONS',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    GAME_OVER: 'GAME_OVER',
  };

  const LEVELS = {
    1: { code: '01', name: 'Orbital Drift', speedMult: 1.0, spawnBase: 1.4 },
    2: { code: '02', name: 'Solenoid Surge', speedMult: 1.35, spawnBase: 1.05 },
    3: { code: '03', name: 'Event Horizon', speedMult: 1.75, spawnBase: 0.75 },
  };

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const scoreEl = document.getElementById('score');
  const bestScoreEl = document.getElementById('best-score');
  const stateEl = document.getElementById('game-state');
  const hudLevelEl = document.getElementById('hud-level');
  const finalScoreEl = document.getElementById('final-score');

  const overlays = {
    menu: document.getElementById('menu-overlay'),
    instructions: document.getElementById('instructions-overlay'),
    pause: document.getElementById('pause-overlay'),
    gameover: document.getElementById('gameover-overlay'),
  };

  const levelButtons = document.querySelectorAll('.level-btn');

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

  class Player {
    constructor() {
      this.radius = 14;
      this.accelX = 1650;
      this.maxSpeedX = 320;
      this.damping = 10;
      this.gravity = 1150;
      this.jumpForce = -470;
      this.floorY = LOGICAL_HEIGHT - this.radius - 8;
      this.reset();
    }

    reset() {
      this.x = LOGICAL_WIDTH / 2;
      this.y = this.floorY;
      this.vx = 0;
      this.vy = 0;
      this.grounded = true;
      this.angle = 0;
    }

    update(dt) {
      let moveDir = 0;
      if (input.isDown('KeyA') || input.isDown('ArrowLeft')) moveDir -= 1;
      if (input.isDown('KeyD') || input.isDown('ArrowRight')) moveDir += 1;

      if (moveDir !== 0) {
        this.vx += moveDir * this.accelX * dt;
        this.vx = Math.max(-this.maxSpeedX, Math.min(this.maxSpeedX, this.vx));
      } else {
        // Exponential damping for smooth deceleration.
        this.vx *= Math.exp(-this.damping * dt);
        if (Math.abs(this.vx) < 4) this.vx = 0;
      }

      const jumpPressed =
        input.isDown('KeyW') || input.isDown('ArrowUp') || input.isDown('Space');

      if (jumpPressed && this.grounded) {
        this.vy = this.jumpForce;
        this.grounded = false;
      } else if (!jumpPressed && this.vy < -140) {
        // Variable jump height when releasing early.
        this.vy *= Math.exp(-12 * dt);
      }

      this.vy += this.gravity * dt;

      this.x += this.vx * dt;
      this.y += this.vy * dt;

      if (this.y >= this.floorY) {
        this.y = this.floorY;
        this.vy = 0;
        this.grounded = true;
      } else if (this.y < this.radius + 8) {
        this.y = this.radius + 8;
        if (this.vy < 0) this.vy = 0;
      }

      this.x = Math.max(this.radius, Math.min(LOGICAL_WIDTH - this.radius, this.x));
      this.angle = (this.vx / this.maxSpeedX) * 0.28;
    }

    draw(context) {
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
      context.restore();
    }
  }

  class Orb {
    constructor() {
      this.radius = 9;
      this.respawn();
    }

    respawn() {
      const margin = 36;
      this.x = margin + Math.random() * (LOGICAL_WIDTH - margin * 2);
      this.y = margin + Math.random() * (LOGICAL_HEIGHT - margin * 2);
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
    constructor(speedMult) {
      this.radius = 12;
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) {
        this.x = Math.random() * LOGICAL_WIDTH;
        this.y = -this.radius;
      } else if (edge === 1) {
        this.x = LOGICAL_WIDTH + this.radius;
        this.y = Math.random() * LOGICAL_HEIGHT;
      } else if (edge === 2) {
        this.x = Math.random() * LOGICAL_WIDTH;
        this.y = LOGICAL_HEIGHT + this.radius;
      } else {
        this.x = -this.radius;
        this.y = Math.random() * LOGICAL_HEIGHT;
      }

      const targetX = LOGICAL_WIDTH * (0.25 + Math.random() * 0.5);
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

    isOffscreen() {
      const pad = 40;
      return (
        this.x < -pad ||
        this.x > LOGICAL_WIDTH + pad ||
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

  const game = {
    state: STATES.MENU,
    selectedLevel: 1,
    score: 0,
    bestScore: loadBestScore(),
    player: new Player(),
    orb: new Orb(),
    hazards: [],
    particles: [],
    hazardTimer: 0,
    lastTime: 0,

    init() {
      setupCanvasResolution();
      window.addEventListener('resize', setupCanvasResolution);
      input.init();
      this.bindUI();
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
      document.getElementById('btn-instructions').addEventListener('click', () => this.showInstructions());
      document.getElementById('btn-back-menu').addEventListener('click', () => this.goToMenu());
      document.getElementById('btn-resume').addEventListener('click', () => this.togglePause());
      document.getElementById('btn-pause-menu').addEventListener('click', () => this.goToMenu());
      document.getElementById('btn-retry').addEventListener('click', () => this.start());
      document.getElementById('btn-gameover-menu').addEventListener('click', () => this.goToMenu());
    },

    selectLevel(levelNum) {
      if (!LEVELS[levelNum]) return;
      this.selectedLevel = levelNum;
      levelButtons.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.level) === levelNum);
      });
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
      this.player.reset();
      this.syncHud();
      this.syncOverlays();
    },

    start() {
      this.score = 0;
      this.player.reset();
      this.orb.respawn();
      this.hazards = [];
      this.particles = [];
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
      scoreEl.textContent = String(this.score);
      bestScoreEl.textContent = String(this.bestScore);
      stateEl.textContent = this.state;
    },

    syncOverlays() {
      overlays.menu.classList.toggle('hidden', this.state !== STATES.MENU);
      overlays.instructions.classList.toggle('hidden', this.state !== STATES.INSTRUCTIONS);
      overlays.pause.classList.toggle('hidden', this.state !== STATES.PAUSED);
      overlays.gameover.classList.toggle('hidden', this.state !== STATES.GAME_OVER);
    },

    spawnBurst(x, y, color, count = 12) {
      for (let i = 0; i < count; i += 1) {
        this.particles.push(new Particle(x, y, color));
      }
    },

    update(dt) {
      if (this.state !== STATES.PLAYING) return;

      const levelCfg = LEVELS[this.selectedLevel];
      this.player.update(dt);
      this.orb.update(dt);

      const distToOrb = Math.hypot(this.player.x - this.orb.x, this.player.y - this.orb.y);
      if (distToOrb < this.player.radius + this.orb.radius) {
        this.score += 10;
        this.spawnBurst(this.orb.x, this.orb.y, '#facc15', 14);
        this.orb.respawn();
        this.syncHud();
      }

      this.hazardTimer += dt;
      const spawnInterval = Math.max(0.35, levelCfg.spawnBase - this.score * 0.004);
      if (this.hazardTimer >= spawnInterval) {
        this.hazardTimer = 0;
        this.hazards.push(new Hazard(levelCfg.speedMult));
      }

      for (let i = this.hazards.length - 1; i >= 0; i -= 1) {
        const h = this.hazards[i];
        h.update(dt);

        const dist = Math.hypot(this.player.x - h.x, this.player.y - h.y);
        if (dist < this.player.radius + h.radius - 2) {
          this.spawnBurst(this.player.x, this.player.y, '#f43f5e', 20);
          this.endGame();
          break;
        }

        if (h.isOffscreen()) {
          this.hazards.splice(i, 1);
        }
      }

      for (let i = this.particles.length - 1; i >= 0; i -= 1) {
        this.particles[i].update(dt);
        if (this.particles[i].life <= 0) {
          this.particles.splice(i, 1);
        }
      }
    },

    drawGrid() {
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = step; x < LOGICAL_WIDTH; x += step) {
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

      this.orb.draw(ctx);
      this.hazards.forEach((h) => h.draw(ctx));
      this.particles.forEach((p) => p.draw(ctx));
      this.player.draw(ctx);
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
