import {useEffect, useRef} from 'react';
import type {EmoFormId} from '../data/keyboardThemes';

export type EmoMood =
  | 'normal'
  | 'happy'
  | 'giggle'
  | 'curious'
  | 'cool'
  | 'music'
  | 'wink'
  | 'shocked'
  | 'sleepy'
  | 'angry';

export type EmoPropKind = 'none' | 'headphones' | 'mic' | 'guitar';

export interface EmoInteractionSignal {
  seq: number;
  gazeX: number; // -1..1
  gazeY: number; // -1..1
  mood?: EmoMood;
  prop?: EmoPropKind;
  particleBurst?: 'hearts' | 'sparkles' | 'music' | 'star' | 'cloud' | 'ember' | 'anger';
  hop?: boolean;
}

interface EmoCharacterCanvasProps {
  form: EmoFormId;
  accentColor?: string;
  signal?: EmoInteractionSignal;
  forcedMood?: EmoMood;
  forcedProp?: EmoPropKind;
  scale?: number;
  interactive?: boolean;
  onPet?: () => void;
  className?: string;
}

function roundRectPath(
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

function drawOval(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number
) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
}

function drawArcDeg(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  startDeg: number,
  sweepDeg: number,
  closeCenter = false
) {
  const s = (startDeg * Math.PI) / 180;
  const e = ((startDeg + sweepDeg) * Math.PI) / 180;
  ctx.beginPath();
  if (closeCenter) ctx.moveTo(cx, cy);
  ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, s, e, sweepDeg < 0);
  if (closeCenter) ctx.closePath();
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + i * (Math.PI / 5);
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + size * 0.45);
  ctx.bezierCurveTo(
    cx - size * 0.65,
    cy + size * 0.05,
    cx - size * 0.55,
    cy - size * 0.45,
    cx,
    cy - size * 0.14
  );
  ctx.bezierCurveTo(
    cx + size * 0.55,
    cy - size * 0.45,
    cx + size * 0.65,
    cy + size * 0.05,
    cx,
    cy + size * 0.45
  );
  ctx.closePath();
}

function drawFourPointSpark(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.28;
    const x = cx + Math.cos(angle) * rad;
    const y = cy + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

interface FrameState {
  gazeX: number;
  gazeY: number;
  targetGazeX: number;
  targetGazeY: number;
  lastInputMs: number;
  hopAtMs: number;
  petAtMs: number;
  mood: EmoMood;
  moodAtMs: number;
  prop: EmoPropKind;
  burstKind: EmoInteractionSignal['particleBurst'] | null;
  burstAtMs: number;
  roamX: number;
  roamY: number;
}

/**
 * Exact 60fps HTML5 Canvas clone of EMO Keys' 9-companion vector engine (`RobotBodyRenderer`,
 * `SlimeRenderer`, `NumiOrbRenderer`, `EvePearlRenderer`, `ZukiFoxRenderer`,
 * `GhostiePuffRenderer`, `CloudieSkyRenderer`, `OldFaceRenderer`, `HdEyeRenderer`, `EmoParticles`).
 */
export function EmoCharacterCanvas({
  form,
  accentColor = '#C4A1FF',
  signal,
  forcedMood,
  forcedProp,
  scale = 1,
  interactive = true,
  onPet,
  className = '',
}: EmoCharacterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<FrameState>({
    gazeX: 0,
    gazeY: 0,
    targetGazeX: 0,
    targetGazeY: 0,
    lastInputMs: 0,
    hopAtMs: -10000,
    petAtMs: -10000,
    mood: 'happy',
    moodAtMs: 0,
    prop: 'none',
    burstKind: null,
    burstAtMs: -10000,
    roamX: 0,
    roamY: 0,
  });

  useEffect(() => {
    if (!signal) return;
    const now = performance.now();
    const s = stateRef.current;
    s.targetGazeX = Math.max(-1, Math.min(1, signal.gazeX));
    s.targetGazeY = Math.max(-1, Math.min(1, signal.gazeY));
    s.lastInputMs = now;
    if (signal.hop !== false && now - s.hopAtMs > 260) {
      s.hopAtMs = now;
    }
    if (signal.mood) {
      s.mood = signal.mood;
      s.moodAtMs = now;
    }
    if (signal.prop) {
      s.prop = signal.prop;
    }
    if (signal.particleBurst) {
      s.burstKind = signal.particleBurst;
      s.burstAtMs = now;
    }
  }, [signal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let isPageActive = typeof document === 'undefined' ? true : !document.hidden;
    let lastTs = performance.now();
    let cssW = canvas.clientWidth || 300;
    let cssH = canvas.clientHeight || 200;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const st = stateRef.current;

      // Return idle gaze patrol smoothly after 1.1s
      if (now - st.lastInputMs > 1100) {
        const idlePhase = ((now % 9000) / 9000) * Math.PI * 2;
        st.targetGazeX = Math.sin(idlePhase) * 0.34;
        st.targetGazeY = Math.sin(idlePhase * 0.5) * 0.14;
      }
      // Return transient mood after 3.2s
      if (!forcedMood && st.mood !== 'happy' && st.mood !== 'normal' && now - st.moodAtMs > 3200) {
        st.mood = 'happy';
        st.prop = 'none';
      }

      const activeMood = forcedMood ?? st.mood;
      const activeProp =
        forcedProp ??
        (activeMood === 'music' ? 'headphones' : activeMood === 'cool' ? 'none' : st.prop);

      const lerpRate = Math.min(1, dt * 11);
      st.gazeX += (st.targetGazeX - st.gazeX) * lerpRate;
      st.gazeY += (st.targetGazeY - st.gazeY) * lerpRate;

      // Subtle keyboard roaming from Android EmoFrameAnimator
      const isIdlePlay = now - st.lastInputMs > 2800 && !forcedMood;
      const idlePatrolX = isIdlePlay
        ? Math.sin(((now % 14000) / 14000) * Math.PI * 2) * 0.24
        : st.gazeX * 0.18;
      st.roamX += (idlePatrolX - st.roamX) * Math.min(1, dt * 4.5);

      // Periodic automatic blink
      const blinkCycle = now % 3900;
      const blink =
        activeMood === 'sleepy'
          ? 0.85
          : blinkCycle < 145
            ? Math.sin((blinkCycle / 145) * Math.PI)
            : 0;

      // Tap hop / pet wiggle spring
      const hopAge = now - st.hopAtMs;
      const hopEnv = hopAge >= 0 && hopAge < 340 ? Math.sin((hopAge / 340) * Math.PI) : 0;
      const petAge = now - st.petAtMs;
      const petEnv = petAge >= 0 && petAge < 520 ? Math.sin((petAge / 520) * Math.PI * 2) : 0;
      const t = (now % 60000) / 1000;

      const squashX = 1 - hopEnv * 0.08 + Math.abs(petEnv) * 0.05;
      const squashY = 1 + hopEnv * 0.11 - Math.abs(petEnv) * 0.05;
      const jumpLift = hopEnv * 0.24 + (activeMood === 'music' ? Math.abs(Math.sin(t * 7.8)) * 0.08 : 0);
      const tiltDeg = petEnv * 8.5 + (activeMood === 'music' ? Math.sin(t * 7.8) * 6 : Math.sin(t * 1.4) * 1.8);
      const leftArmRaise = activeMood === 'happy' || activeMood === 'giggle' ? 0.5 + Math.sin(t * 6) * 0.3 : activeMood === 'music' ? 0.7 : 0.08 + hopEnv * 0.45;
      const rightArmRaise = activeMood === 'happy' || activeMood === 'giggle' ? 0.65 + Math.cos(t * 6) * 0.3 : activeMood === 'music' ? 0.7 : 0.12 + Math.abs(petEnv) * 0.6;

      ctx.clearRect(0, 0, cssW, cssH);

      const cx = cssW * 0.5 + st.roamX * cssW * 0.24;
      const cy = cssH * 0.52;
      const maxW = cssW * 0.86 * scale;
      const maxH = cssH * 0.86 * scale;

      // Ambient radial aura behind character
      const auraR = Math.min(cssW, cssH) * 0.68;
      const auraGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, auraR);
      auraGrad.addColorStop(0, `${accentColor}38`);
      auraGrad.addColorStop(0.6, `${accentColor}12`);
      auraGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      drawEmoCharacter(ctx, {
        form,
        cx,
        cy,
        maxW,
        maxH,
        t,
        blink,
        gazeX: st.gazeX,
        gazeY: st.gazeY,
        squashX,
        squashY,
        jumpLift,
        tiltDeg,
        leftArmRaise,
        rightArmRaise,
        mood: activeMood,
        prop: activeProp,
        accentColor,
        blush: activeMood === 'happy' || activeMood === 'giggle' || petEnv !== 0,
      });

      // Signature + Reactive Particles
      const burstAge = now - st.burstAtMs;
      const showBurst = st.burstKind && burstAge >= 0 && burstAge < 1600;
      drawCharacterParticles(ctx, {
        form,
        cx,
        cy: cy - maxH * 0.12,
        w: maxW * 0.72,
        h: maxH * 0.65,
        t,
        burstKind: showBurst ? st.burstKind : null,
        burstProgress: showBurst ? burstAge / 1600 : 0,
        mood: activeMood,
        accentColor,
      });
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
      renderFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (isVisible && isPageActive) {
        if (!rafId) {
          lastTs = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cssW = Math.max(64, rect.width || canvas.clientWidth || 300);
      cssH = Math.max(64, rect.height || canvas.clientHeight || 200);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(performance.now());
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisible = entry.isIntersecting;
              syncLoop();
            },
            {threshold: 0.05, rootMargin: '80px'}
          )
        : null;
    io?.observe(canvas);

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
  }, [form, accentColor, forcedMood, forcedProp, scale]);

  const handlePointerDown = () => {
    if (!interactive) return;
    const now = performance.now();
    const st = stateRef.current;
    st.hopAtMs = now;
    st.petAtMs = now;
    st.mood = st.mood === 'giggle' ? 'wink' : 'giggle';
    st.moodAtMs = now;
    st.burstKind = 'hearts';
    st.burstAtMs = now;
    onPet?.();
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handlePointerDown}
      className={`block w-full h-full ${interactive ? 'cursor-pointer' : 'pointer-events-none'} ${className}`}
      aria-label={`Animated ${form} EMO character`}
    />
  );
}

