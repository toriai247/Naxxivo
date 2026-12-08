import {useEffect, useRef} from 'react';
import type {KeyEffectKind} from '../data/keyboardThemes';

export type EffectIntensity = 'off' | 'light' | 'normal' | 'rich';

export interface KeyTapPulse {
  id: number;
  xRatio: number; // 0..1 inside keyboard surface
  yRatio: number; // 0..1 inside keyboard surface
  wRatio: number;
  hRatio: number;
  isAccent: boolean;
}

interface KeyEffectsCanvasProps {
  kind: KeyEffectKind;
  accentColor: string;
  intensity?: EffectIntensity;
  pulse: KeyTapPulse | null;
  className?: string;
}

interface ActiveFx {
  xRatio: number;
  yRatio: number;
  wRatio: number;
  hRatio: number;
  isAccent: boolean;
  startMs: number;
}

const INTENSITY_ALPHA: Record<EffectIntensity, number> = {
  off: 0,
  light: 0.48,
  normal: 0.88,
  rich: 1.0,
};

const INTENSITY_DURATION: Record<EffectIntensity, number> = {
  off: 0,
  light: 170,
  normal: 250,
  rich: 340,
};

function hexToRgb(color: string): [number, number, number] {
  const m = color.match(/^#?([0-9a-f]{6})$/i);
  if (!m) return [196, 161, 255];
  const v = parseInt(m[1], 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/**
 * Exact 6-effect hardware-accelerated Canvas overlay ported from `KeyEffects.kt` & `EffectsConfig.kt`.
 */
export function KeyEffectsCanvas({
  kind,
  accentColor,
  intensity = 'normal',
  pulse,
  className = '',
}: KeyEffectsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const itemsRef = useRef<ActiveFx[]>([]);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef<{w: number; h: number; dpr: number}>({w: 300, h: 180, dpr: 1});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(10, rect.width || canvas.clientWidth || 300);
      const h = Math.max(10, rect.height || canvas.clientHeight || 180);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sizeRef.current = {w, h, dpr};
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    ro?.observe(canvas);
    return () => {
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!pulse || kind === 'none' || intensity === 'off') return;
    itemsRef.current.push({
      xRatio: pulse.xRatio,
      yRatio: pulse.yRatio,
      wRatio: pulse.wRatio,
      hRatio: pulse.hRatio,
      isAccent: pulse.isAccent,
      startMs: performance.now(),
    });
    if (itemsRef.current.length > 12) {
      itemsRef.current = itemsRef.current.slice(-12);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderLoop = (now: number) => {
      const {w, h} = sizeRef.current;
      ctx.clearRect(0, 0, w, h);

      const dur = INTENSITY_DURATION[intensity];
      const scale = INTENSITY_ALPHA[intensity];
      const [r, g, b] = hexToRgb(accentColor);

      const alive: ActiveFx[] = [];
      for (const item of itemsRef.current) {
        const elapsed = now - item.startMs;
        if (elapsed >= dur || elapsed < 0) continue;
        alive.push(item);

        const p = elapsed / dur;
        const fade = (1 - p) * (1 - p);
        const kx = item.xRatio * w;
        const ky = item.yRatio * h;
        const kw = Math.max(22, item.wRatio * w);
        const kh = Math.max(24, item.hRatio * h);
        const cx = kx + kw * 0.5;
        const cy = ky + kh * 0.5;

        switch (kind) {
          case 'ripple': {
            const maxR = Math.max(kw, kh) * 0.85;
            const rad = maxR * (0.25 + 0.75 * p);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.48 * fade * scale).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fill();
            break;
          }

          case 'glow': {
            const rad = Math.max(kw, kh) * 1.05;
            const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
            grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(0.56 * fade * scale).toFixed(3)})`);
            grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(0.22 * fade * scale).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fill();
            break;
          }

          case 'flash': {
            const exp = 4 * p;
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.58 * fade * scale).toFixed(3)})`;
            roundRect(ctx, kx - exp, ky - exp, kw + exp * 2, kh + exp * 2, 8);
            ctx.fill();
            break;
          }

          case 'star_spark': {
            const rad = Math.max(kw, kh) * 0.95;
            const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, rad);
            grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(0.52 * fade * scale).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(p * Math.PI * 0.35);
            const arm = Math.min(kw, kh) * (0.28 + 0.38 * p);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(0.88 * fade * scale).toFixed(3)})`;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-arm, 0);
            ctx.lineTo(arm, 0);
            ctx.moveTo(0, -arm);
            ctx.lineTo(0, arm);
            ctx.stroke();
            ctx.restore();
            break;
          }

          case 'neon_pulse': {
            const outerExp = 6 * p;
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.85 * fade * scale).toFixed(3)})`;
            ctx.lineWidth = 2.4;
            roundRect(ctx, kx - outerExp, ky - outerExp, kw + outerExp * 2, kh + outerExp * 2, 10);
            ctx.stroke();
            ctx.strokeStyle = `rgba(255, 255, 255, ${(0.55 * fade * scale).toFixed(3)})`;
            ctx.lineWidth = 1.2;
            roundRect(ctx, kx, ky, kw, kh, 8);
            ctx.stroke();
            break;
          }

          case 'cloud_pop': {
            const bloom = 1 + 0.36 * p;
            ctx.fillStyle = `rgba(255, 255, 255, ${(0.65 * fade * scale).toFixed(3)})`;
            const baseR = Math.min(kw, kh) * 0.24 * bloom;
            const spread = Math.min(kw, kh) * 0.19 * p;
            ctx.beginPath();
            ctx.arc(cx, cy - spread * 0.6, baseR * 1.1, 0, Math.PI * 2);
            ctx.arc(cx - spread, cy + spread * 0.3, baseR * 0.85, 0, Math.PI * 2);
            ctx.arc(cx + spread, cy + spread * 0.3, baseR * 0.85, 0, Math.PI * 2);
            ctx.fill();
            break;
          }
        }
      }

      itemsRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = window.requestAnimationFrame(renderLoop);
      } else {
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      if (rafRef.current !== null && itemsRef.current.length === 0) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [pulse, kind, accentColor, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
