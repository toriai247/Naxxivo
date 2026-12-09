import {Sparkles} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {usePortal} from '../context/PortalContext';
import {COMING_SOON_THEME_DEMOS, type ComingSoonThemeDemo} from '../data/emoContent';

const PREVIEW_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'],
];

export function ComingSoonThemePreview() {
  const {t} = usePortal();
  const [selectedId, setSelectedId] = useState<string>(COMING_SOON_THEME_DEMOS[0].id);
  const [lastTappedKey, setLastTappedKey] = useState<string | null>(null);
  const demo: ComingSoonThemeDemo =
    COMING_SOON_THEME_DEMOS.find((d) => d.id === selectedId) ?? COMING_SOON_THEME_DEMOS[0];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = containerRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let isPageActive = typeof document === 'undefined' ? true : !document.hidden;
    let w = host.clientWidth || 380;
    let h = host.clientHeight || 220;

    const particles = Array.from({length: 24}, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      size: 1.5 + (i % 4) * 1.1,
      speed: 0.14 + (i % 5) * 0.05,
      drift: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 3) * 0.02),
    }));

    const drawFrame = (now: number) => {
      const time = now / 1000;
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, demo.bgTop);
      grad.addColorStop(1, demo.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (demo.motif === 'NEON_GRID') {
        ctx.strokeStyle = `${demo.primaryFx}38`;
        ctx.lineWidth = 1;
        const horizon = h * 0.34;
        const scroll = (time * 28) % 28;
        for (let y = horizon + scroll; y < h; y += 28) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        for (let i = -6; i <= 6; i++) {
          ctx.beginPath();
          ctx.moveTo(w * 0.5 + i * 18, horizon);
          ctx.lineTo(w * 0.5 + i * 74, h);
          ctx.stroke();
        }
        const glow = ctx.createRadialGradient(w * 0.5, horizon, 6, w * 0.5, horizon, w * 0.55);
        glow.addColorStop(0, `${demo.secondaryFx}44`);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      } else if (demo.motif === 'AURORA_WAVES') {
        for (let band = 0; band < 3; band++) {
          ctx.beginPath();
          const baseY = h * (0.28 + band * 0.22);
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 24) {
            const y =
              baseY +
              Math.sin(x * 0.015 + time * (0.8 + band * 0.25) + band) * 20 +
              Math.cos(x * 0.008 - time * 0.6) * 10;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = band % 2 === 0 ? `${demo.primaryFx}24` : `${demo.secondaryFx}24`;
          ctx.fill();
        }
      } else if (demo.motif === 'SAKURA_PETALS') {
        for (const p of particles) {
          const px = ((p.x + time * p.drift * 0.35 + Math.sin(time + p.y * 6) * 0.03 + 1) % 1) * w;
          const py = ((p.y + time * p.speed * 0.28) % 1) * h;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(time * 0.9 + p.x * 6);
          ctx.fillStyle = p.size > 3 ? `${demo.primaryFx}AA` : `${demo.secondaryFx}BB`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.6, p.size * 0.9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (demo.motif === 'STARFIELD') {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const px = p.x * w;
          const py = p.y * h;
          const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(time * (1.2 + (i % 4) * 0.4) + i));
          ctx.globalAlpha = twinkle;
          ctx.fillStyle = i % 3 === 0 ? demo.secondaryFx : demo.primaryFx;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (demo.motif === 'MATRIX_RAIN') {
        ctx.font = 'bold 11px monospace';
        const cols = Math.max(8, Math.floor(w / 20));
        for (let c = 0; c < cols; c++) {
          const y = ((time * (55 + (c % 5) * 18) + c * 37) % (h + 40)) - 20;
          ctx.fillStyle = `${demo.primaryFx}88`;
          ctx.fillText(c % 2 === 0 ? '1' : '0', c * 20 + 6, y);
          ctx.fillStyle = `${demo.secondaryFx}35`;
          ctx.fillText(c % 3 === 0 ? 'ক' : 'E', c * 20 + 6, (y - 16 + h) % h);
        }
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (!isVisible || !isPageActive) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (isVisible && isPageActive) {
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(200, rect.width || 380);
      h = Math.max(160, rect.height || 220);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(performance.now());
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(host);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisible = entry.isIntersecting;
              syncLoop();
            },
            {threshold: 0.08, rootMargin: '80px'}
          )
        : null;
    io?.observe(host);

    const onVisibilityChange = () => {
      isPageActive = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    syncLoop();

    return () => {
      stopLoop();
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [demo]);

  const handleKeyTap = (k: string) => {
    setLastTappedKey(k);
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setLastTappedKey(null), 500);
  };

  return (
    <div className="space-y-4">
      {/* Sample AI Prompt Selector */}
      <div className="flex flex-wrap gap-2">
        {COMING_SOON_THEME_DEMOS.map((item) => {
          const active = item.id === demo.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#7C3AED] text-white dark:bg-[#36D1FF] dark:text-slate-950'
                  : 'border border-purple-200 bg-white/90 text-[#4A3D6B] hover:border-[#7C3AED] dark:border-purple-900/60 dark:bg-[#17122B] dark:text-slate-300'
              }`}
            >
              {item.emoji} {t(item.chipEn, item.chipBn)}
            </button>
          );
        })}
      </div>

      {/* Simulated AI Prompt Box */}
      <div className="rounded-xl border border-purple-200/80 dark:border-purple-900/60 bg-white/90 dark:bg-[#140F29] px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-[#6D28D9] dark:text-[#36D1FF]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t('Example Prompt:', 'নমুনা প্রম্পট:')}</span>
        </div>
        <p className="mt-1 text-[#1A1033] dark:text-slate-200 italic">
          “{t(demo.promptEn, demo.promptBn)}”
        </p>
      </div>

      {/* Live Procedural Canvas + Keyboard Preview */}
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl border border-purple-300/60 dark:border-purple-800/70 shadow-lg"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />

        <div className="relative z-10 p-3 sm:p-4 space-y-2.5">
          {/* Top Generated Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-white/90">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/45 px-2.5 py-1 border border-white/15">
              <span>{demo.emoji}</span>
              <span>{demo.themeTitle}</span>
            </span>
            <div className="flex flex-wrap items-center gap-1.5 font-mono-num text-[10px]">
              <span className="rounded-md bg-black/45 px-2 py-0.5 border border-white/15">
                {demo.keyStyleLabel}
              </span>
              <span className="rounded-md bg-black/45 px-2 py-0.5 border border-white/15">
                {demo.pressFxLabel}
              </span>
              <span className="rounded-md bg-black/45 px-2 py-0.5 border border-white/15">
                {demo.spacingLabel}
              </span>
            </div>
          </div>

          {/* Interactive Mini Keyboard */}
          <div
            className={`space-y-1.5 ${
              demo.spacingLabel === 'Compact'
                ? 'gap-1'
                : demo.spacingLabel === 'Spacious'
                  ? 'gap-2'
                  : 'gap-1.5'
            }`}
          >
            {PREVIEW_ROWS.map((row, ri) => (
              <div
                key={ri}
                className={`flex justify-center ${
                  demo.spacingLabel === 'Compact'
                    ? 'gap-1'
                    : demo.spacingLabel === 'Spacious'
                      ? 'gap-2'
                      : 'gap-1.5'
                }`}
              >
                {row.map((key) => {
                  const isFn = key === '⇧' || key === '⌫';
                  const isTapped = lastTappedKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleKeyTap(key)}
                      className={`h-8 sm:h-9 flex-1 max-w-[42px] text-xs font-semibold transition-transform active:scale-90 cursor-pointer ${
                        demo.keyStyleLabel === 'PIXEL' ? 'font-mono-num rounded-sm' : 'rounded-lg'
                      }`}
                      style={{
                        backgroundColor: isTapped ? demo.accent : isFn ? demo.fnFill : demo.keyFill,
                        color: isTapped ? '#090612' : demo.keyText,
                        border: `1px solid ${isTapped ? demo.accent : demo.keyBorder}`,
                        boxShadow:
                          demo.keyStyleLabel === 'THREED'
                            ? '0 2.5px 0 rgba(0,0,0,0.45)'
                            : demo.keyStyleLabel === 'NEON'
                              ? `0 0 6px ${demo.primaryFx}44`
                              : undefined,
                      }}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>
            ))}

            {/* Space row */}
            <div className="flex justify-center gap-1.5">
              <button
                type="button"
                onClick={() => handleKeyTap('?১২৩')}
                className="h-8 w-14 rounded-lg text-[10px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: demo.fnFill,
                  color: demo.keyText,
                  border: `1px solid ${demo.keyBorder}`,
                }}
              >
                ?১২৩
              </button>
              <button
                type="button"
                onClick={() => handleKeyTap('EMO Keys')}
                className="h-8 flex-1 max-w-[180px] rounded-lg text-[11px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: lastTappedKey === 'EMO Keys' ? demo.accent : demo.keyFill,
                  color: lastTappedKey === 'EMO Keys' ? '#090612' : demo.keyText,
                  border: `1px solid ${demo.keyBorder}`,
                }}
              >
                {t('EMO Keys · Tap keys', 'EMO Keys · ট্যাপ করুন')}
              </button>
              <button
                type="button"
                onClick={() => handleKeyTap('↵')}
                className="h-8 w-14 rounded-lg text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: demo.accent,
                  color: '#090612',
                }}
              >
                ↵
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