interface DrawParams {
  form: EmoFormId;
  cx: number;
  cy: number;
  maxW: number;
  maxH: number;
  t: number;
  blink: number;
  gazeX: number;
  gazeY: number;
  squashX: number;
  squashY: number;
  jumpLift: number;
  tiltDeg: number;
  leftArmRaise: number;
  rightArmRaise: number;
  mood: EmoMood;
  prop: EmoPropKind;
  accentColor: string;
  blush: boolean;
}

function drawEmoCharacter(ctx: CanvasRenderingContext2D, p: DrawParams) {
  switch (p.form) {
    case 'purple_body':
    case 'blue_body':
      drawRobotBody(ctx, p, p.form === 'purple_body' ? 'lavender' : 'cyan');
      break;
    case 'old_face':
      drawOldVisorFace(ctx, p);
      break;
    case 'slime_v4':
      drawSlimeV4(ctx, p);
      break;
    case 'numi_orb':
      drawNumiOrb(ctx, p);
      break;
    case 'eve_pearl':
      drawEvePearl(ctx, p);
      break;
    case 'zuki_fox':
      drawZukiFox(ctx, p);
      break;
    case 'ghostie_puff':
      drawGhostiePuff(ctx, p);
      break;
    case 'cloudie_sky':
      drawCloudieSky(ctx, p);
      break;
  }
}

