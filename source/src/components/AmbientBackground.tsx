import { useEffect, useRef } from 'react';

interface AmbientBackgroundProps {
  theme: 'light' | 'dark';
}

interface MicroBlock {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  size: number;
  phase: number;
  speed: number;
  driftRadius: number;
  parallaxDepth: number;
  baseAlpha: number;
  currentGlow: number;
  absorbProgress: number;
  filled: boolean;
}

interface SnapTarget {
  x: number;
  y: number;
  w: number;
  h: number;
  opacity: number;
}

const INTERACTIVE_TEXT_SELECTOR =
  'a, button, h1, h2, h3, h4, p, li, img, [data-highlightable="true"]';

export function AmbientBackground({ theme }: AmbientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999, active: false };
    let currentScrollY = window.scrollY;
    let smoothScrollY = window.scrollY;
    let scrollVelocity = 0;

    let hoveredElement: Element | null = null;
    const targetSnap: SnapTarget = { x: 0, y: 0, w: 0, h: 0, opacity: 0 };
    const currentSnap: SnapTarget = { x: 0, y: 0, w: 0, h: 0, opacity: 0 };

    let blocks: MicroBlock[] = [];

    const buildBlocks = () => {
      blocks = [];
      const spacing = 56;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 3;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const seed = Math.sin(row * 12.9898 + col * 78.233) * 43758.5453;
          const rand = seed - Math.floor(seed);
          if (rand > 0.62) continue;

          const baseX = col * spacing + (row % 2 === 0 ? 0 : spacing * 0.5) - 24;
          const baseY = row * spacing - 24;

          blocks.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            offsetX: 0,
            offsetY: 0,
            size: 6 + rand * 5.5,
            phase: rand * Math.PI * 2,
            speed: 0.00055 + rand * 0.00065,
            driftRadius: 4 + rand * 6,
            parallaxDepth: 0.22 + rand * 0.45,
            baseAlpha: 0.016 + rand * 0.022,
            currentGlow: 0,
            absorbProgress: 0,
            filled: rand < 0.28,
          });
        }
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBlocks();
    };

    const updateHoveredElement = () => {
      if (!pointer.active) {
        hoveredElement = null;
        targetSnap.opacity = 0;
        return;
      }

      const el = document.elementFromPoint(pointer.x, pointer.y);
      const highlightable = el?.closest('[data-highlightable="true"]');
      const match = highlightable ?? el?.closest(INTERACTIVE_TEXT_SELECTOR) ?? null;

      if (!match) {
        hoveredElement = null;
        targetSnap.opacity = 0;
        return;
      }

      const rect = match.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0 || rect.height > 320 || rect.width > width * 0.88) {
        hoveredElement = null;
        targetSnap.opacity = 0;
        return;
      }

      const isFirstAttach = currentSnap.opacity < 0.02 && hoveredElement !== match;
      hoveredElement = match;

      const padX = match.tagName === 'A' || match.tagName === 'BUTTON' ? 8 : 11;
      const padY = match.tagName === 'A' || match.tagName === 'BUTTON' ? 4 : 7;

      targetSnap.x = rect.left - padX;
      targetSnap.y = rect.top - padY;
      targetSnap.w = rect.width + padX * 2;
      targetSnap.h = rect.height + padY * 2;
      targetSnap.opacity = 1;

      if (isFirstAttach) {
        currentSnap.x = targetSnap.x;
        currentSnap.y = targetSnap.y;
        currentSnap.w = targetSnap.w;
        currentSnap.h = targetSnap.h;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      updateHoveredElement();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      hoveredElement = null;
      targetSnap.opacity = 0;
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      scrollVelocity = Math.max(-45, Math.min(45, nextY - currentScrollY));
      currentScrollY = nextY;
      updateHoveredElement();
    };

    const wrapModulo = (value: number, max: number) => ((value % max) + max) % max;
    const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      smoothScrollY += (currentScrollY - smoothScrollY) * 0.14;
      scrollVelocity *= 0.88;

      currentSnap.x += (targetSnap.x - currentSnap.x) * 0.2;
      currentSnap.y += (targetSnap.y - currentSnap.y) * 0.2;
      currentSnap.w += (targetSnap.w - currentSnap.w) * 0.2;
      currentSnap.h += (targetSnap.h - currentSnap.h) * 0.2;
      // Outline fades in slightly delayed as blocks absorb into it
      const snapLerp = targetSnap.opacity > currentSnap.opacity ? 0.11 : 0.16;
      currentSnap.opacity += (targetSnap.opacity - currentSnap.opacity) * snapLerp;

      const isDark = themeRef.current === 'dark';
      const highlightRgb = isDark ? '212, 163, 115' : '122, 78, 45';
      const subtleStrokeRgb = isDark ? '171, 152, 134' : '135, 110, 86';
      const cursorRadius = 235;
      const absorbRadius = 270;
      const wrapHeight = height + 120;

      const hasHoveredTarget = targetSnap.opacity > 0.5;

      // 1. Update & draw micro-blocks:
      //    - Free cursor: nearby blocks follow cursor magnetically in highlightRgb
      //    - Entering element: nearby blocks rush inward toward element perimeter and absorb/vanish into the outline
      //    - Distant blocks: stay softly visible as calm ambient texture
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];

        const ambientX = prefersReducedMotion
          ? 0
          : Math.cos(time * b.speed + b.phase) * b.driftRadius;
        const ambientY = prefersReducedMotion
          ? 0
          : Math.sin(time * b.speed * 0.85 + b.phase) * b.driftRadius;

        const scrollShift = smoothScrollY * b.parallaxDepth;
        const wrappedY = wrapModulo(b.baseY - scrollShift + 60, wrapHeight) - 60;
        const basePosX = b.baseX + ambientX;
        const basePosY = wrappedY + ambientY;

        let targetGlow = 0;
        let targetOffsetX = 0;
        let targetOffsetY = scrollVelocity * b.parallaxDepth * 0.25;
        let shouldAbsorb = false;

        if (pointer.active && !prefersReducedMotion) {
          if (hasHoveredTarget) {
            // Closest point on the hovered element's perimeter
            const edgeX = clamp(basePosX, targetSnap.x, targetSnap.x + targetSnap.w);
            const edgeY = clamp(basePosY, targetSnap.y, targetSnap.y + targetSnap.h);
            const dx = edgeX - basePosX;
            const dy = edgeY - basePosY;
            const distToBox = Math.hypot(dx, dy);

            if (distToBox < absorbRadius) {
              shouldAbsorb = true;
              const norm = 1 - distToBox / absorbRadius;
              targetGlow = Math.max(0.25, norm);
              // Rush all the way into the element's boundary during absorption
              targetOffsetX = dx * (0.45 + 0.55 * b.absorbProgress);
              targetOffsetY += dy * (0.45 + 0.55 * b.absorbProgress);
            }
          } else {
            // Free cursor movement: magnetic attraction toward pointer
            const dx = pointer.x - basePosX;
            const dy = pointer.y - basePosY;
            const dist = Math.hypot(dx, dy);
            if (dist < cursorRadius) {
              const norm = 1 - dist / cursorRadius;
              const sticky = norm * norm;
              targetGlow = sticky;
              targetOffsetX = dx * sticky * 0.38;
              targetOffsetY += dy * sticky * 0.38;
            }
          }
        }

        // Smooth absorption transition (moves inward and dissolves into the outline)
        const absorbTarget = shouldAbsorb ? 1 : 0;
        const absorbRate = shouldAbsorb ? 0.11 : 0.12;
        b.absorbProgress += (absorbTarget - b.absorbProgress) * absorbRate;

        const moveRate = shouldAbsorb ? 0.16 : 0.12;
        b.offsetX += (targetOffsetX - b.offsetX) * moveRate;
        b.offsetY += (targetOffsetY - b.offsetY) * moveRate;
        b.currentGlow += (targetGlow - b.currentGlow) * 0.14;

        b.x = basePosX + b.offsetX;
        b.y = basePosY + b.offsetY;

        // Fade out completely once absorbed into the element's highlight outline
        const visibility = 1 - b.absorbProgress * b.absorbProgress;
        if (visibility <= 0.015) continue;

        const shrink = 1 - b.absorbProgress * 0.45;
        const dynamicSize = (b.size + b.currentGlow * 3.5) * shrink;
        const half = dynamicSize / 2;

        // Slight energy flash mid-absorption before disappearing into outline
        const transitBoost = Math.sin(b.absorbProgress * Math.PI) * 0.14;
        const alpha = (b.baseAlpha + b.currentGlow * (isDark ? 0.16 : 0.13) + transitBoost) * visibility;

        ctx.beginPath();
        ctx.roundRect(b.x - half, b.y - half, dynamicSize, dynamicSize, 2);

        if (b.filled || b.currentGlow > 0.1) {
          ctx.fillStyle = `rgba(${highlightRgb}, ${alpha})`;
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(${subtleStrokeRgb}, ${alpha * 1.05})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 2. Draw clean element highlight outline after nearby blocks absorb into it
      if (currentSnap.opacity > 0.01 && !prefersReducedMotion) {
        const fillAlpha = currentSnap.opacity * (isDark ? 0.07 : 0.052);
        const borderAlpha = currentSnap.opacity * (isDark ? 0.28 : 0.22);

        ctx.beginPath();
        ctx.roundRect(currentSnap.x, currentSnap.y, currentSnap.w, currentSnap.h, 8);
        ctx.fillStyle = `rgba(${highlightRgb}, ${fillAlpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${highlightRgb}, ${borderAlpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0"
    />
  );
}
