'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface AmbientParticlesProps {
  count?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  color: string;
  alpha: number;
}

export default function AmbientParticles({
  count = 36,
  className = '',
}: AmbientParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const activeCount = isMobile ? Math.min(16, Math.floor(count * 0.45)) : count;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const palette = ['#477BFF', '#55E6FF', '#9565FF', '#E9ECF5'];
    const particles: Particle[] = Array.from({ length: activeCount }, (_, i) => {
      const depth = 0.35 + ((i * 37) % 100) / 140;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16 * depth,
        vy: (-0.08 - Math.random() * 0.16) * depth,
        radius: 0.9 + depth * 1.4,
        depth,
        color: palette[i % palette.length],
        alpha: 0.14 + depth * 0.34,
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 18;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 14;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const drawX = p.x + pointerX * p.depth;
        const drawY = p.y + pointerY * p.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animationId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize, { passive: true });
    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [count, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden ${className}`}
    />
  );
}