/* ==================== 1 & 2. Purple EMO & Blue EMO (`RobotBodyRenderer.kt`) ==================== */
function drawRobotBody(ctx: CanvasRenderingContext2D, p: DrawParams, skin: 'lavender' | 'cyan') {
  const isLav = skin === 'lavender';
  const unit = Math.max(52, Math.min(p.maxW * 0.78, p.maxH * 0.88));
  const floorY = p.cy + p.maxH * 0.42;
  const liftPx = p.jumpLift * unit * 0.34;
  const bodyW = unit * 0.56 * p.squashX;
  const bodyH = unit * 0.62 * p.squashY;
  const feetH = unit * 0.11;
  const bodyBottomY = floorY - feetH * 0.55 - liftPx;
  const bodyCy = bodyBottomY - bodyH * 0.5;
  const bodyTopY = bodyCy - bodyH * 0.5;

  // Ground shadow
  ctx.fillStyle = isLav ? 'rgba(11, 7, 19, 0.58)' : 'rgba(2, 7, 13, 0.65)';
  drawOval(ctx, p.cx, floorY, unit * 0.34 * (1 - p.jumpLift * 0.25), Math.max(3, unit * 0.058));
  ctx.fill();

  ctx.save();
  ctx.translate(p.cx, bodyBottomY);
  ctx.rotate((p.tiltDeg * Math.PI) / 180);
  ctx.translate(-p.cx, -bodyBottomY);

  // Feet
  const shoeW = unit * 0.20;
  const shoeH = unit * 0.088;
  for (const side of [-1, 1]) {
    const fx = p.cx + side * bodyW * 0.23;
    const fy = bodyBottomY + feetH * 0.26;
    const fg = ctx.createLinearGradient(fx, fy - shoeH * 0.5, fx, fy + shoeH * 0.5);
    fg.addColorStop(0, isLav ? '#4D3D6B' : '#26384B');
    fg.addColorStop(1, isLav ? '#291E40' : '#101A26');
    ctx.fillStyle = fg;
    roundRectPath(ctx, fx - shoeW * 0.5, fy - shoeH * 0.5, shoeW, shoeH, shoeH * 0.45);
    ctx.fill();
  }

  // Arms
  const armW = unit * 0.11;
  const armH = unit * 0.22;
  for (const side of [-1, 1]) {
    const raise = side < 0 ? p.leftArmRaise : p.rightArmRaise;
    const ax = p.cx + side * (bodyW * 0.50);
    const ay = bodyCy + bodyH * 0.04 - raise * bodyH * 0.16;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate((side * (-raise * 115 + 16) * Math.PI) / 180);
    ctx.fillStyle = isLav ? '#C4A8FF' : '#1E2A38';
    roundRectPath(ctx, -armW * 0.5, -armH * 0.18, armW, armH, armW * 0.5);
    ctx.fill();
    ctx.restore();
  }

  // Spring Antenna (Purple) or Cyber Earpods (Blue)
  if (isLav) {
    const sway = Math.sin(p.t * 3.6) * 8;
    ctx.strokeStyle = '#B898FF';
    ctx.lineWidth = Math.max(2, unit * 0.025);
    ctx.beginPath();
    ctx.moveTo(p.cx, bodyTopY + 2);
    ctx.quadraticCurveTo(p.cx + sway * 0.5, bodyTopY - unit * 0.08, p.cx + sway, bodyTopY - unit * 0.15);
    ctx.stroke();

    const tipX = p.cx + sway;
    const tipY = bodyTopY - unit * 0.165;
    const ag = ctx.createRadialGradient(tipX - 2, tipY - 2, 1, tipX, tipY, unit * 0.055);
    ag.addColorStop(0, '#FFFFFF');
    ag.addColorStop(0.5, '#E4D2FF');
    ag.addColorStop(1, '#9E78F5');
    ctx.fillStyle = ag;
    drawOval(ctx, tipX, tipY, unit * 0.052, unit * 0.052);
    ctx.fill();
  }

  // Side earpods / headphones
  const earW = unit * 0.095;
  const earH = bodyH * 0.34;
  for (const side of [-1, 1]) {
    const ex = p.cx + side * (bodyW * 0.52);
    ctx.fillStyle = isLav ? '#DEC8FF' : '#36D1FF';
    roundRectPath(ctx, ex - earW * 0.5, bodyCy - bodyH * 0.08 - earH * 0.5, earW, earH, earW * 0.5);
    ctx.fill();
  }

  if (p.prop === 'headphones') {
    ctx.strokeStyle = isLav ? '#6B4CE6' : '#1A2838';
    ctx.lineWidth = Math.max(4, unit * 0.048);
    drawArcDeg(ctx, p.cx, bodyCy - bodyH * 0.06, bodyW * 0.55, bodyH * 0.56, 185, 170);
    ctx.stroke();
  }

  // Torso body shell (chubby rounded dome)
  const bodyGrad = ctx.createRadialGradient(
    p.cx - bodyW * 0.18,
    bodyTopY + bodyH * 0.22,
    4,
    p.cx,
    bodyCy,
    bodyH * 0.9
  );
  if (isLav) {
    bodyGrad.addColorStop(0, '#DFCEFF');
    bodyGrad.addColorStop(0.45, '#B797FA');
    bodyGrad.addColorStop(1, '#7954D9');
  } else {
    bodyGrad.addColorStop(0, '#2B3A4D');
    bodyGrad.addColorStop(0.55, '#16202C');
    bodyGrad.addColorStop(1, '#090E15');
  }
  ctx.fillStyle = bodyGrad;
  roundRectPath(ctx, p.cx - bodyW * 0.5, bodyTopY, bodyW, bodyH, bodyW * 0.40);
  ctx.fill();

  ctx.strokeStyle = isLav ? 'rgba(255,255,255,0.42)' : 'rgba(54,209,255,0.45)';
  ctx.lineWidth = Math.max(1.2, unit * 0.015);
  ctx.stroke();

  // Visor Screen Plate
  const vw = bodyW * 0.78;
  const vh = bodyH * 0.52;
  const vcx = p.cx + p.gazeX * bodyW * 0.05;
  const vcy = bodyTopY + bodyH * 0.42 + p.gazeY * bodyH * 0.04;
  if (isLav) {
    const vg = ctx.createLinearGradient(vcx, vcy - vh * 0.5, vcx, vcy + vh * 0.5);
    vg.addColorStop(0, '#FFFDF7');
    vg.addColorStop(1, '#EFE5D6');
    ctx.fillStyle = vg;
  } else {
    const vg = ctx.createLinearGradient(vcx, vcy - vh * 0.5, vcx, vcy + vh * 0.5);
    vg.addColorStop(0, '#0C1724');
    vg.addColorStop(1, '#040911');
    ctx.fillStyle = vg;
  }
  roundRectPath(ctx, vcx - vw * 0.5, vcy - vh * 0.5, vw, vh, vh * 0.30);
  ctx.fill();
  ctx.strokeStyle = isLav ? 'rgba(130,96,200,0.35)' : 'rgba(54,209,255,0.65)';
  ctx.lineWidth = Math.max(1, unit * 0.012);
  ctx.stroke();

  // Visor eyes & mouth
  drawVisorFace(ctx, {
    cx: vcx + p.gazeX * vw * 0.07,
    cy: vcy + p.gazeY * vh * 0.06,
    w: vw,
    h: vh,
    blink: p.blink,
    mood: p.mood,
    color: isLav ? '#271A38' : '#36D1FF',
    glow: !isLav,
    blush: p.blush,
  });

  ctx.restore();
}

/* ==================== 3. Classic Old Robo Visor (`OldFaceRenderer.kt`) ==================== */
function drawOldVisorFace(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const plateW = Math.max(92, Math.min(p.maxW * 0.80, p.maxH * 1.48)) * p.squashX;
  const plateH = Math.max(62, Math.min(p.maxH * 0.76, plateW * 0.56)) * p.squashY;
  const cx = p.cx + p.gazeX * plateW * 0.02;
  const cy = p.cy - p.jumpLift * p.maxH * 0.22 + p.gazeY * plateH * 0.02;
  const pulse = 0.78 + 0.22 * Math.sin(p.t * 2.8);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(((p.tiltDeg * 0.65) * Math.PI) / 180);
  ctx.translate(-cx, -cy);

  // Flanking cyber earpods
  const earW = Math.max(4, plateW * 0.028);
  const earH = plateH * 0.34;
  ctx.fillStyle = `rgba(54, 209, 255, ${0.42 * pulse})`;
  roundRectPath(ctx, cx - plateW * 0.5 - earW * 1.65, cy - earH * 0.5, earW, earH, earW * 0.5);
  ctx.fill();
  roundRectPath(ctx, cx + plateW * 0.5 + earW * 0.65, cy - earH * 0.5, earW, earH, earW * 0.5);
  ctx.fill();

  // OLED dark visor
  const vg = ctx.createLinearGradient(cx, cy - plateH * 0.5, cx, cy + plateH * 0.5);
  vg.addColorStop(0, 'rgba(10, 21, 34, 0.90)');
  vg.addColorStop(1, 'rgba(4, 9, 17, 0.95)');
  ctx.fillStyle = vg;
  roundRectPath(ctx, cx - plateW * 0.5, cy - plateH * 0.5, plateW, plateH, plateH * 0.24);
  ctx.fill();

  ctx.strokeStyle = `rgba(54, 209, 255, ${0.45 + 0.25 * pulse})`;
  ctx.lineWidth = Math.max(1.8, plateH * 0.018);
  ctx.stroke();

  // Top glare sheen
  ctx.fillStyle = 'rgba(224, 248, 255, 0.14)';
  drawOval(ctx, cx, cy - plateH * 0.31, plateW * 0.42, plateH * 0.14);
  ctx.fill();

  drawVisorFace(ctx, {
    cx: cx + p.gazeX * plateW * 0.08,
    cy: cy + p.gazeY * plateH * 0.08,
    w: plateW,
    h: plateH,
    blink: p.blink,
    mood: p.mood,
    color: p.accentColor || '#36D1FF',
    glow: true,
    blush: p.blush,
  });

  ctx.restore();
}

