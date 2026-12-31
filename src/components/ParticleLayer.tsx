import {forwardRef, useEffect, useImperativeHandle, useRef} from 'react';
import {
  getVisualQualityProfile,
  reportAnimationFrameDelta,
  subscribeVisualQuality,
} from '../game/quality';
import {VIVID_PALETTE} from '../game/snakeTypes';

export interface ParticleHandle {
  burstTile: (x: number, y: number, color: string) => void;
  burstConfetti: () => void;
  clear: () => void;
}

interface Particle {
  active: boolean;
  kind: 'dot' | 'ring' | 'confetti';
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  rot: number;
  vRot: number;
}

const POOL_SIZE = 160;
const MAX_ACTIVE_PARTICLES = 140;

export const ParticleLayer = forwardRef<ParticleHandle>(function ParticleLayer(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const poolRef = useRef<Particle[]>([]);
  const activeCountRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const sizeRef = useRef<{w: number; h: number}>({w: 0, h: 0});

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const ctx = ctxRef.current;
    if (ctx) {
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, sizeRef.current.w, sizeRef.current.h);
    }
  };

  useEffect(() => {
    poolRef.current = Array.from({length: POOL_SIZE}, () => ({
      active: false,
      kind: 'dot',
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 0.96,
      size: 4,
      color: '#10B981',
      alpha: 1,
      life: 0,
      maxLife: 0.5,
      rot: 0,
      vRot: 0,
    }));

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dprCap = getVisualQualityProfile().particleDprCap;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = {w, h};
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      ctxRef.current = ctx;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        for (let i = 0; i < poolRef.current.length; i++) {
          poolRef.current[i].active = false;
        }
        activeCountRef.current = 0;
        stopLoop();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    const unsubQuality = subscribeVisualQuality(() => {
      resize();
    });

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      unsubQuality();
      stopLoop();
    };
  }, []);

  const ensureLoop = () => {
    if (rafRef.current !== null || document.hidden) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const rawDtMs = now - lastTimeRef.current;
      lastTimeRef.current = now;
      if (rawDtMs > 0 && rawDtMs < 120) {
        reportAnimationFrameDelta(rawDtMs, now);
      }
      const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));

      const ctx = ctxRef.current;
      if (!ctx || document.hidden) {
        rafRef.current = null;
        return;
      }

      const {w, h} = sizeRef.current;
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);

      let aliveCount = 0;
      const pool = poolRef.current;

      for (let i = 0; i < pool.length; i++) {
        const p = pool[i];
        if (!p.active) continue;

        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          continue;
        }
        aliveCount++;

        const t = p.life / p.maxLife;
        if (p.kind === 'ring') {
          const radius = p.size + t * 24;
          ctx.globalAlpha = (1 - t) * 0.44;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, 2.8 * (1 - t));
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.stroke();
          continue;
        }

        const dragFactor = Math.pow(p.drag, dt * 60);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;

        const alpha = Math.max(0, 1 - t * t);
        if (p.kind === 'dot') {
          const r = Math.max(0.8, p.size * (1 - t * 0.45));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.62, -p.size * 0.32, p.size * 1.24, p.size * 0.64);
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      activeCountRef.current = aliveCount;

      if (aliveCount > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const acquireSlot = (): Particle | null => {
    if (activeCountRef.current >= MAX_ACTIVE_PARTICLES) return null;
    const pool = poolRef.current;
    for (let i = 0; i < pool.length; i++) {
      if (!pool[i].active) {
        pool[i].active = true;
        activeCountRef.current += 1;
        return pool[i];
      }
    }
    return null;
  };

  useImperativeHandle(ref, () => ({
    burstTile(x: number, y: number, color: string) {
      if (document.hidden) return;
      const ring = acquireSlot();
      if (ring) {
        ring.kind = 'ring';
        ring.x = x;
        ring.y = y;
        ring.vx = 0;
        ring.vy = 0;
        ring.gravity = 0;
        ring.drag = 0.94;
        ring.size = 9;
        ring.color = color;
        ring.alpha = 1;
        ring.life = 0;
        ring.maxLife = 0.3;
        ring.rot = 0;
        ring.vRot = 0;
      }

      const dotCount = getVisualQualityProfile().tileBurstDots;
      for (let i = 0; i < dotCount; i++) {
        const p = acquireSlot();
        if (!p) break;
        const angle = (Math.PI * 2 * i) / dotCount + (Math.random() - 0.5) * 0.42;
        const speed = 70 + Math.random() * 115;
        p.kind = 'dot';
        p.x = x;
        p.y = y;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed;
        p.gravity = 110;
        p.drag = 0.9;
        p.size = 2.6 + Math.random() * 2.2;
        p.color = color;
        p.alpha = 1;
        p.life = 0;
        p.maxLife = 0.3 + Math.random() * 0.14;
        p.rot = 0;
        p.vRot = 0;
      }
      ensureLoop();
    },

    burstConfetti() {
      if (document.hidden) return;
      const {w, h} = sizeRef.current;
      const cx = (w || window.innerWidth) * 0.5;
      const sideOffset = Math.min(180, (w || window.innerWidth) * 0.24);
      const topY = (h || window.innerHeight) * 0.34;
      const total = getVisualQualityProfile().confettiCount;

      for (let i = 0; i < total; i++) {
        const p = acquireSlot();
        if (!p) break;
        const side = i % 2 === 0 ? -1 : 1;
        const originX = cx + side * (sideOffset + (Math.random() - 0.5) * 30);
        const originY = topY + (Math.random() - 0.5) * 36;
        const outward = side * (0.52 + Math.random() * 0.7);
        const speed = 200 + Math.random() * 260;
        p.kind = 'confetti';
        p.x = originX;
        p.y = originY;
        p.vx = outward * speed;
        p.vy = -(0.62 + Math.random() * 0.42) * speed;
        p.gravity = 540;
        p.drag = 0.975;
        p.size = 4.8 + Math.random() * 3.6;
        p.color = VIVID_PALETTE[i % VIVID_PALETTE.length];
        p.alpha = 1;
        p.life = 0;
        p.maxLife = 0.95 + Math.random() * 0.55;
        p.rot = Math.random() * Math.PI * 2;
        p.vRot = (Math.random() - 0.5) * 13;
      }
      ensureLoop();
    },

    clear() {
      for (let i = 0; i < poolRef.current.length; i++) {
        poolRef.current[i].active = false;
      }
      activeCountRef.current = 0;
      stopLoop();
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40"
      aria-hidden="true"
    />
  );
});