/* ==================== 4. Slime V4 (`SlimeRenderer.kt`) ==================== */
function drawSlimeV4(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const unit = Math.max(54, Math.min(p.maxW * 0.88, p.maxH * 0.86));
  const breath = Math.sin(p.t * 3.1) * 0.032;
  const sx = p.squashX * (1 + breath);
  const sy = p.squashY * (1 - breath * 0.85 + p.jumpLift * 0.36);
  const baseW = unit * 0.78 * sx;
  const baseH = unit * 0.58 * sy;
  const floorY = p.cy + p.maxH * 0.37;
  const bottomY = floorY - unit * 0.025 - p.jumpLift * unit * 0.52;
  const topY = bottomY - baseH;
  const halfW = baseW * 0.5;

  // Shadow + white under-rim
  ctx.fillStyle = 'rgba(5, 8, 13, 0.75)';
  drawOval(ctx, p.cx, floorY, unit * 0.41 * (1 - p.jumpLift * 0.35), Math.max(3.5, unit * 0.068));
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = Math.max(1.2, unit * 0.011);
  drawArcDeg(ctx, p.cx, floorY, unit * 0.41 * (1 - p.jumpLift * 0.35), Math.max(3.5, unit * 0.068), 12, 156);
  ctx.stroke();

  ctx.save();
  ctx.translate(p.cx, bottomY);
  ctx.rotate(((p.tiltDeg * 0.7) * Math.PI) / 180);
  ctx.translate(-p.cx, -bottomY);

  // Squishy dome bezier path
  ctx.beginPath();
  ctx.moveTo(p.cx, topY);
  ctx.bezierCurveTo(
    p.cx + halfW * 0.56,
    topY,
    p.cx + halfW * 1.03,
    topY + baseH * 0.24,
    p.cx + halfW,
    topY + baseH * 0.56
  );
  ctx.bezierCurveTo(
    p.cx + halfW + baseW * 0.02,
    bottomY - baseH * 0.08,
    p.cx + halfW * 0.72 + baseW * 0.08,
    bottomY,
    p.cx + halfW * 0.35,
    bottomY
  );
  ctx.bezierCurveTo(
    p.cx + halfW * 0.12,
    bottomY + baseH * 0.025,
    p.cx - halfW * 0.12,
    bottomY + baseH * 0.025,
    p.cx - halfW * 0.35,
    bottomY
  );
  ctx.bezierCurveTo(
    p.cx - halfW * 0.72 - baseW * 0.08,
    bottomY,
    p.cx - halfW - baseW * 0.02,
    bottomY - baseH * 0.08,
    p.cx - halfW,
    topY + baseH * 0.56
  );
  ctx.bezierCurveTo(
    p.cx - halfW * 1.03,
    topY + baseH * 0.24,
    p.cx - halfW * 0.56,
    topY,
    p.cx,
    topY
  );
  ctx.closePath();

  const slimeGrad = ctx.createRadialGradient(
    p.cx - baseW * 0.2,
    topY + baseH * 0.28,
    4,
    p.cx,
    topY + baseH * 0.5,
    Math.max(baseW, baseH) * 0.85
  );
  slimeGrad.addColorStop(0, '#C8ECFF');
  slimeGrad.addColorStop(0.28, '#83CAFD');
  slimeGrad.addColorStop(0.72, '#6BB7F5');
  slimeGrad.addColorStop(1, '#4496DC');
  ctx.fillStyle = slimeGrad;
  ctx.fill();

  // Crisp sticker-clean white rim
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = Math.max(2, Math.min(4.8, unit * 0.022));
  ctx.stroke();

  // Upper-left glossy specular glare & dot
  ctx.save();
  const gx = p.cx - baseW * 0.24;
  const gy = topY + baseH * 0.28;
  ctx.translate(gx, gy);
  ctx.rotate((-28 * Math.PI) / 180);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  drawOval(ctx, 0, 0, baseW * 0.068, baseH * 0.095);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  drawOval(ctx, p.cx - baseW * 0.34, topY + baseH * 0.43, baseW * 0.036, baseW * 0.036);
  ctx.fill();

  // Blush
  if (p.blush) {
    ctx.fillStyle = 'rgba(255, 138, 183, 0.6)';
    for (const s of [-1, 1]) {
      drawOval(ctx, p.cx + s * baseW * 0.27, topY + baseH * 0.56, baseW * 0.075, baseH * 0.058);
      ctx.fill();
    }
  }

  // Glossy espresso oval eyes or happy squint
  const fcx = p.cx + p.gazeX * baseW * 0.09;
  const fcy = topY + baseH * 0.44 + p.gazeY * baseH * 0.06;
  const eyeGap = baseW * 0.19;
  const ew = Math.max(3.5, baseW * 0.072);
  const eh = Math.max(5.5, baseH * 0.165) * Math.max(0.15, 1 - p.blink * 0.85);

  if (p.mood === 'giggle' || p.mood === 'music') {
    ctx.strokeStyle = '#090D14';
    ctx.lineWidth = Math.max(2.2, ew * 0.55);
    ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      drawArcDeg(ctx, fcx + s * eyeGap, fcy + eh * 0.15, ew * 1.35, eh * 0.55, 200, 140);
      ctx.stroke();
    }
  } else {
    for (const s of [-1, 1]) {
      const ex = fcx + s * eyeGap;
      ctx.fillStyle = '#090D14';
      drawOval(ctx, ex, fcy, ew, eh);
      ctx.fill();
      if (eh > 3) {
        ctx.fillStyle = '#FFFFFF';
        drawOval(ctx, ex - ew * 0.24, fcy - eh * 0.28, Math.max(1.2, ew * 0.36), Math.max(1.2, ew * 0.36));
        ctx.fill();
      }
    }
  }

  ctx.restore();
}

/* ==================== 5. Numi Star (`CosmicAndBotRenderers.kt`) ==================== */
function drawNumiOrb(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const unit = Math.max(54, Math.min(p.maxW * 0.86, p.maxH * 0.88));
  const floorY = p.cy + p.maxH * 0.40;
  const orbR = unit * 0.33;
  const rx = orbR * p.squashX;
  const ry = orbR * p.squashY;
  const bodyBottomY = floorY - unit * 0.04 - p.jumpLift * unit * 0.48;
  const bodyCy = bodyBottomY - ry;

  ctx.fillStyle = 'rgba(32, 9, 14, 0.52)';
  drawOval(ctx, p.cx, floorY, unit * 0.30, Math.max(4, unit * 0.06));
  ctx.fill();

  ctx.save();
  ctx.translate(p.cx, bodyBottomY);
  ctx.rotate((p.tiltDeg * Math.PI) / 180);
  ctx.translate(-p.cx, -bodyBottomY);

  // Feet
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#181424';
    drawOval(ctx, p.cx + s * rx * 0.32, bodyBottomY + unit * 0.015, unit * 0.068, unit * 0.032);
    ctx.fill();
  }

  // Arms
  for (const s of [-1, 1]) {
    const raise = s < 0 ? p.leftArmRaise : p.rightArmRaise;
    const ax = p.cx + s * rx * 0.94;
    const ay = bodyCy + ry * 0.18 - raise * ry * 0.15;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate((s * (-raise * 130 + 14) * Math.PI) / 180);
    ctx.fillStyle = '#8C5FF5';
    roundRectPath(ctx, -unit * 0.05, -unit * 0.04, unit * 0.10, unit * 0.17, unit * 0.05);
    ctx.fill();
    ctx.restore();
  }

  // 3D Violet Orb
  const orbGrad = ctx.createRadialGradient(p.cx - rx * 0.28, bodyCy - ry * 0.34, 4, p.cx, bodyCy, Math.max(rx, ry) * 1.45);
  orbGrad.addColorStop(0, '#CBB2FF');
  orbGrad.addColorStop(0.42, '#8C5FF5');
  orbGrad.addColorStop(0.78, '#562DC4');
  orbGrad.addColorStop(1, '#3E1D99');
  ctx.fillStyle = orbGrad;
  drawOval(ctx, p.cx, bodyCy, rx, ry);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 198, 255, 0.55)';
  ctx.lineWidth = Math.max(1.4, unit * 0.015);
  ctx.stroke();

  // Orbiting 5-point golden star + moonlet
  const orbit = p.t * 1.8;
  const starCx = p.cx + rx * 0.90 + Math.cos(orbit) * unit * 0.045;
  const starCy = bodyCy - ry * 0.92 + Math.sin(orbit * 1.4) * unit * 0.045;
  const starR = Math.max(6.5, unit * 0.108);
  ctx.save();
  ctx.translate(starCx, starCy);
  ctx.rotate((Math.sin(orbit) * 20 * Math.PI) / 180);
  const sg = ctx.createRadialGradient(0, 0, 1, 0, 0, starR);
  sg.addColorStop(0, '#FFEA94');
  sg.addColorStop(1, '#AA7DFF');
  ctx.fillStyle = sg;
  drawFivePointStar(ctx, 0, 0, starR, starR * 0.46);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();

  // Moonlet
  const moonCx = p.cx - rx * 0.92 + Math.sin(orbit) * unit * 0.04;
  const moonCy = bodyCy - ry * 0.78 + Math.cos(orbit * 1.3) * unit * 0.035;
  ctx.fillStyle = '#D9C7FF';
  drawOval(ctx, moonCx, moonCy, unit * 0.045, unit * 0.045);
  ctx.fill();

  // Tall pill glossy black eyes + smile
  const fcx = p.cx + p.gazeX * rx * 0.12;
  const fcy = bodyCy - ry * 0.06 + p.gazeY * ry * 0.09;
  const eyeGap = rx * 0.30;
  const ew = Math.max(5, rx * 0.23);
  const eh = Math.max(10, ry * 0.54) * Math.max(0.15, 1 - p.blink * 0.85);
  for (const s of [-1, 1]) {
    const ex = fcx + s * eyeGap;
    ctx.fillStyle = '#13101E';
    roundRectPath(ctx, ex - ew * 0.5, fcy - eh * 0.5, ew, eh, ew * 0.5);
    ctx.fill();
    if (eh > 7) {
      ctx.fillStyle = '#FFF4C2';
      roundRectPath(ctx, ex - ew * 0.34, fcy + eh * 0.04, ew * 0.68, eh * 0.38, ew * 0.34);
      ctx.fill();
    }
  }
  ctx.strokeStyle = '#14111D';
  ctx.lineWidth = Math.max(1.8, ew * 0.32);
  ctx.lineCap = 'round';
  drawArcDeg(ctx, fcx, fcy + eh * 0.56, ew * 0.68, ew * 0.34, 22, 135);
  ctx.stroke();

  ctx.restore();
}

/* ==================== 6. Eve Pearl (`EvePearlRenderer`) ==================== */
function drawEvePearl(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const unit = Math.max(54, Math.min(p.maxW * 0.84, p.maxH * 0.90));
  const hover = Math.sin(p.t * 2.5) * unit * 0.025;
  const floorY = p.cy + p.maxH * 0.42;
  const lift = p.jumpLift * unit * 0.44 + hover;
  const headW = unit * 0.46 * p.squashX;
  const headH = unit * 0.34 * p.squashY;
  const torsoW = unit * 0.44 * p.squashX;
  const torsoH = unit * 0.43 * p.squashY;
  const torsoBotY = floorY - unit * 0.09 - lift;
  const torsoTopY = torsoBotY - torsoH;
  const headCy = torsoTopY - headH * 0.48;

  ctx.fillStyle = 'rgba(5, 21, 32, 0.5)';
  drawOval(ctx, p.cx, floorY, unit * 0.25, Math.max(3.5, unit * 0.048));
  ctx.fill();

  ctx.save();
  ctx.translate(p.cx, torsoBotY);
  ctx.rotate(((p.tiltDeg * 0.8) * Math.PI) / 180);
  ctx.translate(-p.cx, -torsoBotY);

  // Cyan plasma thruster jet
  const flamePulse = 0.78 + 0.22 * Math.sin(p.t * 14);
  const fh = unit * 0.095 * flamePulse;
  const fw = torsoW * 0.26;
  const fj = ctx.createRadialGradient(p.cx, torsoBotY + fh * 0.3, 1, p.cx, torsoBotY + fh * 0.3, Math.max(fw, fh));
  fj.addColorStop(0, '#E0FFFF');
  fj.addColorStop(0.55, '#38E8FF');
  fj.addColorStop(1, 'rgba(56,232,255,0)');
  ctx.fillStyle = fj;
  drawOval(ctx, p.cx, torsoBotY + fh * 0.4, fw * 0.55, fh * 0.55);
  ctx.fill();

  // Tapered Hover Torso
  ctx.beginPath();
  ctx.moveTo(p.cx - torsoW * 0.46, torsoTopY + torsoH * 0.14);
  ctx.quadraticCurveTo(p.cx, torsoTopY - torsoH * 0.05, p.cx + torsoW * 0.46, torsoTopY + torsoH * 0.14);
  ctx.bezierCurveTo(p.cx + torsoW * 0.5, torsoTopY + torsoH * 0.52, p.cx + torsoW * 0.26, torsoBotY, p.cx, torsoBotY);
  ctx.bezierCurveTo(p.cx - torsoW * 0.26, torsoBotY, p.cx - torsoW * 0.5, torsoTopY + torsoH * 0.52, p.cx - torsoW * 0.46, torsoTopY + torsoH * 0.14);
  ctx.closePath();
  const tg = ctx.createLinearGradient(p.cx - torsoW * 0.45, torsoTopY, p.cx + torsoW * 0.45, torsoBotY);
  tg.addColorStop(0, '#FFFFFF');
  tg.addColorStop(0.52, '#EAF3FA');
  tg.addColorStop(1, '#B2C6D8');
  ctx.fillStyle = tg;
  ctx.fill();

  // Curved pearl flipper arms
  for (const s of [-1, 1]) {
    const raise = s < 0 ? p.leftArmRaise : p.rightArmRaise;
    const ax = p.cx + s * torsoW * 0.56;
    const ay = torsoTopY + torsoH * 0.22 - raise * torsoH * 0.18;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate((s * (-raise * 115 - 10) * Math.PI) / 180);
    ctx.fillStyle = '#E6F0F8';
    drawOval(ctx, 0, unit * 0.09, unit * 0.058, unit * 0.155);
    ctx.fill();
    ctx.restore();
  }

  // Egg head
  const hg = ctx.createRadialGradient(p.cx - headW * 0.2, headCy - headH * 0.3, 4, p.cx, headCy, headW);
  hg.addColorStop(0, '#FFFFFF');
  hg.addColorStop(0.55, '#F2F7FC');
  hg.addColorStop(1, '#C0D0E0');
  ctx.fillStyle = hg;
  drawOval(ctx, p.cx, headCy, headW * 0.5, headH * 0.5);
  ctx.fill();

  // Glossy Dark Visor + moving scanline + cyan segmented LED eyes
  const vw = headW * 0.74;
  const vh = headH * 0.62;
  const vcx = p.cx + p.gazeX * headW * 0.04;
  const vcy = headCy + headH * 0.08 + p.gazeY * headH * 0.05;
  ctx.fillStyle = '#0B1018';
  drawOval(ctx, vcx, vcy, vw * 0.5, vh * 0.5);
  ctx.fill();

  const scanY = vcy - vh * 0.34 + ((p.t % 1.8) / 1.8) * vh * 0.68;
  ctx.strokeStyle = 'rgba(56, 232, 255, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(vcx - vw * 0.34, scanY);
  ctx.lineTo(vcx + vw * 0.34, scanY);
  ctx.stroke();

  const eyeGap = vw * 0.22;
  const ew = vw * 0.25;
  const eh = vh * 0.26 * Math.max(0.18, 1 - p.blink * 0.85);
  ctx.fillStyle = '#38E8FF';
  for (const s of [-1, 1]) {
    const ex = vcx + s * eyeGap;
    for (let row = 0; row < 3; row++) {
      const yOff = (row - 1) * eh * 0.36;
      const rowW = ew * (1 - Math.abs(row - 1) * 0.15);
      roundRectPath(ctx, ex - rowW * 0.5, vcy + yOff - eh * 0.12, rowW, eh * 0.24, 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

/* ==================== 7. Zuki Fox (`ZukiFoxRenderer`) ==================== */
function drawZukiFox(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const unit = Math.max(54, Math.min(p.maxW * 0.86, p.maxH * 0.86));
  const floorY = p.cy + p.maxH * 0.41;
  const lift = p.jumpLift * unit * 0.48;
  const legH = unit * 0.12;
  const bodyBottomY = floorY - legH * 0.45 - lift;
  const torsoW = unit * 0.46 * p.squashX;
  const torsoH = unit * 0.34 * p.squashY;
  const headW = unit * 0.56 * p.squashX;
  const headH = unit * 0.40 * p.squashY;
  const torsoCy = bodyBottomY - torsoH * 0.5;
  const headCy = torsoCy - torsoH * 0.42 - headH * 0.38;

  ctx.fillStyle = 'rgba(30, 13, 6, 0.6)';
  drawOval(ctx, p.cx, floorY, unit * 0.34, Math.max(4, unit * 0.06));
  ctx.fill();

  ctx.save();
  ctx.translate(p.cx, bodyBottomY);
  ctx.rotate((p.tiltDeg * Math.PI) / 180);
  ctx.translate(-p.cx, -bodyBottomY);

  // Wagging fluffy tail
  const wag = Math.sin(p.t * 5.2) * 14;
  ctx.save();
  ctx.translate(p.cx - torsoW * 0.35, bodyBottomY - torsoH * 0.25);
  ctx.rotate((wag * Math.PI) / 180);
  ctx.fillStyle = '#FF8C3A';
  drawOval(ctx, -torsoW * 0.36, -torsoH * 0.25, torsoW * 0.36, torsoH * 0.24);
  ctx.fill();
  ctx.fillStyle = '#FFF4EC';
  drawOval(ctx, -torsoW * 0.62, -torsoH * 0.36, torsoW * 0.15, torsoH * 0.14);
  ctx.fill();
  ctx.restore();

  // Legs + Torso
  ctx.fillStyle = '#1F1D20';
  for (const s of [-1, 1]) {
    roundRectPath(ctx, p.cx + s * torsoW * 0.25 - unit * 0.07, bodyBottomY - unit * 0.04, unit * 0.14, unit * 0.12, 6);
    ctx.fill();
  }
  const tg = ctx.createLinearGradient(p.cx, torsoCy - torsoH * 0.5, p.cx, bodyBottomY);
  tg.addColorStop(0, '#FF8C3A');
  tg.addColorStop(1, '#EA580E');
  ctx.fillStyle = tg;
  roundRectPath(ctx, p.cx - torsoW * 0.5, torsoCy - torsoH * 0.5, torsoW, torsoH, torsoW * 0.42);
  ctx.fill();

  // Charcoal chest V tunic
  ctx.fillStyle = '#232024';
  roundRectPath(ctx, p.cx - torsoW * 0.45, torsoCy + torsoH * 0.05, torsoW * 0.90, torsoH * 0.42, torsoW * 0.25);
  ctx.fill();

  // Pointed Fox Ears
  for (const s of [-1, 1]) {
    const bx = p.cx + s * headW * 0.24;
    const by = headCy - headH * 0.34;
    const tx = p.cx + s * headW * 0.34;
    const ty = headCy - headH * 0.88;
    const ox = p.cx + s * headW * 0.47;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(tx, ty);
    ctx.lineTo(ox, by + headH * 0.15);
    ctx.closePath();
    ctx.fillStyle = '#FF7A26';
    ctx.fill();

    // Charcoal tip
    ctx.beginPath();
    ctx.moveTo((bx + tx * 2) / 3, (by + ty * 2) / 3);
    ctx.lineTo(tx, ty);
    ctx.lineTo((ox + tx * 2) / 3, (by + headH * 0.15 + ty * 2) / 3);
    ctx.closePath();
    ctx.fillStyle = '#211E22';
    ctx.fill();
  }

  // Fox Hood + Visor
  const hg = ctx.createRadialGradient(p.cx - headW * 0.2, headCy - headH * 0.28, 4, p.cx, headCy, headW * 0.85);
  hg.addColorStop(0, '#FFA052');
  hg.addColorStop(0.56, '#FF6D19');
  hg.addColorStop(1, '#D94C08');
  ctx.fillStyle = hg;
  roundRectPath(ctx, p.cx - headW * 0.5, headCy - headH * 0.5, headW, headH, headH * 0.48);
  ctx.fill();

  const vw = headW * 0.78;
  const vh = headH * 0.72;
  const vcx = p.cx + p.gazeX * headW * 0.04;
  const vcy = headCy + headH * 0.04 + p.gazeY * headH * 0.04;
  ctx.fillStyle = '#120F12';
  roundRectPath(ctx, vcx - vw * 0.5, vcy - vh * 0.5, vw, vh, vh * 0.46);
  ctx.fill();

  // Warm amber crescent ^ ^ eyes + dot nose
  ctx.strokeStyle = '#FFA84D';
  ctx.lineWidth = Math.max(2, vh * 0.11);
  ctx.lineCap = 'round';
  const gap = vw * 0.24;
  const ew = vw * 0.16;
  const eh = vh * 0.20 * Math.max(0.25, 1 - p.blink * 0.75);
  for (const s of [-1, 1]) {
    drawArcDeg(ctx, vcx + s * gap, vcy + eh * 0.1, ew, eh, 196, 148);
    ctx.stroke();
  }
  ctx.fillStyle = '#FFA84D';
  drawOval(ctx, vcx, vcy + vh * 0.16, ew * 0.28, ew * 0.22);
  ctx.fill();

  ctx.restore();
}

/* ==================== 8. Ghostie Puff (`GhostiePuffRenderer`) ==================== */
function drawGhostiePuff(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const unit = Math.max(54, Math.min(p.maxW * 0.88, p.maxH * 0.88));
  const floatBob = Math.sin(p.t * 2.2) * unit * 0.032;
  const floorY = p.cy + p.maxH * 0.41;
  const gw = unit * 0.64 * p.squashX;
  const gh = unit * 0.62 * p.squashY;
  const bottomY = floorY - unit * 0.09 - p.jumpLift * unit * 0.45 - floatBob;
  const topY = bottomY - gh;
  const hw = gw * 0.5;
  const wave = Math.sin(p.t * 3.4) * gh * 0.025;

  ctx.fillStyle = 'rgba(80, 58, 122, 0.30)';
  drawOval(ctx, p.cx, floorY, unit * 0.30, Math.max(4, unit * 0.055));
  ctx.fill();

  ctx.save();
  ctx.translate(p.cx, bottomY);
  ctx.rotate(((p.tiltDeg * 0.8) * Math.PI) / 180);
  ctx.translate(-p.cx, -bottomY);

  // Scalloped 3-lobe ghost body
  ctx.beginPath();
  ctx.moveTo(p.cx, topY);
  ctx.bezierCurveTo(p.cx + hw * 0.68, topY, p.cx + hw * 0.96, topY + gh * 0.34, p.cx + hw, bottomY - gh * 0.14);
  ctx.quadraticCurveTo(p.cx + hw * 0.72, bottomY + gh * 0.08 + wave, p.cx + hw * 0.34, bottomY - gh * 0.08);
  ctx.quadraticCurveTo(p.cx, bottomY + gh * 0.12 - wave, p.cx - hw * 0.34, bottomY - gh * 0.08);
  ctx.quadraticCurveTo(p.cx - hw * 0.72, bottomY + gh * 0.08 + wave, p.cx - hw, bottomY - gh * 0.14);
  ctx.bezierCurveTo(p.cx - hw * 0.96, topY + gh * 0.34, p.cx - hw * 0.68, topY, p.cx, topY);
  ctx.closePath();

  const gg = ctx.createRadialGradient(p.cx - gw * 0.18, topY + gh * 0.24, 4, p.cx, topY + gh * 0.5, Math.max(gw, gh));
  gg.addColorStop(0, '#F6EFFF');
  gg.addColorStop(0.42, '#D5BEFF');
  gg.addColorStop(0.8, '#A27DF6');
  gg.addColorStop(1, '#7E58D6');
  ctx.fillStyle = gg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 238, 255, 0.75)';
  ctx.lineWidth = Math.max(1.5, unit * 0.015);
  ctx.stroke();

  // Chubby arms
  const armR = unit * 0.09;
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#DCCBFF';
    drawOval(ctx, p.cx + s * gw * 0.44, topY + gh * 0.58 - (s > 0 ? p.rightArmRaise : p.leftArmRaise) * gh * 0.2, armR, armR * 0.72);
    ctx.fill();
  }

  // Rosy blush + glossy eyes + sweet smile
  const fcx = p.cx + p.gazeX * gw * 0.08;
  const fcy = topY + gh * 0.45 + p.gazeY * gh * 0.06;
  const gap = gw * 0.20;
  const ew = Math.max(4.5, gw * 0.105);
  const eh = Math.max(5.5, gh * 0.125) * Math.max(0.16, 1 - p.blink * 0.85);

  ctx.fillStyle = 'rgba(255, 146, 186, 0.45)';
  for (const s of [-1, 1]) {
    drawOval(ctx, fcx + s * gap * 1.42, fcy + eh * 1.15, ew * 0.7, eh * 0.45);
    ctx.fill();
  }

  for (const s of [-1, 1]) {
    const ex = fcx + s * gap;
    ctx.fillStyle = '#221430';
    drawOval(ctx, ex, fcy, ew, eh);
    ctx.fill();
    if (eh > 3.5) {
      ctx.fillStyle = '#FFF4C4';
      drawOval(ctx, ex - ew * 0.28, fcy - eh * 0.3, ew * 0.34, ew * 0.34);
      ctx.fill();
    }
  }
  ctx.strokeStyle = '#281B33';
  ctx.lineWidth = Math.max(1.8, ew * 0.3);
  ctx.lineCap = 'round';
  drawArcDeg(ctx, fcx, fcy + eh * 0.82, ew * 0.68, eh * 0.42, 18, 145);
  ctx.stroke();

  ctx.restore();
}

/* ==================== 9. Cloudie Sky (`CloudieSkyRenderer`) ==================== */
function drawCloudieSky(ctx: CanvasRenderingContext2D, p: DrawParams) {
  const unit = Math.max(54, Math.min(p.maxW * 0.88, p.maxH * 0.86));
  const floorY = p.cy + p.maxH * 0.41;
  const cw = unit * 0.74 * p.squashX;
  const ch = unit * 0.56 * p.squashY;
  const bodyBottomY = floorY - unit * 0.04 - p.jumpLift * unit * 0.48;
  const cloudCy = bodyBottomY - ch * 0.48;

  ctx.fillStyle = 'rgba(27, 84, 140, 0.28)';
  drawOval(ctx, p.cx, floorY, unit * 0.36, Math.max(4, unit * 0.06));
  ctx.fill();

  ctx.save();
  ctx.translate(p.cx, bodyBottomY);
  ctx.rotate(((p.tiltDeg * 0.85) * Math.PI) / 180);
  ctx.translate(-p.cx, -bodyBottomY);

  // Feet
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#5CAEF2';
    drawOval(ctx, p.cx + s * cw * 0.22, bodyBottomY + unit * 0.015, unit * 0.072, unit * 0.036);
    ctx.fill();
  }

  // Fluffy Cloud Lobes
  const cg = ctx.createRadialGradient(p.cx - cw * 0.14, cloudCy - ch * 0.28, 4, p.cx, cloudCy, cw * 0.88);
  cg.addColorStop(0, '#E0F4FF');
  cg.addColorStop(0.42, '#9AD6FF');
  cg.addColorStop(0.78, '#5CAEF2');
  cg.addColorStop(1, '#3E89D4');
  ctx.fillStyle = cg;

  const drawLobe = (lx: number, ly: number, rx: number, ry: number) => {
    drawOval(ctx, lx, ly, rx, ry);
    ctx.fill();
  };
  drawLobe(p.cx - cw * 0.03, cloudCy - ch * 0.16, cw * 0.27, ch * 0.38);
  drawLobe(p.cx - cw * 0.29, cloudCy + ch * 0.08, cw * 0.23, ch * 0.28);
  drawLobe(p.cx + cw * 0.27, cloudCy + ch * 0.05, cw * 0.25, ch * 0.29);
  roundRectPath(ctx, p.cx - cw * 0.38, cloudCy - ch * 0.18, cw * 0.76, bodyBottomY - (cloudCy - ch * 0.18), ch * 0.38);
  ctx.fill();

  // Soft cotton top highlight
  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  drawOval(ctx, p.cx - cw * 0.06, cloudCy - ch * 0.33, cw * 0.16, ch * 0.12);
  ctx.fill();

  // Cream sclera HD cartoon eyes
  const fcx = p.cx + p.gazeX * cw * 0.08;
  const fcy = cloudCy - ch * 0.02 + p.gazeY * ch * 0.06;
  const gap = cw * 0.165;
  const erx = Math.max(5.5, cw * 0.115);
  const ery = Math.max(6.5, ch * 0.185) * Math.max(0.15, 1 - p.blink * 0.85);
  for (const s of [-1, 1]) {
    const ex = fcx + s * gap;
    ctx.fillStyle = '#FFFBF4';
    drawOval(ctx, ex, fcy, erx, ery);
    ctx.fill();
    if (ery > 3.5) {
      const px = ex + p.gazeX * erx * 0.25;
      const py = fcy + p.gazeY * ery * 0.22;
      ctx.fillStyle = '#1A2536';
      drawOval(ctx, px, py, erx * 0.6, ery * 0.64);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      drawOval(ctx, px - erx * 0.18, py - ery * 0.2, Math.max(1.2, erx * 0.2), Math.max(1.2, erx * 0.2));
      ctx.fill();
    }
  }
  ctx.strokeStyle = '#1A2536';
  ctx.lineWidth = Math.max(1.8, erx * 0.24);
  ctx.lineCap = 'round';
  drawArcDeg(ctx, fcx, fcy + ery * 0.88, erx * 0.55, ery * 0.28, 18, 145);
  ctx.stroke();

  ctx.restore();
}

/* ==================== Shared Visor Face Expressions ==================== */
function drawVisorFace(
  ctx: CanvasRenderingContext2D,
  opts: {
    cx: number;
    cy: number;
    w: number;
    h: number;
    blink: number;
    mood: EmoMood;
    color: string;
    glow: boolean;
    blush: boolean;
  }
) {
  const {cx, cy, w, h, blink, mood, color, glow, blush} = opts;
  const eyeGap = w * 0.22;
  const eyeRx = Math.max(4, w * 0.088);
  const eyeRy = Math.max(5.5, h * 0.22) * Math.max(0.12, 1 - blink * 0.88);

  ctx.save();
  if (glow) {
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = color;
    for (const s of [-1, 1]) {
      drawOval(ctx, cx + s * eyeGap, cy - h * 0.02, eyeRx * 1.45, Math.max(eyeRx * 0.85, eyeRy * 1.28));
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  if (blush) {
    ctx.fillStyle = 'rgba(255, 107, 156, 0.45)';
    for (const s of [-1, 1]) {
      drawOval(ctx, cx + s * eyeGap * 1.48, cy + h * 0.16, eyeRx * 0.72, eyeRx * 0.42);
      ctx.fill();
    }
  }

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (mood === 'giggle' || mood === 'music') {
    ctx.lineWidth = Math.max(2.2, eyeRx * 0.36);
    for (const s of [-1, 1]) {
      drawArcDeg(ctx, cx + s * eyeGap, cy + h * 0.02, eyeRx * 0.95, eyeRy * 0.62, 200, 140);
      ctx.stroke();
    }
  } else if (mood === 'wink') {
    drawOval(ctx, cx - eyeGap, cy - h * 0.04, eyeRx * 0.9, eyeRy);
    ctx.fill();
    ctx.lineWidth = Math.max(2.2, eyeRx * 0.36);
    drawArcDeg(ctx, cx + eyeGap, cy + h * 0.02, eyeRx * 0.95, eyeRy * 0.62, 200, 140);
    ctx.stroke();
  } else if (mood === 'curious') {
    drawOval(ctx, cx - eyeGap, cy - h * 0.04, eyeRx * 1.05, eyeRy * 1.08);
    ctx.fill();
    drawOval(ctx, cx + eyeGap, cy - h * 0.04, eyeRx * 0.85, eyeRy * 0.82);
    ctx.fill();
  } else if (mood === 'angry') {
    ctx.lineWidth = Math.max(2.2, eyeRx * 0.34);
    for (const s of [-1, 1]) {
      const ex = cx + s * eyeGap;
      drawOval(ctx, ex, cy + h * 0.02, eyeRx * 0.88, eyeRy * 0.82);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ex - s * eyeRx, cy - eyeRy * 0.85);
      ctx.lineTo(ex + s * eyeRx, cy - eyeRy * 1.25);
      ctx.stroke();
    }
  } else {
    for (const s of [-1, 1]) {
      const ex = cx + s * eyeGap;
      drawOval(ctx, ex, cy - h * 0.04, eyeRx * 0.88, eyeRy);
      ctx.fill();
      if (!glow && eyeRy > 3.5) {
        ctx.fillStyle = '#FFFDF9';
        drawOval(ctx, ex - eyeRx * 0.25, cy - h * 0.04 - eyeRy * 0.30, eyeRx * 0.32, eyeRx * 0.32);
        ctx.fill();
        ctx.fillStyle = color;
      }
    }
  }

  // Expressive curved mouth
  ctx.lineWidth = Math.max(1.8, eyeRx * 0.28);
  const my = cy + h * 0.20;
  if (mood === 'giggle') {
    ctx.fillStyle = color;
    drawArcDeg(ctx, cx, my - h * 0.04, eyeRx * 0.85, eyeRx * 0.72, 0, 180, true);
    ctx.fill();
  } else {
    drawArcDeg(ctx, cx, my - h * 0.04, eyeRx * 0.72, eyeRx * 0.45, mood === 'angry' ? 200 : 20, 140);
    ctx.stroke();
  }

  ctx.restore();
}

/* ==================== Floating Ambient + Tap Particles (`EmoParticles.kt`) ==================== */
function drawCharacterParticles(
  ctx: CanvasRenderingContext2D,
  opts: {
    form: EmoFormId;
    cx: number;
    cy: number;
    w: number;
    h: number;
    t: number;
    burstKind: EmoInteractionSignal['particleBurst'] | null;
    burstProgress: number;
    mood: EmoMood;
    accentColor: string;
  }
) {
  const {form, cx, cy, w, h, t, burstKind, burstProgress, mood, accentColor} = opts;

  // Ambient character particles
  if (form === 'numi_orb') {
    ctx.fillStyle = '#FFE88A';
    for (let i = 0; i < 4; i++) {
      const ph = (t * 0.45 + i * 0.25) % 1;
      const sx = cx + Math.sin(ph * Math.PI * 2 + i * 2) * w * 0.56;
      const sy = cy + h * 0.28 - ph * h * 0.72;
      ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
      drawFourPointSpark(ctx, sx, sy, 3.5 + (i % 2) * 1.8);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (form === 'zuki_fox') {
    for (let i = 0; i < 4; i++) {
      const ph = (t * 0.55 + i * 0.25) % 1;
      const fx = cx + (i % 2 === 0 ? -1 : 1) * w * (0.36 + Math.sin(ph * 4 + i) * 0.1);
      const fy = cy + h * 0.35 - ph * h * 0.8;
      ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.75;
      ctx.fillStyle = i % 2 === 0 ? '#FF8F3D' : '#FFD166';
      drawOval(ctx, fx, fy, 2.5, 2.5);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (form === 'ghostie_puff' || mood === 'happy') {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.42 + i * 0.33) % 1;
      const hx = cx + (i - 1) * w * 0.32 + Math.sin(ph * Math.PI * 2) * 8;
      const hy = cy + h * 0.25 - ph * h * 0.68;
      ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.65;
      ctx.fillStyle = form === 'ghostie_puff' ? '#FF88BA' : accentColor;
      drawHeart(ctx, hx, hy, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Reactive tap/typing burst
  if (burstKind) {
    const fade = Math.max(0, 1 - burstProgress);
    ctx.globalAlpha = fade;
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2 + burstProgress * 0.8;
      const dist = 18 + burstProgress * Math.min(w, h) * 0.45;
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * dist * 0.75 - burstProgress * 18;
      if (burstKind === 'hearts') {
        ctx.fillStyle = '#FF70A6';
        drawHeart(ctx, px, py, 9 * (1 - burstProgress * 0.3));
        ctx.fill();
      } else {
        ctx.fillStyle = accentColor;
        drawFourPointSpark(ctx, px, py, 5.5);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
}
